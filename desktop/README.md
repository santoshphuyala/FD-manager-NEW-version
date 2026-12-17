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

The workflow runs on `windows-latest` on pushes to `main` (or manual `workflow_dispatch`), which provides WebView2, WiX Toolset 3.14 and NSIS 3.10. It:

1. installs Node 22 and Rust stable;
2. runs `npm ci && npm run verify && git diff --exit-code index.html` from the repository root;
3. installs the pinned Tauri CLI with `npm ci` in `desktop/`;
4. copies the generated `index.html` into `desktop/frontend/`;
5. runs `npm run build`, which invokes Tauri CLI 2.13.1 with `--ci --no-sign --ignore-version-mismatches --bundles nsis,msi`;
6. renames the two installers, generates checksums and a UTF-8/LF download page, and refreshes `SHA256SUMS.txt`;
7. uploads the Actions artifact, commits and pushes the `dist/` deliverables and `SHA256SUMS.txt` to `main` (sharing a publish concurrency group with the Android workflow and retrying with rebase), and then attaches files to the prerelease.

The Rust host pins `tauri = "=2.13.1"` and `tauri-build = "=2.8.1"` (the latest `tauri-build` 2.x crate compatible with `tauri` 2.13.1); the npm CLI is pinned to `2.13.1`. `src/lib.rs` registers an `offline-guard` plugin via `on_navigation` that rejects external origins, and `tauri.conf.json` sets `withGlobalTauri: false`, `allowDowngrades: false`, a stable WiX upgrade code, per-user NSIS installation, English installer text and an embedded WebView2 bootstrapper.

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

The legacy 1,900,544-byte, unsigned and unverified `../FD-Manager-1.4.0-tauri.msi` file (which had no matching source or reproducible recipe) has been removed from the repository and `../SHA256SUMS.txt`. `.gitattributes` marks `.msi`, `.exe`, `.apk` and image files as binary and enforces LF line endings on text files.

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
