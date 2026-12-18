//! Points, personal bests and track timing. No graphics or DOM dependencies.
use serde_json::{Value as V, json};
fn n(x: &V) -> f64 {
    x.as_f64().unwrap_or_default()
}
fn yes(x: &V) -> bool {
    x.as_bool().unwrap_or_default()
}
fn text(x: &V) -> &str {
    x.as_str().unwrap_or("")
}

pub fn wheelie_credits(m: f64) -> f64 {
    if m < 8. {
        0.
    } else {
        (m.min(100.) / 6. + (m.min(400.) - 100.).max(0.) / 4. + (m - 400.).max(0.) / 6.).round()
    }
}
pub fn score(input: V) -> V {
    let d = n(&input["d"]);
    let m = d.round();
    let mut goals = Vec::new();
    let mut points = Vec::new();
    let mut record = "";
    let mut credits = 0.;
    let mut combo = 0.;
    match text(&input["type"]) {
        "w" => {
            credits = wheelie_credits(d);
            if d > 5. {
                if let Some(tricks) = input["tricks"].as_array() {
                    for trick in tricks {
                        match trick.as_u64().unwrap_or(0) {
                            1 => points.push(json!(["Catwalk links", 450])),
                            2 => points.push(json!(["Catwalk rechts", 450])),
                            3 => points.push(json!(["Side Kick", 500])),
                            4 => points.push(json!(["Seat Stand", 550])),
                            _ => {}
                        }
                    }
                }
                record = "wheelie";
                points.push(json!([
                    format!("Wheelie {m} m"),
                    d * if d > 100. { 15. } else { 9. }
                ]));
                if m >= 50. {
                    goals.push("w50");
                }
                if m >= 200. {
                    goals.push("w200");
                }
            }
        }
        "k" => {
            credits = (d / 3.).round();
            if d > 1. {
                record = "schliff";
                points.push(json!([format!("Geschliffen {m} m"), 200. + d * 32.]));
                if d >= 10. {
                    goals.push("sch");
                }
                if d >= 50. {
                    goals.push("sch50");
                }
            }
        }
        "s" if d > 1.5 => {
            record = "stoppie";
            points.push(json!([format!("Stoppie {m} m"), d * 55.]));
            if d >= 8. {
                goals.push("st");
            }
        }
        "d" if d > 6. => {
            record = "drift";
            points.push(json!([format!("Drift {m} m"), d * 14.]));
            if m >= 40. {
                goals.push("dr");
            }
        }
        "land" => {
            let l = &input["flight"];
            let t = n(&l["t"]);
            let spin = n(&l["spin"]);
            let flips = n(&l["flips"]);
            if t >= 0.55 {
                record = "sprung";
                points.push(json!([
                    if d > 14. {
                        format!("Sprung {m} m")
                    } else {
                        "Hupfer".into()
                    },
                    t * t * 130. + d * 5.
                ]));
                if d >= 25. {
                    goals.push("j25");
                }
                if d >= 50. {
                    goals.push("j50");
                }
                if t >= 2.2 {
                    goals.push("air");
                }
                if flips > 0. {
                    let prefix = match flips as u32 {
                        1 => "",
                        2 => "Doppel-",
                        3 => "Dreifach-",
                        _ => "Mega-",
                    };
                    let label = if yes(&l["back"]) {
                        goals.push("flip");
                        "Backflip"
                    } else {
                        "Frontflip"
                    };
                    points.push(json!([format!("{prefix}{label}"), 1500. * flips * flips]));
                }
                if spin >= 360. {
                    points.push(json!([spin.to_string(), spin * 4.]));
                    goals.push("spin");
                }
                for (name, label, base) in [
                    ("super", "Superman", 900.),
                    ("nohand", "No Hander", 450.),
                    ("heel", "Heel Clicker", 600.),
                    ("nacnac", "Nac Nac", 500.),
                ] {
                    let age = n(&input["pose"][name]);
                    if age > 0.25 {
                        points.push(json!([label, base * (0.6 + age).min(2.5)]));
                        if name == "super" {
                            goals.push("sup")
                        }
                    }
                }
                if yes(&l["clean"]) {
                    points.push(json!(["Saubere Landung", 120]));
                }
            }
        }
        "combo" => {
            combo = (n(&input["sum"]) * n(&input["mult"])).round();
            credits = (combo / 50.).floor();
            if combo >= 5000. {
                goals.push("c5");
            }
            if combo >= 20000. {
                goals.push("c20");
            }
        }
        _ => {}
    }
    json!({"goals":goals,"credits":credits,"record":record,"points":points,"combo":combo})
}

