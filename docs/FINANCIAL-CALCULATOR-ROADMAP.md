# Additional financial calculators — implementation plan

- **Status:** All four phases implemented; manual browser smoke test pending
- **Date:** 2026-12-17
- **Baseline:** All four phases implemented; further hardened in the 2026-12-17 review (strict numeric validation, 1-period advance EMI, `maturityDate` override, `k + 1 < periods` step-up guard, safe-integer paisa overflow guards, and zero inline event handlers). See `BUG-REPORT.md` for current `npm run verify` counts.
- **Decisions captured from the product owner:**

- Add **all three calculator families**, phased rather than in one large change.
- **Save named scenarios** in durable storage and include them in backups/restores.
- Support **both BS and AD date bases**, with each calculator declaring which one its schedule uses.

## Implementation status

- **Phase 0 — done.** `src/finance-calculators.js` is concatenated before `src/app.js`; `CALCULATOR_DEFS` and `renderCalculator()` provide a four-tab hub; the BS/AD date adapter, typed scenario sanitisation, v3 backup support and atomic clear-all are in place.
- **Phase 1 — done.** The Loan / EMI tab uses `FINANCE_CALC.emiSchedule()` and supports BS/AD due dates, monthly/quarterly/half-yearly/yearly periods, nominal/effective rate conversion, arrears/advance timing, an optional fee, an amortisation schedule, CSV and print.
- **Phase 2 — done.** The RD / SIP tab uses `FINANCE_CALC.recurringDepositSchedule()` and supports an initial lump sum, separate contribution/compounding frequencies, beginning/end timing, annual step-up, periods or whole-period start/end dates, truncated-tail reporting, CSV and print. Level contributions are checked against the closed-form formula.
- **Phase 3 — done.** The Goal planner uses `FINANCE_CALC.goalProjection()` and the PV / CAGR / required-contribution solvers. It supports four solve-for modes, nominal/effective returns, inflation, real value/return, gap/surplus, annual projection, CSV and print.
- **Phase 4 — done.** All four tabs are ready; scenario inputs are typed for every tool; v2/v3 backup compatibility and all-tool round trips are tested; accessibility attributes, mobile CSS, docs, `package.json` 1.5.0 and the manual smoke checklist are updated.
- **Scope note.** The original FD interest tab remains **BS-only**; EMI, RD / SIP and Goal planner support BS and AD. Scenarios for unknown future tools are ignored on restore.
- **Verification.** `npm run verify` passes with 20 static checks and 45 Node tests. No browser automation was run; manual smoke testing remains on the release checklist in `BUG-REPORT.md`.

## 1. Goals and non-goals

### Goals

- Turn the existing `calculator` view into a small **calculator hub** with tabs, keeping today’s FD interest calculator as the first tab.
- Add a deterministic, pure, unit-testable finance engine for:
  1. Loan / EMI amortisation;
  2. Recurring deposit / SIP future value;
  3. PV / FV / CAGR / goal planning.
- Let a user save, load, rename, duplicate and delete named scenarios; recompute results on load rather than storing derived output.
- Reuse the app’s existing BS/AD date helpers, currency/number formatting, CSV guard, print helper, i18n, modal and storage layers.
- Keep the app a dependency-free, offline, single-file `index.html` with a valid CSP hash.

### Non-goals

- No network calls, external charting/maths libraries, server-side computation or new runtime npm dependencies.
- No automatic writes into `S.deps`; the calculators are planning tools. The existing “Add FD” action on the FD interest tab remains the only bridge to deposit records.
- No changes to deposit maths, TDS settings, reconciliation, the existing `interestrun` view, or the existing `loans` view (which tracks borrowing **against** FDs, not EMI schedules).
- The PIN remains a **screen lock**, not encryption. Encrypted JSON backups remain the confidentiality mechanism.
- No claim that results are bank quotes. Each calculator will state its rate, day-count, rounding and timing assumptions.

## 2. Architecture

### 2.1 Source and build layout

