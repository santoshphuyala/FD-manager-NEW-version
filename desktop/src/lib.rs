/// Minimal Tauri host for the single-file FD Manager app.
///
/// The HTML already declares a hash-based Content Security Policy, so the
/// Tauri configuration does not inject a second, conflicting CSP. No shell,
/// filesystem, HTTP or updater plugin is enabled: the app is offline by design,
/// and `offline_guard` cancels navigation away from the bundled local origin.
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
    tauri::Builder::default()
        .plugin(offline_guard())
        .run(tauri::generate_context!())
        .expect("error while running FD Manager");
}
