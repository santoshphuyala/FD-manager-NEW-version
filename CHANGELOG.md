# Changelog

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
