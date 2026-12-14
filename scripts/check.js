#!/usr/bin/env node
'use strict';

/** Repository-level static checks. Run after `npm run build` in CI. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { buildHtml, root } = require('./build.js');

const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const exists = name => fs.existsSync(path.join(root, name));
const build = buildHtml();
const js = build.js;
const html = read('index.html');
const template = read('src/index.template.html');
const css = read('src/app.css');

function check(name, fn) {
  fn();
  console.log('ok  -', name);
}

check('generated index.html matches src/ exactly', () => {
  assert.equal(html, build.html, 'run `npm run build` after editing src/');
});

check('CSP hashes match the inlined script and inline event handlers', () => {
  const meta = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html);
  assert.ok(meta, 'CSP meta tag is missing');
  const csp = meta[1];
  assert.ok(csp.includes(`'sha256-${build.scriptHash}'`));
  assert.ok(csp.includes(`'sha256-${build.handlerHash}'`));
  assert.ok(csp.includes("'unsafe-hashes'"));
  const scriptSrc = /script-src ([^;]+)/.exec(csp);
  assert.ok(scriptSrc, 'script-src directive is missing');
  assert.ok(!scriptSrc[1].includes("'unsafe-inline'"), 'script-src must not allow arbitrary inline scripts');
  assert.ok(!csp.includes("'unsafe-eval'"));
  for (const directive of ["connect-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"]) {
    assert.ok(csp.includes(directive), `missing CSP directive: ${directive}`);
  }
  assert.equal(build.handlers.length, 1);
  assert.equal(build.handlers[0], 'event.stopPropagation()');
});

check('single inline script/style and no external code', () => {
  assert.equal((html.match(/<script>/g) || []).length, 1);
  assert.equal((html.match(/<\/script>/g) || []).length, 1);
  assert.equal((html.match(/<style>/g) || []).length, 1);
  assert.equal((html.match(/<\/style>/g) || []).length, 1);
  assert.ok(!/<script[^>]+src=/i.test(html));
  assert.ok(!/<link[^>]+rel=["']stylesheet/i.test(html));
  assert.ok(template.includes('/*__APP_JS__*/') && template.includes('/*__APP_CSS__*/'));
});

