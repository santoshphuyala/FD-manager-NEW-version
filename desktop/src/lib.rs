/// Minimal Tauri host for the single-file FD Manager app.
///
/// The HTML already declares a hash-based Content Security Policy, so the
/// Tauri configuration does not inject a second, conflicting CSP. No shell,
/// general filesystem, HTTP or updater plugin is enabled: the app is offline by
/// design, `offline_guard` cancels navigation away from the bundled local
/// origin, and the desktop-only `backup` module writes strictly validated
/// auto-backup files into a single user-picked folder persisted in
/// `app_config_dir()`.
#[cfg(not(any(target_os = "android", target_os = "ios")))]
mod backup;

fn offline_guard<R: tauri::Runtime>() -> tauri::plugin::TauriPlugin<R> {
    tauri::plugin::Builder::new("offline-guard")
        .on_navigation(|_webview, url| match url.scheme() {
            "tauri" | "blob" | "data" => true,
            "about" => url.as_str() == "about:blank",
            "http" | "https" => url.host_str() == Some("tauri.localhost") && url.port().is_none(),
            _ => false,
        })
        .build()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default().plugin(offline_guard());
    #[cfg(not(any(target_os = "android", target_os = "ios")))]
    let builder = builder.invoke_handler(tauri::generate_handler![
        backup::backup_dir,
        backup::pick_backup_dir,
        backup::clear_backup_dir,
        backup::write_backup,
    ]);
    builder
        .run(tauri::generate_context!())
        .expect("error while running FD Manager");
}
