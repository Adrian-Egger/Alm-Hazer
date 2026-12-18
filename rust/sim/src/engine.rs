pub fn interpolate(curve: &[[f64; 2]], rpm: f64) -> f64 {
    for segment in curve.windows(2) {
        let [x0, y0] = segment[0];
        let [x1, y1] = segment[1];
        if rpm <= x1 {
            return y0 + (y1 - y0) * ((rpm - x0) / (x1 - x0)).max(0.);
        }
    }
    curve.last().map_or(0., |p| p[1])
}
use serde_json::{Value, json};
pub fn build(data: Value) -> Value {
    let m = &data["motor"];
    let f = &data["fit"];
    let mass = m["kg"].as_f64().unwrap() + 80.;
    let c = 0.5 * 1.225 * m["area"].as_f64().unwrap() / mass;
    let ratio = match f["ritz"].as_str() {
        Some("K") => 0.91,
        Some("L") => 1.08,
        _ => 1.,
    };
    let auto = data["auto"] == true;
    let rev = match (auto, f["kit"].as_str()) {
        (true, Some("A")) => 1.26,
        (true, Some("B")) => 1.47,
        (true, Some("C")) => 1.7,
        (false, Some("A")) => 1.035,
        _ => 1.,
    };
    let raw = m["points"].as_array().unwrap();
    let trim = data["trim"].as_f64().unwrap();
    let gain = data["gain"].as_f64().unwrap();
    let points: Vec<[f64; 2]> = raw
        .iter()
        .enumerate()
        .map(|(i, p)| {
            let tune = if f["hdr"] == "B" && i + 2 < raw.len() {
                1.035
            } else {
                1.
            };
            [
                (p[0].as_f64().unwrap() * rev).round(),
                p[1].as_f64().unwrap() * trim * gain / rev * tune,
            ]
        })
        .collect();
    let mut gears: Vec<f64> = m["gears"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_f64().unwrap())
        .collect();
    if auto && (f["gang"] == "A" || f["gang"] == "B") {
        let (count, low, ratio) = if f["gang"] == "A" {
            (4, 0.42_f64, 1.25)
        } else {
            (6, 0.36_f64, 1.45)
        };
        let top = gears.last().unwrap() * ratio;
        gears = (0..count)
            .map(|i| top * low.powf((count - i - 1) as f64 / (count - 1) as f64))
            .collect();
    }
    let limit = points.last().unwrap()[0];
    let omega = std::f64::consts::PI / 30.;
    let eta = m["eta"].as_f64().unwrap();
    for v in &mut gears {
        *v = *v * ratio * rev / 3.6;
    }
    let pull: Vec<_> = gears
        .iter()
        .map(|v| omega * limit * eta / (mass * v))
        .collect();
    let mut peak = [0., 0.];
    let mut watts = 0.0_f64;
    for p in &points {
        if p[1] > peak[1] {
            peak = *p;
        }
        watts = watts.max(p[0] * p[1] * omega);
    }
    let rolling = 0.015 * 9.81;
    let knob = data["knob"] == true;
    let mut vmax = 0.;
    for i in (1..=1000).rev() {
        let v = gears.last().unwrap() * i as f64 / 1000.;
        if interpolate(&points, limit * i as f64 / 1000.) * pull.last().unwrap()
            >= rolling + c * v * v + if knob { 0.25 } else { 0. }
        {
            vmax = (v * 3.6).round();
            break;
        }
    }
    json!({"curve":points,"limit":limit,"mass":mass,"c":c,"g":gears,"pull":pull,
 "torque":peak[1],"rpmPeak":peak[0],"rolling":rolling,"knob":knob,
 "idle":points[0][0]/limit,"p":watts*eta/mass,"ps":(watts/73.549875).round()/10.,
 "a":(pull[0]*peak[1]).min(11.5),"vmax":vmax})
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn torque() {
        let c = [[2000., 2.], [4000., 4.], [6000., 3.]];
        assert_eq!(interpolate(&c, 0.), 2.);
        assert_eq!(interpolate(&c, 5000.), 3.5);
        assert_eq!(interpolate(&c, 9000.), 3.);
    }
}
