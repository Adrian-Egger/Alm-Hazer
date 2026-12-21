//! Native 120 Hz stepping. There is deliberately no other implementation of
//! drive, suspension, lean, collisions or post-crash movement in this target.
use crate::catalog::Model;
use hazer_sim::{
    bike::{Bike, Controls, Track},
    collision::{Obstacle, Obstacles},
};

pub const DT: f64 = 1. / 120.;

#[derive(Default)]
pub struct Road {
    pub slope: [f64; 2],
    pub surface: usize,
    pub post: Option<[f64; 3]>,
    pub jumps: u32,
    pub landings: u32,
}
impl Track for Road {
    fn height(&self, x: f64, z: f64) -> f64 {
        x * self.slope[0] + z * self.slope[1]
    }
    fn emit(&mut self, code: u32, _value: f64) {
        if code == 6 {
            self.jumps += 1;
        }
    }
    fn land(&mut self, _t: f64, _vn: f64, _flip: f64, _rot: f64, _distance: f64, _clean: bool) {
        self.landings += 1;
    }
}
impl Obstacles for Road {
    fn nearby(&mut self, x: f64, y: f64, z: f64, _traffic: bool, out: &mut Vec<Obstacle>) {
        out.clear();
        if let Some([px, pz, radius]) = self.post
            && y <= 2.
        {
            out.push(Obstacle {
                kind: 9,
                dx: x - px,
                dz: z - pz,
                radius,
                ..Default::default()
            });
        }
    }
}

pub struct Run {
    pub bike: Bike,
    pub road: Road,
    pub ticks: u64,
    pub metres: f64,
    pub wheelie: f64,
    contacts: Vec<Obstacle>,
}
impl Run {
    pub fn new(model: &Model, road: Road) -> Self {
        Self {
            bike: Bike::spawn(&road, 0., 0., 0., model.wheelbase),
            road,
            ticks: 0,
            metres: 0.,
            wheelie: 0.,
            contacts: Vec::new(),
        }
    }
    pub fn speed(&self) -> f64 {
        self.bike.vx.hypot(self.bike.vz)
    }
    pub fn shift(&mut self, model: &Model, delta: f64) {
        if model.setup.auto == 0. && self.bike.crash == 0. {
            self.bike.man = 1.;
            self.bike.want = (self.bike.want + delta).clamp(-5., 5.);
        }
    }
    pub fn tick(&mut self, model: &Model, input: Controls) {
        self.tick_version::<false>(model, input);
    }
    pub fn tick_version<const LEGACY: bool>(&mut self, model: &Model, input: Controls) {
        self.ticks += 1;
        let b = &mut self.bike;
        if b.crash != 0. {
            b.slide(DT, model.setup.idle, &mut self.road, &mut self.contacts);
            return;
        }
        let surface = self.road.surface;
        let status = b.step_version::<LEGACY>(DT, input, &model.setup, &mut self.road, surface);
        let hit = status == 0 && b.collide(&mut self.road, &mut self.contacts) != 0;
        if (status != 0 && status != 8) || hit {
            // A reproducible pair replaces the host's two random values in
            // this test rig only. The solver still applies the whole impact.
            b.separate(0.37, 0.61);
        }
        let travel = DT * b.vx.hypot(b.vz);
        self.metres += travel;
        if b.wh != 0. {
            self.wheelie += travel;
        }
    }
}

/// Keep sub-frame time while the window is active. The caller drops accumulated
/// time on focus loss so there is no burst of input or motion after Alt+Tab.
#[derive(Default)]
pub struct Clock {
    tail: f64,
}
impl Clock {
    pub fn reset(&mut self) {
        self.tail = 0.;
    }
    pub fn steps(&mut self, seconds: f64) -> usize {
        self.tail += seconds.clamp(0., 0.05);
        let count = (self.tail / DT + 1e-10).floor() as usize;
        self.tail = (self.tail - DT * count as f64).max(0.);
        count
    }
}
#[cfg(test)]
mod tests {
    #[test]
    fn same_tick_rate_at_30_60_144_hz() {
        for fps in [30, 60, 90, 120, 144, 240] {
            let mut clock = super::Clock::default();
            let ticks: usize = (0..4 * fps).map(|_| clock.steps(1. / fps as f64)).sum();
            assert_eq!(ticks, 480);
            assert_eq!(clock.steps(8.), 6);
            clock.reset();
            assert_eq!(clock.steps(0.), 0);
        }
    }
}
