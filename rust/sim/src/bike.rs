//! Bike state shared with the rendering adapter. Units: m, s, rad, Nm.
#![allow(non_snake_case)]
use super::engine::interpolate;
use std::f64::consts::PI;

const G: f64 = 9.81;
const XR: f64 = 0.70;
const HY: f64 = 0.64 - 0.305;
const RW: f64 = 0.305;
const SAG: f64 = 0.10;
const EXT: f64 = HY + SAG;
const CM: f64 = 0.27;
const KI: f64 = 0.30;

#[repr(C)]
#[derive(Default, Clone)]
pub struct Bike {
    pub x: f64,
    pub y: f64,
    pub z: f64,
    pub yaw: f64,
    pub vx: f64,
    pub vz: f64,
    pub P: f64,
    pub om: f64,
    pub stop: f64,
    pub lean: f64,
    pub st: f64,
    pub thr: f64,
    pub gear: f64,
    pub rpm: f64,
    pub air: f64,
    pub airT: f64,
    pub vy: f64,
    pub beta: f64,
    pub spin: f64,
    pub spinF: f64,
    pub cutTimer: f64,
    pub cutCount: f64,
    pub cut: f64,
    pub limiterHold: f64,
    pub flip: f64,
    pub rot: f64,
    pub yawV: f64,
    pub shift: f64,
    pub pose: f64,
    pub slideV: f64,
    pub lrV: f64,
    pub cr: f64,
    pub cf: f64,
    pub Fr: f64,
    pub Ff: f64,
    pub off: f64,
    pub fT: f64,
    pub acc: f64,
    pub wh: f64,
    pub scr: f64,
    pub press: f64,
    pub hitOm: f64,
    pub L: f64,
    pub XF: f64,
    pub Pg: f64,
    pub Ps: f64,
    pub cx: f64,
    pub cz: f64,
    pub Y: f64,
    pub hx: f64,
    pub hy: f64,
    pub hz: f64,
    pub want: f64,
    pub man: f64,
    pub rearHold: f64,
    pub pullTime: f64,
    pub re: f64,
    pub hitT: f64,
    pub hs: f64,
    pub band: f64,
    pub inBand: f64,
    pub ov: f64,
    pub ot: f64,
    pub tx: f64,
    pub ty: f64,
    pub tz: f64,
    pub x0: f64,
    pub z0: f64,
    pub crash: f64,
    pub slideSide: f64,
    pub cp: f64,
    pub cvy: f64,
    pub gy: f64,
    pub ragX: f64,
    pub ragY: f64,
    pub ragZ: f64,
    pub ragVX: f64,
    pub ragVY: f64,
    pub ragVZ: f64,
    pub ragRX: f64,
    pub ragRY: f64,
    pub ragRZ: f64,
    pub ragWX: f64,
    pub ragWY: f64,
    pub ragWZ: f64,
    pub ragRest: f64,
    pub dead: f64,
    pub powerLoss: f64,
    pub missT: f64,
    pub lockT: f64,
}

#[repr(C)]
#[derive(Default)]
pub struct Setup {
    pub gears: [f64; 8],
    pub ratios: [f64; 8],
    pub points: [[f64; 2]; 16],
    pub tail: [[f64; 2]; 8],
    pub count: f64,
    pub n_curve: f64,
    pub n_tail: f64,
    pub auto: f64,
    pub quick: f64,
    pub limit: f64,
    pub slip: f64,
    pub idle: f64,
    pub pb_start: f64,
    pub pb_end: f64,
    pub hard: f64,
    pub power: f64,
    pub friction: f64,
    pub knob: f64,
    pub two: f64,
    pub drag: f64,
    pub pop: f64,
    pub grip: [f64; 5],
}
#[repr(C)]
#[derive(Default, Clone, Copy)]
pub struct Controls {
    pub gas: f64,
    pub brake: f64,
    pub rear: f64,
    pub steer: f64,
    pub body: f64,
    pub scrape: f64,
}
#[repr(C)]
#[derive(Default)]
pub struct Frame {
    pub b: Bike,
    pub input: Controls,
    pub setup: Setup,
}
pub trait Track {
    fn height(&self, x: f64, z: f64) -> f64;
    fn emit(&mut self, code: u32, value: f64);
    fn land(&mut self, t: f64, vn: f64, flip: f64, rot: f64, dist: f64, clean: bool);
}
#[derive(Clone, Copy)]
struct Surface {
    height: f64,
    angle: f64,
}
#[derive(Default, Clone, Copy)]
struct Wheel {
    rx: f64,
    ry: f64,
    nx: f64,
    ny: f64,
    normal: f64,
    contact: bool,
}

