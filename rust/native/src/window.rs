use crate::{
    Result,
    controls::{Action, Bench, Mode},
    draw::{Canvas, Viewport},
    graphics::{self, Graphics},
    panel::{self, Display},
};
use std::{
    fs::{self, File},
    io::Write,
    path::Path,
    sync::Arc,
    time::{Duration, Instant},
};
use tao::{
    dpi::{PhysicalPosition, PhysicalSize},
    event::{ElementState, Event, MouseButton, WindowEvent},
    event_loop::{ControlFlow, EventLoop},
    keyboard::KeyCode,
    window::{CursorIcon, Fullscreen, Icon, Window, WindowBuilder},
};
use wgpu::CurrentSurfaceTexture;
#[path = "../../desktop/src/icon.rs"]
mod icon;

struct Host {
    window: Arc<Window>,
    instance: wgpu::Instance,
    surface: wgpu::Surface<'static>,
    config: wgpu::SurfaceConfiguration,
    gpu: Graphics,
    api: String,
    draw: Canvas,
    bench: Bench,
    captured: bool,
    alt: bool,
    hover: Option<KeyCode>,
    cursor: Option<PhysicalPosition<f64>>,
    minimized: bool,
    last: Instant,
    retry: Option<Instant>,
    trace: Option<File>,
    started: Instant,
    frames: u64,
    last_report: Instant,
}
impl Host {
    fn new(window: Arc<Window>, trace: Option<File>, start: Instant) -> Result<Self> {
        let instance = graphics::instance();
        let surface = instance.create_surface(Arc::clone(&window))?;
        let (gpu, config) = pollster::block_on(Graphics::new(&instance, Some(&surface)))?;
        let api = format!("{:?}", gpu.info.backend).to_uppercase();
        let mut host = Self {
            surface,
            gpu,
            instance,
            api,
            config: config.ok_or("Kein Fensterformat")?,
            window,
            bench: Bench::new(),
            draw: Canvas::new(),
            captured: false,
            alt: false,
            hover: None,
            cursor: None,
            minimized: false,
            retry: None,
            last: Instant::now(),
            started: start,
            trace,
            frames: 0,
            last_report: Instant::now(),
        };
        host.resize(host.window.inner_size());
        Ok(host)
    }
    fn report(&mut self, reason: &str) {
        // Only --trace-window writes diagnostics. No paths, raw keys or user data.
        let Some(file) = &mut self.trace else {
            return;
        };
        let row = serde_json::json!({
            "event":reason,"backend":self.api,"ms":self.started.elapsed().as_secs_f64()*1000.,
            "frames":self.frames,"width":self.config.width,"height":self.config.height,
            "full":self.window.fullscreen().is_some(),"focused":self.bench.focused,
            "grabbed":self.captured,"lock":self.bench.shiftlock,"minimized":self.minimized,
            "mode":format!("{:?}",self.bench.mode),"ticks":self.bench.run.ticks,
            "gas":self.bench.input().gas,"kmh":self.bench.run.speed()*3.6,
            "gear":self.bench.run.bike.gear,"bike":self.bench.model().id,
        });
        let _ = writeln!(file, "{row}");
        self.last_report = Instant::now();
    }
    fn release(&mut self) {
        if self.captured {
            let _ = self.window.set_cursor_grab(false);
            self.window.set_cursor_visible(true);
            self.captured = false;
        }
    }
    fn capture(&mut self) {
        if self.bench.capture() && !self.minimized {
            if !self.captured {
                if self.window.set_cursor_grab(true).is_ok() {
                    self.captured = true;
                    self.window.set_cursor_visible(false);
                    self.hover = None;
                } else {
                    // A remote session or another window may own the pointer.
                    // Keep the keyboard usable and never hide an unlocked cursor.
                    self.bench.shiftlock = false;
                    self.bench.capture_error = true;
                }
            }
        } else {
            self.release();
        }
    }
    fn focus(&mut self, on: bool) {
        self.bench.focus(on);
        self.alt = false;
        self.last = Instant::now();
        self.capture();
        self.report("focus");
        self.window.request_redraw();
    }
    fn resize(&mut self, size: PhysicalSize<u32>) {
        self.minimized = size.width == 0 || size.height == 0 || self.window.is_minimized();
        if self.minimized {
            self.focus(false);
            return;
        }
        let max = self.gpu.device.limits().max_texture_dimension_2d;
        self.config.width = size.width.min(max);
        self.config.height = size.height.min(max);
        self.surface.configure(&self.gpu.device, &self.config);
        self.last = Instant::now();
        self.retry = None;
        self.update_hover();
        self.report("resize");
        self.window.request_redraw();
    }
    fn update_hover(&mut self) {
        let size = self.window.inner_size();
        let viewport = Viewport::new(size.width, size.height);
        let hit = self
            .cursor
            .filter(|_| !self.captured)
            .and_then(|p| panel::hit(&self.bench, viewport.pointer(p.x, p.y)));
        if hit != self.hover {
            self.hover = hit;
            self.window.set_cursor_icon(if hit.is_some() {
                CursorIcon::Hand
            } else {
                CursorIcon::Default
            });
            self.window.request_redraw();
        }
    }
    fn key(&mut self, key: KeyCode, pressed: bool, repeat: bool, alt: bool) -> bool {
        let mode = self.bench.mode;
        let action = self.bench.key(key, pressed, repeat, alt);
        if self.bench.mode != mode {
            self.last = Instant::now();
        }
        match action {
            Action::Exit => return true,
            Action::Fullscreen => {
                let on = self.window.fullscreen().is_none();
                self.window
                    .set_fullscreen(on.then_some(Fullscreen::Borderless(None)));
            }
            Action::None => {}
        }
        self.capture();
        self.update_hover();
        self.window.request_redraw();
        if !repeat {
            self.report("input");
        }
        false
    }
    fn event(&mut self, event: WindowEvent<'_>) -> bool {
        match event {
            WindowEvent::CloseRequested | WindowEvent::Destroyed => return true,
            WindowEvent::Resized(size) => self.resize(size),
            WindowEvent::ScaleFactorChanged { new_inner_size, .. } => self.resize(*new_inner_size),
            WindowEvent::Focused(on) => self.focus(on),
            WindowEvent::ModifiersChanged(mods) => self.alt = mods.alt_key(),
            WindowEvent::KeyboardInput {
                event,
                is_synthetic: false,
                ..
            } => {
                return self.key(
                    event.physical_key,
                    event.state == ElementState::Pressed,
                    event.repeat,
                    self.alt,
                );
            }
            WindowEvent::CursorMoved { position, .. } => {
                self.cursor = Some(position);
                self.update_hover();
            }
            WindowEvent::CursorLeft { .. } => {
                self.cursor = None;
                self.update_hover();
            }
            WindowEvent::MouseInput {
                button: MouseButton::Left,
                state: ElementState::Pressed,
                ..
            } if !self.captured => {
                self.update_hover();
                if let Some(key) = self.hover {
                    self.key(key, true, false, false);
                    self.key(key, false, false, false);
                }
            }
            _ => {}
        }
        false
    }
    fn frame(&mut self) -> Result<()> {
        if self.minimized {
            return Ok(());
        }
        self.retry = None;
        let now = Instant::now();
        let dt = now.duration_since(self.last).as_secs_f64();
        self.last = now;
        self.bench.advance(dt);
        self.capture();
        let (frame, needs_resize) = match self.surface.get_current_texture() {
            CurrentSurfaceTexture::Success(frame) => (frame, false),
            CurrentSurfaceTexture::Suboptimal(frame) => (frame, true),
            CurrentSurfaceTexture::Outdated => {
                self.resize(self.window.inner_size());
                return Ok(());
            }
            CurrentSurfaceTexture::Lost => {
                self.surface = self.instance.create_surface(Arc::clone(&self.window))?;
                self.resize(self.window.inner_size());
                return Ok(());
            }
            CurrentSurfaceTexture::Occluded | CurrentSurfaceTexture::Timeout => {
                self.retry = Some(now + Duration::from_millis(100));
                return Ok(());
            }
            CurrentSurfaceTexture::Validation => {
                return Err("Ausgabe auf das Fenster fehlgeschlagen".into());
            }
        };
        self.draw.start(self.config.width, self.config.height);
        let ui = Display {
            backend: &self.api,
            full: self.window.fullscreen().is_some(),
            captured: self.captured,
            hover: self.hover,
        };
        panel::paint(&mut self.draw, &self.bench, &ui);
        self.gpu.render(&frame.texture, &self.draw.vertices);
        self.gpu.queue.present(frame);
        self.frames += 1;
        if self.frames == 1 || self.last_report.elapsed() > Duration::from_millis(500) {
            self.report("frame");
        }
        if needs_resize {
            self.resize(self.window.inner_size());
        }
        Ok(())
    }
}
impl Drop for Host {
    fn drop(&mut self) {
        self.release();
    }
}

