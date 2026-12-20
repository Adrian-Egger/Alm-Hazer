//! Phase 1 has a live telemetry panel and a stationary model photo.
//! The road, rider and real-time 3D camera belong to the next milestone.
use crate::{
    controls::{Bench, Mode, SAMPLES},
    draw::*,
};
use tao::keyboard::KeyCode::{self, *};

const EDGE: Color = rgb(0x293949);
const PANEL: Color = rgb(0x0d1822);
const BLUE: Color = rgb(0x68d4ff);
const RED: Color = rgb(0xff5055);
const PREVIOUS: Box2 = [686., 98., 54., 48.];
const NEXT: Box2 = [846., 98., 54., 48.];
const LOCK: Box2 = [950., 12., 205., 46.];
const FULL: Box2 = [1175., 12., 227., 46.];
const EXHAUST: Box2 = [660., 162., 240., 42.];
const START: Box2 = [1166., 747., 232., 47.];

pub fn hit(state: &Bench, point: Point) -> Option<KeyCode> {
    for (rect, key) in [
        (PREVIOUS, PageUp),
        (NEXT, PageDown),
        (FULL, F11),
        (LOCK, KeyL),
        (START, KeyP),
    ] {
        if contains(rect, point) {
            return Some(if key == KeyP && state.run.bike.crash > 0. {
                KeyR
            } else {
                key
            });
        }
    }
    (state.models[state.index].sport.is_some() && contains(EXHAUST, point)).then_some(KeyE)
}