fn bit(on: bool) -> f64 {
    if on { 1. } else { 0. }
}
fn mix(a: f64, b: f64, k: f64) -> f64 {
    a + (b - a) * k
}
fn smooth(a: f64, b: f64, x: f64) -> f64 {
    let t = ((x - a) / (b - a)).clamp(0., 1.);
    t * t * (3. - 2. * t)
}
fn angle(x: f64) -> f64 {
    x.sin().atan2(x.cos())
}
fn sign(x: f64) -> f64 {
    if x == 0. { 0. } else { x.signum() }
}

impl Bike {
    /// Origin at the rear tyre's contact point, just as in Bike.reset.
    /// The legacy Wasm adapter continues to initialise its own frame.
    #[cfg(not(target_arch = "wasm32"))]
    pub fn spawn(track: &impl Track, x: f64, z: f64, yaw: f64, wheelbase: f64) -> Self {
        let mut b = Self {
            x,
            z,
            yaw,
            y: track.height(x, z),
            L: wheelbase,
            XF: wheelbase - XR,
            rpm: 0.16,
            cr: SAG,
            cf: SAG,
            Fr: 5.,
            Ff: 5.,
            ..Self::default()
        };
        let (fx, fz) = b.forward();
        b.P = (track.height(x + fx * wheelbase, z + fz * wheelbase) - b.y).atan2(wheelbase);
        b.Pg = b.P;
        b.Ps = b.P;
        let (s, c) = b.P.sin_cos();
        b.cx = x + fx * (XR * c - HY * s);
        b.cz = z + fz * (XR * c - HY * s);
        b.Y = b.y + RW + XR * s + HY * c;
        b.place();
        b
    }

    pub(crate) fn forward(&self) -> (f64, f64) {
        (-self.yaw.sin(), -self.yaw.cos())
    }
    fn place(&mut self) {
        let (fx, fz) = self.forward();
        let (s, c) = self.P.sin_cos();
        let o = XR * c - HY * s;
        self.hx = self.cx - fx * o;
        self.hz = self.cz - fz * o;
        self.hy = self.Y - XR * s - HY * c;
        let e = self.cr - SAG;
        self.x = self.hx - fx * s * e;
        self.z = self.hz - fz * s * e;
        self.y = self.hy + c * e - RW;
    }
    fn wheelie_020(&self, th: f64, v: f64, i: Controls, rb: f64) -> f64 {
        let pull = i.body.max(0.) * smooth(0.15, 0.85, v);
        let stroke = 1. - smooth(0.14, 0.46, self.pullTime);
        let torque = self.thr * (1.08 + 11.8 * stroke * pull) * (1. - rb);
        let weight = if i.scrape > 0. { 1.65 * pull } else { 0. };
        let brake = rb * (3.15 + 6.9 * smooth(0.15, 0.38, self.rearHold));
        let gravity = 1.85 * (th - (PI / 2. - 0.80)).sin();
        gravity + torque + weight - 3.15 * (1. - pull) + 2.4 * i.body.min(0.)
            - brake
            - (4. + 3.3 * self.om.abs()) * self.om
    }

    fn wheelie(&self, th: f64, v: f64, i: Controls, rb: f64, lift: f64) -> f64 {
        let scrape = i.scrape > 0. && self.dead == 0.;
        let assist = if scrape && i.body >= 0. {
            smooth(0.34, 0.57, th) * smooth(1.2, 2.8, v)
        } else {
            0.
        };
        let pull = (assist * 0.98).max(i.body).max(0.) * smooth(0.15, 0.85, v);
        let stroke = 1. - smooth(0.14, 0.46, self.pullTime);
        let torque = self.thr * lift * (1.08 + 11.8 * stroke * pull) * (1. - rb);
        let guide = assist * (1. - rb);
        let weight = guide * (2.16 - 0.5 * smooth(1., 1.4, th)) * pull - 3.15 * (1. - pull)
            + 2.4 * i.body.min(0.);
        let brake = rb * (3.15 + 6.9 * smooth(0.15, 0.38, self.rearHold));
        let angle = th - (PI / 2. - 0.80);
        let over = if i.scrape > 0. || self.scr > 0. {
            0.
        } else {
            (angle - 0.34).max(0.) * (1. - rb)
        };
        let damp = guide
            * smooth(1., 1.38, th)
            * self.om.max(0.)
            * (1.1 + 6. * smooth(0.72, 1.8, self.om));
        1.85 * angle.sin() - damp + over * 14. + over * over * 60. + torque + weight
            - brake
            - (4. + 3.3 * self.om.abs()) * self.om / (1. + 7. * over)
    }