| File | Change |
| --- | --- |
| `src/finance-calculators.js` | **New.** Pure functions in a `FINANCE_CALC` namespace; no DOM, storage, `fetch`, `eval` or inline event handlers. A guarded `module.exports` allows direct Node unit tests. |
| `src/app.js` | Calculator registry, UI tabs, date adapter integration, scenario CRUD, bilingual copy, CSV/print output, boot/backup/clear-all wiring. Extract the current `renderCalculator()` body to `renderFdInterestCalculator()` and make `renderCalculator()` the hub dispatcher. |
| `src/app.css` | Add tab, scenario-list, result-grid and schedule-table styles; reuse existing card/stat/table primitives. |
| `src/index.template.html` | No structural change; the CSP placeholders stay as they are. |
| `scripts/build.js` | Concatenate `src/finance-calculators.js` **before** `src/app.js` into the single inline script, inject `APP_VERSION` from `package.json`, and compute the CSP hash over the combined bytes. Refuse any `</script>` and any inline `on*=` event handler attribute. |
| `scripts/check.js` | Scan the combined source bundle for duplicate declarations and forbidden patterns; add checks for calculator registry, scenario sanitisation and backup wiring. |
| `tests/finance-calculators.test.js` | **New.** Direct unit tests of the pure engine, including BS/AD date cases and zero/near-zero interest. |
| `tests/calculator-storage.test.js` | **New.** Scenario validation, atomic save/delete, backup merge/replace and fallback persistence tests through the existing VM harness. |
| `tests/helpers/load-app.js` | Expose the generated combined script to VM tests as today; extend only if a new browser global is needed. |
| `index.html` | Regenerated by `npm run build`; never hand-edited. |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `BUG-REPORT.md`, `docs/REVIEW-FINDINGS.md` | Document the new calculators, scenario backup behaviour, verification and how to add another calculator. |
| `package.json` | Consider a minor version bump (for example `1.5.0`) at the final release phase. |

The generated script remains one `<script>` block. `scripts/build.js` must remain the single source of truth for the exact bytes hashed by CSP.

### 2.2 Pure calculation engine

`src/finance-calculators.js` should export small, named, pure functions rather than one large solver:

- `emiSchedule(input)`
- `recurringDepositSchedule(input)`
- `goalProjection(input)`
- `solveCagr({ presentValue, futureValue, years })`
- `solveRequiredContribution(...)`
- `periodRate({ annualRate, periodsPerYear, conversion })` with `conversion: "nominal" | "effective"`
- shared helpers for zero-rate branches, rounding to paisa, and final-payment/balance reconciliation.

Rules:

- All inputs are validated with finite numeric bounds; reject `NaN`, `Infinity`, negative principal, negative terms, rates outside an explicit range and excessively large schedules.
- Use **decimal-rounded schedule rows** (two decimals) with the last row absorbing the residual so the final balance is exactly zero / the final value exactly matches the displayed maturity amount.
- Return `{ summary, rows, assumptions }` where `rows` are plain JSON-safe objects and `assumptions` contains the selected calendar, rate conversion, day-count, timing and rounding policy.
- Do not return HTML. The UI layer escapes all text before interpolation.
- For every closed-form result, also compute an iterative schedule in tests and assert the two agree within the rounding tolerance.

### 2.3 Date adapter

Create one calendar abstraction in `src/app.js` (or a small second pure module loaded before it):

- `parseCalendarDate(value, calendar)`
- `formatCalendarDate(value, calendar, style)`
- `addCalendarMonths(value, months, calendar)`
- `diffCalendarDays(a, b, calendar)`
- `calendarDateToUtc(value, calendar)` / `utcToCalendarDate(date, calendar)`

Reuse existing `bsToAd()`, `adToBs()`, `parseBsKey()`, `parseLooseBs()`, `addMonthsBs()`, `diffDaysBs()`, `parseLooseAd()`, `addAdMonths()` and `formatAd()` rather than duplicating calendar rules.

- BS keys stay canonical `YYYY-MM-DD`; BS dates must be valid in the supported 2000–2199 range.
- AD dates use canonical `YYYY-MM-DD` and **UTC-midnight arithmetic only**, avoiding device-timezone drift.
- AD schedules do not require conversion to BS. A BS equivalent is displayed only when the AD date falls inside the BS conversion table.
- A schedule cannot mix calendars; switching the calendar resets or revalidates date fields and shows the changed assumption.

### 2.4 Calculator registry and UI

Define `CALCULATOR_DEFS` in `src/app.js` with one entry per tab:

```text
id, icon, enLabel, neLabel, defaultInput, validate, compute, renderResult,
csvRows, printHtml
```

The existing `S.view === "calculator"` route stays unchanged, so old bookmarks and sidebar links keep working. Add `S.calc.activeTool` and `S.calc.draft` for the current tab’s unsaved inputs. Rename the sidebar label from “Interest Calculator” to “Calculators” in both languages; keep the FD interest tab itself labelled “FD interest”.

The hub renders:

1. a segmented tab bar;
2. the active calculator’s input card;
3. live results and schedule;
4. a saved-scenario panel with Load / Rename / Duplicate / Delete;
5. Save / Save as / Reset actions, plus CSV and Print where a schedule exists.

Wire handlers with `.addEventListener()`, delegated `data-*` attributes (e.g. `data-stop`), or `.onclick` assignments. **Do not add inline HTML `on*=` event attributes**: the CSP has no `'unsafe-hashes'` and `scripts/build.js` rejects all inline handlers.

