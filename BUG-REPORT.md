# FD Manager — review and verification report

**Date:** 2026-12-14
**Reviewed artifact:** `index.html` generated from `src/` by `scripts/build.js`
**Scope:** source review, logic tests, static checks, repository hygiene, the complete four-phase financial calculator expansion, the Android debug test wrapper including release publishing, backup/restore verification, display-cutout fixes, touch-friendly/responsive mobile navigation, and the CI-built Tauri 2 Windows setup on the current branch.

> This report supersedes the 2026-12-10 report. That report reviewed a differently named standalone HTML file, claimed ~300 UI interactions with no JS exceptions, listed untracked Android/Windows deliverables, and documented debug keystore credentials. None of those claims or artifacts are relied on here.

## Summary

All 14 findings from the ranked review were remediated. The app remains one offline HTML file, but is now built reproducibly from `src/`, covered by Node VM tests and static checks, and guarded by a hash-based Content Security Policy.

The most important corrections:

1. Cumulative-FD interest now uses one compounding model everywhere; `depositMath()` accepts canonical BS date-key strings and rejects invalid references.
2. Stored backup HTML injection paths were closed: data-URI logos/attachments are canonicalised and escaped; modal titles/messages, confirmations and insights are escaped; CSP blocks unauthorised inline script.
3. The PIN is explicitly a **screen lock**, not data encryption. New PINs use PBKDF2-SHA256 with a random salt and a persisted escalating lockout; legacy fast hashes upgrade on first successful unlock.
4. A blocked IndexedDB no longer turns writes into volatile memory. A durable localStorage shadow is kept in sync; if no durable backend exists, writes fail loudly.
5. Replace/restore, trash/undelete, clear-all, bank rename and certificate deletion are atomic through `Store.commit()`.
6. 467 lines of shadowed duplicate function definitions were removed from the monolith.
7. CSV/ICS injection guards, tax/reconciliation constants, import/form validation, profile-map preview and restore mode selection were corrected.
8. Tests, CI, README, LICENSE, build docs, `.gitignore`, `.gitattributes`, a refreshed bug report and a Tauri 2 source scaffold/checksum for the legacy MSI were added.
9. A four-tab calculator hub with pure EMI, RD/SIP and goal-planning engines, a BS/AD date adapter, saved scenarios, v3 backup support, accessibility/mobile polish and a 1.5.0 version bump were added; the original FD interest calculator is preserved as a tab.

The mobile APK drawer now has a fixed close header and a dedicated touch-scrollable region for all 18 navigation options. The WebView honours device-width, controls have 44px+ targets, and scrim, Escape and hardware back close the drawer without losing the underlying page state.

See `docs/REVIEW-FINDINGS.md` for the full finding-to-fix map.

## Verification performed

- `node --check src/app.js` and `node --check src/finance-calculators.js` — JavaScript syntax OK.
- `npm run build` — regenerated `index.html` (747,201 bytes, CSP script hash `sha256-qV0tKziliIK2DKYyqJUPuv2y2wvvADT9Ze9cpj6Pk+A=`) over the combined calculator engine + app script.
- `npm run check` — all 22 static checks passed, including the original 14 plus calculator engine/hub, scenario sanitisation/backup/clear-all, safe EMI CSV/print/scenario wiring, RD/SIP and goal engines, all-ready tabs, accessibility/export checks, Android wrapper/workflow presence, release/commit publishing, file chooser, `FileReader` backup reading, safe-area CSS, scrollable/touch-sized mobile navigation and serialized/checksum-safe binary publishing.
- `npm test` — 48/48 Node `node:test` assertions passed across `tests/finance.test.js`, `tests/security.test.js`, `tests/storage.test.js`, `tests/finance-calculators.test.js`, `tests/calculator-storage.test.js`, `tests/android-backup-restore.test.js` and `tests/mobile-navigation.test.js`. These cover the original finance/security/storage behaviour plus EMI, RD/SIP and goal maths, inverse goal solvers, BS/AD date helpers, typed scenarios for all four tools, atomic persistence, fallback reload, v2 compatibility, v3 backup round trips, the Android export bridge, `FileReader` text reading, a full Android backup/restore round trip, the scrollable drawer markup, accessible drawer state and hardware-back/popstate closing.
- `npm run verify` — build + static checks + tests all passed on 2026-12-14 with Node v22.22.3. The same command runs in `.github/workflows/ci.yml` on pushes and pull requests.
- `.github/workflows/android-apk.yml` — builds a debug-signed APK from the generated `index.html` on relevant pushes or manual dispatch, attaches the APK/checksum to a per-commit prerelease GitHub Release, and commits the APK, checksum and `download.html` under `dist/`.
- `.github/workflows/desktop-setup.yml` — builds unsigned Tauri 2 NSIS `.exe` and WiX `.msi` Windows setup files on `windows-latest`, attaches them plus checksums and a download page to a per-commit prerelease, refreshes `SHA256SUMS.txt`, and commits those deliverables under `dist/`. Both binary workflows share a concurrency group and rebase/retry before pushing, preventing publish races. CI does not execute or sign the installers.
- `SHA256SUMS.txt` — records the legacy MSI and both CI-built installers; `scripts/check.js` now verifies every listed binary checksum.

