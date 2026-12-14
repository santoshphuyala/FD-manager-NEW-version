# Desktop setup (Tauri 2)

`desktop/` is a minimal Rust/Tauri 2 host for the generated single-file `../index.html`. GitHub Actions now builds **unsigned Windows NSIS `.exe` and WiX `.msi` setup files**, attaches them to a per-commit prerelease, and commits the same binaries and checksums under `dist/`.

## Download / CI outputs

Each successful `.github/workflows/desktop-setup.yml` run produces:

- `dist/FD-Manager-1.5.0-Setup.exe` — NSIS per-user installer
- `dist/FD-Manager-1.5.0-Setup.msi` — WiX MSI installer
- `dist/FD-Manager-1.5.0-Setup.sha256` — SHA-256 for both installers
- `dist/desktop-download.html` — download page with release links and checksums
- GitHub Actions artifact `fd-manager-desktop-setup`
- prerelease tag `desktop-setup-<short-sha>` with the same four files

The CI installers are **unsigned test builds**. Windows SmartScreen may warn. Use synthetic data and sign the binaries with your own certificate before public distribution.

## Build in CI

The workflow runs on `windows-latest`, which provides WebView2, WiX Toolset 3.14 and NSIS 3.10. It:

1. installs Node 22 and Rust stable;
2. runs `npm ci && npm run verify` from the repository root;
3. installs the pinned Tauri CLI with `npm ci` in `desktop/`;
4. copies the generated `index.html` into `desktop/frontend/`;
5. runs `npm run build`, which invokes Tauri CLI 2.13.1 with `--ci --no-sign --ignore-version-mismatches --bundles nsis,msi`;
6. renames the two installers, generates checksums and a download page;
7. uploads the Actions artifact, attaches files to the prerelease, refreshes `SHA256SUMS.txt` for the rebuilt installers, and commits the `dist/` deliverables to the active branch. Both binary workflows share a publish concurrency group and retry with rebase before pushing, so APK and desktop commits cannot race.

The Rust host pins `tauri = 2.13.1` and `tauri-build = 2.8.1`; the npm CLI is pinned to 2.13.1. `tauri.conf.json` uses a stable WiX upgrade code, per-user NSIS installation, English installer text and an embedded WebView2 bootstrapper.

## Build locally

Requires Windows, Node 22+, Rust 1.92+, WebView2, WiX Toolset 3.14, NSIS 3.10 and Git Bash.

```bash
# from repository root
npm ci
npm run verify
cd desktop
npm ci
./build.sh
```

Outputs are under `desktop/target/release/bundle/nsis/` and `desktop/target/release/bundle/msi/`. `desktop/frontend/index.html`, `desktop/node_modules/` and `desktop/target/` are ignored. `build.sh` does not sign the installers.

## Legacy MSI provenance

`../FD-Manager-1.4.0-tauri.msi` remains a 1,900,544-byte legacy, unsigned and unverified WiX/MSI OLE compound file. `../SHA256SUMS.txt` records its digest; `.gitattributes` marks `.msi` and `.exe` files as binary. It had no Tauri source, signing certificate or reproducible recipe when reviewed. **Do not treat the legacy MSI as trustworthy.** The new CI-built installers come from this source tree but do not reproduce the legacy MSI byte-for-byte.

## What the scaffold contains

- `Cargo.toml`, `build.rs`, `src/main.rs`, `src/lib.rs` — minimal Tauri 2 application.
- `package.json`, `package-lock.json` — pinned `@tauri-apps/cli` 2.13.1 and Windows build script.
- `tauri.conf.json` — app metadata, single window, NSIS/WiX bundle settings and CSP delegated to the HTML meta tag.
- `capabilities/default.json` — default core permission set; no shell, filesystem or network plugin is enabled.
- `icons/` — small generated placeholder FD logo in PNG/ICO formats; replace with official artwork before a public release.
- `build.sh` — regenerates the web app, copies it into `frontend/` and invokes the local Tauri CLI.

## Limitations

- CI-built and checksummed, but **unsigned, unnotarised and not SmartScreen-reputation validated**.
- No installer execution, Windows UI automation or WebView runtime test is performed in CI. Manual install/smoke results belong in `../BUG-REPORT.md`.
- If WebView2 is absent, the embedded bootstrapper may need internet access during installation.
- No `Cargo.lock` is committed, so transitive Rust dependency resolution can drift between builds. The Tauri crates and CLI are pinned exactly.
- The Android test wrapper is separate: see `../android/README.md` and `../.github/workflows/android-apk.yml`.
- Do not commit signing material. Configure code-signing secrets before publishing a signed release.
