//! Quest rules. The catalogue (German text, rewards, requirements) is shared with the web edition.
use serde_json::{Value as V, json};

fn n(x: &V) -> f64 {
    x.as_f64().unwrap_or(0.)
}
fn yes(x: &V) -> bool {
    x.as_bool().unwrap_or_else(|| n(x) != 0.)
}
fn name(x: &V) -> &str {
    x.as_str().unwrap_or("")
}
struct Event<'a> {
    stats: &'a mut V,
    run: &'a mut V,
    changes: V,
}
impl Event<'_> {
    fn best(&mut self, key: &str, v: f64) {
        if v > n(&self.stats[key]) {
            self.stats[key] = json!(v);
            self.changes[key] = json!(v);
        }
    }
    fn add(&mut self, key: &str, d: f64) {
        self.best(key, n(&self.stats[key]) + d);
    }
    fn inc(&mut self, key: &str) {
        self.add(key, 1.);
    }
    fn streak(&mut self, key: &str, active: bool, delta: f64) {
        let x = if active {
            n(&self.run[key]) + delta
        } else {
            0.
        };
        self.run[key] = json!(x);
        self.best(key, x);
    }
    fn tick(&mut self, input: &V, output: &mut V) {
        let dt = n(&input["dt"]);
        let speed = n(&input["v"]);
        let k = speed * 3.6;
        let d = dt * speed;
        self.best("speed", k);
        self.streak("fast", k > 100., dt);
        self.streak("pace", (30. ..=60.).contains(&k), dt);
        self.streak(
            "coast",
            n(&input["throttle"]) < 0.05 && !yes(&input["air"]) && speed > 0.5,
            d,
        );
        if yes(&input["air"]) || speed < 0.1 {
            return;
        }
        self.add("road", d);
        self.streak("safe", true, d);
        let surface = name(&input["surf"]);
        if matches!(surface, "gravel" | "dirt") {
            self.add(surface, d);
        }
        let lean = n(&input["lean"]).abs().to_degrees();
        if yes(&input["man"]) {
            self.add("manual", d);
        }
        if lean >= 25. {
            self.add("lean", d);
        }
        if yes(&input["tunnel"]) {
            self.add("tunnel", d);
        }
        self.add(if yes(&input["two"]) { "two" } else { "four" }, d);
        let family = name(&input["family"]);
        if family == "yamaha" {
            self.best(family, k);
        } else if !family.is_empty() && (family != "ktm" || lean >= 20.) {
            self.add(family, d);
        }
        let before = n(&input["bikeDistance"]);
        if before < 200. {
            output["bikeDistance"] = json!(before + d);
            if before + d >= 200. {
                self.inc("fleet");
            }
        }
        let x = n(&input["x"]);
        let z = n(&input["z"]);
        for spot in input["spots"].as_array().into_iter().flatten() {
            let id = name(&spot[0]);
            if (x - n(&spot[1])).hypot(z - n(&spot[2])) <= n(&spot[3]) {
                if n(&self.stats[id]) == 0. {
                    self.inc(id);
                    self.inc("spots");
                }
                if id == "peakW" || id == "peakS" {
                    self.run[id] = json!(1.);
                    self.best("peaks", n(&self.run["peakW"]) + n(&self.run["peakS"]));
                }
            }
        }
        if x.abs() <= 295. && (z - 458.).abs() <= 31. {
            self.best("runway", k);
        }
        if let Some(w) = input["wheelie"].as_object() {
            let key = n(&input["key"]) as usize;
            let val = |k: &str| w.get(k).map(n).unwrap_or_default();
            if val("off") != 0. || !(1..=2).contains(&key) {
                output["wheelie"] = json!({"side":0});
            } else {
                let len = d + if val("side") == key as f64 {
                    val("metres")
                } else {
                    0.
                };
                output["wheelie"] = json!({"side":key,"metres":len,"catBest":val("catBest").max(len),
     "catTime":val("catTime").max(n(&input["age"])),"catTotal":val("catTotal")+d});
            }
        }
    }
    fn trick(&mut self, data: &V, out: &mut V) {
        let key = name(&data["key"]);
        let a = &data["a"];
        let d = n(&a["d"]);
        let min = match key {
            "w" => 5.,
            "k" => 1.,
            "s" => 1.5,
            "d" => 6.,
            _ => return,
        };
        if d <= min {
            return;
        }
        self.inc(key);
        self.add(&format!("{key}Total"), d);
        self.run[key] = json!(1.);
        self.best(
            "discipline",
            ["w", "k", "s", "d"].iter().map(|k| n(&self.run[*k])).sum(),
        );
        if key != "w" {
            return;
        }
        let Some(poses) = data["poses"].as_array() else {
            return;
        };
        self.best("variety", poses.len() as f64);
        for id in poses {
            match id.as_u64() {
                Some(1) => self.inc("left"),
                Some(2) => self.inc("right"),
                Some(3) => self.inc("kick"),
                Some(4) => self.inc("stand"),
                _ => (),
            }
        }
        let left = poses.contains(&json!(1));
        let right = poses.contains(&json!(2));
        if !left && !right {
            return;
        }
        if left && right {
            self.inc("switch");
        }
        if poses.contains(&json!(4)) {
            self.inc("catMix");
        }
        self.best(
            "catBoth",
            n(&self.stats["left"]).min(n(&self.stats["right"])),
        );
        self.inc("catCount");
        self.add("catTotal", n(&a["catTotal"]));
        self.best("catBest", n(&a["catBest"]));
        self.best("catTime", n(&a["catTime"]));
        if yes(&data["newBike"]) {
            out["addBike"] = json!(true);
            // Several legacy bikes may now share one entry in catBikes.
            let count = n(&self.stats["catFleet"]).max(n(&data["count"]));
            self.best("catFleet", count + 1.);
        }
    }
    fn land(&mut self, data: &V) {
        let flight = &data["flight"];
        let time = n(&flight["t"]);
        if time < 0.55 {
            return;
        }
        let clean = yes(&flight["clean"]);
        let flip = n(&flight["flips"]) > 0.;
        self.inc("jump");
        self.add("jumpTotal", n(&flight["dist"]));
        self.add("flight", time);
        self.best("airtime", time);
        if clean {
            self.inc("clean");
        }
        self.streak("cleanStreak", clean, 1.);
        if flip && !yes(&flight["back"]) {
            self.inc("front");
        }
        let mut held = false;
        for key in ["super", "nohand", "heel", "nacnac"] {
            let age = n(&data["pose"][key]);
            if age <= 0.25 {
                continue;
            }
            if n(&self.stats[key]) == 0. {
                self.inc("poseSet");
            }
            self.inc(key);
            self.best("longPose", age);
            held = true;
        }
        if held && clean {
            self.inc("poseClean");
        }
        if held && flip {
            self.inc("flipPose");
        }
        let x = n(&data["x"]);
        let z = n(&data["z"]);
        if (x + 165.).abs() <= 60. && (z - 222.).abs() <= 42. {
            self.inc("parkJump");
        }
        if (x - 905.).abs() <= 95. && (z + 32.).abs() <= 62. {
            self.inc("mineJump");
        }
    }
}
pub fn update(mut input: V) -> V {
    let mut run = input["run"].take();
    let mut stats = input["stats"].take();
    let mut e = Event {
        run: &mut run,
        stats: &mut stats,
        changes: json!({}),
    };
    let mut out = json!({});
    match name(&input["type"]) {
        "tick" => e.tick(&input, &mut out),
        "trick" => e.trick(&input, &mut out),
        "land" => e.land(&input),
        "combo" => {
            let p = n(&input["points"]);
            if p > 0. {
                e.inc("combos");
                e.add("comboPts", p);
                e.best("mult", n(&input["mult"]));
            }
        }
        "race" => {
            let id = name(&input["id"]);
            let t = n(&input["t"]);
            if matches!(id, "kart" | "cross" | "drag") && t > 0. {
                if t < n(&input["record"]) {
                    e.inc("racePB");
                }
                if n(&e.stats[id]) == 0. {
                    e.inc("raceSet");
                }
                e.inc(id);
            }
        }
        _ => {}
    }
    out["changes"] = e.changes;
    out["run"] = run;
    out
}