pub struct Display<'a> {
    pub backend: &'a str,
    pub full: bool,
    pub captured: bool,
    pub hover: Option<KeyCode>,
}
fn de(v: f64) -> String {
    let s = format!("{v:.1}");
    s.trim_end_matches(".0").replace('.', ",")
}
fn marker(canvas: &mut Canvas, [x, y]: Point, points: &[Point], c: Color) {
    for pair in points.windows(2) {
        canvas.line(
            [x + pair[0][0], y + pair[0][1]],
            [x + pair[1][0], y + pair[1][1]],
            3.5,
            c,
        );
    }
}
fn logo(d: &mut Canvas) {
    d.quad([[36., 49.], [65., 19.], [74., 19.], [46., 49.]], LIME);
    d.quad([[67., 19.], [74., 19.], [65., 49.], [54., 49.]], LIME);
    d.quad([[80., 19.], [90., 19.], [80., 49.], [70., 49.]], LIME);
    d.quad([[83., 19.], [90., 19.], [105., 49.], [93., 49.]], LIME);
    d.text([115., 49.], "ALM", 36., ITALIC, WHITE);
    d.text([173., 49.], "HAZER", 36., ITALIC, LIME);
}
fn header(d: &mut Canvas, s: &Bench, ui: &Display<'_>) {
    d.rect([0., 0., W, 70.], INK);
    d.rect([0., 69., W, 1.], EDGE);
    logo(d);
    d.slash([287., 19., 2., 32.], 9., EDGE);
    d.text([319., 45.], "FAHRPRÜFSTAND", 25., ITALIC, WHITE);
    d.text([509., 44.], "PHASE 1", 19., BOLD, GRAY);
    let status = if !s.focused {
        "FENSTER INAKTIV"
    } else if s.run.bike.crash > 0. {
        "STURZ"
    } else {
        match s.mode {
            Mode::Ready => "BEREIT",
            Mode::Running => "LÄUFT",
            Mode::Paused => "PAUSE",
        }
    };
    let color = if s.run.bike.crash > 0. {
        RED
    } else if s.mode == Mode::Paused || !s.focused {
        rgb(0xffcd6d)
    } else {
        LIME
    };
    d.disc([726., 35.], 5., color);
    d.glow([695., 4., 62., 62.], fade(color, 0.12));
    d.text([743., 43.], status, 21., BOLD, color);
    d.rect([920., 19., 1., 32.], EDGE);
    let lock = if s.capture_error {
        "MAUS FREI"
    } else if ui.captured {
        "MAUS FREIGEBEN"
    } else if s.shiftlock {
        "SHIFTLOCK AN"
    } else {
        "SHIFTLOCK AUS"
    };
    for (box2, key, tag, title) in [
        (LOCK, KeyL, if ui.captured { "ESC" } else { "L" }, lock),
        (
            FULL,
            F11,
            "F11",
            if ui.full { "FENSTERMODUS" } else { "VOLLBILD" },
        ),
    ] {
        let [x, y, w, h] = box2;
        if ui.hover == Some(key) {
            d.rect(box2, EDGE);
        }
        d.rect([x + 8., y + 8., 43., h - 16.], rgb(0x213241));
        d.center([x + 29., 42.], tag, 19., BOLD, WHITE);
        d.text(
            [x + 64., 43.],
            title,
            20.,
            BOLD,
            if ui.hover == Some(key) { LIME } else { GRAY },
        );
        d.rect([x + w + 5., 22., 1., 26.], EDGE);
    }
}
fn selector(d: &mut Canvas, s: &Bench, ui: &Display<'_>) {
    let bike = &s.models[s.index];
    let (a, b) = bike.name.split_once(' ').unwrap_or((&bike.name, ""));
    let name = a.to_uppercase();
    let rest = b.to_uppercase();
    let size = (580. / d.width(&bike.name.to_uppercase(), 100., ITALIC) * 100.).min(73.);
    d.text([39., 150.], &name, size, ITALIC, WHITE);
    d.text(
        [52. + d.width(&name, size, ITALIC), 150.],
        &rest,
        size,
        ITALIC,
        LIME,
    );
    let edition = if bike.sport.is_some() {
        format!(
            "{} · {}",
            bike.edition,
            if s.tuned { &s.model().edition } else { "Serie" }
        )
    } else {
        bike.edition.clone()
    };
    d.slash([43., 170., 5., 20.], 5., LIME);
    d.text([62., 188.], &edition.to_uppercase(), 23., BOLD, WHITE);
    let x = d.width(&edition.to_uppercase(), 23., BOLD) + 81.;
    d.rect([x, 170., 1., 20.], rgb(0x506273));
    d.text([x + 19., 188.], &bike.motor.to_uppercase(), 23., BOLD, GRAY);
    for (rect, dir, key) in [(PREVIOUS, -1., PageUp), (NEXT, 1., PageDown)] {
        let [u, v, w, h] = rect;
        let hover = ui.hover == Some(key);
        d.rect(rect, if hover { LIME } else { rgb(0x263542) });
        marker(
            d,
            [u + w * 0.5, v + h * 0.5],
            &[[-dir * 4., -10.], [dir * 5., 0.], [-dir * 4., 10.]],
            if hover { INK } else { WHITE },
        );
    }
    d.right(
        [786., 133.],
        &format!("{:02}", s.index + 1),
        32.,
        ITALIC,
        LIME,
    );
    d.text(
        [792., 131.],
        &format!("/ {}", s.models.len()),
        23.,
        BOLD,
        GRAY,
    );
    if bike.sport.is_some() {
        let hot = ui.hover == Some(KeyE);
        d.rect(EXHAUST, if hot { LIME } else { rgb(0x202f3b) });
        d.text([675., 191.], "E", 23., BOLD, if hot { INK } else { LIME });
        d.text(
            [708., 191.],
            "ANLAGE WECHSELN",
            22.,
            BOLD,
            if hot { INK } else { WHITE },
        );
    }
}
fn stage(d: &mut Canvas, s: &Bench) {
    d.rect([0., 70., 936., 655.], PANEL);
    d.glow([-372., -84., 1736., 1050.], fade(rgb(0x3e5364), 0.63));
    for n in 0..14 {
        d.slash(
            [434. + n as f32 * 36., 70., 3., 578.],
            202.,
            fade(WHITE, 0.019),
        );
    }
    for i in 0..19 {
        let x = 43. + i as f32 * 47.5;
        d.rect([x, 227., 1., 391.], fade(GRAY, 0.045));
    }
    for i in 0..9 {
        let y = 235. + i as f32 * 47.5;
        d.rect([43., y, 855., 1.], fade(GRAY, 0.045));
        for x in [43., 898.] {
            d.line([x - 4., y], [x + 4., y], 1.2, fade(GRAY, 0.42));
            d.line([x, y - 4.], [x, y + 4.], 1.2, fade(GRAY, 0.42));
        }
    }
    // Static reference view. Only the telemetry animates.
    d.bike(s.model().plate, [89., 163., 756., 472.5]);
    d.rect([0., 643., 936., 82.], rgb(0x101d28));
    d.rect([38., 642., 860., 1.], EDGE);
    let m = s.model();
    for (n, (label, val, unit)) in [
        ("LEISTUNG", de(m.ps), "PS"),
        ("DREHMOMENT", de(m.torque), "Nm"),
        ("SPITZE", format!("{:.0}", m.vmax), "km/h"),
        ("RADSTAND", format!("{:.0}", m.wheelbase * 1000.), "mm"),
    ]
    .into_iter()
    .enumerate()
    {
        let x = 43. + n as f32 * 222.;
        if n > 0 {
            d.rect([x - 24., 658., 1., 54.], EDGE);
        }
        d.text([x, 670.], label, 18., BOLD, GRAY);
        d.text([x, 708.], &val, 38., ITALIC, WHITE);
        d.text(
            [x + d.width(&val, 38., ITALIC) + 12., 707.],
            unit,
            22.,
            BOLD,
            GRAY,
        );
    }
}

