//! Contact response and free motion after the rider leaves the bike.
use crate::bike::{Bike, Track};
use std::f64::consts::PI;

pub trait Obstacles: Track {
    fn nearby(&mut self, x: f64, y: f64, z: f64, traffic: bool, out: &mut Vec<Obstacle>);
}
#[derive(Default, Debug)]
pub struct Obstacle {
    pub kind: u32,
    pub dx: f64,
    pub dz: f64,
    pub radius: f64,
    pub cos: f64,
    pub sin: f64,
    pub w: f64,
    pub h: f64,
    pub vx: f64,
    pub vz: f64,
}
const CAR: u32 = 4;
impl Obstacle {
    fn contact(&self, round: f64, rect: f64) -> Option<(f64, f64, f64)> {
        let b = self;
        if b.radius > 0. {
            let d = b.dx.hypot(b.dz);
            if d >= round + b.radius {
                return None;
            }
            if d < 1e-6 {
                return Some((1., 0., round + b.radius));
            }
            return Some((b.dx / d, b.dz / d, round + b.radius - d));
        }
        let x = b.dx * b.cos - b.dz * b.sin;
        let z = b.dx * b.sin + b.dz * b.cos;
        let ex = b.w + rect - x.abs();
        let ez = b.h + rect - z.abs();
        if ex <= 0. || ez <= 0. {
            return None;
        }
        if ex < ez {
            Some((x.signum() * b.cos, -x.signum() * b.sin, ex))
        } else {
            Some((z.signum() * b.sin, z.signum() * b.cos, ez))
        }
    }
}
impl Bike {
    pub fn collide(&mut self, t: &mut impl Obstacles, out: &mut Vec<Obstacle>) -> u32 {
        let (fx, fz) = self.forward();
        for q in [0.15, 1.35] {
            let y = self.y + if self.air != 0. { self.P.sin() * q } else { 0. };
            t.nearby(self.x + fx * q, y, self.z + fz * q, true, out);
            for b in out.iter() {
                let Some((nx, nz, d)) = b.contact(0.28, 0.28) else {
                    continue;
                };
                let impact = -(self.vx * nx + self.vz * nz);
                self.x += nx * d;
                self.z += nz * d;
                self.cx += nx * d;
                self.cz += nz * d;
                self.hx += nx * d;
                self.hz += nz * d;
                if b.kind == CAR && impact + b.vx * nx + b.vz * nz > 6. {
                    self.vx = b.vx * 0.6 + nx * 3.;
                    self.vz = b.vz * 0.6 + nz * 3.;
                    return CAR;
                }
                if impact <= 0. {
                    continue;
                }
                let limit = match b.kind {
                    6 => 8.5,
                    11 => 9.,
                    7 | 10 => 8.,
                    _ => 6.,
                };
                let hard = impact > limit;
                let impulse = impact * if hard { 1.35 } else { 1.15 };
                self.vx += nx * impulse;
                self.vz += nz * impulse;
                if hard {
                    return b.kind;
                }
                if impact > 2. {
                    t.emit(7, impact / 8.);
                }
            }
        }
        0
    }
    pub fn separate(&mut self, jitter_y: f64, jitter_z: f64) {
        let b = self;
        let v = b.vx.hypot(b.vz);
        b.crash = 0.001;
        b.wh = 0.;
        b.gy = b.y;
        b.slideSide = if b.lean != 0. {
            b.lean.signum()
        } else if b.beta != 0. {
            b.beta.signum()
        } else {
            1.
        };
        b.cp = b.P;
        b.stop = 0.;
        b.cvy = if b.air != 0. { b.vy } else { 1. + v * 0.05 };
        b.air = 0.;
        let (fx, fz) = b.forward();
        b.ragX = b.x + fx * 0.6;
        b.ragY = b.y + 1.2;
        b.ragZ = b.z + fz * 0.6;
        b.ragVX = b.vx * 0.95;
        b.ragVY = 2.6 + v * 0.10;
        b.ragVZ = b.vz * 0.95;
        b.ragRX = 0.;
        b.ragRY = b.yaw;
        b.ragRZ = 0.;
        b.ragWX = -2. - v * 0.22;
        b.ragWY = (jitter_y - 0.5) * 3.;
        b.ragWZ = (jitter_z - 0.5) * 4.;
        b.ragRest = 0.;
    }
    pub fn slide(&mut self, dt: f64, idle: f64, t: &mut impl Obstacles, out: &mut Vec<Obstacle>) {
        let b = self;
        b.crash += dt;
        let x = b.x + b.vx * dt;
        let z = b.z + b.vz * dt;
        t.nearby(x, b.y, z, false, out);
        if out.iter().any(|o| o.contact(0.5, 0.5).is_some()) {
            b.vx *= -0.25;
            b.vz *= -0.25;
        } else {
            b.x = x;
            b.z = z;
        }
        let h = t.height(b.x, b.z);
        b.cvy -= 9.81 * dt;
        b.y += b.cvy * dt;
        if b.y < h {
            if b.cvy < -3. {
                t.emit(7, (-b.cvy / 10.).min(1.));
            }
            b.y = h;
            b.cvy = (-b.cvy * 0.25).max(0.);
            let k = (1. - 7.5 * dt / b.vx.hypot(b.vz).max(0.1)).max(0.);
            b.vx *= k;
            b.vz *= k;
        }
        let angle = b.cp.sin().atan2(b.cp.cos());
        let (fx, fz) = b.forward();
        let slope = (t.height(b.x + fx * b.L, b.z + fz * b.L) - b.y).atan2(b.L);
        b.cp = angle + (slope - angle) * (dt * 4.).min(1.);
        b.P = b.cp;
        b.lean += (b.slideSide * 1.42 - b.lean) * (dt * 5.).min(1.);
        b.yaw -= b.slideSide * 0.1 * b.vx.hypot(b.vz) * dt;
        b.spin *= 1. - dt;
        b.spinF *= 1. - dt;
        b.thr = 0.;
        b.rpm += (idle - b.rpm) * dt * 3.;

        b.ragVY -= 9.81 * dt;
        let x = b.ragX + b.ragVX * dt;
        let y = b.ragY + b.ragVY * dt;
        let z = b.ragZ + b.ragVZ * dt;
        t.nearby(x, y, z, false, out);
        if out.iter().any(|o| o.contact(0.35, 0.4).is_some()) {
            b.ragVX *= -0.3;
            b.ragVZ *= -0.3;
            // Continue falling vertically even if a wall blocks horizontal movement.
            b.ragY = y;
        } else {
            b.ragX = x;
            b.ragY = y;
            b.ragZ = z;
        }
        let floor = t.height(b.ragX, b.ragZ) + 0.2;
        if b.ragY < floor {
            b.ragY = floor;
            if b.ragVY < -2. {
                t.emit(7, (-b.ragVY / 9.).min(1.));
            }
            b.ragVY = b.ragVY.abs() * 0.28;
            let k = (1. - 9. * dt / b.ragVX.hypot(b.ragVZ).max(0.1)).max(0.);
            b.ragVX *= k;
            b.ragVZ *= k;
            b.ragWX *= 1. - 5. * dt;
            b.ragWY *= 1. - 5. * dt;
            b.ragWZ *= 1. - 5. * dt;
            b.ragRest = (b.ragRest + dt * 1.6).min(1.);
        }
        b.ragRX += b.ragWX * dt;
        b.ragRY += b.ragWY * dt * 0.5;
        b.ragRZ += b.ragWZ * dt;
        if b.ragRest > 0. {
            let target = ((b.ragRX - PI / 2.) / PI).round() * PI + PI / 2.;
            b.ragRX += (target - b.ragRX) * (dt * 6. * b.ragRest).min(1.);
            b.ragRZ *= 1. - dt * 3.;
        }
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    struct Flat;
    impl Track for Flat {
        fn height(&self, _: f64, _: f64) -> f64 {
            0.
        }
        fn emit(&mut self, _: u32, _: f64) {}
        fn land(&mut self, _: f64, _: f64, _: f64, _: f64, _: f64, _: bool) {}
    }
    impl Obstacles for Flat {
        fn nearby(&mut self, x: f64, _: f64, _: f64, _: bool, out: &mut Vec<Obstacle>) {
            out.clear();
            if x > 0. {
                out.push(Obstacle {
                    kind: 3,
                    dx: -0.9,
                    cos: 1.,
                    w: 1.,
                    h: 3.,
                    ..Default::default()
                })
            }
        }
    }
    #[test]
    fn wall_and_recovery() {
        let mut b = Bike {
            x: 0.1,
            vx: 12.,
            L: 1.48,
            ..Default::default()
        };
        let mut near = Vec::new();
        assert_eq!(b.collide(&mut Flat, &mut near), 3);
        assert!(b.vx < 0.);
        b.separate(0.5, 0.5);
        for _ in 0..500 {
            b.slide(1. / 120., 0.15, &mut Flat, &mut near);
        }
        assert_eq!(b.ragRest, 1.);
        assert!(b.vx.abs() < 1e-8);
        assert!(b.ragY >= 0.2 && b.ragY < 0.21);
    }
    #[test]
    fn round_obstacle_and_light_bump() {
        let pole = Obstacle {
            kind: 8,
            dx: 0.,
            dz: 0.,
            radius: 0.3,
            ..Default::default()
        };
        assert!(pole.contact(0.28, 0.28).unwrap().2 > 0.5);
        let mut b = Bike {
            x: 0.1,
            vx: 3.,
            ..Default::default()
        };
        assert_eq!(b.collide(&mut Flat, &mut Vec::new()), 0);
        assert!(b.vx < 0.);
    }
}
