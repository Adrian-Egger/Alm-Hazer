//! Traffic on the two loop roads. Cars share a flat buffer with the scene.
#[repr(C)]
#[derive(Default, Clone, Copy)]
pub struct Car {
    pub route: f64,
    pub len: f64,
    pub spacing: f64,
    pub u: f64,
    pub dir: f64,
    pub target: f64,
    pub speed: f64,
    pub near: f64,
    pub a: [f64; 5],
    pub b: [f64; 5],
    pub x: f64,
    pub y: f64,
    pub z: f64,
    pub yaw: f64,
    pub pitch: f64,
    pub vx: f64,
    pub vz: f64,
    pub bonus: f64,
}
pub fn advance(cars: &mut [Car], dt: f64, x: f64, z: f64, vx: f64, vz: f64, active: bool) {
    for i in 0..cars.len() {
        let mut c = cars[i];
        let f = c.u.fract();
        let at = |j: usize| c.a[j] + (c.b[j] - c.a[j]) * f;
        let dx = at(3) * c.dir;
        let dz = at(4) * c.dir;
        c.x = at(0) - dz * 2.;
        c.y = at(1);
        c.z = at(2) + dx * 2.;
        let px = x - c.x;
        let pz = z - c.z;
        let forward = px * dx + pz * dz;
        let side = (-px * dz + pz * dx).abs();
        let mut target = c.target;
        if forward > 0. && forward < 16. && side < 2.3 {
            target = if forward < 6. {
                0.
            } else {
                target.min(vx.hypot(vz) * 0.9)
            }
        }
        for (j, o) in cars.iter().enumerate() {
            if j != i
                && o.route == c.route
                && o.dir == c.dir
                && ((o.u - c.u) * c.dir).rem_euclid(c.len) < 5.
            {
                target = target.min(o.speed * 0.7)
            }
        }
        c.speed += (target - c.speed).clamp(-9. * dt, 3. * dt);
        c.u = (c.u + c.dir * c.speed / c.spacing * dt).rem_euclid(c.len);
        c.yaw = (-dx).atan2(-dz);
        c.pitch = ((c.b[1] - c.a[1]) * c.dir).atan2(c.spacing);
        c.vx = dx * c.speed;
        c.vz = dz * c.speed;
        c.near = (c.near - dt).max(0.);
        c.bonus = 0.;
        if active
            && c.near == 0.
            && side < 2.5
            && forward.abs() < 2.
            && (vx - c.vx).hypot(vz - c.vz) > 7.
            && px.hypot(pz) < 3.
        {
            c.near = 4.;
            c.bonus = 250.;
        }
        cars[i] = c;
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn braking_and_cooldown() {
        let mut cars = [Car {
            dir: 1.,
            len: 100.,
            spacing: 1.,
            speed: 12.,
            target: 12.,
            a: [0., 0., 0., 0., 1.],
            b: [0., 0., 1., 0., 1.],
            ..Car::default()
        }];
        advance(&mut cars, 0.05, -2., 1., 0., 0., true);
        assert!(cars[0].speed < 12.);
        assert_eq!(cars[0].bonus, 250.);
        advance(&mut cars, 0.05, -2., 1., 0., 0., true);
        assert_eq!(cars[0].bonus, 0.);
    }
}
