//! Logical coordinates for a single wgpu batch. The font and the bike plates
//! are embedded atlases. Their origins are also used by the mouse hit tests.
use serde_json::Value;

pub type Vertex = [f32; 9];
pub type Point = [f32; 2];
pub type Box2 = [f32; 4];
pub type Color = [f32; 4];
pub const W: f32 = 1440.;
pub const H: f32 = 810.;
pub const BOLD: usize = 0;
pub const ITALIC: usize = 1;
pub const WHITE: Color = rgb(0xf6f9fc);
pub const LIME: Color = rgb(0xe0ff32);
pub const INK: Color = rgb(0x080f16);
pub const GRAY: Color = rgb(0xa6b7c8);
pub const fn rgb(hex: u32) -> Color {
    [
        ((hex >> 16) & 255) as f32 / 255.,
        ((hex >> 8) & 255) as f32 / 255.,
        (hex & 255) as f32 / 255.,
        1.,
    ]
}
pub fn fade(mut c: Color, alpha: f32) -> Color {
    c[3] *= alpha;
    c
}
pub fn contains([x, y, w, h]: Box2, [a, b]: Point) -> bool {
    a >= x && a <= x + w && b >= y && b <= y + h
}

#[derive(Clone, Copy)]
pub struct Viewport {
    scale: f32,
    origin: Point,
    size: Point,
}
impl Viewport {
    pub fn new(width: u32, height: u32) -> Self {
        let (w, h) = (width.max(1) as f32, height.max(1) as f32);
        let s = (w / W).min(h / H);
        Self {
            scale: s,
            origin: [(w - s * W) * 0.5, (h - s * H) * 0.5],
            size: [w, h],
        }
    }
    pub fn pointer(&self, x: f64, y: f64) -> Point {
        [
            (x as f32 - self.origin[0]) / self.scale,
            (y as f32 - self.origin[1]) / self.scale,
        ]
    }
    fn clip(&self, [x, y]: Point) -> Point {
        [
            (x * self.scale + self.origin[0]) * 2. / self.size[0] - 1.,
            1. - (y * self.scale + self.origin[1]) * 2. / self.size[1],
        ]
    }
}