    // Clutch, sequential gearbox, limiter and two-stroke power band.
    fn drive(
        &mut self,
        dt: f64,
        i: Controls,
        m: &Setup,
        track: &mut impl Track,
        v: f64,
        vf: &mut f64,
        vs: &mut f64,
        mu: f64,
    ) -> (f64, f64) {
        let b = self;
        let air = b.air != 0.;
        if m.auto != 0. {
            b.man = 0.;
        }
        let manual = b.man != 0.;
        let top = m.count as usize - 1;
        let mut gear = (b.gear as usize).min(top);
        let mut kick = 0.;
        let shift = |base| if m.quick > 0. { m.quick } else { base };
        let pb = m.pb_end > 0.;
        if b.shift > 0. {
            b.shift -= dt;
        } else if manual {
            let w = sign(b.want);
            b.want -= w;
            if w > 0. && gear < top {
                gear += 1;
                b.shift = shift(0.12);
                track.emit(1, 0.);
            } else if w < 0. && gear > 0 {
                gear -= 1;
                b.shift = 0.07;
                let over = *vf / m.gears[gear] - 1.;
                if over > 0.04 && !air {
                    track.emit(3, over);
                    let dir = if b.st.abs() > 0.15 {
                        sign(b.st)
                    } else if b.lean.abs() > 0.08 {
                        sign(b.lean)
                    } else if (b.spin * 200.).sin() > 0. {
                        1.
                    } else {
                        -1.
                    };
                    kick = dir * (0.45 + over * 1.1).min(1.);
                }
                track.emit(2, 0.);
            }
        } else {
            let hard = m.hard != 0. && b.thr > 0.88 && !air && gear < top;
            if !hard {
                b.limiterHold = 0.;
            } else if *vf >= m.gears[gear] * 0.984 || b.limiterHold > 0. {
                b.limiterHold += dt;
            }
            let up = if hard {
                b.limiterHold >= 0.075
            } else {
                *vf > m.gears[gear] * 0.97
            };
            if up && gear < top && !air {
                b.limiterHold = 0.;
                gear += 1;
                b.shift = shift(0.16);
                track.emit(1, 0.);
            } else if gear > 0
                && *vf
                    < m.gears[gear - 1]
                        * (if pb && b.thr > 0.8 {
                            m.pb_end + 0.03
                        } else {
                            0.62
                        })
            {
                gear -= 1;
                b.shift = shift(0.1);
                track.emit(2, 0.);
            }
        }
        b.gear = gear as f64;
        let gs = m.gears[gear];
        let q = *vf / gs;
        let mut target = q.max(m.idle);
        let slip = m.slip != 0. && gear == 0;
        if target < (if slip { 0.72 } else { 0.5 }) {
            target = target.max(
                m.idle
                    + b.thr
                        * if slip {
                            m.slip
                        } else if pb {
                            0.39
                        } else {
                            0.42
                        },
            );
        }
        if air {
            target = target.max(0.25 + b.thr * 0.75);
        } else {
            let sl = ((b.slideV - 1.5) / 5.).clamp(0., 1.) * b.thr;
            target += (0.93 - target).max(0.) * sl;
            if b.lean.abs() > 0.1 || sl > 0. {
                target = target.min(if manual { q.max(0.965) } else { 0.965 });
            }
        }
        if b.hitT > 0. && target < 0.9 {
            target = (target + 0.1 * b.hitT / 0.5 * b.hs).min(0.93);
        }
        let free = !air && i.brake > 0.5 && *vf < 1.5 && b.thr > 0.1 && b.wh == 0.;
        if free {
            target = target.max(m.idle + b.thr * (1.04 - m.idle));
        }
        b.rpm += (target.min(if manual && !air { 1.42 } else { 1.03 }) - b.rpm)
            * (dt * if air { 6. } else { 14. }).min(1.);
        if b.dead != 0. {
            b.rpm = 0.;
        }
        let n = b.rpm;
        let active = m.hard != 0.
            && (!air && (b.limiterHold > 0. || q >= 0.984) || n >= 0.984)
            && b.thr > 0.56
            && b.shift <= 0.;
        if active {
            if b.cutTimer <= 0. {
                b.cutTimer = 0.112;
                b.cutCount += 1.;
            }
            b.cut = bit(b.cutTimer > 0.064);
            b.cutTimer -= dt;
        } else {
            b.cutTimer = 0.;
            b.cut = 0.;
        }
        if pb && b.shift > 0. && b.inBand != 0. {
            b.inBand = 0.;
            b.re = 1.;
        }
        b.hitT = (b.hitT - dt).max(0.);
        b.band = if pb {
            smooth(m.pb_start, m.pb_end, n) * (if n < 1.01 { 1. } else { 0.6 }) * b.thr
        } else {
            0.
        };
        if b.band > 0.75 && b.inBand == 0. && !free && b.shift <= 0. {
            let k = if b.re != 0. { 0.45 } else { 1. };
            b.re = 0.;
            b.hitT = 0.5;
            b.hs = k;
            track.emit(4, k);
            if b.wh == 0. && !air && b.lean.abs() < 0.35 && gear < 3 {
                b.om += 0.75 * k;
            }
        }
        if b.band < 0.3 && b.shift <= 0. {
            b.re = 0.;
        }
        b.inBand = bit(b.band > if b.inBand != 0. { 0.4 } else { 0.75 });
        let shaft = m.limit * q.clamp(m.idle, 1.);
        let rpm = if gear == 0 {
            shaft.max(n.min(0.79) * m.limit)
        } else {
            shaft
        };
        let force = interpolate(&m.points[..m.n_curve as usize], rpm) * m.ratios[gear];
        let mut acc = if b.shift > 0. || free || b.cut != 0. || *vf >= gs {
            0.
        } else {
            b.thr * force.min(11.5) * (1. - b.powerLoss)
        };
        if b.missT > 0. {
            acc = 0.;
        }
        if b.dead != 0. {
            acc = if !air && i.gas > 0.1 && *vf < 2.2 {
                1.6
            } else {
                0.
            };
        }
        if manual {
            b.limiterHold = 0.;
            if gear > 0 {
                acc *= mix(0.36, 1., smooth(0.12, 0.52, q))
                    * if q > 0.5 {
                        1.
                    } else {
                        (2.4 * m.gears[0] / gs).min(1.)
                    };
            }
            if q > 1. {
                acc = 0.;
                *vf -= (2.5 + 6.5 * ((q - 1.) / 0.5).clamp(0., 1.)).min((q - 1.) * 60.)
                    * (if air { 0. } else { mu })
                    * dt;
            } else if b.thr < 0.05 && *vf > 2. {
                *vf -= q * q * 1.6 * dt;
            }
        }
        b.ov = if manual && !air && v > 5. {
            ((*vf / gs - 1.02) / 0.42).clamp(0., 1.)
        } else {
            0.
        };
        b.ot = if b.ov > 0. { b.ot + dt } else { 0. };
        if b.ov > 0. && b.wh == 0. {
            *vs -= kick * (v * 0.03).min(0.7);
        }
        (acc, force)
    }

