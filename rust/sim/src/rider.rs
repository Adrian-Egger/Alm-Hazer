//! Damped rider joints. They never impart artificial stabilizing forces to the bike.
use std::f64::consts::TAU;

#[derive(Default, Clone, Copy)]
#[repr(C)]
struct Joint {
    position: f64,
    speed: f64,
}
impl Joint {
    fn step(&mut self, dt: f64, hz: f64, damping: f64, goal: f64) {
        let omega = TAU * hz;
        self.speed +=
            dt * ((goal - self.position) * omega * omega - 2. * damping * omega * self.speed);
        self.position += dt * self.speed;
    }
}
#[derive(Default)]
#[repr(C)]
pub struct Pose {
    pub weights: [f64; 5],
    targets: [f64; 5],
    phase: f64,
    balance: Joint,
    thigh: Joint,
    knee: Joint,
    sway: Joint,
    ankle: Joint,
    pitch: Joint,
}
impl Pose {
    pub fn update(
        &mut self,
        dt: f64,
        active: bool,
        key: usize,
        acc: f64,
        om: f64,
        lean: f64,
        roll: f64,
        steer: f64,
        angle: f64,
        v: f64,
    ) {
        let t = dt * if active { 12. } else { 23. };
        let decay = (-t).exp();
        for i in 1..5 {
            let target = if key == i { 1. } else { 0. };
            let a = &mut self.weights[i];
            let b = &mut self.targets[i];
            *a = target + (*a - target + t * (*b - target)) * decay;
            *b = target + (*b - target) * decay;
            if (*a - target).abs() < 0.001 && (*b - target).abs() < 0.001 {
                *a = target;
                *b = target;
            }
        }
        if self.weights[1] + self.weights[2] <= 0. || dt <= 0. {
            return;
        }
        let drive = (acc / 7.).clamp(-1., 1.);
        let lift = (om / 1.8).clamp(-1., 1.);
        let turn = (lean * 1.7 + roll * 0.5 + steer * 0.28).clamp(-1., 1.);
        let count = (dt.min(0.1) * 120.).ceil() as usize;
        let h = dt.min(0.1) / count as f64;
        for _ in 0..count {
            self.phase += h * (4.4 + v.min(30.) * 0.055);
            let swing = self.phase.sin();
            self.pitch.step(h, 3.2, 0.8, angle.clamp(0.35, 1.35));
            self.balance
                .step(h, 2.4, 0.75, 0.45 * drive + 0.55 * lift + 0.20 * swing);
            self.thigh
                .step(h, 1.7, 0.56, 0.15 * swing + 0.18 * drive - 0.22 * lift);
            self.knee.step(
                h,
                2.1,
                0.52,
                0.15 * self.phase.cos() - self.thigh.position * 0.54 + 0.16 * lift,
            );
            self.sway
                .step(h, 1.5, 0.58, 0.11 * (self.phase * 0.75).sin() - 0.22 * turn);
            self.ankle.step(
                h,
                2.7,
                0.46,
                self.knee.position + self.thigh.position - 0.07 * self.knee.speed,
            );
        }
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn standing_to_seated() {
        let mut pose = Pose::default();
        for i in 0..240 {
            pose.update(
                1. / 120.,
                i < 120,
                if i < 120 { 1 } else { 0 },
                1.,
                1.,
                0.1,
                0.1,
                0.2,
                1.,
                10.,
            );
            if i == 119 {
                assert_eq!(pose.weights[1], 1.);
                assert!(pose.thigh.position.abs() > 0.01);
            }
        }
        assert_eq!(pose.weights, [0.; 5]);
    }
}
