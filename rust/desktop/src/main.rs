#![windows_subsystem = "windows"]
mod icon;
mod save;
use std::{
    borrow::Cow,
    env, fs,
    path::PathBuf,
    time::{Duration, Instant},
};
use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoopBuilder},
    window::{Fullscreen, Icon, WindowBuilder},
};
use wry::{
    NewWindowResponse, WebContext, WebViewBuilder, WebViewBuilderExtWindows,
    http::{Request, Response},
};
const HOME: &str = "alm://localhost/";
type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;

fn resource(request: Request<Vec<u8>>) -> Response<Cow<'static, [u8]>> {
    let (mime, bytes): (&str, &'static [u8]) = match request.uri().path() {
        "/" | "/index.html" => (
            "text/html; charset=utf-8",
            include_bytes!("../../build/index.html"),
        ),
        "/desktop.js" => (
            "text/javascript; charset=utf-8",
            include_bytes!("../../desktop.js"),
        ),
        "/daten.js" => ("text/javascript", include_bytes!("../../../daten.js")),
        "/game.js" => (
            "text/javascript; charset=utf-8",
            include_bytes!("../../build/game.js"),
        ),
        _ => {
            return Response::builder()
                .status(404)
                .body(Cow::Borrowed(&[][..]))
                .unwrap();
        }
    };
    Response::builder().header("Content-Type",mime).header("Cache-Control","no-store")
 .header("Content-Security-Policy","default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' blob: data:; connect-src 'self' blob: data:; media-src 'self' blob: data:; worker-src 'self' blob:; frame-src 'none'; object-src 'none'; base-uri 'none'")
 .body(Cow::Borrowed(bytes)).unwrap()
}
fn data_dir(check: bool) -> PathBuf {
    let dir = env::var_os("LOCALAPPDATA")
        .map(PathBuf::from)
        .unwrap_or_else(env::temp_dir)
        .join("AlmHazer");
    if check { dir.join("Diagnostics") } else { dir }
}
fn main() {
    let restore = env::args().any(|a| a == "--verify-save");
    let check = restore || env::args().any(|a| a == "--verify");
    let dir = data_dir(check);
    if let Err(e) = run(dir.clone(), check, restore) {
        let msg = format!(
            "Alm Hazer konnte nicht starten.\n{}\n\nBitte Microsoft Edge WebView2 Runtime und die Dateien im Spielordner prüfen.",
            e
        );
        let _ = fs::write(dir.join("startup-error.txt"), &msg);
        if !check {
            let wide = msg.encode_utf16().chain([0]).collect::<Vec<_>>();
            unsafe {
                windows_sys::Win32::UI::WindowsAndMessaging::MessageBoxW(
                    std::ptr::null_mut(),
                    wide.as_ptr(),
                    windows_sys::core::w!("Alm Hazer"),
                    16,
                );
            }
        }
        std::process::exit(1);
    }
}
fn run(dir: PathBuf, check: bool, restore: bool) -> Result<()> {
    fs::create_dir_all(&dir)?;
    let log = dir.join("verify.txt");
    if check {
        fs::write(&log, "Initialisierung")?;
    }
    let event_loop = EventLoopBuilder::<String>::with_user_event().build();
    let proxy = event_loop.create_proxy();
    let fullscreen = !check && dir.join("fullscreen").is_file();
    let window = WindowBuilder::new()
        .with_title("Alm Hazer  ·  Supermoto")
        .with_window_icon(Some(Icon::from_rgba(icon::pixels(), 64, 64)?))
        .with_inner_size(LogicalSize::new(1280., 800.))
        .with_min_inner_size(LogicalSize::new(820., 520.))
        .with_visible(!check)
        .with_fullscreen(fullscreen.then_some(Fullscreen::Borderless(None)))
        .build(&event_loop)?;
    let mut ctx = WebContext::new(Some(dir.join("WebView")));
    let profile = if check && !restore {
        None
    } else {
        save::read(&dir)
    };
    let mut init = format!(
        "window.almDesktop={{profile:{},check:{},restore:{restore},full:{}}};",
        serde_json::to_string(&profile)?,
        check,
        fullscreen
    );
    if restore {
        init.push_str(include_str!("../../check-garage.js"));
    }
    let view = WebViewBuilder::new_with_web_context(&mut ctx)
        .with_autoplay(true)
        .with_default_context_menus(false)
        .with_browser_accelerator_keys(false)
        .with_devtools(false)
        .with_https_scheme(true)
        .with_custom_protocol("alm".into(), |_, req| resource(req))
        .with_initialization_script(init)
        .with_navigation_handler(|s| {
            matches!(s.as_str(), HOME | "https://alm.localhost/" | "about:blank")
        })
        .with_new_window_req_handler(|_, _| NewWindowResponse::Deny)
        .with_ipc_handler(move |req| {
            let _ = proxy.send_event(req.into_body());
        })
        .with_url(HOME)
        .build(&window)?;
    let deadline = Instant::now() + Duration::from_secs(95);
    let mut pending: Option<String> = None;
    let mut next_save = Instant::now();
    let mut closing = false;
    event_loop.run(move |event, _, flow| {
        let mut exit = false;
        match event {
            Event::WindowEvent {
                event: WindowEvent::CloseRequested,
                ..
            } => exit = true,
            Event::UserEvent(msg) => match msg.as_str() {
                "quit" => exit = true,
                "full" if !check => {
                    let on = window.fullscreen().is_none();
                    window.set_fullscreen(on.then_some(Fullscreen::Borderless(None)));
                    if on {
                        let _ = fs::write(dir.join("fullscreen"), "1");
                    } else {
                        let _ = fs::remove_file(dir.join("fullscreen"));
                    }
                    let _ = view.evaluate_script(&format!("window.setAlmFull({on})"));
                }
                s if s.starts_with("save:") && !restore => {
                    pending = Some(s[5..].to_string());
                }
                s if s.starts_with("verify:") && check => {
                    let _ = fs::write(&log, &s[7..]);
                    if s.starts_with("verify:OK") || s.starts_with("verify:ERROR") {
                        exit = true;
                    }
                }
                s if s.starts_with("error:") => {
                    let _ = fs::write(dir.join("runtime-error.txt"), s);
                    if check {
                        let _ = fs::write(&log, s);
                        exit = true;
                    }
                }
                _ => {}
            },
            _ => {}
        }
        if check && Instant::now() > deadline {
            exit = true;
        }
        if pending.is_some() && (exit || Instant::now() >= next_save) {
            if let Err(e) = save::write(&dir, &pending.take().unwrap()) {
                if check {
                    let _ = fs::write(&log, format!("ERROR save: {e}"));
                    exit = true;
                }
                let _ = fs::write(dir.join("save-error.txt"), e.to_string());
                let _ = view.evaluate_script("window.almSaveError()");
            }
            next_save = Instant::now() + Duration::from_millis(450);
        }
        closing |= exit;
        *flow = if closing {
            ControlFlow::Exit
        } else if check {
            ControlFlow::WaitUntil(deadline)
        } else if pending.is_some() {
            ControlFlow::WaitUntil(next_save)
        } else {
            ControlFlow::Wait
        };
    });
}
