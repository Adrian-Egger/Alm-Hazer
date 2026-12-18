use serde_json::Value;
use std::os::windows::ffi::OsStrExt;
use std::{fs, io, path::Path};
use windows_sys::Win32::Storage::FileSystem::{
    MOVEFILE_REPLACE_EXISTING, MOVEFILE_WRITE_THROUGH, MoveFileExW,
};

pub fn valid(text: &str) -> bool {
    if text.len() > 2_000_000 {
        return false;
    }
    let Ok(item) = serde_json::from_str::<Value>(text) else {
        return false;
    };
    item["bike"].is_string()
        && item["coins"].is_number()
        && item["rec"].is_object()
        && item["done"].is_array()
        && item["bells"].is_array()
        && item["fit"].is_object()
        && item["paint"].is_object()
        && item["own"].is_object()
}
pub fn read(dir: &Path) -> Option<String> {
    ["profile.json", "profile.bak"]
        .iter()
        .find_map(|file| fs::read_to_string(dir.join(file)).ok().filter(|s| valid(s)))
}
pub fn write(dir: &Path, data: &str) -> io::Result<()> {
    if !valid(data) {
        return Err(io::Error::other("Ungültiger Spielstand"));
    }
    let dest = dir.join("profile.json");
    let tmp = dir.join("profile.new");
    if let Ok(old) = fs::read_to_string(&dest) {
        if old == data {
            return Ok(());
        }
        if valid(&old) {
            fs::write(dir.join("profile.bak"), old)?;
        }
    }
    fs::write(&tmp, data)?;
    fn wide(p: &Path) -> Vec<u16> {
        p.as_os_str().encode_wide().chain([0]).collect()
    }
    let ok = unsafe {
        MoveFileExW(
            wide(&tmp).as_ptr(),
            wide(&dest).as_ptr(),
            MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH,
        )
    };
    if ok == 0 {
        return Err(io::Error::last_os_error());
    }
    Ok(())
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn recover() {
        let p = std::env::temp_dir().join(format!("ah-test-{}", std::process::id()));
        fs::create_dir_all(&p).unwrap();
        let s = r#"{"bike":"rr555","coins":500,"rec":{},"done":[],"bells":[],"fit":{},"paint":{},"own":{}}"#;
        write(&p, s).unwrap();
        assert!(write(&p, "null").is_err());
        write(&p, &s.replace("500", "700")).unwrap();
        assert_eq!(read(&p).unwrap(), s.replace("500", "700"));
        fs::write(p.join("profile.json"), "{").unwrap();
        assert_eq!(read(&p).unwrap(), s);
        for n in ["profile.json", "profile.bak"] {
            fs::remove_file(p.join(n)).unwrap();
        }
        fs::remove_dir(p).unwrap();
    }
}
