//! Render into a real GPU texture, read back its pixels and write PNGs.
//! No save file, desktop capture, injected input or browser is involved.
use crate::{
    Result,
    controls::Bench,
    draw::Canvas,
    graphics::{self, Graphics},
    panel::{self, Display},
};
use serde_json::json;
use std::{
    fs::{self, File},
    io::BufWriter,
    path::Path,
    sync::mpsc,
    time::Instant,
};
use tao::keyboard::KeyCode::*;
use wgpu as gpu;

fn target(g: &Graphics, w: u32, h: u32) -> gpu::Texture {
    g.device.create_texture(&gpu::TextureDescriptor {
        label: Some("Messung"),
        size: gpu::Extent3d {
            width: w,
            height: h,
            depth_or_array_layers: 1,
        },
        mip_level_count: 1,
        sample_count: 1,
        dimension: gpu::TextureDimension::D2,
        format: g.format,
        usage: gpu::TextureUsages::RENDER_ATTACHMENT | gpu::TextureUsages::COPY_SRC,
        view_formats: &[],
        texture_binding_view_dimension: None,
    })
}
fn readback(g: &Graphics, t: &gpu::Texture, dest: &Path) -> Result<()> {
    let size = t.size();
    let w = size.width;
    let h = size.height;
    let stride = (w * 4).next_multiple_of(gpu::COPY_BYTES_PER_ROW_ALIGNMENT);
    let bytes = g.device.create_buffer(&gpu::BufferDescriptor {
        label: Some("Screenshot"),
        size: stride as u64 * h as u64,
        usage: gpu::BufferUsages::MAP_READ | gpu::BufferUsages::COPY_DST,
        mapped_at_creation: false,
    });
    let mut enc = g.device.create_command_encoder(&Default::default());
    enc.copy_texture_to_buffer(
        t.as_image_copy(),
        gpu::TexelCopyBufferInfo {
            buffer: &bytes,
            layout: gpu::TexelCopyBufferLayout {
                offset: 0,
                bytes_per_row: Some(stride),
                rows_per_image: None,
            },
        },
        size,
    );
    g.queue.submit([enc.finish()]);
    let (a, b) = mpsc::channel();
    bytes.slice(..).map_async(gpu::MapMode::Read, move |r| {
        let _ = a.send(r);
    });
    g.wait()?;
    b.recv()??;
    let data = bytes.slice(..).get_mapped_range()?;
    let mut rgba = Vec::with_capacity((w * h * 4) as usize);
    for line in data.chunks_exact(stride as usize) {
        rgba.extend_from_slice(&line[..(w * 4) as usize]);
    }
    drop(data);
    bytes.unmap();
    if rgba
        .as_chunks::<4>()
        .0
        .iter()
        .filter(|p| p[0] > 178 && p[1] > 178)
        .count()
        < ((w * h) / 200) as usize
    {
        return Err("Kein auswertbares Bild gerendert".into());
    }
    let file = BufWriter::new(File::create(dest)?);
    let mut png = png::Encoder::new(file, w, h);
    png.set_color(png::ColorType::Rgba);
    png.set_depth(png::BitDepth::Eight);
    png.set_compression(png::Compression::Fast);
    png.write_header()?.write_image_data(&rgba)?;
    Ok(())
}

