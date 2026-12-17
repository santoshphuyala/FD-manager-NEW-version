# Android debug APK (testing only)

This is a minimal, dependency-free Android WebView shell for testing the generated `index.html`. It is **not** a release build and is not signed with a release key.

## What it does

- Serves the bundled `index.html` from `https://fd-manager.local/`, giving WebCrypto and IndexedDB a secure origin, and attaches strict response headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Permissions-Policy`, `Cache-Control: no-store`).
- Intercepts every WebView request locally and blocks external URLs (checking scheme, host case-insensitively, port `-1`, and null `userInfo`); the app still makes no network calls and its CSP remains `connect-src 'none'`.
- Exposes `AndroidHost.platform()`, `AndroidHost.saveBase64(...)` (capped at 32 MiB before base64 decoding, stripping leading dots in filenames, and cleaning up orphaned `MediaStore` `IS_PENDING` rows on write failure) and `AndroidHost.printPage()` (guarded against null/finishing/destroyed activity).
- Saves JSON/CSV/XLSX/ICS exports to the public Downloads collection on Android 10+ or the app-specific Downloads directory on older versions.
- Sends print requests to Android's print service.
- Enables WebView debugging in debug builds only (`BuildConfig.DEBUG`) for `chrome://inspect`.
- Registers `OnBackInvokedCallback` on Android 13+ (with `onBackPressed` retained for API 24–32), handles WebView renderer crashes via `onRenderProcessGone` (API 26+), and performs full `WebView` teardown in `onDestroy`.
- Excludes all app data from Android cloud backup and device-to-device transfer (`allowBackup="false"`, `fullBackupContent="false"`, `res/xml/data_extraction_rules.xml`).
- Honours the app's `width=device-width` viewport instead of zooming the whole page to fit.

The manifest declares `android.permission.INTERNET` because Android WebView requires it for an `https` origin. All requests are still intercepted from app assets; external requests receive a blocked response.

## Build in CI

`.github/workflows/android-apk.yml` builds a debug APK artifact on pushes to `main` that affect the web app or Android wrapper, and can also be started manually with **Run workflow**. The artifact is named `fd-manager-debug-apk` and contains:

- `FD-Manager-1.5.0-debug.apk`
- `FD-Manager-1.5.0-debug.apk.sha256`

Every successful build reuses a cached debug keystore (or the optional `ANDROID_DEBUG_KEYSTORE_B64` repository secret so upgrades keep a consistent signing key), passes `-PfdVersionCode="${{ github.run_number }}"`, verifies `git diff --exit-code index.html`, commits the APK, checksum, UTF-8/LF `download.html` and updated `SHA256SUMS.txt` under `dist/` on `main`, and then attaches the APK and checksum to a per-commit prerelease tag `android-debug-<short-sha>`.

## Backup / restore in the WebView

- `MainActivity` installs a `WebChromeClient` with `onShowFileChooser()` and handles the Activity result. This is required for the hidden `<input type="file">` used by **Restore** and **Import backup**.
- `src/app.js` reads selected backup files through `readTextFile()`, which uses `FileReader` and only falls back to `File.text()` when `FileReader` is unavailable.
- `tests/android-backup-restore.test.js` loads the generated inline script into the Node VM with an `AndroidHost` mock, exports a v3 backup through `AndroidHost.saveBase64()`, then restores it through a simulated file input. It asserts that deposits and calculator scenarios survive the round trip.
- These are VM integration tests, not device automation. Manual backup/restore testing on a physical device remains in `../BUG-REPORT.md`.

## Touch and responsive layout

- `MainActivity` uses `setUseWideViewPort(true)` with `setLoadWithOverviewMode(false)` and `LayoutAlgorithm.NORMAL`, disables zoom, enables nested scrolling, and keeps vertical overscroll only when content scrolls.
- `src/app.css` caps the drawer at `88vw`, keeps its brand/close header visible, and puts the entire navigation list plus footer in a touch-scrollable `.side-scroll` region inside `100dvh`. All 18 side options remain reachable on short screens; the bottom tab bar scrolls horizontally when six tabs do not fit.
- Navigation items, tabs, top-bar buttons, form controls, modal close buttons and footer actions have 44px or larger minimum touch targets on mobile. Safe-area padding is retained for the status bar, cutout, navigation bar and landscape insets.
- `src/app.js` exposes `setSide()` / `closeSide()`, an `aria-expanded` menu toggle, a dedicated close button, a body scroll lock, and a history entry so Android hardware back, browser back, Escape and the scrim all close the drawer. `tests/mobile-navigation.test.js` covers the scroll markup, drawer state and back handling in the Node VM.
- These are source, static and VM tests, not device automation. Physical portrait/landscape touch scrolling still needs the manual check in `../BUG-REPORT.md`.

## Display cutout / notch

- `res/values/styles.xml` omits API-28 attributes; `res/values-v27/styles.xml` enables `windowLightNavigationBar`; `res/values-v28/styles.xml` sets `windowLayoutInDisplayCutoutMode="shortEdges"`.
- `MainActivity` reads status-bar, navigation-bar and display-cutout insets (via `WindowInsets.Type.systemBars() | displayCutout()` on API 30+, with system-window + `DisplayCutout` fallback on API 24–29), converts them to dp, and injects all four `--fd-safe-top`, `--fd-safe-bottom`, `--fd-safe-left`, and `--fd-safe-right` custom properties into the page.
- `src/app.css` bridges `--safe-{top,bottom,left,right}` to `--fd-safe-*` (falling back to `env(safe-area-inset-*, 0px)`) and applies them to `.topbar`, `.side`, `.view`, `#toastHost`, and `.bulk-bar`.

## Versioning and optional release signing

- `android/app/build.gradle` reads `versionName` directly from `../package.json` (adding `-debug` on debug builds) and computes `versionCode` from `-PfdVersionCode` or `GITHUB_RUN_NUMBER` (default `1`).
- For signed release builds, set `FD_KEYSTORE_PATH`, `FD_KEYSTORE_PASSWORD`, `FD_KEY_ALIAS`, and `FD_KEY_PASSWORD` in the environment before running `gradle assembleRelease` (never commit keystores or secrets).

## Build locally

Requires JDK 17, Android SDK platform 35, build-tools 35.0.0 and Gradle 8.9:

```bash
# from repository root
npm ci
npm run verify
cd android
gradle assembleDebug --no-daemon
```

The output is `android/app/build/outputs/apk/debug/app-debug.apk`.

## Install for testing

```bash
adb install -r FD-Manager-1.5.0-debug.apk
```

Minimum Android version is 7.0 (API 24). Use synthetic data only. Manual UI results should be recorded in `../BUG-REPORT.md`.
