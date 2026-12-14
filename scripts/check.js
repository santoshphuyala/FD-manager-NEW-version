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
const js = read('src/app.js');
const html = read('index.html');
const template = read('src/index.template.html');

function check(name, fn) {
  fn();
  console.log('ok  -', name);
}

check('generated index.html matches src/ exactly', () => {
  assert.equal(html, buildHtml().html, 'run `npm run build` after editing src/');
});

check('CSP hashes match the inlined script and inline event handlers', () => {
  const built = buildHtml();
  const meta = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html);
  assert.ok(meta, 'CSP meta tag is missing');
  const csp = meta[1];
  assert.ok(csp.includes(`'sha256-${built.scriptHash}'`));
  assert.ok(csp.includes(`'sha256-${built.handlerHash}'`));
  assert.ok(csp.includes("'unsafe-hashes'"));
  const scriptSrc = /script-src ([^;]+)/.exec(csp);
  assert.ok(scriptSrc, 'script-src directive is missing');
  assert.ok(!scriptSrc[1].includes("'unsafe-inline'"), 'script-src must not allow arbitrary inline scripts');
  assert.ok(!csp.includes("'unsafe-eval'"));
  for (const directive of ["connect-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"]) {
    assert.ok(csp.includes(directive), `missing CSP directive: ${directive}`);
  }
  assert.equal(built.handlers.length, 1);
  assert.equal(built.handlers[0], 'event.stopPropagation()');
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
    'docs/REVIEW-FINDINGS.md', 'package.json', 'package-lock.json',
    '.gitignore', '.gitattributes', 'SHA256SUMS.txt', '.github/workflows/ci.yml',
    'src/app.js', 'src/app.css', 'src/index.template.html',
    'desktop/README.md', 'desktop/Cargo.toml', 'desktop/tauri.conf.json',
    'desktop/build.rs', 'desktop/build.sh', 'desktop/src/main.rs',
    'desktop/src/lib.rs', 'desktop/capabilities/default.json',
    'desktop/icons/icon.ico', 'desktop/icons/32x32.png',
    'desktop/icons/128x128.png', 'desktop/icons/128x128@2x.png',
    'scripts/build.js', 'scripts/check.js', 'tests/helpers/load-app.js',
    'tests/finance.test.js', 'tests/security.test.js', 'tests/storage.test.js'
  ]) assert.ok(exists(name), `missing ${name}`);
  const pkg = JSON.parse(read('package.json'));
  for (const script of ['build', 'check', 'test', 'verify']) assert.ok(pkg.scripts[script], `missing npm script ${script}`);
  assert.ok(read('.gitattributes').includes('*.msi binary'));
  const ci = read('.github/workflows/ci.yml');
  assert.ok(ci.includes('npm run verify'));
});

check('installer checksum matches the tracked MSI', () => {
  const expected = read('SHA256SUMS.txt').trim().split(/\s+/)[0];
  const actual = crypto.createHash('sha256')
    .update(fs.readFileSync(path.join(root, 'FD-Manager-1.4.0-tauri.msi')))
    .digest('hex');
  assert.equal(expected, actual);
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

console.log('\nAll static checks passed.');