pub fn check(out: &Path, start: Instant) -> Result<()> {
    fs::create_dir_all(out)?;
    let instance = graphics::instance();
    let (mut g, _) = pollster::block_on(Graphics::new(&instance, None))?;
    let api = format!("{:?}", g.info.backend).to_uppercase();
    let mut bench = Bench::new();
    let mut canvas = Canvas::new();
    bench.focus(true);
    let scene = |g: &mut Graphics, d: &mut Canvas, b: &Bench, t: &gpu::Texture| {
        d.start(t.width(), t.height());
        panel::paint(
            d,
            b,
            &Display {
                backend: &api,
                full: false,
                captured: false,
                hover: None,
            },
        );
        g.render(t, &d.vertices);
    };
    let hd = target(&g, 1280, 720);
    let full = target(&g, 1920, 1080);
    scene(&mut g, &mut canvas, &bench, &full);
    g.wait()?;
    let startup_ms = start.elapsed().as_secs_f64() * 1000.;
    readback(&g, &full, &out.join("Start.png"))?;
    let mut tested = Vec::new();
    for _ in 0..bench.models.len() {
        let kits = if bench.model().sport.is_some() { 2 } else { 1 };
        for version in 0..kits {
            if version == 1 {
                bench.toggle_kit();
            }
            bench.key(KeyW, true, false, false);
            for _ in 0..125 {
                bench.advance(1. / 60.);
            }
            bench.key(KeyW, false, false, false);
            if bench.run.ticks != 250 || bench.run.speed() < 1. || bench.run.bike.crash > 0. {
                return Err(format!("Fahrprobe abgebrochen bei {}", bench.model().id).into());
            }
            scene(&mut g, &mut canvas, &bench, &hd);
            readback(&g, &hd, &out.join(format!("{}.png", bench.model().id)))?;
            tested.push(
                json!({"id":bench.model().id,"kmh":bench.run.speed()*3.6,"steps":bench.run.ticks}),
            );
        }
        bench.select(1);
    }
    bench.key(KeyW, true, false, false);
    bench.key(ShiftLeft, true, false, false);
    for _ in 0..180 {
        bench.advance(1. / 60.);
        if bench.run.bike.P - bench.run.bike.Ps > 0.72 {
            break;
        }
    }
    if bench.run.bike.wh == 0. {
        return Err("Vorderrad hebt nicht ab".into());
    }
    for _ in 0..45 {
        let angle = bench.run.bike.P - bench.run.bike.Ps;
        bench.key(KeyW, angle < 0.76 || bench.run.speed() < 6., false, false);
        bench.key(
            Space,
            angle > 0.85 && bench.run.bike.om > -0.23,
            false,
            false,
        );
        for _ in 0..6 {
            bench.advance(1. / 60.);
        }
    }
    if bench.run.bike.wh == 0. || bench.run.bike.crash != 0. {
        return Err("Wheelie nicht gehalten".into());
    }
    let uhd = target(&g, 3840, 2160);
    scene(&mut g, &mut canvas, &bench, &uhd);
    readback(&g, &uhd, &out.join("Wheelie-4K.png"))?;
    scene(&mut g, &mut canvas, &bench, &full);
    readback(&g, &full, &out.join("Wheelie.png"))?;
    let distance = bench.run.wheelie;
    bench.focus(false);
    let ticks = bench.run.ticks;
    bench.advance(10.);
    bench.focus(true);
    bench.advance(10.);
    if bench.run.ticks != ticks || bench.capture() {
        return Err("Pause fehlgeschlagen".into());
    }
    scene(&mut g, &mut canvas, &bench, &hd);
    readback(&g, &hd, &out.join("Pause.png"))?;
    // Measure complete GPU work, not the rate of enqueuing commands.
    bench.reset();
    bench.key(KeyW, true, false, false);
    let mut times = Vec::new();
    for i in 0..260 {
        let timer = Instant::now();
        bench.advance(1. / 60.);
        scene(&mut g, &mut canvas, &bench, &full);
        g.wait()?;
        if i >= 20 {
            times.push(timer.elapsed().as_secs_f64() * 1000.);
        }
    }
    times.sort_by(f64::total_cmp);
    let result = json!({
        "gpu":g.info.name,"backend":api,"first_frame_ms":startup_ms,
        "width":full.width(),"height":full.height(),"frames":times.len(),
        "average_ms":times.iter().sum::<f64>()/times.len() as f64,
        "p95_ms":times[227],"p99_ms":times[237],"max_ms":times[239],
        "wheelie_metres":distance,"pause":true,"bikes":bench.models.len(),"drives":tested
    });
    fs::write(
        out.join("report.json"),
        serde_json::to_string_pretty(&result)?,
    )?;
    Ok(())
}
