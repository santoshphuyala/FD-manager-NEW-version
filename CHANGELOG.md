# Changelog

## Unreleased — Python FastAPI + SQLite backend

### Added

- `backend/`: optional FastAPI + SQLite (WAL mode, ACID `BEGIN IMMEDIATE` transactions) backend serving `index.html` on `/` and REST endpoints under `/api/*` (`health`, `deposits` + `/summary`, `kv`, `audit`, `attachments`, atomic `store/commit` & `store/snapshot`, and v3 `backup` / `backup/restore` preserving PIN keys), with Pydantic v2 validation, prototype-pollution guards, optional `FD_API_TOKEN` auth, configurable body-size limit, optional CORS, and OpenAPI `/docs`.
- `src/app.js`: opt-in same-origin `apiStore` activated only when `<meta name="fd-api-base" content="/api">` is injected by FastAPI at serve time. The standalone `index.html` on disk stays strictly offline (`connect-src 'none'`, zero network requests) for `file://`, Android, and Tauri.
- `backend/tests/test_api.py` (pytest + `TestClient`) and `tests/api-store.test.js` (Node VM), plus a `backend` pytest job in `.github/workflows/ci.yml` and `npm run backend` / `npm run backend:test` scripts.

## Unreleased — 2026-12-17 security, correctness, storage and wrapper hardening

### Fixed

- **Inverted `diffDays*` comparisons (`src/app.js`):** fixed across `computeFdInterestSchedule`, `needsAttention`, `runAnalysis` snoozed filter, `reconcileDep` / `reconciliation` loose receipts, `exportIcs` future payout filter, and `maturedBanner` oldest delay.
- **Calculator engine (`src/finance-calculators.js`):** fixed 1-period `advance` EMI, rejected `null`/booleans/blank strings in `assertNumber`, added optional `maturityDate` override and `k + 1 < periods` step-up guard to `recurringDepositSchedule`, and added safe-integer paisa overflow guards (`assertSafePaise`) in RD/SIP and `goalProjection`.
- **Finance & calendar (`src/app.js`):** exact compound delta in `runInterestFor`, FY-clipped per-FD TDS in `runAnalysis`, `accrueBetween` in `quarterInterestCard`, >40 installment support and actual/365 parity in `expectedInstallments`, AD month-end clamping in `calendarMonthsBetween`, BS range bounds (`2000–2199`), finite/negative/large-crore handling in `amountInWords` / `amountInWordsNe`, principal-weighted `avgRate`, local `todayAd*`, and exact `fmtPct` decimals.
- **Storage & atomicity (`src/app.js`):** IndexedDB v3 replaces `maturity` index with `maturityDate`; `tx`/`txMulti` abort on throw; caller errors do not degrade `STORAGE_MODE`; `recoverFallbackIntoIDB()` restores `dirtyFromFallback` snapshots; `syncFallbackFromIDB()` retries without attachments on quota error; commit-before-mutate enforced across forms, renewals, trash, loans, quotes, certs, settings, PIN and clear-all (clearing auxiliary stores).
- **Security & CSP (`src/app.js`, `src/index.template.html`, `scripts/build.js`):** removed all inline `on*=` handlers (delegated `data-stop`), dropped `'unsafe-hashes'` and ignored `frame-ancestors 'none'` from `<meta>` CSP, tightened `safeBase64` / `safeDataImageUrl` (2 MB cap), escaped all remaining `.id`/`.key` attributes and `bsKeyToShort`/`fyLabel` sites, replaced stray `₹` with `₨`, and synced `APP_VERSION` from `package.json`.
- **Backup, import & PIN (`src/app.js`):** backup/restore parity for `brand`, `taxRates`, `aiBench`, `accent`, `interestRuns` and `calcScenarios` (plain & encrypted, merge & replace, 25 MB cap); `runImport` ID remapping (`append`) and in-batch dedupe (`merge`); PIN `verifyCurrentPinPrompt`, `requireSubtleCrypto()` error message, `#app` `inert` while locked, duplicate `lockApp()` guard, and locking before hiding `#bootScreen`.
- **UI, navigation & dead code (`src/app.js`, `src/app.css`):** unified drawer/modal `popstate` handling, single-settlement `confirmDialog`/`promptDialog`, Android `printHtml` cleanup, removed dead symbols (`diffDaysJs2`, `liveStatus`, `NAV_GROUPS`, `renderPlannedCalculator`, `diffFields`, `L4`, `showAudit`, `isDesktopShell`) and unimplemented `#autoStartBtn`/`#bAudit` buttons, wired `#bEncBackup` and `#autoLock` idle reset, bridged all four `--fd-safe-*` CSS variables, and raised `#toastHost` z-index.
- **Android & Desktop wrappers:** hardened `MainActivity.java` (4-side insets, API 33+ `OnBackInvokedCallback`, API 26+ `onRenderProcessGone`, `WebView` teardown, tightened `isLocal`, `X-Frame-Options`/COOP/CORP/`Permissions-Policy`, 32 MiB `saveBase64` cap, `MediaStore` orphan cleanup, `printPage` guard), split API-level styles (`values-v27`/`values-v28`), added `data_extraction_rules.xml`, synced `build.gradle` versioning with `package.json` and optional release signing, added `offline_guard` (`on_navigation`) in `desktop/src/lib.rs`, and set `withGlobalTauri: false` and `allowDowngrades: false` in `desktop/tauri.conf.json`.
- **CI & repo hygiene:** restricted auto-publish workflows to `main`, added `git diff --exit-code index.html`, reordered git push before GitHub Release creation, cached/restored Android debug keystore, updated `SHA256SUMS.txt` in `android-apk.yml` (now including the APK), forced UTF-8/LF writes in Python steps, re-encoded `dist/desktop-download.html` from cp1252/CRLF to UTF-8/LF, updated `.gitattributes`, and removed the unverified legacy `FD-Manager-1.4.0-tauri.msi`.

