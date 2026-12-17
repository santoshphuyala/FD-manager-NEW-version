//! Optional automatic backup commands for desktop builds.
//!
//! The chosen backup directory is persisted inside `app.path().app_config_dir()`
//! and is never accepted as an argument from the webview. Every written filename
//! must match `fd-manager-auto-backup-<safe>.json`, so manual backups
//! (`fd-manager-backup-*.json`) and unrelated user files are never overwritten
//! or pruned.

use serde::{Deserialize, Serialize};
use std::fs::{self, OpenOptions};
use std::io::{self, Write};
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::Manager;

pub const BACKUP_PREFIX: &str = "fd-manager-auto-backup-";
pub const BACKUP_SUFFIX: &str = ".json";
pub const MAX_FILENAME_LEN: usize = 120;
pub const MAX_BACKUP_BYTES: usize = 32 * 1024 * 1024;
pub const MIN_KEEP: u32 = 1;
pub const MAX_KEEP: u32 = 200;
const CONFIG_FILE_NAME: &str = "auto-backup.json";

static BACKUP_IO_LOCK: Mutex<()> = Mutex::new(());
static TMP_COUNTER: AtomicU64 = AtomicU64::new(0);

#[derive(Debug, Serialize, Deserialize)]
struct BackupDirConfig {
    dir: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WriteBackupResult {
    pub filename: String,
    pub bytes: usize,
    pub pruned: usize,
    pub location: String,
}

/// Validate that a filename is a strict single-component auto-backup JSON name.
pub fn validate_filename(filename: &str) -> Result<(), String> {
    if filename.len() < BACKUP_PREFIX.len() + 1 + BACKUP_SUFFIX.len()
        || filename.len() > MAX_FILENAME_LEN
    {
        return Err("Invalid backup filename length".into());
    }
    if !filename.starts_with(BACKUP_PREFIX) || !filename.ends_with(BACKUP_SUFFIX) {
        return Err("Backup filename must match fd-manager-auto-backup-*.json".into());
    }
    if filename.contains("..") {
        return Err("Backup filename must not contain '..'".into());
    }
    if !filename
        .chars()
        .all(|c| !c.is_control() && (c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-')))
    {
        return Err("Backup filename contains disallowed characters".into());
    }
    let mut components = Path::new(filename).components();
    match (components.next(), components.next()) {
        (Some(Component::Normal(part)), None) if part.to_str() == Some(filename) => Ok(()),
        _ => Err("Backup filename must not contain path separators".into()),
    }
}

fn config_file_path(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .app_config_dir()
        .map_err(|e| format!("Could not resolve app config directory: {e}"))?;
    Ok(dir.join(CONFIG_FILE_NAME))
}

fn read_dir_from_config(config_path: &Path) -> Result<Option<String>, String> {
    match fs::read_to_string(config_path) {
        Ok(raw) => {
            let parsed: BackupDirConfig = serde_json::from_str(&raw)
                .map_err(|e| format!("Invalid auto-backup config: {e}"))?;
            let trimmed = parsed.dir.trim().to_string();
            if trimmed.is_empty() {
                Ok(None)
            } else {
                Ok(Some(trimmed))
            }
        }
        Err(err) if err.kind() == io::ErrorKind::NotFound => Ok(None),
        Err(err) => Err(format!("Could not read auto-backup config: {err}")),
    }
}

fn write_dir_to_config(config_path: &Path, dir: &str) -> Result<(), String> {
    if let Some(parent) = config_path.parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("Could not create app config directory: {e}"))?;
    }
    let payload = serde_json::to_string(&BackupDirConfig {
        dir: dir.to_string(),
    })
    .map_err(|e| format!("Could not serialize auto-backup config: {e}"))?;
    fs::write(config_path, payload.as_bytes())
        .map_err(|e| format!("Could not save auto-backup config: {e}"))
}

fn clear_dir_config(config_path: &Path) -> Result<(), String> {
    match fs::remove_file(config_path) {
        Ok(()) => Ok(()),
        Err(err) if err.kind() == io::ErrorKind::NotFound => Ok(()),
        Err(err) => Err(format!("Could not clear auto-backup config: {err}")),
    }
}

fn make_temp_path(dir: &Path) -> PathBuf {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let seq = TMP_COUNTER.fetch_add(1, Ordering::Relaxed);
    dir.join(format!(
        ".fdm-backup-{}-{nanos}-{seq}.tmp",
        std::process::id()
    ))
}

fn write_backup_to_dir(
    dir: &Path,
    filename: &str,
    content: &str,
    keep: u32,
) -> Result<WriteBackupResult, String> {
    validate_filename(filename)?;
    let bytes = content.as_bytes();
    if bytes.is_empty() {
        return Err("Backup content is empty".into());
    }
    if bytes.len() > MAX_BACKUP_BYTES {
        return Err("Backup content exceeds the 32 MB limit".into());
    }
    if !content.trim_start().starts_with('{') {
        return Err("Backup content must be a JSON object".into());
    }
    if !dir.is_absolute() || !dir.is_dir() {
        return Err("Configured backup folder does not exist or is unavailable".into());
    }

    let keep_count = keep.clamp(MIN_KEEP, MAX_KEEP) as usize;
    let dest = dir.join(filename);

    if let Ok(meta) = fs::symlink_metadata(&dest) {
        if meta.file_type().is_symlink() {
            return Err("Refusing to overwrite a symbolic link".into());
        }
        if !meta.is_file() {
            return Err("Backup destination is not a regular file".into());
        }
    }

    let tmp = make_temp_path(dir);
    let write_res = (|| -> io::Result<()> {
        let mut file = OpenOptions::new().write(true).create_new(true).open(&tmp)?;
        file.write_all(bytes)?;
        file.sync_all()?;
        Ok(())
    })();
    if let Err(err) = write_res {
        let _ = fs::remove_file(&tmp);
        return Err(format!("Could not write backup file: {err}"));
    }

    if let Err(first_err) = fs::rename(&tmp, &dest) {
        // On Windows, fs::rename fails when the destination file already exists.
        if dest.is_file() {
            if let Ok(meta) = fs::symlink_metadata(&dest) {
                if meta.file_type().is_symlink() {
                    let _ = fs::remove_file(&tmp);
                    return Err("Refusing to overwrite a symbolic link".into());
                }
            }
            if let Err(rm_err) = fs::remove_file(&dest) {
                let _ = fs::remove_file(&tmp);
                return Err(format!(
                    "Could not replace existing backup file: {rm_err} (rename: {first_err})"
                ));
            }
            if let Err(retry_err) = fs::rename(&tmp, &dest) {
                let _ = fs::remove_file(&tmp);
                return Err(format!("Could not finalize backup file: {retry_err}"));
            }
        } else {
            let _ = fs::remove_file(&tmp);
            return Err(format!("Could not finalize backup file: {first_err}"));
        }
    }

    let pruned = prune_old_backups(dir, keep_count, filename);

    Ok(WriteBackupResult {
        filename: filename.to_string(),
        bytes: bytes.len(),
        pruned,
        location: dir.to_string_lossy().into_owned(),
    })
}

fn prune_old_backups(dir: &Path, keep: usize, preserve_filename: &str) -> usize {
    let entries = match fs::read_dir(dir) {
        Ok(it) => it,
        Err(_) => return 0,
    };

    let mut names: Vec<String> = Vec::new();
    for entry in entries.flatten() {
        let Ok(ft) = entry.file_type() else {
            continue;
        };
        if !ft.is_file() || ft.is_symlink() {
            continue;
        }
        let os_name = entry.file_name();
        let Some(name) = os_name.to_str() else {
            continue;
        };
        if validate_filename(name).is_ok() {
            names.push(name.to_string());
        }
    }

    if names.len() <= keep {
        return 0;
    }

    // UTC YYYYMMDD-HHMMSS filenames sort chronologically when ordered descending.
    names.sort_by(|a, b| b.cmp(a));

    let mut pruned = 0usize;
    for old_name in names.into_iter().skip(keep) {
        if old_name == preserve_filename {
            continue;
        }
        let target = dir.join(&old_name);
        if let Ok(meta) = fs::symlink_metadata(&target) {
            if meta.is_file() && !meta.file_type().is_symlink() && fs::remove_file(&target).is_ok()
            {
                pruned += 1;
            }
        }
    }
    pruned
}

#[tauri::command]
pub fn backup_dir(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let cfg_path = config_file_path(&app)?;
    read_dir_from_config(&cfg_path)
}

#[tauri::command]
pub async fn pick_backup_dir(
    app: tauri::AppHandle,
    window: tauri::WebviewWindow,
) -> Result<Option<String>, String> {
    let cfg_path = config_file_path(&app)?;
    let existing = read_dir_from_config(&cfg_path).unwrap_or(None);

    // Consume AsyncFileDialog (which holds a non-Send raw window handle) before awaiting.
    let picked = {
        let mut dialog = rfd::AsyncFileDialog::new()
            .set_title("Choose automatic backup folder")
            .set_parent(&window);
        if let Some(ref dir) = existing {
            let p = PathBuf::from(dir);
            if p.is_dir() {
                dialog = dialog.set_directory(p);
            }
        }
        dialog.pick_folder()
    }
    .await;

    let Some(handle) = picked else {
        return Ok(None);
    };
    let path = handle.path().to_path_buf();
    if !path.is_absolute() || !path.is_dir() {
        return Err("Selected path is not a valid folder".into());
    }
    let dir_str = path
        .to_str()
        .ok_or_else(|| "Selected folder path is not valid UTF-8".to_string())?
        .to_string();
    write_dir_to_config(&cfg_path, &dir_str)?;
    Ok(Some(dir_str))
}

#[tauri::command]
pub fn clear_backup_dir(app: tauri::AppHandle) -> Result<(), String> {
    let cfg_path = config_file_path(&app)?;
    clear_dir_config(&cfg_path)
}

#[tauri::command]
pub async fn write_backup(
    app: tauri::AppHandle,
    filename: String,
    content: String,
    keep: u32,
) -> Result<WriteBackupResult, String> {
    let cfg_path = config_file_path(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        let _guard = BACKUP_IO_LOCK.lock().unwrap_or_else(|e| e.into_inner());
        let dir = read_dir_from_config(&cfg_path)?
            .ok_or_else(|| "No backup folder configured".to_string())?;
        write_backup_to_dir(Path::new(&dir), &filename, &content, keep)
    })
    .await
    .map_err(|e| format!("Backup task failed: {e}"))?
}

