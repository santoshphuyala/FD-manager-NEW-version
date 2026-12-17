# FD Manager — review and verification report

**Date:** 2026-12-17
**Reviewed artifact:** `index.html` generated from `src/` by `scripts/build.js` (version `1.5.0`)
**Scope:** full source review and remediation of the 13 ranked findings covering inverted `diffDays*` bugs, calculator engine edge cases, finance/calendar calculations, IndexedDB/fallback storage and recovery, XSS/CSP/inline-handler removal, backup/import parity, PIN lock hardening, UI/history-stack/dialog lifecycle, Android WebView hardening, Tauri 2 desktop offline guard, CI workflow safety, legacy MSI removal, UTF-8/LF normalization, regression tests, and documentation.

> This report supersedes the 2026-12-10 and 2026-12-14 reports. Earlier claims of ~300 UI interactions with no JS exceptions remain unverified without browser automation and are **not** carried forward.

## Summary

The 13 ranked findings from the 2026-12-17 review have been remediated alongside the 14 earlier 2026-12-14 findings (see `docs/REVIEW-FINDINGS.md`):

1. **Inverted `diffDays*` date comparisons fixed** across `computeFdInterestSchedule`, `needsAttention`, `runAnalysis` snoozed filter, `reconcileDep` / `reconciliation` loose receipts, `exportIcs` future payout filtering, and `maturedBanner` oldest-delay calculation.
2. **Calculator engine hardened (`src/finance-calculators.js`):** 1-period `advance` EMI settles `opening` cleanly; `assertNumber` rejects `null`, booleans, and blank strings; `recurringDepositSchedule` supports optional `maturityDate`, guards `k + 1 < periods` step-up, and rejects paisa overflow (along with `goalProjection`).
3. **Finance & calendar accuracy (`src/app.js`):** exact compound delta in `runInterestFor`; FY accrual clipped to `[fyS, fyNext)` with per-FD TDS in `runAnalysis`; `quarterInterestCard` uses `accrueBetween`; `expectedInstallments` supports >40 installments and actual/365 parity for monthly/yearly payouts; AD month-end clamping in `calendarMonthsBetween`; BS range upper-bound enforcement (`2000–2199`); finite/negative/large-crore handling in `amountInWords` / `amountInWordsNe`; principal-weighted `avgRate`; local-date `todayAd*`; `fmtPct` avoids rounding half-percents.
4. **Storage & atomicity (`src/app.js`):** IndexedDB v3 replaces the legacy `maturity` index with `maturityDate`; `tx`/`txMulti` abort on throw; caller errors do not degrade `STORAGE_MODE`; `recoverFallbackIntoIDB()` restores `dirtyFromFallback` snapshots on boot; `syncFallbackFromIDB()` retries without attachments on quota error; commit-before-mutate enforced across forms, renewals, trash, loans, quotes, certs, settings, PIN and clear-all (which also clears auxiliary stores).
5. **Security & CSP (`src/app.js`, `src/index.template.html`, `scripts/build.js`):** removed all inline `on*=` handlers (replaced with delegated `data-stop`), dropped `'unsafe-hashes'` and ignored `frame-ancestors 'none'` from `<meta>` CSP, tightened `safeBase64` and `safeDataImageUrl` (2 MB cap), added `esc()` to all remaining `.id`/`.key` attribute interpolations and `bsKeyToShort`/`fyLabel` sites, and replaced stray `₹` glyphs with `₨`.
6. **Backup/import & PIN (`src/app.js`):** `buildBackupCommit` and `restoreEncrypted` preserve `brand`, `taxRates`, `aiBench`, `accent`, `interestRuns` and `calcScenarios` with merge/replace parity and 25 MB cap; `runImport` remaps `append` IDs and dedupes in-batch `merge` duplicates; PIN changes require `verifyCurrentPinPrompt`, `requireSubtleCrypto()` gives an explicit secure-context error, `#app` is marked `inert` while locked, duplicate `lockApp()` calls are ignored, and `boot()` locks before hiding `#bootScreen`.
7. **UI, navigation & dead code (`src/app.js`, `src/app.css`):** unified `popstate` handling for drawer (`fdDrawer`) and modal (`fdModal`); `confirmDialog`/`promptDialog` settle reliably on dismiss; `Modal` cleans up Android `printHtml`; removed dead `diffDaysJs2`/`liveStatus`/`NAV_GROUPS`/`renderPlannedCalculator`/`diffFields`/`L4`/`showAudit`/`isDesktopShell` and unimplemented `#autoStartBtn`/`#bAudit` controls; wired `#bEncBackup` and `#autoLock` idle reset; bridged all four `--fd-safe-*` CSS variables and lifted `#toastHost` z-index.
8. **Android & Desktop wrappers:** hardened `MainActivity.java` (4-side insets, API 33+ `OnBackInvokedCallback`, API 26+ `onRenderProcessGone`, full `WebView` teardown, tightened `isLocal`, security headers including `X-Frame-Options: DENY`, 32 MiB `saveBase64` cap, `MediaStore` orphan cleanup, `printPage` guard), added `values-v27`/`values-v28` styles and `data_extraction_rules.xml`, synced `build.gradle` `versionName` with `package.json` with dynamic `versionCode` and optional release signing, added `offline_guard` (`on_navigation`) in `desktop/src/lib.rs`, and set `withGlobalTauri: false` and `allowDowngrades: false` in `desktop/tauri.conf.json` (keeping `tauri-build = "=2.8.1"`, the latest `tauri-build` 2.x release compatible with `tauri = "=2.13.1"`).
9. **CI, repo hygiene & artifacts:** restricted binary auto-publish workflows to `main` (plus `workflow_dispatch`), checked `git diff --exit-code index.html`, pushed git commits before creating GitHub Releases, cached/restored the Android debug keystore, updated `SHA256SUMS.txt` in `android-apk.yml`, forced UTF-8/LF writes in Python steps, expanded `.gitattributes` (`eol=lf`, `*.apk binary`, images), re-encoded `dist/desktop-download.html` from cp1252/CRLF to UTF-8/LF, and removed the unverified legacy `FD-Manager-1.4.0-tauri.msi`.

