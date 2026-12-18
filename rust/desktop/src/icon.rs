// The same mountain monogram as the garage.
pub fn pixels() -> Vec<u8> {
    let shapes: &[&[(i32, i32)]] = &[
        &[
            (0, 35),
            (33, 2),
            (43, 2),
            (32, 35),
            (20, 35),
            (26, 20),
            (12, 35),
        ],
        &[
            (36, 35),
            (47, 2),
            (57, 2),
            (68, 35),
            (55, 35),
            (51, 19),
            (46, 35),
        ],
    ];
    let mut out = Vec::with_capacity(64 * 64 * 4);
    for j in 0..64 {
        for i in 0..64 {
            let x = (i - 2) * 68;
            let y = (j - 15) * 68;
            let lit = shapes.iter().any(|poly| {
                let mut inside = false;
                for (k, &(a, b)) in poly.iter().enumerate() {
                    let (c, d) = poly[(k + 1) % poly.len()];
                    if (b * 60 > y) != (d * 60 > y) && x < a * 60 + (c - a) * (y - b * 60) / (d - b)
                    {
                        inside = !inside;
                    }
                }
                inside
            });
            out.extend(if lit {
                [218, 255, 55, 255]
            } else {
                [9, 15, 24, 255]
            });
        }
    }
    out
}