#[cfg(test)]
mod tests {
    use super::*;

    fn temp_test_dir(label: &str) -> PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_nanos();
        let seq = TMP_COUNTER.fetch_add(1, Ordering::Relaxed);
        let dir = std::env::temp_dir().join(format!(
            "fdm-backup-test-{label}-{}-{nanos}-{seq}",
            std::process::id()
        ));
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn validates_auto_backup_filenames() {
        assert!(validate_filename("fd-manager-auto-backup-20261217-143005.json").is_ok());
        assert!(validate_filename("fd-manager-auto-backup-20261217-143005-123.json").is_ok());

        for bad in [
            "",
            "fd-manager-backup-20261217-1430.json",
            "fd-manager-auto-backup-.json",
            "fd-manager-auto-backup-20261217.txt",
            "../fd-manager-auto-backup-20261217.json",
            "fd-manager-auto-backup-a/b.json",
            "fd-manager-auto-backup-a\\b.json",
            "fd-manager-auto-backup-a..b.json",
            "fd-manager-auto-backup-a:b.json",
            "fd-manager-auto-backup-a b.json",
            "fd-manager-auto-backup-a\nb.json",
            "fd-manager-auto-backup-a\0b.json",
        ] {
            assert!(validate_filename(bad).is_err(), "should reject {bad:?}");
        }
        let too_long = format!("fd-manager-auto-backup-{}.json", "a".repeat(120));
        assert!(validate_filename(&too_long).is_err());
    }