/// Track progress wraps at the start line. Reversing, teleporting or leaving
/// the course must not count as a full lap.
pub fn race(input: V) -> V {
    let dt = n(&input["dt"]);
    let mut track = text(&input["track"]);
    let nearest = text(&input["near"]);
    let mut last = n(&input["last"]);
    let mut acc = n(&input["acc"]);
    let mut on = yes(&input["on"]);
    let mut out = n(&input["out"]);
    let mut t = n(&input["t"]);
    let index = n(&input["index"]);
    let len = n(&input["len"]);
    let off = n(&input["distance"]) > n(&input["width"]) * 0.5 + 3.5;
    let mut finish = 0.;
    if track != nearest || off {
        out += dt;
        if (track != nearest && !off) || out > 4. {
            track = if off { "" } else { nearest };
            last = index;
            acc = 0.;
            on = false;
            out = 0.;
        }
    } else {
        out = 0.;
    }
    if track == nearest && !off && last >= 0. && len > 0. {
        let mut d = index - last;
        if d > len * 0.5 {
            d -= len;
        } else if d < -len * 0.5 {
            d += len;
        }
        if d.abs() > len * 0.07 {
            on = false;
        }
        acc += d;
        if last > len * 0.8 && index < len * 0.2 && d > 0. {
            if on && acc > len * 0.9 {
                finish = t;
            }
            on = true;
            t = 0.;
            acc = 0.;
        }
        last = index;
    }
    if on {
        t += dt;
    }
    let goal = finish > 0.
        && match track {
            "kart" => finish < 38.,
            "cross" => finish < 150.,
            _ => false,
        };
    json!({"track":track,"acc":acc,"last":last,"on":on,"out":out,"t":t,"finish":finish,"goal":goal})
}
pub fn drag(input: V) -> V {
    let x = n(&input["x"]);
    let speed = n(&input["speed"]);
    let mut mode = n(&input["on"]) as u32;
    let mut t = n(&input["t"]);
    let visible = n(&input["dz"]).abs() < 13. && x > -235. && x < 200. && !yes(&input["crash"]);
    let mut finish = false;
    if !visible {
        mode = 0;
    } else {
        if x < -212. && speed < 0.6 {
            mode = 1;
        }
        if mode == 1 && x >= -212. {
            mode = 2;
            t = 0.;
        }
        if mode == 2 {
            t += n(&input["dt"]);
            if x < -216. {
                mode = 0;
            }
            if x >= 188. {
                mode = 3;
                finish = true;
            }
        }
    }
    json!({"visible":visible,"on":mode,"t":t,"finish":finish,"goal":finish&&t<13.})
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn awards() {
        let s = score(json!({"type":"w","d":205,"tricks":[1,2]}));
        assert_eq!(s["goals"], json!(["w50", "w200"]));
        assert_eq!(s["points"][2][1], 3075.);
        let s = score(
            json!({"type":"land","d":50,"flight":{"t":2.4,"back":true,"spin":360,"flips":2},"pose":{"super":1}}),
        );
        assert_eq!(
            s["goals"],
            json!(["j25", "j50", "air", "flip", "spin", "sup"])
        );
    }
    #[test]
    fn timing() {
        let mut r = json!({"track":"kart","near":"kart","index":1,"last":99,"len":100,"on":true,"t":36.4,"acc":98});
        assert_eq!(race(r.clone())["finish"], 36.4);
        r["acc"] = json!(65);
        assert_eq!(race(r)["finish"], 0.);
        assert_eq!(drag(json!({"x":189,"dz":0,"on":2,"t":12.5}))["goal"], true);
        assert_eq!(
            drag(json!({"x":189,"dz":15,"on":2,"t":12.5}))["finish"],
            false
        );
    }
}
