use crate::error::ColonyResult;
use tauri::AppHandle;

#[tauri::command]
pub fn ping() -> &'static str {
    "pong"
}

#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppInfo {
    pub product_name: String,
    pub version: String,
    pub tauri_version: String,
    pub rust_version: String,
}

#[tauri::command]
pub fn app_info(app: AppHandle) -> ColonyResult<AppInfo> {
    let package_info = app.package_info();
    let product_name = package_info.name.clone();
    let version = package_info.version.to_string();
    let tauri_version = tauri::VERSION.to_string();
    let rust_version = std::process::Command::new("rustc")
        .arg("--version")
        .output()
        .ok()
        .and_then(|output| String::from_utf8(output.stdout).ok())
        .map(|version| version.trim().to_string())
        .unwrap_or_else(|| "unknown".to_string());

    Ok(AppInfo {
        product_name,
        version,
        tauri_version,
        rust_version,
    })
}
