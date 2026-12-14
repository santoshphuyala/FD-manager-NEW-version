# FD Manager — review and verification report

**Date:** 2026-12-14
**Reviewed artifact:** `index.html` generated from `src/` by `scripts/build.js`
**Scope:** source review, logic tests, static checks and repository hygiene for the change set proposed in this pull request.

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

See `docs/REVIEW-FINDINGS.md` for the full finding-to-fix map.

## Verification performed

- `node --check src/app.js` — JavaScript syntax OK.
- `npm run build` — regenerated `index.html` (648,587 bytes) and recomputed the CSP script hash.
- `npm run check` — all 14 static checks passed: generated file matches `src/`, CSP hashes/directives, no duplicate top-level declarations, no dynamic code/network calls, finance/copy invariants, security helpers, storage/atomic-write invariants, required docs/tooling, MSI checksum and a non-stale bug report.
- `npm test` — 21/21 Node `node:test` assertions passed across `tests/finance.test.js`, `tests/security.test.js` and `tests/storage.test.js`. These exercise finance maths, date handling, sanitisation/export injection guards, PIN KDF/lockout and atomic/fallback storage using a VM with fake browser globals.
- `npm run verify` — build + static checks + tests all passed on 2026-12-14 with Node v22.22.3. The same command runs in `.github/workflows/ci.yml` on pushes and pull requests.

No browser automation was run. No browser automation is available in this environment or CI. The prior ~300-interaction/no-exception claim is **not** carried forward; manual UI smoke tests in a real browser should be recorded separately before any release.

## Known limitations and non-claims

- The PIN screen lock does **not** encrypt IndexedDB/localStorage contents. Use an encrypted JSON backup for confidentiality; it uses PBKDF2-SHA256 (150,000 iterations) + AES-GCM.
- The localStorage fallback is a whole-state snapshot; very large attachment collections may exceed its quota. The app warns when the shadow copy cannot be refreshed and refuses silent volatile writes.
- `FD-Manager-1.4.0-tauri.msi` is an unsigned legacy WiX/MSI artifact. `SHA256SUMS.txt` records its digest, but no signature, original build recipe or reproducible source was available. Treat it as unverified.
- `desktop/` is a Tauri 2 source scaffold, not a signed release and not CI-built. It bundles the generated `index.html`; see `desktop/README.md`.
- The Android bridge in `src/app.js` remains for an existing WebView shell, but no APK build source or APK artifact is tracked.
- Tax defaults (6% individual / 15% organisation) and `RECON_TOL` (30 days) are configuration defaults, not legal advice; banks may use different interest-day conventions. Verify with the bank before financial decisions.
- No open-source license is granted; see `LICENSE`.

## Release checklist

- [x] Run `npm run verify` from a clean checkout (passed 2026-12-14).
- [ ] Open the generated `index.html` in a real browser and smoke-test: add/edit FD, quick entry, backup/restore, CSV/XLSX/ICS/PDF export, PIN set/unlock, Settings storage indicator, import preview and profile mapping.
- [ ] Confirm IndexedDB persistence across reload; simulate a blocked IndexedDB and confirm the localStorage fallback warning.
- [ ] Record manual UI results here with browser and OS versions.
- [ ] Independently verify or replace the legacy MSI before distributing it.
