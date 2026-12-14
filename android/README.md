# Android debug APK (testing only)

This is a minimal, dependency-free Android WebView shell for testing the generated `index.html`. It is **not** a release build and is not signed with a release key.

## What it does

- Serves the bundled `index.html` from `https://fd-manager.local/`, giving WebCrypto and IndexedDB a secure origin.
- Intercepts every WebView request locally and blocks external URLs; the app still makes no network calls and its CSP remains `connect-src 'none'`.
- Exposes `AndroidHost.platform()`, `AndroidHost.saveBase64(...)` and `AndroidHost.printPage()` to match the optional bridge at the end of `src/app.js`.
- Saves JSON/CSV/XLSX/ICS exports to the public Downloads collection on Android 10+ or the app-specific Downloads directory on older versions.
- Sends print requests to Android's print service.
- Enables WebView debugging in debug builds for `chrome://inspect`.

The manifest declares `android.permission.INTERNET` because Android WebView requires it for an `https` origin. All requests are still intercepted from app assets; external requests receive a blocked response.

## Build in CI

`.github/workflows/android-apk.yml` builds a debug APK artifact on pushes that affect the web app or Android wrapper, and can also be started with **Run workflow**. The artifact is named `fd-manager-debug-apk` and contains:

- `FD-Manager-1.5.0-debug.apk`
- `FD-Manager-1.5.0-debug.apk.sha256`

The APK binary is not retained in the final branch tree. Because some environments cannot reach the GitHub Actions artifact CDN, the workflow temporarily force-adds the APK and checksum to the active branch for retrieval through Git. Copy the files locally, then remove them from the branch; `apk-artifact/` is ignored by default.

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
