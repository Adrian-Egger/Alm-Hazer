use std::{env, fs, path::PathBuf};
fn main() {
    println!("cargo:rerun-if-changed=build.rs");
    println!("cargo:rerun-if-changed=../desktop/src/icon.rs");
    if env::var("CARGO_CFG_TARGET_OS").as_deref() != Ok("windows") {
        return;
    }
    let path = PathBuf::from(env::var_os("OUT_DIR").unwrap()).join("alm.ico");
    let mut ico = vec![0, 0, 1, 0, 1, 0, 64, 64, 0, 0, 1, 0, 32, 0];
    let size: u32 = 40 + 64 * 64 * 4 + 64 * 8;
    ico.extend(size.to_le_bytes());
    ico.extend(22u32.to_le_bytes());
    for n in [40u32, 64, 128, 0x200001, 0, 64 * 64 * 4, 0, 0, 0, 0] {
        ico.extend(n.to_le_bytes());
    }
    let data = icon::pixels();
    for row in data.as_chunks::<256>().0.iter().rev() {
        for p in row.as_chunks::<4>().0 {
            ico.extend([p[2], p[1], p[0], p[3]]);
        }
    }
    ico.resize(22 + size as usize, 0);
    fs::write(&path, ico).unwrap();
    let mut res = winres::WindowsResource::new();
    res.set_icon(path.to_str().unwrap())
        .set("ProductName", "Alm Hazer")
        .set("FileDescription", "Alm Hazer - Fahrtest")
        .set("OriginalFilename", "AlmHazer-Phase1.exe");
    res.compile().expect("Windows resource compiler");
    if env::var("CARGO_CFG_TARGET_ENV").as_deref() == Ok("gnu") {
        println!(
            "cargo:rustc-link-arg={}",
            path.with_file_name("resource.o").display()
        );
        println!("cargo:rustc-link-arg=-Wl,--no-gc-sections");
    }
}
#[path = "../desktop/src/icon.rs"]
mod icon;
