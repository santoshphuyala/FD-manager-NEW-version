# Contributing

Thanks for helping improve FD Manager.

## Ground rules

1. Work from the current branch. Do not hand-edit the generated `index.html`.
2. Make changes in `src/finance-calculators.js`, `src/app.js`, `src/app.css` or `src/index.template.html`.
3. Run `npm run verify` before proposing a change. This rebuilds `index.html`, checks the CSP hash, validates docs/provenance and runs the Node tests.
4. Add or update a test in `tests/` for every behavioural change. Static invariants belong in `scripts/check.js`.
5. Update `docs/REVIEW-FINDINGS.md` when a reviewed finding changes status, and `CHANGELOG.md` for user-visible changes.
6. Keep the app offline: no network calls, external scripts/styles, `eval`, `new Function` or `window.open`.
7. Keep the single-file build reproducible. `scripts/build.js` concatenates `src/finance-calculators.js` before `src/app.js` and recomputes the CSP script hash. Any new inline event handler requires a hash update in `scripts/build.js` and `src/index.template.html`.

## Local workflow

```bash
npm ci
npm run build
npm test
npm run check
npm run verify
```

Open `index.html` directly for a manual smoke test. The Node tests use a VM with fake browser globals; they are not a substitute for browser UI testing. No browser binary is available in CI, so document any manual UI verification in `BUG-REPORT.md`.

## Android debug APK

The Android wrapper under `android/` is built by `.github/workflows/android-apk.yml`; each successful build attaches the APK and checksum to a per-commit prerelease GitHub Release and commits the APK, checksum and `dist/download.html` to the active branch. To build locally, install JDK 17, Android SDK platform 35, build-tools 35.0.0 and Gradle 8.9, then:

```bash
npm ci
npm run verify
cd android
gradle assembleDebug --no-daemon
```

See `android/README.md` for install steps. Record manual device results in `BUG-REPORT.md`; no device automation is available in CI. The Android and desktop release workflows share a concurrency group and rebase/retry their publish commits; the desktop workflow also keeps `SHA256SUMS.txt` in sync with rebuilt installers.

## Desktop setup (Tauri 2)

The Windows setup files are built by `.github/workflows/desktop-setup.yml`. Each successful build attaches unsigned NSIS `.exe` and WiX `.msi` installers, their combined checksum and `desktop-download.html` to a per-commit prerelease GitHub Release, then commits the same files under `dist/` on the active branch. To build locally on Windows, install Node 22+, Rust 1.92+, WebView2, WiX 3.14 and NSIS 3.10, then:

```bash
npm ci
npm run verify
cd desktop
npm ci
./build.sh
```

See `desktop/README.md` for output paths and signing limitations. Record manual installer results in `BUG-REPORT.md`; CI does not execute or sign the installers.

## Security reports

Do not paste real customer data, PINs, backup passwords or keystore credentials into issues or pull requests. For a suspected vulnerability, describe the impact and a minimal reproduction using synthetic data.

## License

No open-source license is granted. See `LICENSE`.