    #[test]
    fn config_round_trip_and_clear() {
        let root = temp_test_dir("cfg");
        let cfg = root.join("nested").join(CONFIG_FILE_NAME);
        assert_eq!(read_dir_from_config(&cfg).unwrap(), None);
        write_dir_to_config(&cfg, "/tmp/my sync folder").unwrap();
        assert_eq!(
            read_dir_from_config(&cfg).unwrap().as_deref(),
            Some("/tmp/my sync folder")
        );
        clear_dir_config(&cfg).unwrap();
        assert_eq!(read_dir_from_config(&cfg).unwrap(), None);
        clear_dir_config(&cfg).unwrap();
        let _ = fs::remove_dir_all(&root);
    }

    #[test]
    fn write_prunes_only_old_auto_backups() {
        let dir = temp_test_dir("prune");
        let manual = dir.join("fd-manager-backup-20200101-0000.json");
        let other = dir.join("notes.json");
        let subdir = dir.join("fd-manager-auto-backup-20200101-000000.json");
        fs::write(&manual, b"{}").unwrap();
        fs::write(&other, b"{}").unwrap();
        fs::create_dir(&subdir).unwrap();

        for ts in [
            "20261201-000000",
            "20261202-000000",
            "20261203-000000",
            "20261204-000000",
        ] {
            let name = format!("fd-manager-auto-backup-{ts}.json");
            let res = write_backup_to_dir(&dir, &name, r#"{"app":"FD Manager"}"#, 2).unwrap();
            assert_eq!(res.filename, name);
        }

        assert!(manual.is_file());
        assert!(other.is_file());
        assert!(subdir.is_dir());
        assert!(!dir
            .join("fd-manager-auto-backup-20261201-000000.json")
            .exists());
        assert!(!dir
            .join("fd-manager-auto-backup-20261202-000000.json")
            .exists());
        assert!(dir
            .join("fd-manager-auto-backup-20261203-000000.json")
            .is_file());
        assert!(dir
            .join("fd-manager-auto-backup-20261204-000000.json")
            .is_file());

        // Overwriting an existing auto-backup succeeds cleanly.
        write_backup_to_dir(
            &dir,
            "fd-manager-auto-backup-20261204-000000.json",
            r#"{"updated":true}"#,
            2,
        )
        .unwrap();
        assert_eq!(
            fs::read_to_string(dir.join("fd-manager-auto-backup-20261204-000000.json")).unwrap(),
            r#"{"updated":true}"#
        );

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn write_rejects_empty_non_json_and_missing_dir() {
        let dir = temp_test_dir("reject");
        let name = "fd-manager-auto-backup-20261217-120000.json";
        assert!(write_backup_to_dir(&dir, name, "", 10).is_err());
        assert!(write_backup_to_dir(&dir, name, "not-json", 10).is_err());
        assert!(write_backup_to_dir(&dir, "fd-manager-backup-20261217.json", "{}", 10).is_err());
        assert!(write_backup_to_dir(&dir.join("does-not-exist"), name, "{}", 10).is_err());
        let _ = fs::remove_dir_all(&dir);
    }
}