### Verification

- Added `tests/regressions.test.js`, expanded `tests/mobile-navigation.test.js`, tightened `tests/calculator-storage.test.js` (`JSON.parse` prototype-pollution probe), upgraded `tests/helpers/load-app.js` (IDB abort rollback, `asyncHistory`, `crypto` override, `#app`), and refreshed `scripts/check.js`.
- Note: local `npm run verify` and `sha256sum -c SHA256SUMS.txt` pass; Android (`java`/`gradle`), Desktop (`cargo`/`rustc`), and browser E2E builds remain blocked by missing local toolchains and must be run in CI / on target devices.

## Unreleased — touch-friendly mobile navigation

### Fixed

- `src/app.js`: the ☰ drawer now has a dedicated close button, `aria-expanded` state, a body scroll lock and a history entry; Android hardware back, browser back, Escape and the scrim all close it. Every `NAV` option is rendered inside `.side-scroll`.
- `src/app.css`: split the fixed drawer header from a `100dvh` touch-scrollable navigation region, capped the drawer at `88vw`, made the bottom tab bar horizontally scrollable, retained notch/safe-area padding, and raised nav, tab, top-bar, form, modal and footer targets to 44px or more on mobile.
- `android/app/src/main/java/np/fdmanager/test/MainActivity.java`: WebView now honours `width=device-width` with normal layout, disables zoom/overview scaling, and enables native nested scrolling and content-aware overscroll without changing the local-only request policy.
- `.github/workflows/android-apk.yml` and `.github/workflows/desktop-setup.yml`: binary releases now share a concurrency group and rebase/retry their publish commits; desktop builds also update `SHA256SUMS.txt` automatically. APK release notes and the download page describe the touch fix.

### Verification

- `tests/mobile-navigation.test.js` and `tests/helpers/load-app.js`: three Node VM tests cover the scrollable shell markup, accessible drawer state and hardware-back/popstate closing.
- `scripts/check.js`: two new static checks assert the scrollable drawer, 44px targets, Android WebView settings and serialized/checksum-safe release publishing.
- `npm run verify` passes with 22 static checks and 48 Node tests; the generated single-file app remains offline, dependency-free and CSP-hash pinned.
- No browser or physical-device automation was added; portrait/landscape touch scrolling and APK installation remain manual checks in `BUG-REPORT.md`.

## Unreleased — Android debug APK for testing

### Added

