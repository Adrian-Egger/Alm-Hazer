#![windows_subsystem = "windows"]
mod catalog;
mod draw;
mod graphics;
mod panel;
type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;
mod controls;
#[cfg(test)]
mod replay;
mod run;
mod verify;
mod window;

use std::{env, fs, path::PathBuf, time::Instant};
fn main() {
    let start = Instant::now();
    let mut args = env::args_os().skip(1);
    let command = args.next();
    let verify = command.as_deref() == Some(std::ffi::OsStr::new("--verify"));
    let trace = command.as_deref() == Some(std::ffi::OsStr::new("--trace-window"));
    let path = args
        .next()
        .filter(|_| verify || trace)
        .map(PathBuf::from)
        .unwrap_or_else(|| {
            env::var_os("LOCALAPPDATA")
                .map(PathBuf::from)
                .unwrap_or_else(env::temp_dir)
                .join("AlmHazer/Diagnostics/wgpu")
        });
    let result = if verify {
        verify::check(&path, start)
    } else {
        window::open(start, &path, trace)
    };
    if let Err(e) = result {
        startup_error(&path, &e.to_string(), !verify && !trace);
    }
}
fn startup_error(path: &std::path::Path, reason: &str, show: bool) -> ! {
    let _ = fs::create_dir_all(path);
    let message = format!(
        "Alm Hazer konnte nicht starten.\n{reason}\n\nBitte prüfe den Grafiktreiber und die Unterstützung für DirectX 12 oder Vulkan."
    );
    let _ = fs::write(path.join("Fehler.txt"), &message);
    if show {
        let wide = message.encode_utf16().chain([0]).collect::<Vec<_>>();
        unsafe {
            windows_sys::Win32::UI::WindowsAndMessaging::MessageBoxW(
                std::ptr::null_mut(),
                wide.as_ptr(),
                windows_sys::core::w!("Alm Hazer"),
                16,
            );
        }
    }
    std::process::exit(1)
}