pub struct Canvas {
    pub vertices: Vec<Vertex>,
    pub viewport: Viewport,
    glyphs: Vec<char>,
    widths: [Vec<f32>; 2],
}
impl Canvas {
    pub fn new() -> Self {
        let layout: Value = serde_json::from_str(include_str!("../assets/layout.json")).unwrap();
        Self {
            viewport: Viewport::new(W as u32, H as u32),
            vertices: Vec::with_capacity(8500),
            glyphs: layout["glyphs"].as_str().unwrap().chars().collect(),
            widths: serde_json::from_value(layout["widths"].clone()).unwrap(),
        }
    }
    pub fn start(&mut self, width: u32, height: u32) {
        self.vertices.clear();
        self.viewport = Viewport::new(width, height);
    }
    pub fn quad(&mut self, points: [Point; 4], c: Color) {
        self.textured(points, [0., 0., 1., 1.], c, 0.);
    }
    fn textured(&mut self, points: [Point; 4], [u, v, w, h]: Box2, c: Color, kind: f32) {
        let xy = points.map(|p| self.viewport.clip(p));
        let uv = [[u, v], [u + w, v], [u + w, v + h], [u, v + h]];
        for i in [0, 1, 2, 2, 3, 0] {
            let [x, y] = xy[i];
            self.vertices
                .push([x, y, uv[i][0], uv[i][1], c[0], c[1], c[2], c[3], kind]);
        }
    }
    fn sprite(&mut self, [x, y, w, h]: Box2, src: Box2, c: Color, kind: f32) {
        self.textured(
            [[x, y], [x + w, y], [x + w, y + h], [x, y + h]],
            src,
            c,
            kind,
        );
    }
    pub fn rect(&mut self, b: Box2, c: Color) {
        self.sprite(b, [0., 0., 1., 1.], c, 0.);
    }
    pub fn glow(&mut self, b: Box2, c: Color) {
        self.sprite(b, [0., 0., 1., 1.], c, 3.);
    }
    pub fn disc(&mut self, [x, y]: Point, r: f32, c: Color) {
        self.sprite([x - r, y - r, 2. * r, 2. * r], [0., 0., 1., 1.], c, 4.);
    }
    pub fn slash(&mut self, [x, y, w, h]: Box2, d: f32, c: Color) {
        self.quad([[x + d, y], [x + w + d, y], [x + w, y + h], [x, y + h]], c);
    }
    pub fn line(&mut self, [x, y]: Point, [u, v]: Point, thickness: f32, c: Color) {
        let len = (u - x).hypot(v - y);
        if len <= 0.0001 {
            return;
        }
        let s = thickness * 0.5 / len;
        let (dx, dy) = ((v - y) * s, (x - u) * s);
        self.quad(
            [
                [x + dx, y + dy],
                [u + dx, v + dy],
                [u - dx, v - dy],
                [x - dx, y - dy],
            ],
            c,
        );
    }
    pub fn bike(&mut self, plate: usize, dest: Box2) {
        // Half texel insets avoid bleeding between neighbouring bikes.
        let (cols, rows) = (4., 5.);
        let tx = 0.5 / (1024. * cols);
        let ty = 0.5 / (640. * rows);
        let uv = [
            (plate % 4) as f32 / cols + tx,
            (plate / 4) as f32 / rows + ty,
            1. / cols - 2. * tx,
            1. / rows - 2. * ty,
        ];
        self.sprite(dest, uv, [1.; 4], 1.);
    }
    fn glyph(&self, ch: char) -> usize {
        if ch.is_ascii_graphic() || ch == ' ' {
            return ch as usize - 32;
        }
        self.glyphs
            .iter()
            .position(|&c| c == ch)
            .unwrap_or('?' as usize - 32)
    }
    pub fn width(&self, label: &str, size: f32, style: usize) -> f32 {
        label
            .chars()
            .map(|ch| self.widths[style][self.glyph(ch)])
            .sum::<f32>()
            * size
            / 100.
    }
    pub fn text(&mut self, [mut x, y]: Point, label: &str, size: f32, style: usize, c: Color) {
        let r = size / 100.;
        for ch in label.chars() {
            let i = self.glyph(ch);
            if ch != ' ' {
                let [u, v] = [(i % 16) as f32 / 16., (i / 16 + style * 8) as f32 / 16.];
                self.sprite(
                    [x - 16. * r, y - 93. * r, 128. * r, 128. * r],
                    [u, v, 1. / 16., 1. / 16.],
                    c,
                    2.,
                );
            }
            x += self.widths[style][i] * r;
        }
    }
    pub fn center(&mut self, [x, y]: Point, label: &str, size: f32, style: usize, c: Color) {
        self.text(
            [x - self.width(label, size, style) * 0.5, y],
            label,
            size,
            style,
            c,
        );
    }
    pub fn right(&mut self, [x, y]: Point, label: &str, size: f32, style: usize, c: Color) {
        self.text(
            [x - self.width(label, size, style), y],
            label,
            size,
            style,
            c,
        );
    }
}

#[cfg(test)]
mod tests {
    #[test]
    fn cursor_matches_rendered_controls() {
        for (w, h) in [
            (1280, 720),
            (1366, 768),
            (3840, 2160),
            (980, 750),
            (1920, 730),
        ] {
            let v = super::Viewport::new(w, h);
            for p in [[0., 0.], [985., 560.], [1440., 810.]] {
                let [x, y] = v.clip(p);
                let [u, t] = v.pointer(
                    (x + 1.) as f64 * 0.5 * w as f64,
                    (1. - y) as f64 * 0.5 * h as f64,
                );
                assert!((u - p[0]).abs() < 0.001 && (t - p[1]).abs() < 0.001);
            }
        }
    }
}