- `android/`: a minimal offline WebView wrapper that serves the generated `index.html` from `https://fd-manager.local/`, implements the existing `AndroidHost` bridge, blocks external requests, saves exports to Downloads and routes print jobs to Android's print service.
- `.github/workflows/android-apk.yml`: builds `FD-Manager-1.5.0-debug.apk` and its SHA-256 as a GitHub Actions artifact on relevant pushes or manual dispatch, attaches both to a per-commit prerelease (`android-debug-<short-sha>`), and commits the APK, checksum and `download.html` under `dist/`.
- `android/app/src/main/java/np/fdmanager/test/MainActivity.java`: a `WebChromeClient` file chooser for backup restore/import, `WindowInsets`/display-cutout handling that injects `--fd-safe-top`, and a 44px minimum top-control target.
- `src/app.js`: `readTextFile()` uses `FileReader` before falling back to `File.text()`, so backup restore works on Android WebViews without modern `Blob.text()`.
- `src/app.css`: safe-area variables and top/side/view padding for notches, plus larger Android top-bar touch targets.
- `tests/android-backup-restore.test.js`: three Node VM tests for the Android export bridge, `FileReader` text reading, and a full backup/restore round trip with deposits and calculator scenarios.
- `android/README.md`: local build, install and testing notes; updated README, contributing, bug-report and desktop documentation.
- `.github/workflows/desktop-setup.yml`: builds unsigned Tauri 2 Windows NSIS `.exe` and WiX `.msi` installers on `windows-latest`, attaches both to a per-commit prerelease (`desktop-setup-<short-sha>`), and commits the installers, combined SHA-256 and `desktop-download.html` under `dist/`.
- `desktop/package.json` / `desktop/package-lock.json`: pinned `@tauri-apps/cli` 2.13.1 and a Windows NSIS/WiX build script.
- `desktop/Cargo.toml`: pinned `tauri` 2.13.1 / `tauri-build` 2.8.1, added the missing `fd_manager_lib` library name, updated version to 1.5.0 and Rust requirement to 1.92.
- `desktop/tauri.conf.json`: version 1.5.0, NSIS + WiX targets, stable WiX upgrade code, publisher/category metadata, per-user English NSIS installer and embedded WebView2 bootstrapper.
- `desktop/build.sh`: Windows-only local build path using the pinned npm Tauri CLI.
- `dist/desktop-download.html`: download page placeholder; CI overwrites it with direct release links and checksums for every build.
- `SHA256SUMS.txt`: central checksum record now includes both CI-built desktop installers; `scripts/check.js` verifies every tracked binary listed there.

### Notes

- The APK is debug-signed for testing only, requires Android 7.0 (API 24) or later, and is not a release artifact.
- No browser, device or Windows installer automation was added; Node VM tests cover the Android bridge and backup/restore, while manual WebView/notch and desktop install smoke testing remains in `BUG-REPORT.md`.
- `npm run verify` now passes with 22 static checks and 48 Node tests; the checks also require the Android source, file chooser, safe-area CSS, touch-friendly drawer, serialized release/commit workflows, pinned Tauri CLI/crates and desktop setup workflow.

## 1.5.0 — 2026-12-14 (financial calculator hub)

All four phases of `docs/FINANCIAL-CALCULATOR-ROADMAP.md` are implemented. The app remains one offline HTML file with no runtime dependencies.

### Added

- `src/finance-calculators.js`: a pure, dependency-free `FINANCE_CALC` engine with `emiSchedule()`, `recurringDepositSchedule()`, `goalProjection()`, `solveFutureValue()`, `solvePresentValue()`, `solveRequiredContribution()` and `solveCagr()`. All schedules use deterministic paisa rounding and explicit assumptions.
- A four-tab **Calculators** hub with bilingual labels. The original FD interest calculator is preserved as the first tab; **Loan / EMI**, **RD / SIP** and **Goal planner** are fully implemented with BS/AD date support, schedules, CSV and print.
- RD / SIP supports an initial lump sum, periodic contributions, separate contribution/compounding frequencies, beginning/end timing, nominal/effective rate conversion, annual step-up, whole-period date-driven mode with truncated-tail reporting, and closed-form validation for level contributions.
- Goal planner solves for future value, required present value, CAGR and required periodic contribution. It shows nominal and inflation-adjusted values, real return, gap/surplus and an annual projection table. Outputs are labelled gross planning estimates with no TDS applied.
- Named calculator scenarios saved in the existing `kv` store, with load / rename / duplicate / delete / reset actions. Inputs are type-validated for all four tools; results are recomputed on load.
- v3 plain and encrypted JSON backups include `calcScenarios`; merge and replace restore are atomic, v2 backups remain compatible, and a v3 backup with zero deposits but saved scenarios is restorable. Clear-all erases scenarios in the same atomic commit.
- Shared BS/AD calendar helpers: `parseCalendarDate()`, `addCalendarMonths()`, `diffCalendarDays()`, `convertCalendarInputValue()`, `buildEmiDueDates()`, `buildContributionDueDates()`, `deriveSipPeriodsFromDates()` and `buildGoalYearLabels()`.
- Accessibility/mobile polish: `role="tab"`, `aria-selected`, `aria-controls`, `aria-live="polite"` result regions, `scope="col"` table headers, typed buttons, disabled mode-specific inputs and small-screen layout rules.
- `tests/finance-calculators.test.js` and `tests/calculator-storage.test.js`, now covering all four engines, inverse goal solvers, BS/AD date helpers, scenario validation, v2/v3 backup compatibility and all-tool round trips. Six new static checks in `scripts/check.js`.
- `docs/FINANCIAL-CALCULATOR-ROADMAP.md` with full implementation status.