pub fn open(start: Instant, path: &Path, diagnostics: bool) -> Result<()> {
    let trace = if diagnostics {
        fs::create_dir_all(path)?;
        Some(File::create(path.join("window.jsonl"))?)
    } else {
        None
    };
    let event_loop = EventLoop::new();
    let monitor = event_loop.primary_monitor();
    let area = monitor
        .as_ref()
        .map(|m| m.size())
        .unwrap_or(PhysicalSize::new(1600, 900));
    let scale = (area.width as f64 / 1600.)
        .min(area.height as f64 / 930.)
        .clamp(0.65, 1.5);
    let initial = PhysicalSize::new((1280. * scale) as u32, (720. * scale) as u32);
    let mut builder = WindowBuilder::new()
        .with_title("Alm Hazer  ·  Fahrprüfstand  ·  Phase 1")
        .with_window_icon(Some(Icon::from_rgba(icon::pixels(), 64, 64)?))
        .with_inner_size(initial)
        .with_min_inner_size(PhysicalSize::new(832, 468))
        .with_visible(false);
    if let Some(m) = monitor {
        let pos = m.position();
        builder = builder.with_position(PhysicalPosition::new(
            pos.x + (area.width as i32 - initial.width as i32) / 2,
            pos.y + ((area.height as i32 - initial.height as i32) / 2 - 36).max(0),
        ));
    }
    let window = Arc::new(builder.build(&event_loop)?);
    let mut host = Host::new(Arc::clone(&window), trace, start)?;
    window.set_visible(true);
    host.focus(window.is_focused());
    let path = path.to_owned();
    event_loop.run(move |event, _, flow| {
        *flow = ControlFlow::Wait;
        match event {
            Event::WindowEvent { event, .. } => {
                if host.event(event) {
                    host.release();
                    host.report("closed");
                    *flow = ControlFlow::Exit;
                    return;
                }
            }
            Event::MainEventsCleared => {
                if host.retry.is_some_and(|t| t <= Instant::now()) {
                    host.retry = None;
                    window.request_redraw();
                }
                if !host.minimized && host.bench.mode == Mode::Running && host.retry.is_none() {
                    window.request_redraw();
                }
            }
            Event::RedrawRequested(_) => {
                if let Err(e) = host.frame() {
                    host.release();
                    crate::startup_error(&path, &e.to_string(), !diagnostics);
                }
            }
            Event::LoopDestroyed => host.release(),
            _ => {}
        }
        // Sleep on the OS event queue while stationary. During a run the
        // swapchain's presentation mode paces redraws at the monitor rate.
        if let Some(at) = host.retry {
            *flow = ControlFlow::WaitUntil(at);
        } else if host.bench.mode == Mode::Running && !host.minimized {
            *flow = ControlFlow::Poll;
        }
    })
}
