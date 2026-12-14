/// Minimal Tauri host for the single-file FD Manager app.
///
/// The HTML already declares a hash-based Content Security Policy, so the
/// Tauri configuration does not inject a second, conflicting CSP. No shell,
/// filesystem, HTTP or updater plugin is enabled: the app is offline by design.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running FD Manager");
}
