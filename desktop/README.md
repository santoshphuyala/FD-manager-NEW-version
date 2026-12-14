# Desktop source scaffold (Tauri 2)

This directory provides a minimal, reviewable Rust/Tauri 2 source tree for bundling the generated `index.html` into a Windows desktop app. It is **source scaffolding, not a release artifact**.

## Provenance of the tracked installer

`../FD-Manager-1.4.0-tauri.msi` is a 1,900,544-byte WiX/MSI OLE compound file whose strings identify `FD Manager` 1.4.0, manufacturer `fdmanager`, identifier `com.fdmanager.app`, executable `fd-manager.exe`, and a PowerShell WebView2 bootstrap URL. It was committed without:

- Tauri source, `tauri.conf.json`, `Cargo.toml` or capability files;
- a signing certificate, signature or publisher verification;
- a checksum, SBOM or reproducible build recipe;
- Android/Windows build scripts referenced by the old bug report.

`../SHA256SUMS.txt` now records the digest of that exact binary, and `.gitattributes` marks `*.msi` as binary. **This does not make the MSI trustworthy.** It is unsigned and cannot be reproduced from the scaffold below. Prefer rebuilding from source and signing the result yourself before distribution.

## Build from source

Prerequisites: Node 22+, Rust 1.77+, Tauri 2 CLI and the platform WebView2/toolchain requirements.

```bash
# from repository root
npm ci
npm run verify          # regenerates ../index.html
cd desktop
./build.sh              # copies ../index.html into desktop/frontend/ and runs cargo tauri build
```

On Windows, `cargo tauri build` produces an MSI under `desktop/target/release/bundle/msi/`. The generated `desktop/frontend/index.html` and `desktop/target/` are gitignored.

`build.sh` does not sign the installer. Configure your own code-signing certificate and CI secrets before distributing a binary.

## What the scaffold contains

- `Cargo.toml`, `build.rs`, `src/main.rs`, `src/lib.rs` — minimal Tauri 2 application.
- `tauri.conf.json` — app metadata, single window, bundle icons and CSP delegated to the HTML meta tag.
- `capabilities/default.json` — default core permission set; no shell, filesystem or network plugin is enabled.
- `icons/` — small generated placeholder FD logo in PNG/ICO formats; replace with official artwork before release.
- `build.sh` — copies the generated single-file app into the Tauri frontend directory.

## Limitations

- Not CI-built, not signed, not notarised.
- The legacy MSI's exact WiX template, WebView2 bootstrap behaviour and build environment are unknown, so output will not match byte-for-byte.
- The Android test wrapper is separate: see `../android/README.md` and `../.github/workflows/android-apk.yml`. It produces a debug APK artifact, not a release-signed APK, and the desktop scaffold does not produce Android builds.
- No debug keystore or credential is included. Do not commit signing material.
