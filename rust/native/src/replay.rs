//! Recorded output from the actual 0.2.0 Wasm core, sampled at 4 Hz and on
//! every control change. The input itself is replayed at 120 Hz in both runs.
use super::{
    catalog,
    run::{Road, Run},
};
use hazer_sim::bike::Controls;
use serde_json::Value;

#[test]
fn same_physics_as_windows_020() {
    let data: Value = serde_json::from_str(include_str!("../tests/reference.json")).unwrap();
    assert_eq!(
        data["hash"],
        "a45c0797522fb777a3264e593217200cfbfe30673bbdf8472c2d11c2530125be"
    );
    let current = catalog::load();
    let archived = catalog::archived();
    let bikes: Vec<_> = current
        .iter()
        .chain(current.iter().filter_map(|m| m.sport.as_deref()))
        .chain(archived.iter())
        .collect();
    let cases = data["tests"].as_array().unwrap();
    assert_eq!(data["models"].as_object().unwrap().len(), bikes.len());
    let mut peaks = [0_f64; 13];
    let (mut steps, mut samples, mut wheelies, mut crashes) = (0, 0, 0, 0);
    for &model in &bikes {
        for (c, test) in cases.iter().enumerate() {
            let number = |x: &Value| x.as_f64().unwrap_or(0.);
            let road = Road {
                slope: [number(&test["slope"][0]), number(&test["slope"][1])],
                surface: number(&test["surface"]) as usize,
                post: serde_json::from_value(test["post"].clone()).unwrap(),
                ..Default::default()
            };
            let mut run = Run::new(model, road);
            if test["manual"] == true && model.setup.auto == 0. {
                run.bike.man = 1.;
            }
            let trace = &data["models"][&model.id]["scenarios"][c];
            let mut points = trace.as_array().unwrap().iter().peekable();
            for row in test["rows"].as_array().unwrap() {
                let v = |index: usize| number(&row[index]);
                let input = Controls {
                    gas: v(1),
                    steer: v(2),
                    brake: v(3),
                    body: v(4),
                    rear: v(5),
                    scrape: v(7),
                };
                if v(6) != 0. {
                    run.shift(model, v(6));
                }
                for _ in 0..row[0].as_u64().unwrap() {
                    steps += 1;
                    run.tick_version::<true>(model, input);
                    let b = &run.bike;
                    if b.wh > 0. {
                        wheelies += 1;
                    }
                    if b.crash > 0. {
                        crashes += 1;
                    }
                    let Some(point) = points.peek() else {
                        panic!("missing reference point")
                    };
                    if point[0] != run.ticks {
                        continue;
                    }
                    let check = points.next().unwrap();
                    samples += 1;
                    let actual = [
                        b.x,
                        b.y,
                        b.z,
                        run.speed(),
                        b.P,
                        b.lean,
                        b.yaw,
                        b.gear,
                        b.wh,
                        if b.crash > 0. { 1. } else { 0. },
                        b.rpm,
                        b.spin,
                        b.spinF,
                    ];
                    for (i, &value) in actual.iter().enumerate() {
                        let target = check[i + 1].as_f64().unwrap();
                        let err = (value - target).abs();
                        peaks[i] = peaks[i].max(err);
                        let tolerance = match i {
                            0..=3 => 0.00001,
                            7..=9 => 0.,
                            11..=12 => 0.0001,
                            _ => 0.000001,
                        };
                        let field = [
                            "x", "y", "z", "speed", "pitch", "lean", "yaw", "gear", "wheelie",
                            "crash", "rpm", "rear", "front",
                        ][i];
                        assert!(
                            err <= tolerance,
                            "{} {} @ {}  {field}: {value} vs {target} (delta {err})",
                            model.id,
                            test["id"],
                            run.ticks
                        );
                    }
                }
            }
            assert!(points.next().is_none());
        }
    }
    assert_eq!(steps, 167525);
    assert_eq!(samples, 6300);
    assert_eq!(wheelies, 25449);
    assert_eq!(crashes, 7910);
    println!(
        "{} configurations x {} replays, {steps} steps, {samples} comparisons",
        bikes.len(),
        cases.len()
    );
    println!(
        "Max errors  position {:.4e} m, speed {:.4e} m/s, pitch {:.4e} rad, lean {:.4e} rad",
        peaks[0].hypot(peaks[1]).hypot(peaks[2]),
        peaks[3],
        peaks[4],
        peaks[5]
    );
}

#[test]
fn live_scrape_and_rear_brake() {
    let garage = catalog::load();
    let mut count = 0;
    for model in garage
        .iter()
        .chain(garage.iter().filter_map(|m| m.sport.as_deref()))
    {
        let mut run = Run::new(model, Road::default());
        let mut input = Controls {
            gas: 1.,
            body: 1.,
            ..Default::default()
        };
        for _ in 0..156 {
            run.tick(model, input);
        }
        assert!(run.bike.wh > 0., "{} wheelie", model.id);
        input.body = 0.;
        input.scrape = 1.;
        for _ in 0..390 {
            run.tick(model, input);
            if run.bike.scr > 0. {
                break;
            }
        }
        assert!(
            run.bike.scr > 0. && run.bike.hitOm > 0. && run.bike.hitOm < 1.1,
            "{} touch",
            model.id
        );
        for _ in 0..84 {
            run.tick(model, input);
        }
        assert!(
            run.bike.crash == 0. && run.bike.press < 0.8,
            "{} correction window",
            model.id
        );
        input = Controls {
            rear: 1.,
            ..Default::default()
        };
        for _ in 0..270 {
            run.tick(model, input);
        }
        assert!(
            run.bike.crash == 0. && run.bike.scr == 0. && run.bike.P - run.bike.Ps < 0.15,
            "{} brake",
            model.id
        );
        count += 1;
    }
    assert_eq!(count, 18);
}