### 2.5 Scenario persistence

Use one existing `kv` key, `calcScenarios`; no IndexedDB schema migration is needed because `kv` is already in both the IDB and localStorage snapshot paths.

Scenario shape:

```text
{
  schema: 1,
  id: "calc_…",
  tool: "fdInterest" | "emi" | "sip" | "goal",
  name: "…",
  calendar: "bs" | "ad",
  input: { …validated calculator inputs only… },
  createdAt: "ISO timestamp",
  updatedAt: "ISO timestamp"
}
```

Rules:

- Store **inputs only**; recompute results on load.
- Cap at 100 scenarios and 600 schedule rows per calculation.
- Add `sanitizeCalcScenarios()` with type-specific validation: whitelist `tool`, `calendar` and every enum; coerce numbers through the calculator validators; cap names with `cleanStr`; strip control characters; drop unknown/prototype-polluting keys. Do **not** rely on the generic `sanitizeAuxRecords()` for financial inputs.
- Write scenario changes through `Store.commit([{ type: "kv.set", key: "calcScenarios", value: next }])`, preserving the existing atomic-IDB / atomic-localStorage behaviour.
- Load `S.calcScenarios = sanitizeCalcScenarios(await Store.kvGet("calcScenarios", []))` in `boot()`.
- Include `calcScenarios` in `backupJson()`; bump the backup `appVersion` to 3 while keeping v1/v2 restore compatibility.
- Update `buildBackupCommit()` so merge uses ID-based merge and replace clears `calcScenarios` in the same transaction. `restoreEncrypted()` already uses this builder; update its confirmation copy to mention the scenario count.
- Update `isNativeBackup()` and `restoreJson()` so a valid v3 backup with **zero deposits but saved scenarios** is still restorable; today `restoreJson()` rejects empty deposit arrays. Third-party/import-preview backups ignore `calcScenarios`.
- Include `calcScenarios` in the clear-all commit and state in the confirmation that saved calculator scenarios will be erased. Other auxiliary records remain outside this change’s clear-all scope.
- `syncFallbackFromIDB()` already copies all `kv` records, so no fallback-specific code is needed.

## 3. Calculator specifications

### 3.1 Existing FD interest tab (preserve behaviour)

- Keep principal, annual rate, BS from/to, compounding and depositor type.
- Keep the existing month-by-month walk, `depositMath()` consistency, Settings-driven TDS, CSV and print.
- Add BS/AD support only after the date adapter exists; this tab defaults to BS.
- Add a Save scenario action using the shared scenario model.

### 3.2 Phase 1 — Loan / EMI amortisation

Inputs: principal, annual nominal rate, term (1–600 periods), start date, calendar (`bs` / `ad`), payment frequency (monthly initially; quarterly/half-yearly/yearly once the adapter is proven), payment timing (arrears / advance), rate conversion (`annualRate / periodsPerYear` or effective periodic rate), optional upfront fee shown separately.

Outputs: payment amount, total paid, total interest, effective annual rate, payoff date, and a schedule of due date, opening balance, interest, principal, closing balance.

Formula: `PMT = P × i / (1 − (1 + i)^−n)`, with `PMT = P / n` when `i = 0`. Iterate the schedule in the selected calendar, round each row to paisa, and adjust the final payment so the closing balance is zero.

Display: gross loan estimate, not a bank quote; no TDS. State whether fees are excluded from APR.

### 3.3 Phase 2 — RD / SIP future value

Inputs: optional initial lump sum, periodic contribution, contribution frequency, contribution timing (beginning / end), annual rate, compounding frequency, number of periods **or** start/end dates, optional annual step-up percentage, calendar.

Outputs: total contributions, total interest, maturity value, effective annual yield and period-by-period schedule.

Formula for level contributions with end-of-period timing: `FV = PMT × ((1+i)^n − 1) / i`, multiplied by `(1+i)` for beginning-of-period timing, plus `PV × (1+i)^n`. Use a zero-rate branch. Implement step-up iteratively and assert the closed-form level case against the iterative engine in tests.

Date-driven mode uses whole periods only and reports any truncated tail explicitly. No partial-period interest in the first release.

### 3.4 Phase 3 — PV / FV / CAGR / goal planner

One tab with an explicit **solve-for** selector:

- Future value from present value, contributions, rate and years;
- Present value required for a target;
- CAGR from present and future values;
- Required periodic contribution to close a goal gap.

Inputs: present value, target future value, nominal annual return, inflation rate, years, contribution frequency/timing, calendar. Outputs: nominal future value, inflation-adjusted (“real”) value, `real = (1 + nominal) / (1 + inflation) − 1`, gap/surplus and an annual projection table.

