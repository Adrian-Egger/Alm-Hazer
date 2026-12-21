//! Source curves in SI units, shared with the 0.3 garage.
//! Only the small JSON table is shipped. Engine ratios and power come from hazer-sim.
use hazer_sim::{bike::Setup, engine};
use serde_json::{Value, json};

pub struct Model {
    pub id: String,
    pub name: String,
    pub edition: String,
    pub motor: String,
    pub wheelbase: f64,
    pub ps: f64,
    pub torque: f64,
    pub vmax: f64,
    pub setup: Setup,
    pub plate: usize,
    pub sport: Option<Box<Model>>,
}

fn number(v: &Value) -> f64 {
    v.as_f64().filter(|n| n.is_finite()).expect("Motordaten")
}
fn text(v: &Value) -> String {
    v.as_str().expect("Modellname").to_owned()
}
fn bit(v: &Value) -> f64 {
    if v == true { 1. } else { 0. }
}
fn pairs(v: &Value, dst: &mut [[f64; 2]]) -> f64 {
    let values = v.as_array().unwrap();
    assert!(!values.is_empty() && values.len() <= dst.len());
    for (row, p) in dst.iter_mut().zip(values) {
        *row = [number(&p[0]), number(&p[1])];
    }
    values.len() as f64
}

pub fn load() -> Vec<Model> {
    let doc: Value =
        serde_json::from_str(include_str!("../assets/catalog.json")).expect("Fuhrpark");
    let bikes = doc["bikes"].as_array().unwrap();
    let kits = doc["systems"].as_array().unwrap();
    let mut all: Vec<_> = bikes
        .iter()
        .enumerate()
        .map(|(i, b)| make(&doc, b, i))
        .collect();
    for (i, s) in kits.iter().enumerate() {
        let base = bikes
            .iter()
            .position(|v| v["id"] == s["bike"])
            .expect("Modell für Titananlage");
        let mut copy = bikes[base].clone();
        for key in ["id", "variant", "trim"] {
            copy[key] = s[key].clone();
        }
        all[base].sport = Some(Box::new(make(&doc, &copy, bikes.len() + i)));
    }
    all
}
// The historical seven motors are in a test fixture only, never on the bike
// selector and never part of the Windows executable.
#[cfg(test)]
pub fn archived() -> Vec<Model> {
    let doc: Value = serde_json::from_str(include_str!("../assets/catalog.json")).unwrap();
    let prev: Vec<Value> =
        serde_json::from_str(include_str!("../tests/legacy-bikes.json")).unwrap();
    prev.iter().map(|v| make(&doc, v, 0)).collect()
}
fn make(doc: &Value, bike: &Value, plate: usize) -> Model {
    let id = text(&bike["id"]);
    let motor = &doc["motors"][bike["motor"].as_str().unwrap()];
    let engine = engine::build(json!({
        "motor":motor, "trim":bike["trim"], "auto":bike["auto"],
        "gain":1., "fit":{}, "knob":false
    }));
    let mut s = Setup {
        auto: bit(&bike["auto"]),
        quick: number(&bike["qs"]),
        slip: number(&bike["slip"]),
        limit: number(&engine["limit"]),
        idle: number(&engine["idle"]),
        pb_start: number(&bike["band"][0]),
        pb_end: number(&bike["band"][1]),
        power: number(&engine["a"]),
        friction: number(&engine["rolling"]),
        two: bit(&bike["two"]),
        drag: number(&engine["c"]),
        pop: number(&bike["pop"]),
        grip: [1.; 5],
        ..Setup::default()
    };
    let gears = engine["g"].as_array().unwrap();
    assert!(!gears.is_empty() && gears.len() <= s.gears.len());
    s.count = gears.len() as f64;
    for (i, speed) in gears.iter().enumerate() {
        s.gears[i] = number(speed);
        s.ratios[i] = number(&engine["pull"][i]);
    }
    s.n_curve = pairs(&engine["curve"], &mut s.points);
    s.n_tail = pairs(&bike["tail"], &mut s.tail);
    Model {
        id,
        name: text(&bike["name"]),
        edition: text(&bike["variant"]),
        motor: text(&bike["typ"]),
        wheelbase: number(&bike["wheelbase"]),
        ps: number(&engine["ps"]),
        torque: number(&engine["torque"]),
        vmax: number(&engine["vmax"]),
        setup: s,
        plate,
        sport: None,
    }
}

#[cfg(test)]
mod tests {
    #[test]
    fn complete_roster() {
        use serde_json::Value;
        let all = super::load();
        assert_eq!(all.len(), 16);
        let assets: Value = serde_json::from_str(include_str!("../assets/layout.json")).unwrap();
        let mut ids = std::collections::BTreeSet::new();
        for b in all
            .iter()
            .chain(all.iter().filter_map(|m| m.sport.as_deref()))
        {
            assert!(ids.insert(&b.id));
            assert_eq!(assets["ids"][b.plate], b.id);
            if let Some(tuned) = b.sport.as_ref() {
                assert!(tuned.ps > b.ps && tuned.torque > b.torque);
                assert_eq!(b.wheelbase, tuned.wheelbase);
            }
        }
        assert_eq!(ids.len(), 18);
        for id in ["violet", "yzworks", "rrworks", "puch", "radical", "voca"] {
            assert!(all.iter().any(|b| b.id == id));
        }
        for b in all {
            assert!(b.wheelbase > 1. && b.ps > 0. && b.vmax > 40. && b.torque > 0.);
            let s = b.setup;
            assert!(s.gears[..s.count as usize].windows(2).all(|p| p[1] > p[0]));
            assert!(
                s.points[..s.n_curve as usize]
                    .windows(2)
                    .all(|p| p[1][0] > p[0][0])
            );
        }
    }
}