    fn ground(&self, track: &impl Track, wheel: f64, compressed: f64) -> Surface {
        let (fx, fz) = self.forward();
        let o = wheel * self.P.cos() + (EXT - compressed) * self.P.sin();
        let x = self.cx + fx * o;
        let z = self.cz + fz * o;
        let height = track.height(x, z);
        let next = track.height(x + fx * 0.22, z + fz * 0.22);
        let prev = track.height(x - fx * 0.22, z - fz * 0.22);
        Surface {
            height,
            angle: if next - height > 0.6 || height - prev > 0.6 {
                0.
            } else {
                (next - prev).atan2(0.44)
            },
        }
    }

    // At 120 Hz a tick contains four coupled spring and tyre substeps.
    pub fn step(
        &mut self,
        dt: f64,
        i: Controls,
        m: &Setup,
        track: &mut impl Track,
        surface: usize,
    ) -> u32 {
        self.step_version::<false>(dt, i, m, track, surface)
    }

    /// The historical integration test replays the original Windows recording.
    /// Game builds instantiate only the current dynamics.
    pub fn step_version<const LEGACY: bool>(
        &mut self,
        dt: f64,
        i: Controls,
        m: &Setup,
        track: &mut impl Track,
        surface: usize,
    ) -> u32 {
        let b = self;
        let air = b.air != 0.;
        let (fx, fz) = b.forward();
        let (rx, rz) = (-fz, fx);
        let mut vf = b.vx * fx + b.vz * fz;
        let mut vs = b.vx * rx + b.vz * rz;
        let v = vf.hypot(vs);
        b.st += (i.steer - b.st).clamp(-dt * 5.5, dt * 5.5);
        b.thr += (i.gas - b.thr).clamp(-dt * 9., dt * 5.);
        if b.dead != 0. {
            b.thr = 0.;
        }
        let mu = m.grip[surface] * [1., 0.66, 0.74, 0.56, 0.42][surface];
        let (acc, force) = b.drive(dt, i, m, track, v, &mut vf, &mut vs, mu);
        let fr = if air { 0. } else { i.brake };
        let rb = if air {
            0.
        } else {
            i.rear.max(bit(b.lockT > 0.))
        };
        let wh = b.wh != 0.;
        let drifting = !air && vs.abs() > 2. && v > 5.;
        let load = ((b.Fr + b.Ff) / G).clamp(0.25, 1.5);
        b.rearHold = if wh && rb > 0.05 { b.rearHold + dt } else { 0. };
        let rear_force = if wh {
            rb * mix(0.48, 1., smooth(0.15, 0.38, b.rearHold))
        } else {
            rb
        };

        if !air {
            let mut grip = 12.5 * mu * load;
            grip *= if rb != 0. && v > 3. {
                0.34
            } else if b.ov > 0.05 {
                mix(0.95, 0.72, b.ov)
            } else if drifting && b.thr > 0.35 {
                0.46
            } else if drifting {
                0.72
            } else {
                1.
            };
            if b.thr > 0.8 && m.power > 8. && b.st.abs() > 0.75 && v < 17. && v > 5. && !wh {
                grip *= 0.72;
            }
            if b.hitT > 0. {
                grip *= 1. - 0.22 * b.hitT / 0.5 * b.hs;
            }
            if surface != 0 {
                let cross = track.height(b.x + rx * 0.5, b.z + rz * 0.5)
                    - track.height(b.x - rx * 0.5, b.z - rz * 0.5);
                if cross.abs() < 1.2 {
                    vs -= G * cross * 0.55 * dt;
                }
            }
            let before = vf.hypot(vs);
            vs += (-vs * 9.).clamp(-grip, grip) * dt;
            if drifting {
                vf += (before - vf.hypot(vs)) * 0.62 * sign(vf);
            }
            if b.scr > 0.05 {
                vf -= vf.clamp(-1., 1.) * (if surface == 0 { 2.3 } else { 4.8 }) * dt;
            }
            let mut roll = m.friction;
            if b.thr < 0.05 && vf > 1. {
                roll += (if m.two != 0. { 0.55 } else { 1.04 }) * (0.6 + b.rpm);
            }
            let k = if m.knob != 0. { 0.5 } else { 1. };
            roll += match surface {
                3 => (1.1 + vf.abs() * 0.085) * k,
                1 => 0.6 * k,
                2 => (0.5 + vf.abs() * 0.02) * k,
                _ => m.knob * 0.25,
            };
            vf -= (vf.clamp(-1., 1.) * roll + m.drag * vf * vf.abs()) * dt;
            let a = (if wh {
                5.5
            } else if b.stop > 0.02 {
                3.
            } else {
                10.8
            }) * mix(1., mu, 0.8)
                * (load + 0.15).min(1.);
            let mut yaw = -b.st * (vf.abs() * 0.36).min(a / v.max(1.)) * vf.signum();
            if rb != 0. && v > 4. && !wh {
                yaw -= b.st * 1.5;
            } else if b.ov > 0.05 && !wh {
                yaw += (b.ot * 21.).sin() * 0.16 * b.ov * (-b.ot * 1.6).exp();
            }
            if drifting {
                yaw += (-vs / v).clamp(-1., 1.) * 1.35 - b.st * 0.72 * b.thr;
            }
            if wh {
                let lean = b.st * mix(0.10, 0.36, smooth(2., 9., v));
                b.lrV += ((lean - b.lean) * 16. - b.lrV * 7.5) * dt;
                b.lean += b.lrV * dt;
                b.yawV +=
                    (-G * b.lean.tan() / v.max(5.5) * vf.signum() - b.yawV) * (dt * 7.).min(1.);
            } else {
                b.lrV = 0.;
                b.yawV += (yaw - b.yawV) * (dt * 9. * (load + 0.2).min(1.)).min(1.);
            }
            b.yaw += b.yawV * dt;
            b.beta = if v > 4. { vs.atan2(vf.abs()) } else { 0. };
            b.slideV = vs.abs();
            if !wh {
                b.lean += ((-(v * b.yawV / G).atan() * 0.95).clamp(-0.92, 0.92) - b.lean)
                    * (dt * 8.).min(1.);
            }
            if b.beta.abs() > 1.32 && v > 9. {
                return 1;
            }
        } else {
            b.yawV +=
                (-i.steer * (if i.rear > 0. { 5.2 } else { 1.1 }) - b.yawV) * (dt * 4.).min(1.);
            b.yaw += b.yawV * dt;
            b.rot += b.yawV * dt;
            b.lean +=
                (i.steer * (if i.rear > 0. { 0.35 } else { 0.75 }) - b.lean) * (dt * 5.).min(1.);
            if i.rear == 0. && i.steer == 0. && b.rot.abs() < 1.2 {
                let c = -b.rot * 3.2 * dt;
                b.yaw += c;
                b.rot += c;
            }
        }
        if fr > 0. && vf < 0.6 && b.thr < 0.05 {
            vf = (vf - 3. * dt).max(-2.);
        }
        let vf0 = vf;
        let wx = if air { b.vx } else { fx * vf + rx * vs };
        let wz = if air { b.vz } else { fz * vf + rz * vs };
        b.cx += wx * dt;
        b.cz += wz * dt;
        let body = i.body;
        let gr = b.ground(track, -XR, b.cr);
        let gf = b.ground(track, b.XF, b.cf);
        let c0 = b.P.cos();
        b.Pg = if c0 < 0.45 && !air {
            gr.angle
        } else {
            (gf.height - gr.height).atan2((b.L * c0.abs()).max(0.6))
        };
        b.Ps += (b.Pg - b.Ps).clamp(-1.1 * dt, 9. * dt);
        let th = b.P - b.Ps;
        let lift = if b.dead != 0. {
            0.
        } else if LEGACY || b.gear == 0. {
            1.
        } else {
            mix(
                smooth(3.2, 8.6, force * (1. - b.powerLoss)),
                1.,
                smooth(0.15, 0.35, th),
            )
        };
        let h = dt / 4.;
        let (mut ax, mut land, mut loads) = (0., 0.0_f64, [0.; 2]);
        let drive = acc * mix(1., mu, 0.25);
        for _ in 0..4 {
            let (s, c) = b.P.sin_cos();
            let mut fy = -G;
            let mut tq = 0.;
            let mut wheels = [Wheel::default(); 2];
            for (idx, (xw, g, stiffness)) in
                [(-XR, gr, 52.), (b.XF, gf, 46.)].into_iter().enumerate()
            {
                let nx = -g.angle.sin();
                let ny = g.angle.cos();
                let compressed = if idx == 0 { &mut b.cr } else { &mut b.cf };
                if idx == 0 && wh && !air && s > 0.8 {
                    let value =
                        *compressed + (0.05 + SAG * 0.9 * c - *compressed) * (h * 8.).min(1.);
                    let y = g.height + RW + XR * s + (EXT - value) * c;
                    if y > b.Y - 0.12 {
                        *compressed = value;
                        b.Y = y;
                        b.vy = g.angle.tan() * vf;
                        wheels[0] = Wheel {
                            rx: -XR * c + (EXT - value) * s,
                            ry: -XR * s - (EXT - value) * c - RW,
                            nx,
                            ny,
                            normal: G,
                            contact: true,
                        };
                        loads[0] += G / 4.;
                        continue;
                    }
                }
                if idx == 1 && wh && s > 0.8 {
                    *compressed = 0.;
                    continue;
                }
                let mut comp = if c > 0.3 {
                    EXT - (b.Y + xw * s - g.height - RW) / c
                } else if b.Y - g.height < 0.55 {
                    9.
                } else {
                    -1.
                };
                if comp <= 0. {
                    *compressed = (*compressed - 2.2 * h).max(0.);
                    continue;
                }
                if comp > CM + 0.30 {
                    if !air && v < 8. {
                        b.vx *= -0.3;
                        b.vz *= -0.3;
                        b.cx -= wx * dt * 2.;
                        b.cz -= wz * dt * 2.;
                        b.place();
                        return 8;
                    }
                    if c < 0.3 || !air || comp > 1.2 {
                        return if air { 2 } else { 3 };
                    }
                }
                let rx = xw * c + (EXT - comp.min(CM)) * s;
                let ry = xw * s - (EXT - comp.min(CM)) * c - RW;
                let vn = (vf - b.om * ry) * nx + (b.vy + b.om * rx) * ny;
                if air {
                    land = land.max(-vn);
                }
                let normal = (stiffness * comp - vn * if vn < 0. { 5. } else { 7. }
                    + 420. * (comp - 0.2).max(0.))
                .clamp(0., 130.);
                if comp > CM {
                    let arm = rx * ny - ry * nx;
                    let j = (-vn).max(0.) / (1. + arm * arm / KI);
                    b.vy += j * ny;
                    vf += j * nx * 0.35;
                    b.om += j * arm / KI * 0.55;
                    b.Y += (comp - CM) * 0.5;
                    comp = CM;
                }
                *compressed = comp;
                wheels[idx] = Wheel {
                    rx,
                    ry,
                    nx,
                    ny,
                    normal,
                    contact: true,
                };
                loads[idx] += normal / 4.;
            }
            for (idx, w) in wheels.iter().enumerate() {
                if !w.contact {
                    continue;
                }
                let limit = mu * 1.55 * w.normal.max(1.5);
                let mv = (vf * 2.).clamp(-1., 1.);
                let mut traction = 0.;
                if idx == 0 {
                    traction += drive.clamp(-limit, limit);
                    traction -= mv
                        * (limit * 0.9).min((if drifting { 2.6 } else { 4.2 }) * mu * rear_force);
                    if fr > 0. && !wh {
                        traction -= mv * (limit * 0.5).min(1.9 * mu * fr);
                    }
                } else if !wh {
                    traction -= mv * limit.min(7.6 * mu * fr);
                }
                let horizontal = traction * w.ny + w.normal * w.nx * 0.9;
                let vertical = w.normal * w.ny - traction * w.nx;
                ax += horizontal / 4.;
                fy += vertical;
                tq += ((w.rx + 0.1 * body) * vertical
                    - w.ry * traction * w.ny
                    - w.ry * w.normal * w.nx * 0.4)
                    / KI;
                vf += horizontal * h;
            }
            let (rear, front) = (wheels[0].contact, wheels[1].contact);
            let mut al;
            if rear && !front && !air && (c > 0.2 || wh) {
                al = if LEGACY {
                    b.wheelie_020(th, v, i, rb)
                } else {
                    b.wheelie(th, v, i, rb, lift)
                };
                if (body > 0. || !LEGACY && i.scrape > 0.) && b.thr > 0. {
                    b.pullTime += h;
                }
                b.vy += al * 0.62 * c.max(0.) * h;
            } else if front && !rear && !air && (b.stop > 0.015 || fr != 0.) && v > 0.5 {
                let q = (-th).max(0.);
                let mut sa = -G * 0.62 / 1.32 * q.cos() * 1.2;
                if fr > 0. && v > 1.2 {
                    sa += (9.2 * mu * fr * 0.60 + (-body).max(0.) * 5.2) / 1.32 - body.max(0.) * 5.;
                }
                if q > 0.4 {
                    sa -= (q - 0.4) * 7.;
                }
                al = -sa;
                b.om *= 1. - 2. * h;
                b.vy += sa * 0.70 * h;
            } else {
                al = tq;
                if !air && (rear || front) {
                    if body > 0. && b.thr > 0.15 && fr == 0. && rb == 0. {
                        al += lift * body * (m.pop + 12.) * b.thr * smooth(0.15, 0.81, vf);
                    }
                    if body < 0. && fr != 0. {
                        al += body * 7.;
                    }
                    if body > 0. && fr == 0. && rb == 0. && v > 4. {
                        al += lift * body * 2.2;
                    }
                }
                if rear || front {
                    b.om *= 1. - 3.2 * h;
                }
            }
            if !rear && !front && air {
                let path = b.vy.atan2(v.max(3.)) * if b.vy < 0. { 0.8 } else { 0.55 };
                if body.abs() > 0.1 {
                    al = (body * 6.2 - b.om * 1.05).clamp(-9., 9.) * 1.15;
                } else {
                    let e = angle(path - b.P);
                    al = if b.flip.abs() > 2.2 && e.abs() > 1. {
                        0.
                    } else {
                        e.clamp(-0.8, 0.8) * 7.
                    };
                    al -= b.om * 2.6;
                }
            }
            b.om = (b.om + al * h).clamp(-9., 9.);
            b.vy += fy * h;
            b.P += b.om * h;
            b.Y += b.vy * h;
            if air {
                b.flip += b.om * h;
            }
        }

        b.Fr += (loads[0] - b.Fr) * (dt * 20.).min(1.);
        b.Ff += (loads[1] - b.Ff) * (dt * 20.).min(1.);
        b.acc = ax;
        if air {
            let k = vf - vf0;
            b.vx += fx * k;
            b.vz += fz * k;
        } else {
            if vf.abs() < 0.3 && b.thr == 0. && fr == 0. && b.Pg.sin().abs() < 0.12 {
                vf *= 1. - 4. * dt;
            }
            b.vx = fx * vf + rx * vs;
            b.vz = fz * vf + rz * vs;
        }
        let (rear, front) = (loads[0] > 0., loads[1] > 0.);
        b.wh = bit(!air && rear && !front && th > 0.05);
        b.fT = if front && !rear && !air {
            b.fT + dt
        } else {
            0.
        };
        b.stop = if b.fT > 0.03 && (fr != 0. || b.stop > 0.02) {
            (b.Ps - b.P).max(0.)
        } else {
            0.
        };
        if b.stop > 1.1 {
            return 4;
        }
        if (b.wh != 0. && th > 2.) || (!air && b.wh == 0. && c0 < 0.25 && th.abs() > 1.25) {
            return 5;
        }
        if front {
            b.pullTime = 0.;
        }
        b.place();
        let mut scrape = false;
        if b.wh != 0. && th > 1. {
            let (fx, fz) = b.forward();
            for &[x, y] in &m.tail[..m.n_tail as usize] {
                let (sin, cos) = b.P.sin_cos();
                let o = x * cos - y * sin;
                let ground = track.height(b.hx + fx * o, b.hz + fz * o);
                let hh = b.hy + x * sin + y * cos - ground;
                if hh < 0.006 {
                    scrape = true;
                    b.tx = b.hx + fx * o;
                    b.tz = b.hz + fz * o;
                    b.ty = ground;
                    if hh < 0. {
                        b.P += (hh / (y * sin - x * cos).max(0.3)).clamp(-0.08, 0.);
                    }
                }
            }
        }
        if scrape {
            if b.scr == 0. {
                b.hitOm = b.om;
                track.emit(5, b.om);
                if b.om > 1.95 {
                    return 5;
                }
            }
            b.om = b.om.min(0.);
            b.scr = 0.12;
            let stress = if LEGACY {
                0.15 + 0.45 * b.thr + 0.03 * drive + 0.18 * bit(i.scrape != 0.) - 2.5 * rb
            } else {
                (0.15 + 0.45 * b.thr + 0.03 * drive + 0.12 * bit(i.scrape != 0.))
                    * if i.scrape != 0. { 0.76 } else { 1. }
                    - 2.5 * rb
            };
            b.press = (b.press + stress * dt).clamp(0., 1.);
            if b.press >= 1. {
                return 5;
            }
            if v < 2. {
                b.om -= 0.9;
            }
            b.place();
        } else {
            b.scr = (b.scr - dt).max(0.);
            if b.scr == 0. {
                b.press = if !LEGACY && b.wh != 0. {
                    (b.press - (0.9 + 2.5 * rb) * dt).max(0.)
                } else {
                    0.
                };
            }
        }
        if !rear && !front {
            b.off += dt;
            if !air && b.off > 0.05 {
                b.air = 1.;
                b.airT = b.off;
                b.flip = 0.;
                b.rot = 0.;
                b.yawV *= 0.3;
                b.stop = 0.;
                b.wh = 0.;
                b.om = b.om.clamp(-1.2, 1.6);
                b.x0 = b.x;
                b.z0 = b.z;
                track.emit(6, 0.);
            }
            if b.air > 0. {
                b.airT += dt;
            }
        } else {
            b.off = 0.;
            if air {
                let d = angle(b.P - b.Pg);
                let (fx, fz) = b.forward();
                let side = (-b.vx * fz + b.vz * fx).atan2(b.vx * fx + b.vz * fz).abs();
                if d > 1. || d < -0.75 || land > 21. || b.pose > 0.55 && b.airT > 0.25 {
                    return if b.pose > 0.55 { 6 } else { 2 };
                }
                if side > 1. && v > 4. && side < 2.3 {
                    return 7;
                }
                b.air = 0.;
                b.Ps = b.Pg;
                b.P = b.Pg + d;
                b.om = (b.om * 0.35).clamp(-3., if body > 0.1 { 1. } else { 0.2 });
                if side > 2.3 {
                    b.yaw += PI;
                    b.P = -b.P;
                    b.cx = b.x;
                    b.cz = b.z;
                    b.Pg = -b.Pg;
                    b.Ps = b.Pg;
                    b.place();
                }
                track.land(
                    b.airT,
                    land,
                    b.flip,
                    b.rot,
                    (b.x - b.x0).hypot(b.z - b.z0),
                    d.abs() < 0.25,
                );
                b.airT = 0.;
            }
        }
        if b.x.abs() > 2438. || b.z.abs() > 2438. {
            b.vx *= -0.4;
            b.vz *= -0.4;
            b.cx = b.cx.clamp(-2437., 2437.);
            b.cz = b.cz.clamp(-2437., 2437.);
            b.place();
        }
        b.spin = if b.air != 0. {
            mix(b.spin, vf / RW + b.thr * 30., dt * 3.)
        } else if i.rear > 0. && v > 3. {
            b.spin * (1. - 8. * dt)
        } else {
            vf / RW + if b.slideV > 2. { b.thr * 14. } else { 0. }
        };
        b.spinF = if b.Ff < 0.05 || b.air != 0. {
            b.spinF * (1. - 0.5 * dt)
        } else {
            vf / 0.3
        };
        0
    }
}