### Changed

- `scripts/build.js` now concatenates the calculator engine before `src/app.js`; the CSP hash covers the combined inline script.
- `package.json` and `package-lock.json` bumped to `1.5.0`.
- `README.md`, `CONTRIBUTING.md`, `BUG-REPORT.md` and `docs/REVIEW-FINDINGS.md` document the calculators, scenario storage, backup version, accessibility work and verification.

### Notes

- The FD interest tab remains **BS-only**; AD support there is deferred. EMI, RD / SIP and Goal planner support both BS and AD.
- Scenarios for unknown or future calculator tools are ignored on restore.
- Calculator outputs are estimates, not bank quotes. The PIN still does not encrypt stored scenarios.
- `npm run verify` passes with 20 static checks and 45 Node tests. No browser automation was run; the manual smoke checklist remains in `BUG-REPORT.md`.

## 1.4.1 — 2026-12-14 (maintenance and security review)

All 14 findings from the repository review were remediated. This is a source/tooling release; the app remains a single offline HTML file.

### Fixed

- Unified cumulative-FD interest maths across `depositMath()`, `expectedInstallments()`, `accrueBetween()` and exports.
- `depositMath()` now accepts a canonical BS date-key string and rejects invalid reference dates.
- Added a strict CSP with hashes for the single inline script and the four inline `event.stopPropagation()` handlers.
- Sanitised brand logos, attachments, modal titles/messages, confirmations, insights and imported auxiliary records; escaped data-URI `src` attributes.
- Replaced the fast single-SHA-256 PIN with PBKDF2-SHA256, a random salt, persisted escalating lockout, legacy-hash upgrade and truthful “screen lock only” wording.
- Replaced the volatile in-memory IndexedDB fallback with a durable localStorage shadow; writes fail loudly when no durable backend exists.
- Made replace/restore, trash/undelete, clear-all, bank rename and certificate deletion atomic through `Store.commit()`.
- Fixed CSV and ICS injection guards (leading whitespace/control characters, CR in text and `UID`).
- Consolidated tax defaults (6% / 15%), made TDS copy dynamic and derived reconciliation copy from `RECON_TOL`.
- Hardened deposit/import/form validation, including boolean certificate fields, duplicate attachment IDs, profile-map preview redraw, restore mode selection and file-size limits.
- Removed 467 lines of shadowed duplicate top-level function definitions from the monolith.

### Added

- `src/` sources, `scripts/build.js` reproducible single-file builder and `scripts/check.js` static checks.
- Node VM tests for finance, security and storage; GitHub Actions CI running `npm run verify`.
- `README.md`, `LICENSE`, `CONTRIBUTING.md`, `docs/REVIEW-FINDINGS.md`, `.gitignore`, `.gitattributes`.
- Tauri 2 desktop source scaffold, icons, build script and provenance notes; `SHA256SUMS.txt` for the legacy MSI.
- Refreshed `BUG-REPORT.md` without disproven claims or debug credentials.

### Notes

- The PIN does **not** encrypt stored data; use an encrypted JSON backup for confidentiality.
- `FD-Manager-1.4.0-tauri.msi` remains an unsigned legacy artifact with no verified reproducible build.