check('no duplicate top-level function or const/let declarations', () => {
  const lines = js.split('\n');
  const names = new Map();
  for (const line of lines) {
    const fn = /^(?:async )?function ([\w$]+)\s*\(/.exec(line);
    const v = /^(?:const|let|var) ([\w$]+)\s*=/.exec(line);
    const name = fn ? fn[1] : v ? v[1] : null;
    if (!name) continue;
    assert.ok(!names.has(name), `duplicate top-level declaration: ${name} (lines ${names.get(name) || '?'})`);
    names.set(name, name);
  }
});

check('no dynamic code execution, network calls or javascript: URLs', () => {
  for (const pattern of [/javascript:/i, /\beval\s*\(/, /new\s+Function\b/, /\bwindow\.open\s*\(/, /\bfetch\s*\(/, /XMLHttpRequest/, /WebSocket/, /document\.write\s*\(/]) {
    assert.ok(!pattern.test(js), `forbidden pattern: ${pattern}`);
  }
});

check('financial constants and copy have one source of truth', () => {
  assert.match(js, /const TAX_DEFAULTS = \{ individual: 6, organization: 15 \}/);
  assert.match(js, /taxRates: \{ \.\.\.TAX_DEFAULTS \}/);
  assert.match(js, /RECON_TOL/);
  assert.ok(!js.includes('५% टीडीएस'));
  assert.ok(!js.includes('5% TDS is about'));
  assert.ok(!js.includes('TDS is 5 % on individual'));
  assert.ok(!js.includes('withhold 6% for resident individuals'));
  assert.ok(js.includes('`\u00b1${toNeDigits(RECON_TOL)}') || js.includes('±${toNeDigits(RECON_TOL)}'));
  assert.ok(js.includes('±${RECON_TOL}'));
});

check('interest helpers agree and string reference dates are accepted', () => {
  assert.match(js, /if \(typeof refDate === "string"\) refDate = parseBsKey\(refDate\)/);
  assert.match(js, /const math = depositMath\(dep, m\)/);
  assert.match(js, /Math\.pow\(1 \+ r \/ n, n \* endDays \/ 365\)/);
  assert.ok(!js.includes('P*r/12'), 'simple P*r/12 installment formula remains');
});

check('HTML, CSV and ICS injection guards are present', () => {
  assert.ok(js.includes('function safeDataImageUrl('));
  assert.ok(js.includes('function safeBase64('));
  assert.ok(js.includes('function safeMimeType('));
  assert.ok(js.includes('function sanitizeBrand('));
  assert.ok(js.includes('function sanitizeAttachment('));
  assert.ok(js.includes('function sanitizeAuxRecords('));
  assert.ok(js.includes('src="${esc(safeLogo)}"'));
  assert.ok(js.includes('src="${esc(logo)}"'));
  assert.ok(js.includes('src="${esc(src)}"'));
  assert.ok(js.includes('UID:${icsEscape(e.uid)}@fd-manager'));
  assert.match(js, /replace\(\/\\r\/g, "\\\\r"\)/);
  assert.match(js, /const probe = s\.replace\(\/\^\[\\s\\u0000-\\u001F\]\+\/, ""\)/);
  assert.match(js, /\$\{esc\(opts\.title\)\}/);
  assert.match(js, /<p>\$\{esc\(message\)\}<\/p>/);
  assert.ok(js.includes('esc(ins.title)') && js.includes('esc(ins.body)'));
});

check('PIN uses PBKDF2, persisted lockout and truthful screen-lock wording', () => {
  assert.ok(js.includes('const PIN_KDF_ITERATIONS = 210000'));
  assert.ok(js.includes('crypto.subtle.deriveBits'));
  assert.ok(js.includes('lockedUntil'));
  assert.ok(js.includes('Screen lock only'));
  assert.ok(js.includes('does not encrypt stored data'));
  assert.ok(!js.includes('async function hashPin('));
});

check('storage fallback is durable and destructive writes are atomic', () => {
  assert.ok(js.includes('const FALLBACK_KEY = "fdmanager.fallback.v2"'));
  assert.ok(js.includes('STORAGE_MODE = LS ? "localStorage" : "volatile"'));
  assert.ok(js.includes('throw storageUnavailable()'));
  assert.ok(js.includes('commit(ops) {'));
  assert.ok(js.includes('function buildBackupCommit('));
  assert.ok(!js.includes('switching to in-memory store'));
  assert.ok(!js.includes('await Store.clear();'), 'destructive clear must go through Store.commit');
  assert.ok(!js.includes('in-memory (not persistent)'));
});

check('import, restore and form validation are wired up', () => {
  assert.ok(js.includes('function safeNormalizeDep('));
  assert.ok(js.includes('result: w =>'));
  assert.ok(js.includes('buildBackupCommit(data, list, finalMode)'));
  assert.ok(js.includes('buildBackupCommit(payload, list, "merge")'));
  assert.ok(js.includes('function isNativeBackup(d)'));
  assert.ok(js.includes('const arr = Array.isArray(d) ? d : (d && d.deposits)'));
  assert.ok(js.includes('cleanStr(f.cert || f.fdNo || f.receipt || "", 200)'));
  assert.ok(js.includes('const id = "att_" + cleanStr(dep.id, 120) + "_" + uid()'));
  assert.ok(js.includes('redraw();'));
});

check('required docs, tooling and desktop provenance files exist', () => {
  for (const name of [
    'README.md', 'LICENSE', 'BUG-REPORT.md', 'CHANGELOG.md', 'CONTRIBUTING.md',
    'docs/REVIEW-FINDINGS.md', 'docs/FINANCIAL-CALCULATOR-ROADMAP.md',
    'package.json', 'package-lock.json',
    '.gitignore', '.gitattributes', 'SHA256SUMS.txt', '.github/workflows/ci.yml',
    'src/app.js', 'src/app.css', 'src/finance-calculators.js', 'src/index.template.html',
    'desktop/README.md', 'desktop/Cargo.toml', 'desktop/tauri.conf.json',
    'desktop/build.rs', 'desktop/build.sh', 'desktop/src/main.rs',
    'desktop/src/lib.rs', 'desktop/capabilities/default.json',
    'desktop/icons/icon.ico', 'desktop/icons/32x32.png',
    'desktop/icons/128x128.png', 'desktop/icons/128x128@2x.png',
    'scripts/build.js', 'scripts/check.js', 'tests/helpers/load-app.js',
    'tests/finance.test.js', 'tests/security.test.js', 'tests/storage.test.js',
    'tests/finance-calculators.test.js', 'tests/calculator-storage.test.js',
    'tests/android-backup-restore.test.js', 'dist/download.html',
    'dist/desktop-download.html', '.github/workflows/desktop-setup.yml',
    'desktop/package.json', 'desktop/package-lock.json',
    'android/README.md', 'android/settings.gradle', 'android/build.gradle',
    'android/gradle.properties', 'android/app/build.gradle',
    'android/app/src/main/AndroidManifest.xml',
    'android/app/src/main/java/np/fdmanager/test/MainActivity.java',
    '.github/workflows/android-apk.yml'
  ]) assert.ok(exists(name), `missing ${name}`);
  const pkg = JSON.parse(read('package.json'));
  for (const script of ['build', 'check', 'test', 'verify']) assert.ok(pkg.scripts[script], `missing npm script ${script}`);
  assert.equal(pkg.version, '1.5.0', 'package version should be 1.5.0');
  assert.equal(JSON.parse(read('package-lock.json')).version, '1.5.0', 'lockfile version should be 1.5.0');
  assert.ok(read('.gitattributes').includes('*.msi binary'));
  assert.ok(read('.gitattributes').includes('*.exe binary'));
  const ci = read('.github/workflows/ci.yml');
  assert.ok(ci.includes('npm run verify'));
  const apkWorkflow = read('.github/workflows/android-apk.yml');
  assert.ok(apkWorkflow.includes('gradle assembleDebug'));
  assert.ok(apkWorkflow.includes('actions/upload-artifact@v4'));
  assert.ok(apkWorkflow.includes('npm run verify'));
  assert.ok(apkWorkflow.includes('contents: write'));
  assert.ok(apkWorkflow.includes('gh release create'));
  assert.ok(apkWorkflow.includes('gh release upload'));
  assert.ok(apkWorkflow.includes('git add -f dist/FD-Manager-1.5.0-debug.apk'));
  const androidMain = read('android/app/src/main/java/np/fdmanager/test/MainActivity.java');
  assert.ok(androidMain.includes('onShowFileChooser'), 'Android backup file chooser is missing');
  assert.ok(androidMain.includes('setOnApplyWindowInsetsListener'), 'display-cutout insets are missing');
  assert.ok(androidMain.includes('--fd-safe-top'), 'native safe-area variable is missing');
  assert.ok(js.includes('function readTextFile('), 'FileReader-compatible backup reader is missing');
  assert.ok(css.includes('--fd-safe-top'), 'safe-area CSS is missing');
  assert.ok(template.includes('viewport-fit=cover'), 'viewport-fit=cover is missing');
  const desktopWorkflow = read('.github/workflows/desktop-setup.yml');
  assert.ok(desktopWorkflow.includes('runs-on: windows-latest'));
  assert.ok(desktopWorkflow.includes('npm ci'));
  assert.ok(desktopWorkflow.includes('npm run build'));
  assert.ok(desktopWorkflow.includes('gh release create'));
  assert.ok(desktopWorkflow.includes('gh release upload'));
  assert.ok(desktopWorkflow.includes('git add -f dist/FD-Manager-1.5.0-Setup.exe'));
  const desktopPkg = JSON.parse(read('desktop/package.json'));
  assert.equal(desktopPkg.version, '1.5.0');
  assert.equal(desktopPkg.devDependencies['@tauri-apps/cli'], '2.13.1');
  assert.ok(desktopPkg.scripts.build.includes('nsis,msi'), 'Tauri NSIS/WiX build targets are missing');
  assert.equal(JSON.parse(read('desktop/package-lock.json')).version, '1.5.0');
  const cargo = read('desktop/Cargo.toml');
  assert.ok(cargo.includes('version = "1.5.0"'));
  assert.ok(cargo.includes('name = "fd_manager_lib"'));
  assert.ok(cargo.includes('tauri-build = { version = "=2.8.1"'));
  assert.ok(cargo.includes('tauri = { version = "=2.13.1"'));
  const tauriConfig = JSON.parse(read('desktop/tauri.conf.json'));
  assert.equal(tauriConfig.version, '1.5.0');
  assert.deepEqual(tauriConfig.bundle.targets, ['nsis', 'msi']);
  assert.equal(tauriConfig.bundle.windows.wix.version, '1.5.0.0');
  assert.ok(read('desktop/build.sh').includes('npm run build'));
});

check('all tracked binary checksums match SHA256SUMS.txt', () => {
  const lines = read('SHA256SUMS.txt').trim().split(/\r?\n/);
  assert.ok(lines.length >= 1, 'SHA256SUMS.txt is empty');
  for (const line of lines) {
    const [expected, file] = line.trim().split(/\s+/);
    assert.ok(file, `invalid checksum line: ${line}`);
    const actual = crypto.createHash('sha256')
      .update(fs.readFileSync(path.join(root, file)))
      .digest('hex');
    assert.equal(actual, expected, `checksum mismatch for ${file}`);
  }
});

check('bug report is current and does not repeat disproven claims', () => {
  const report = read('BUG-REPORT.md');
  assert.ok(report.includes('2026-12-14'));
  assert.ok(!report.includes('FD-Manager (updated) (2).html'));
  assert.ok(!report.includes('~300 interactions'));
  assert.ok(!report.includes('300 interactions'));
  assert.ok(!report.includes('FD-Manager-Setup-1.4.0-win.exe'));
  assert.ok(!report.includes('android/FD-Manager.apk'));
  assert.ok(!report.includes('fdmanager\n'), 'debug keystore credential must not be documented');
  assert.ok(!/password[^\n]*fdmanager/i.test(report));
  assert.ok(report.includes('No browser automation'));
});


check('calculator engine, hub and BS/AD date adapter are wired up', () => {
  assert.ok(js.includes('const FINANCE_CALC = (() => {'));
  assert.ok(js.includes('function emiSchedule(input)'));
  assert.ok(js.includes('const CALCULATOR_DEFS = ['));
  assert.ok(js.includes('function renderCalculator(view) {'));
  assert.ok(js.includes('function renderFdInterestCalculator(container, def) {'));
  assert.ok(js.includes('function renderEmiCalculator(container, def) {'));
  assert.ok(js.includes('function parseCalendarDate(value, calendar) {'));
  assert.ok(js.includes('function addCalendarMonths(value, months, calendar) {'));
  assert.ok(js.includes('function buildEmiDueDates(start, calendar, periods, periodsPerYear, timing) {'));
  assert.ok(js.includes('FINANCE_CALC.emiSchedule({'));
});

check('calculator scenarios are sanitised, backed up and cleared atomically', () => {
  assert.ok(js.includes('function sanitizeCalcScenarios(arr, max = 100) {'));
  assert.ok(js.includes('calcScenarios: S.calcScenarios || []'));
  assert.ok(js.includes('appVersion: 3'));
  assert.ok(js.includes('sanitizeCalcScenarios(await Store.kvGet("calcScenarios", []) || [])'));
  assert.ok(js.includes('if (d && d.app === "FD Manager" && Array.isArray(d.calcScenarios)) return true;'));
  assert.ok(js.includes('key: "calcScenarios"'));
  assert.ok(js.includes('next.calcScenarios = value;'));
  assert.ok(js.includes('S.calcScenarios = [];'));
});

check('EMI calculator uses safe CSV, print and scenario actions', () => {
  assert.ok(js.includes('downloadCsvText(toCSV(csvRows), `emi-schedule-'));
  assert.ok(js.includes('printHtml(L3("कर्जा / ईएमआई", "Loan / EMI")'));
  assert.ok(js.includes('id="calcSave"'));
  assert.ok(js.includes('id="calcSaveAs"'));
  assert.ok(js.includes('data-scenario-action="load"'));
  assert.ok(js.includes('data-scenario-action="rename"'));
  assert.ok(js.includes('data-scenario-action="duplicate"'));
  assert.ok(js.includes('data-scenario-action="delete"'));
});


check('RD/SIP and goal planner engines, tabs and date helpers are wired up', () => {
  assert.ok(js.includes('function recurringDepositSchedule(input)'));
  assert.ok(js.includes('function goalProjection(input)'));
  assert.ok(js.includes('function solveCagr('));
  assert.ok(js.includes('function solvePresentValue('));
  assert.ok(js.includes('function solveRequiredContribution('));
  assert.ok(js.includes('function renderSipCalculator(container, def) {'));
  assert.ok(js.includes('function renderGoalCalculator(container, def) {'));
  assert.ok(js.includes('FINANCE_CALC.recurringDepositSchedule({'));
  assert.ok(js.includes('FINANCE_CALC.goalProjection({'));
  assert.ok(js.includes('function buildContributionDueDates('));
  assert.ok(js.includes('function buildGoalYearLabels('));
  assert.ok(js.includes('function deriveSipPeriodsFromDates('));
});

check('all four calculator tabs are ready and scenario inputs are typed', () => {
  assert.ok(js.includes('id: "sip", icon: "↗", en: "RD / SIP", ne: "आवर्ती / SIP", status: "ready"'));
  assert.ok(js.includes('id: "goal", icon: "◎", en: "Goal planner", ne: "लक्ष्य योजना", status: "ready"'));
  assert.ok(js.includes('["fdInterest", "emi", "sip", "goal"].includes(raw.tool)'));
  assert.ok(js.includes('if (tool === "sip") return sanitizeSipInput(input);'));
  assert.ok(js.includes('if (tool === "goal") return sanitizeGoalInput(input);'));
  assert.ok(js.includes('sip: defaultSipInput(), goal: defaultGoalInput()'));
  assert.ok(js.includes('if (tool === "sip") return sanitizeSipInput(S.calcHub.sip);'));
  assert.ok(js.includes('if (tool === "goal") return sanitizeGoalInput(S.calcHub.goal);'));
});

check('calculator results are accessible and export/print safely', () => {
  assert.ok(js.includes('aria-controls="calcTool"'));
  assert.ok(js.includes('aria-live="polite"'));
  assert.ok(js.includes('scope="col"'));
  assert.ok(js.includes('id="sipOut" aria-live="polite"'));
  assert.ok(js.includes('id="goalOut" aria-live="polite"'));
  assert.ok(js.includes('downloadCsvText(toCSV(csvRows), `sip-schedule-'));
  assert.ok(js.includes('printHtml(L3("आवर्ती / SIP", "RD / SIP")'));
  assert.ok(js.includes('downloadCsvText(toCSV(csvRows), `goal-projection-'));
  assert.ok(js.includes('printHtml(L3("लक्ष्य योजना", "Goal planner")'));
  assert.ok(css.includes('.sip-hero .ch-grad'));
  assert.ok(css.includes('.goal-hero .ch-grad'));
  assert.ok(css.includes('.input:disabled'));
  assert.ok(css.includes('@media (max-width: 700px)'));
});


check('mobile drawer and controls are scrollable, reachable and touch sized', () => {
  assert.ok(js.includes('class="side-scroll"'), 'drawer needs a dedicated scroll container');
  assert.ok(js.includes('id="sideCloseBtn"'), 'drawer needs a visible close control');
  assert.ok(js.includes('function setSide(open)') && js.includes('function applySide(open)'));
  assert.ok(js.includes('window.addEventListener("popstate"'), 'hardware back must close the drawer');
  assert.ok(js.includes('hist.pushState({ fdDrawer: true }, "")'), 'drawer must own a history entry');
  assert.ok(js.includes('classList.contains("open")'), 'Escape must close the drawer');
  assert.ok(js.includes('aria-label="${L3("मेनु", "Menu")}"'), 'menu label must be bilingual');
  assert.ok(css.includes('.side-scroll {') && css.includes('min-height: 0'));
  assert.ok(css.includes('overflow-y: auto') && css.includes('touch-action: pan-y'));
  assert.ok(css.includes('body.drawer-open { overflow: hidden; }'));
  assert.ok(css.includes('width: var(--side-w); max-width: 88vw;'));
  assert.ok(css.includes('.side-close { display: grid; }'));
  assert.ok(css.includes('min-height: 44px') && css.includes('min-height: 48px'));
  assert.ok(css.includes('overflow-x: auto') && css.includes('flex: 1 0 58px'));
  assert.ok(css.includes('.modal-foot .btn { min-height: 44px;'));
  assert.ok(css.includes('--fd-safe-top') && template.includes('viewport-fit=cover'));
  const androidMain = read('android/app/src/main/java/np/fdmanager/test/MainActivity.java');
  assert.ok(androidMain.includes('setLoadWithOverviewMode(false)'), 'WebView must honour device-width');
  assert.ok(androidMain.includes('setLayoutAlgorithm(WebSettings.LayoutAlgorithm.NORMAL)'));
  assert.ok(androidMain.includes('setNestedScrollingEnabled(true)'));
  assert.ok(androidMain.includes('setOverScrollMode(View.OVER_SCROLL_IF_CONTENT_SCROLLS)'));
});

check('binary release workflows publish sequentially and keep checksums current', () => {
  const apk = read('.github/workflows/android-apk.yml');
  const desktop = read('.github/workflows/desktop-setup.yml');
  for (const workflow of [apk, desktop]) {
    assert.ok(workflow.includes('group: fd-manager-release-${{ github.ref }}'));
    assert.ok(workflow.includes('cancel-in-progress: false'));
    assert.ok(workflow.includes('fetch-depth: 0'));
    assert.ok(workflow.includes('for attempt in 1 2 3 4 5'));
    assert.ok(workflow.includes('git rebase --autostash "origin/$GITHUB_REF_NAME"'));
  }
  assert.ok(desktop.includes("Path('SHA256SUMS.txt')"), 'desktop publish must refresh central checksums');
  assert.ok(desktop.includes('git add -f dist/FD-Manager-1.5.0-Setup.exe dist/FD-Manager-1.5.0-Setup.msi dist/FD-Manager-1.5.0-Setup.sha256 dist/desktop-download.html SHA256SUMS.txt'));
  assert.ok(apk.includes('scrollable side menu'), 'APK release notes should mention the touch fix');
  assert.ok(read('android/README.md').includes('## Touch and responsive layout'), 'Android touch documentation is missing');
  assert.ok(read('CHANGELOG.md').includes('touch-friendly mobile navigation'), 'changelog is missing the mobile fix');
});

console.log('\nAll static checks passed.');