## Verification performed (2026-12-17, Node v22.22.3)

- `npm run build` — regenerated `index.html` deterministically from `src/` (byte-for-byte verified across two consecutive builds).
- `npm run check` — static checks (`scripts/check.js`, with fixed line-number reporting, `node --check` on all JS files, same-origin API guard, and `backend/` presence checks) all passed.
- `npm test` — `node:test` suites across `tests/*.test.js` (including `tests/regressions.test.js`, `tests/api-store.test.js`, async `popstate`/modal assertions in `tests/mobile-navigation.test.js`, `JSON.parse` prototype-pollution probe in `tests/calculator-storage.test.js`, and IDB abort rollback / `asyncHistory` in `tests/helpers/load-app.js`) all passed.
- `backend/.venv/bin/pytest backend/tests` — FastAPI + SQLite backend integration tests (health, CSP rewrite & script-hash preservation, CRUD, summary, validation/prototype-pollution, atomic commit rollback, backup/restore preserving PIN keys, optional API token auth, body-size limit, and restart persistence) passed.
- `sha256sum -c SHA256SUMS.txt` — all 3 tracked deliverables (`dist/FD-Manager-1.5.0-Setup.exe`, `dist/FD-Manager-1.5.0-Setup.msi`, `dist/FD-Manager-1.5.0-debug.apk`) verified `OK`.
- `python3` byte check — `dist/desktop-download.html` verified valid UTF-8 with zero CR bytes.

## Blocked / not locally verified

- **Android build (`java`, `gradle`, Android SDK):** not installed in the sandbox, so `MainActivity.java`, XML resources, and `android/app/build.gradle` were not compiled into an APK locally.
- **Desktop Tauri build (`cargo`, `rustc`, Windows / WiX / NSIS):** not installed in the sandbox, so `desktop/src/lib.rs` was not compiled, `desktop/Cargo.lock` could not be generated, and `.exe`/`.msi` installers were not rebuilt locally.
- **Browser / E2E / device testing (`playwright`, `chromium`, physical device):** not installed in the sandbox or CI.
- **Checked-in `dist/FD-Manager-1.5.0-*` binaries:** remain at their last CI-built state (matching `SHA256SUMS.txt`) until CI rebuilds them after these changes are pushed/merged to `main` (or dispatched manually).

## Known limitations and non-claims

- The PIN screen lock does **not** encrypt IndexedDB/localStorage contents. Use an encrypted JSON backup for confidentiality (PBKDF2-SHA256 150,000 iterations + AES-GCM).
- The localStorage fallback is a whole-state snapshot; if binary attachments exceed quota, the shadow copy is saved without attachments (`attachmentsOmitted: true`) and a warning is surfaced.
- CI-built desktop installers are unsigned and not SmartScreen-validated; `desktop/Cargo.lock` is not yet committed (so transitive Rust dependencies can drift until generated on a Rust host).
- Tax defaults (6% individual / 15% organisation) and `RECON_TOL` (30 days) are defaults, not legal or banking advice.
- No open-source license is granted; see `LICENSE`.

## Release checklist

- [x] Run `npm run verify` and `sha256sum -c SHA256SUMS.txt` (passed 2026-12-17).
- [x] Remove legacy unverified `FD-Manager-1.4.0-tauri.msi` and update `SHA256SUMS.txt`.
- [ ] Trigger CI (`android-apk.yml` and `desktop-setup.yml`) on `main` to compile and publish updated APK/EXE/MSI binaries reflecting the 2026-12-17 changes.
- [ ] Optionally generate and commit `desktop/Cargo.lock` using Rust 1.92+.
- [ ] Open the generated `index.html` in a real browser and smoke-test: add/edit FD, renew/settle, backup/restore (plain & encrypted, merge & replace), CSV/XLSX/ICS/PDF export, PIN set/change/unlock, Settings storage indicator, import preview and all four calculator tabs (BS↔AD, scenarios, CSV/print).
- [ ] Confirm IndexedDB persistence across reload, fallback recovery after simulated IDB failure, and quota retry with large attachments.
- [ ] Install the rebuilt debug APK on an Android 7+ device (and an Android 13+/15 notched device) to test 4-side insets, predictive back, file picker, exports, and renderer recovery.
- [ ] Install both rebuilt desktop setup files on a clean Windows 10/11 machine and verify offline navigation blocking, upgrade/uninstall, and persistence.