fn gauge(d: &mut Canvas, s: &Bench) {
    let m = s.model();
    let b = &s.run.bike;
    let rpm = b.rpm.clamp(0., 1.) as f32;
    let rpm_value = b.rpm * m.setup.limit;
    let centre = [1188., 294.];
    let angle = |f: f32| (145. + 250. * f).to_radians();
    let ray = |a: f32, r: f32| [centre[0] + a.cos() * r, centre[1] + a.sin() * r];
    d.glow([975., 107., 430., 343.], fade(rgb(0x324855), 0.35));
    for n in 0..64 {
        let f = n as f32 / 64.;
        let a = angle(f + 0.0016);
        let u = angle(f + 0.014);
        let c = if f >= 0.88 {
            if rpm >= f { RED } else { rgb(0x662f39) }
        } else if rpm >= f {
            LIME
        } else {
            rgb(0x2a3a47)
        };
        let r = if n % 4 == 0 { 157. } else { 161. };
        d.quad([ray(a, 177.), ray(u, 177.), ray(u, r), ray(a, r)], c);
    }
    let top = (m.setup.limit / 1000.).ceil() as i32;
    for k in 0..top {
        let f = (k as f64 * 1000. / m.setup.limit) as f32;
        let a = angle(f);
        d.line(
            ray(a, 150.),
            ray(a, if k % 2 == 0 { 143. } else { 147. }),
            2.,
            GRAY,
        );
        if k % 2 == 0 {
            let [x, y] = ray(a, 127.);
            d.center(
                [x, y + 6.],
                &format!("{k}"),
                18.,
                BOLD,
                if f > 0.88 { RED } else { GRAY },
            );
        }
    }
    let a = angle(rpm);
    d.line(ray(a, 151.), ray(a, 184.), 4., WHITE);
    let speed = format!("{:.0}", 3.6 * s.run.speed());
    d.center([1182., 313.], &speed, 111., ITALIC, WHITE);
    d.center([1189., 347.], "KM/H", 25., ITALIC, GRAY);
    let label = if b.crash > 0. {
        "STURZ"
    } else if b.scr > 0. {
        "SCHLEIFEN"
    } else if b.wh > 0. {
        "WHEELIE"
    } else if b.air > 0. {
        "SPRUNG"
    } else if b.man != 0. && m.setup.auto == 0. {
        "MANUELL"
    } else {
        "AUTOMATIK"
    };
    d.center(
        [1189., 212.],
        label,
        19.,
        BOLD,
        if b.crash > 0. { RED } else { LIME },
    );
    d.slash([1156., 369., 55., 43.], 10., LIME);
    let gear = if b.crash > 0. || (s.run.speed() < 0.1 && b.thr < 0.05 && b.gear == 0.) {
        "N".to_owned()
    } else {
        format!("{}", b.gear as usize + 1)
    };
    d.center([1188., 402.], &gear, 36., ITALIC, INK);
    d.right(
        [1206., 447.],
        &format!("{rpm_value:.0}"),
        31.,
        ITALIC,
        WHITE,
    );
    d.text([1217., 446.], "U/MIN", 18., BOLD, GRAY);
    d.rect([973., 463., 428., 1.], EDGE);
}
fn trace(d: &mut Canvas, s: &Bench) {
    let b = &s.run.bike;
    let pitch = (b.P - b.Ps).to_degrees().round() as i32;
    let lean = b.lean.to_degrees().round() as i32;
    d.rect([977., 500., 22., 3.], LIME);
    d.text([1008., 508.], "FRONT", 20., BOLD, GRAY);
    d.text([1081., 508.], &format!("{pitch:.0}°"), 26., ITALIC, WHITE);
    d.rect([1178., 500., 22., 3.], BLUE);
    d.text([1209., 508.], "SCHRÄGLAGE", 20., BOLD, GRAY);
    d.right([1398., 508.], &format!("{lean:.0}°"), 26., ITALIC, WHITE);
    for i in 0..=4 {
        d.rect([979. + i as f32 * 104., 530., 1., 88.], EDGE);
        d.rect(
            [979., 530. + i as f32 * 22., 416., 1.],
            if i == 2 { rgb(0x435361) } else { EDGE },
        );
    }
    let x = |i: usize| 1395. - 416. * (s.history.len() - 1 - i) as f32 / (SAMPLES - 1) as f32;
    let y = |angle: f32| 574. - angle.clamp(-90., 90.) * 0.49;
    for (j, c) in [(1, BLUE), (0, LIME)] {
        let mut last = None;
        for (i, sample) in s.history.iter().enumerate() {
            let here = [x(i), y(sample[j])];
            if let Some(a) = last {
                d.line(a, here, if j == 0 { 2.1 } else { 3. }, c);
            }
            last = Some(here);
        }
        let v = last.unwrap_or([1395., 574.]);
        d.disc(v, 4., c);
    }
    d.text([978., 642.], "– 8 S", 17., BOLD, GRAY);
    d.right([1397., 642.], "JETZT", 17., BOLD, GRAY);
    let metres = |n: f64| {
        if n > 9999. {
            format!("{:.2} km", n / 1000.).replace('.', ",")
        } else {
            format!("{} m", de(n))
        }
    };
    d.text([976., 691.], "STRECKE", 20., BOLD, GRAY);
    d.right([1169., 693.], &metres(s.run.metres), 28., ITALIC, WHITE);
    d.rect([1188., 665., 1., 38.], EDGE);
    d.text([1209., 691.], "WHEELIE", 20., BOLD, GRAY);
    d.right([1401., 693.], &metres(s.run.wheelie), 28., ITALIC, LIME);
}

