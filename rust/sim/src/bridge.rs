//! The WebAssembly host owns the render world. One frame buffer avoids
//! serializing the bike and input 120 times per second.
use crate::bike::{Frame, Track};
use std::cell::RefCell;

#[link(wasm_import_module = "scene")]
unsafe extern "C" {
    fn query(x: f64, y: f64, z: f64, traffic: u32);
    fn height(x: f64, z: f64) -> f64;
    fn emit(code: u32, value: f64);
    fn land(t: f64, vn: f64, flip: f64, rot: f64, dist: f64, clean: u32);
}
struct Scene;
impl Track for Scene {
    fn height(&self, x: f64, z: f64) -> f64 {
        unsafe { height(x, z) }
    }
    fn emit(&mut self, code: u32, value: f64) {
        unsafe { emit(code, value) }
    }
    fn land(&mut self, t: f64, vn: f64, flip: f64, rot: f64, dist: f64, clean: bool) {
        unsafe { land(t, vn, flip, rot, dist, clean as u32) }
    }
}
thread_local! {static STATE: RefCell<Frame> = RefCell::new(Frame::default());}
#[unsafe(no_mangle)]
pub extern "C" fn frame() -> *mut Frame {
    STATE.with(|s| s.as_ptr())
}
#[unsafe(no_mangle)]
pub extern "C" fn frame_size() -> usize {
    std::mem::size_of::<Frame>()
}
#[unsafe(no_mangle)]
pub extern "C" fn step(dt: f64, surface: usize) -> u32 {
    STATE.with_borrow_mut(|f| f.b.step(dt, f.input, &f.setup, &mut Scene, surface))
}
thread_local! {static JSON:RefCell<Vec<u8>>=const{RefCell::new(Vec::new())};}
#[unsafe(no_mangle)]
pub extern "C" fn reserve(n: usize) -> *mut u8 {
    JSON.with_borrow_mut(|bytes| {
        bytes.resize(n, 0);
        bytes.as_mut_ptr()
    })
}
#[unsafe(no_mangle)]
pub extern "C" fn request(kind: u32) -> usize {
    JSON.with_borrow_mut(|bytes| {
        let data = serde_json::from_slice(bytes).unwrap();
        let result = match kind {
            1 => crate::engine::build(data),
            2 => crate::tasks::update(data),
            3 => crate::events::score(data),
            4 => crate::events::race(data),
            5 => crate::events::drag(data),
            _ => serde_json::Value::Null,
        };
        bytes.clear();
        serde_json::to_writer(&mut *bytes, &result).unwrap();
        bytes.len()
    })
}
#[unsafe(no_mangle)]
pub extern "C" fn response() -> *const u8 {
    JSON.with_borrow(|bytes| bytes.as_ptr())
}
use crate::rider::Pose;
thread_local! {static POSE:RefCell<Pose>=RefCell::new(Pose::default());}
#[unsafe(no_mangle)]
pub extern "C" fn pose() -> *mut Pose {
    POSE.with(|p| p.as_ptr())
}
#[unsafe(no_mangle)]
pub extern "C" fn update_pose(
    dt: f64,
    active: u32,
    key: usize,
    acc: f64,
    om: f64,
    lean: f64,
    roll: f64,
    steer: f64,
    angle: f64,
    v: f64,
) {
    POSE.with_borrow_mut(|p| p.update(dt, active != 0, key, acc, om, lean, roll, steer, angle, v));
}
#[unsafe(no_mangle)]
pub extern "C" fn distance(total: f64) -> f64 {
    (total / 250.).floor() * 10.
}
#[unsafe(no_mangle)]
pub extern "C" fn wheelie_credits(m: f64) -> f64 {
    crate::events::wheelie_credits(m)
}
#[unsafe(no_mangle)]
pub extern "C" fn spend(credits: f64, price: f64) -> f64 {
    if credits.is_finite() && price >= 0. && price <= credits {
        credits - price
    } else {
        -1.
    }
}
use crate::collision::{Obstacle, Obstacles};
thread_local! {
 static FOUND:RefCell<Vec<Obstacle>>=const{RefCell::new(Vec::new())};
 static CONTACTS:RefCell<Vec<Obstacle>>=const{RefCell::new(Vec::new())};
}
impl Obstacles for Scene {
    fn nearby(&mut self, x: f64, y: f64, z: f64, traffic: bool, out: &mut Vec<Obstacle>) {
        FOUND.with_borrow_mut(|v| v.clear());
        // The host can append objects without borrowing the active simulation.
        unsafe { query(x, y, z, traffic as u32) }
        FOUND.with_borrow_mut(|v| std::mem::swap(out, v));
    }
}
#[unsafe(no_mangle)]
pub extern "C" fn obstacle(
    kind: u32,
    dx: f64,
    dz: f64,
    radius: f64,
    cos: f64,
    sin: f64,
    w: f64,
    h: f64,
    vx: f64,
    vz: f64,
) {
    FOUND.with_borrow_mut(|v| {
        v.push(Obstacle {
            kind,
            dx,
            dz,
            radius,
            cos,
            sin,
            w,
            h,
            vx,
            vz,
        })
    });
}
#[unsafe(no_mangle)]
pub extern "C" fn contact() -> u32 {
    STATE.with_borrow_mut(|f| CONTACTS.with_borrow_mut(|v| f.b.collide(&mut Scene, v)))
}
#[unsafe(no_mangle)]
pub extern "C" fn separate(a: f64, b: f64) {
    STATE.with_borrow_mut(|f| f.b.separate(a, b));
}
#[unsafe(no_mangle)]
pub extern "C" fn slide(dt: f64) {
    STATE.with_borrow_mut(|f| {
        CONTACTS.with_borrow_mut(|v| f.b.slide(dt, f.setup.idle, &mut Scene, v))
    })
}
use crate::traffic::Car;
thread_local! {static CARS:RefCell<Vec<Car>>=const{RefCell::new(Vec::new())};}
#[unsafe(no_mangle)]
pub extern "C" fn cars(n: usize) -> *mut Car {
    CARS.with_borrow_mut(|v| {
        v.resize(n, Car::default());
        v.as_mut_ptr()
    })
}
#[unsafe(no_mangle)]
pub extern "C" fn car_size() -> usize {
    std::mem::size_of::<Car>()
}
#[unsafe(no_mangle)]
pub extern "C" fn drive_cars(dt: f64, x: f64, z: f64, vx: f64, vz: f64, active: u32) {
    CARS.with_borrow_mut(|v| crate::traffic::advance(v, dt, x, z, vx, vz, active != 0));
}