Round-trip tests should verify that solving for PV, FV, CAGR and PMT inverts the same projection formula. Do not apply FD TDS rates here; label outputs as gross planning estimates.

## 4. Phased delivery

| Phase | Deliverable | Exit criteria |
| --- | --- | --- |
| 0 — Foundation ✅ | Pure-engine module + build/check updates, date adapter, calculator hub, scenario model, backup/restore wiring, i18n scaffolding. | Existing FD calculator produces identical results for a fixed test fixture; scenarios save/reload in IDB and fallback; `npm run verify` passes; CSP hash regenerated; no duplicate declarations. |
| 1 — EMI ✅ | EMI tab, schedule, CSV/print, scenario support, NE/EN labels. | Known annuity fixtures, zero-rate branch, final balance zero, BS and AD due-date walks, input bounds and CSV injection tests pass. |
| 2 — RD / SIP ✅ | Recurring contribution tab and step-up option. | Closed-form vs iterative equality, timing/step-up cases, BS/AD schedule labels, caps and export tests pass. |
| 3 — Goal planner ✅ | PV/FV/CAGR/required-contribution modes and inflation view. | Inverse round-trip tests, inflation/real-return cases, zero/near-zero rate guards, bilingual copy and print/CSV tests pass. |
| 4 — Polish and release ✅ | Scenario rename/duplicate/delete UX, accessibility/mobile pass, docs, static checks, version bump, manual smoke checklist. | All phases verified together; old v2 backups restore; new v3 backups round-trip scenarios in merge and replace; `README`, `CHANGELOG`, `BUG-REPORT` and `docs/REVIEW-FINDINGS` updated. |

Prefer one small PR per phase from the active branch. Each PR must include the regenerated `index.html`, new tests and documentation updates. Do not commit generated scratch data.

## 5. Verification strategy

- **Unit tests:** import `src/finance-calculators.js` directly in Node for fast, deterministic maths tests.
- **VM integration tests:** use `tests/helpers/load-app.js` to exercise `sanitizeCalcScenarios()`, `Store.commit()`, `buildBackupCommit()`, `boot()`-style loads, fallback reload and volatile-write rejection against the generated inline script.
- **Static checks:** extend `scripts/check.js` to assert the calculator registry, scenario sanitisation, backup key, no new inline handlers, no new external code, and no duplicate top-level declarations across the combined bundle.
- **Regression tests:** all original 21 tests remain green among the current 42; the original FD interest calculator is preserved as a tab.
- **Build:** run `npm run build` after every source change; CI runs `npm run verify`. The CSP script hash changes whenever the combined JS changes.
- **Manual browser smoke test:** use the live preview with synthetic data: switch every tab, switch BS↔AD, save/load/rename/duplicate/delete a scenario, export CSV and print, reload the page, restore plain and encrypted backups, and verify no console errors. Record this separately; no browser automation is currently available.

## 6. Security, privacy and compatibility

- Escape scenario names and all user text with `esc()`; use `toCSV()` for schedule exports and `printHtml()` for print views.
- Validate restored scenarios before rendering; reject invalid enum values, non-finite numbers, overlong names, control characters and `__proto__` / `constructor` / `prototype` keys.
- No `eval`, `new Function`, `fetch`, `XMLHttpRequest`, `WebSocket`, `javascript:` URLs, `window.open`, new `<script>` tags or new inline `on*=` attributes.
- All arithmetic and formatting stays local; calculators add no telemetry and make no network requests.
- Saved scenarios are stored in plaintext in IDB/localStorage, just like other app data. Do not imply the PIN encrypts them.
- Older backups without `calcScenarios` must restore unchanged. New backups remain valid JSON and fit within the existing 25 MB restore limit.
- Use `t()` / `L3()` for all new user-facing text in both Nepali and English; keep numerals consistent with `S.num` via existing formatters.

## 7. Definition of done

- Four tabs work offline in the generated single-file app: FD interest, EMI, RD/SIP and Goal planner.
- Named scenarios persist across reloads, are included in plain and encrypted backups, and respect merge/replace and clear-all semantics.
- Both BS and AD schedules are supported, with explicit assumptions and range validation.
- All outputs are deterministic, rounded consistently, and accompanied by CSV/print where a schedule exists.
- `npm run verify` passes with the expanded static checks and tests; CI is green.
- Documentation explains the formulas, assumptions, storage model and how to add a fifth calculator.
- All automated criteria above are met. Manual browser smoke testing remains pending and is recorded in `BUG-REPORT.md`; the old unsupported ~300-interaction claim is not reused.