fn footer(d: &mut Canvas, s: &Bench, ui: &Display<'_>) {
    d.rect([0., 725., W, 85.], INK);
    d.rect([0., 725., W, 1.], EDGE);
    let input = s.input();
    let mut x = 38.;
    let held = s.mode == Mode::Running;
    for (key, label, on) in [
        ("W", "Gas", input.gas > 0.),
        ("A / D", "Lenken", input.steer != 0.),
        ("S", "Bremse", input.brake > 0.),
        ("LEER", "Hinten", input.rear > 0.),
        ("SHIFT", "Wheelie", input.body > 0.),
        ("G", "Schalten", s.run.bike.man != 0.),
        ("R", "Neu", false),
        ("BILD +/-", "Bike", false),
    ] {
        let w = d.width(key, 19., BOLD) + 22.;
        d.rect([x, 754., w, 32.], if on { LIME } else { EDGE });
        d.center(
            [x + w * 0.5, 777.],
            key,
            19.,
            BOLD,
            if on { INK } else { WHITE },
        );
        x += w + 9.;
        d.text([x, 777.], label, 21., BOLD, GRAY);
        x += d.width(label, 21., BOLD) + 28.;
    }
    let crash = s.run.bike.crash > 0.;
    let (label, key) = if crash {
        ("NEUSTART", "R")
    } else if held {
        ("PAUSE", "P")
    } else if s.mode == Mode::Paused {
        ("WEITER", "ENTER")
    } else {
        ("STARTEN", "W")
    };
    let [x, y, w, h] = START;
    let hot = ui.hover == Some(if crash { KeyR } else { KeyP });
    let color = if hot {
        WHITE
    } else if crash {
        RED
    } else {
        LIME
    };
    d.slash([x, y, w - 12., h], 12., color);
    d.slash([x - 9., y, 5., h], 12., color);
    d.text([x + 27., y + 31.], key, 20., BOLD, INK);
    d.right([x + w - 30., y + 33.], label, 28., ITALIC, INK);
}

pub fn paint(d: &mut Canvas, s: &Bench, ui: &Display<'_>) {
    d.rect([0., 0., W, H], INK);
    stage(d, s);
    selector(d, s, ui);
    d.rect([936., 70., 504., 655.], rgb(0x0b141e));
    d.rect([936., 70., 1., 655.], EDGE);
    d.text([974., 105.], "TELEMETRIE", 20., BOLD, GRAY);
    d.right(
        [1400., 105.],
        &format!("{}    /    120 HZ", ui.backend),
        20.,
        BOLD,
        GRAY,
    );
    gauge(d, s);
    trace(d, s);
    header(d, s, ui);
    footer(d, s, ui);
    if s.run.bike.crash > 0. || s.mode == Mode::Paused {
        let crash = s.run.bike.crash > 0.;
        let c = if crash { RED } else { LIME };
        d.rect([0., 70., 936., 573.], fade(INK, 0.65));
        d.slash([236., 306., 438., 123.], 31., PANEL);
        d.slash([236., 306., 7., 123.], 31., c);
        d.center(
            [470., 368.],
            if crash { "STURZ" } else { "PAUSE" },
            57.,
            ITALIC,
            c,
        );
        let label = if crash {
            "Mit R neu starten"
        } else if !s.focused {
            "Zurück ins Fenster wechseln"
        } else {
            "Mit Enter weiterfahren"
        };
        d.center([470., 407.], label, 26., BOLD, WHITE);
    }
}