No browser automation was run. No browser, device or Windows installer automation is available in this environment or CI; the desktop workflow builds installers but does not execute them. The prior ~300-interaction/no-exception claim is **not** carried forward; manual UI, device and installer smoke tests should be recorded separately before any release.

## Known limitations and non-claims

- The PIN screen lock does **not** encrypt IndexedDB/localStorage contents. Use an encrypted JSON backup for confidentiality; it uses PBKDF2-SHA256 (150,000 iterations) + AES-GCM.
- The localStorage fallback is a whole-state snapshot; very large attachment collections may exceed its quota. The app warns when the shadow copy cannot be refreshed and refuses silent volatile writes.
- `FD-Manager-1.4.0-tauri.msi` is an unsigned legacy WiX/MSI artifact. `SHA256SUMS.txt` records its digest, but no signature, original build recipe or reproducible source was available. Treat it as unverified.
- `desktop/` is a Tauri 2 Windows build that is CI-built, checksummed and attached to a prerelease, but is unsigned and not SmartScreen-validated. It bundles the generated `index.html`; see `desktop/README.md`.
- A minimal Android WebView wrapper is tracked under `android/`. CI publishes each debug-signed build as a prerelease asset and a committed `dist/` deliverable. VM tests cover the Android export bridge, backup/restore file input and drawer/back state; manual device testing of the file picker, notch spacing, portrait/landscape drawer scrolling and IndexedDB persistence remains pending.
- The calculator hub has four working tabs: FD interest (BS-only) and Loan / EMI, RD / SIP and Goal planner (BS or AD). Scenarios for unknown future tools are ignored on restore. Calculator results are estimates, not bank quotes; goal outputs are gross planning estimates with no TDS applied.
- Tax defaults (6% individual / 15% organisation) and `RECON_TOL` (30 days) are configuration defaults, not legal advice; banks may use different interest-day conventions. Verify with the bank before financial decisions.
- No open-source license is granted; see `LICENSE`.

## Release checklist

- [x] Run `npm run verify` from a clean checkout (passed 2026-12-14).
- [ ] Open the generated `index.html` in a real browser and smoke-test: add/edit FD, quick entry, backup/restore, CSV/XLSX/ICS/PDF export, PIN set/unlock, Settings storage indicator, import preview and profile mapping; switch all four calculator tabs, change BS↔AD on EMI/RD-SIP/Goal, exercise RD/SIP date-driven mode and goal solve-for modes, save/load/rename/duplicate/delete scenarios and export CSV/print views for EMI, RD/SIP and Goal planner.
- [ ] Confirm IndexedDB persistence across reload; simulate a blocked IndexedDB and confirm the localStorage fallback warning; round-trip v2 and v3 backups, including merge/replace and scenarios for all four calculator tools.
- [ ] Install the CI-built debug APK on an Android 7+ device/emulator and smoke-test offline startup, IndexedDB persistence, native exports, print and hardware back.
- [ ] Install both CI-built desktop setup files on a clean Windows 10/11 machine; verify offline startup, IndexedDB persistence, backup/restore, exports, print, and clean uninstall/upgrade behaviour.
- [ ] On a notched device, verify the top-bar buttons and side drawer are fully tappable in portrait and landscape; open the ☰ menu, scroll to all 18 options (including Trash and Settings), confirm the close button stays visible, close with scrim/Escape/hardware back, and export then restore a v3 backup through the Android file picker.
- [ ] Record manual UI results here with browser/device and OS versions.
- [ ] Independently verify or replace the legacy MSI before distributing it.
