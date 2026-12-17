#!/usr/bin/env node
'use strict';

/**
 * Static and repository-level verification suite. Zero external dependencies.
 */
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { buildHtml } = require('./build');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const readBuf = rel => fs.readFileSync(path.join(root, rel));
const exists = rel => fs.existsSync(path.join(root, rel));

const pkg = JSON.parse(read('package.json'));
const version = pkg.version;

const checks = [];
const check = (name, fn) => checks.push({ name, fn });

check('generated index.html matches src/ and scripts/build.js deterministically', () => {
  const first = buildHtml();
  const second = buildHtml();
  assert.equal(first.html, second.html, 'buildHtml() must be deterministic');
  const disk = read('index.html');
  assert.equal(disk, first.html, 'index.html is stale — run npm run build');
  assert.equal(first.version, version);
  assert.equal(first.handlers.length, 0, 'no inline event handlers should be collected');
  assert.match(first.scriptHash, /^[A-Za-z0-9+/]+=*$/);
});

check('meta CSP uses strict script hash without unsafe-hashes or ignored frame-ancestors', () => {
  const html = read('index.html');
  const built = buildHtml();
  const cspMatch = /http-equiv="Content-Security-Policy"\s+content="([^"]+)"/.exec(html);
  assert.ok(cspMatch, 'CSP meta tag missing');
  const csp = cspMatch[1];
  assert.ok(csp.includes(`script-src 'sha256-${built.scriptHash}'`), 'script-src hash mismatch');
  assert.ok(!csp.includes('unsafe-inline') || !csp.split(';').find(d => d.trim().startsWith('script-src')).includes('unsafe-inline'));
  assert.ok(!csp.includes('unsafe-hashes'), 'unsafe-hashes must not appear in CSP');
  assert.ok(!csp.includes('__HANDLER_HASH__'), 'unreplaced __HANDLER_HASH__ placeholder');
  assert.ok(!csp.includes('__SCRIPT_HASH__'), 'unreplaced __SCRIPT_HASH__ placeholder');
  assert.ok(!csp.includes('frame-ancestors'), 'frame-ancestors is ignored inside <meta> CSP');
  assert.ok(csp.includes("connect-src 'none'"), 'connect-src must stay none in standalone index.html');
  assert.ok(!/<meta\s+name="fd-api-base"/i.test(html.replace(/<script>[\s\S]*?<\/script>/, '')), 'standalone index.html must not embed fd-api-base meta tag');
  assert.ok(csp.includes("object-src 'none'"), 'object-src must stay none');
});

check('generated index.html inline script parses and has no syntax or duplicate top-level binding errors', () => {
  const html = read('index.html');
  const m = /<script>([\s\S]*?)<\/script>/.exec(html);
  assert.ok(m, 'inline script missing');
  const js = m[1];
  new vm.Script(js, { filename: 'index.html:inline-script' });

  for (const rel of ['src/finance-calculators.js', 'src/auto-backup.js', 'src/app.js', 'scripts/build.js', 'scripts/check.js']) {
    execFileSync(process.execPath, ['--check', path.join(root, rel)], { stdio: 'pipe' });
  }

  // Scan top-level declarations (depth 0) for duplicate names, tracking real line numbers.
  const lines = js.split('\n');
  let depth = 0;
  let inBlockComment = false;
  const names = new Map();
  const declRe = /^(?:const|let|class|async\s+function|function)\s+([A-Za-z_$][\w$]*)\b/;
  for (let idx = 0; idx < lines.length; idx++) {
    let line = lines[idx];
    if (inBlockComment) {
      const end = line.indexOf('*/');
      if (end === -1) continue;
      line = line.slice(end + 2);
      inBlockComment = false;
    }
    const stripped = line.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/, '');
    if (depth === 0) {
      const dm = declRe.exec(stripped.trim());
      if (dm) {
        const name = dm[1];
        if (names.has(name)) {
          throw new Error(`Duplicate top-level declaration "${name}" at line ${idx + 1} (previous at line ${names.get(name)})`);
        }
        names.set(name, idx + 1);
      }
    }
    if (stripped.includes('/*')) inBlockComment = true;
    const noStrings = stripped
      .replace(/`(?:\\.|[^`\\])*`/g, '')
      .replace(/'(?:\\.|[^'\\])*'/g, '')
      .replace(/"(?:\\.|[^"\\])*"/g, '');
    for (const ch of noStrings) {
      if (ch === '{') depth++;
      else if (ch === '}') depth = Math.max(0, depth - 1);
    }
  }
});

check('no inline on*= event handlers, legacy ₹ glyph, or removed dead symbols remain in src/', () => {
  const tpl = read('src/index.template.html');
  const js = read('src/app.js');
  assert.ok(!/\bon[a-z]+\s*=/i.test(tpl), 'inline on*= handler in template');
  assert.ok(!/<[a-z][a-z0-9-]*\s[^<>]*?\bon(?:click|change|input|submit|keydown|keyup|mouseover|focus|blur|load|error)\s*=/i.test(js), 'inline on*= handler in app.js');
  const ab = read('src/auto-backup.js');
  assert.ok(!/\bfetch\s*\(/.test(ab), 'auto-backup.js must not call fetch()');
  assert.ok(!/\bXMLHttpRequest\b|\bWebSocket\b|\beval\s*\(|\bnew\s+Function\b/.test(ab), 'unsafe sink in auto-backup.js');
  assert.ok(!/\binnerHTML\b/.test(ab), 'auto-backup.js should not write innerHTML');
  assert.ok(!js.includes('₹') && !ab.includes('₹'), 'stray ₹ currency symbol in src/ (use ₨)');
  for (const dead of ['diffDaysJs2', 'liveStatus', 'NAV_GROUPS', 'renderPlannedCalculator', 'diffFields', 'showAudit', 'isDesktopShell']) {
    assert.ok(!new RegExp(`\\b${dead}\\b`).test(js), `dead symbol ${dead} still referenced in app.js`);
  }
});

check('network calls are restricted to the opt-in same-origin API helper and unsafe sinks stay absent', () => {
  const js = read('src/app.js');
  const fetchCalls = js.match(/\bfetch\s*\(/g) || [];
  assert.equal(fetchCalls.length, 1, 'fetch() may only appear once inside apiRequest()');
  assert.ok(js.includes('function getApiBase()') && js.includes('/^\\/(?!\\/)/'), 'getApiBase() must allow only relative same-origin paths');
  assert.ok(js.includes('credentials: "same-origin"'), 'apiRequest() must use same-origin credentials');
  assert.ok(!/\bXMLHttpRequest\b/.test(js), 'XMLHttpRequest should not be used');
  assert.ok(!/\bWebSocket\b/.test(js), 'WebSocket should not be used');
  assert.ok(!/\beval\s*\(/.test(js), 'eval() forbidden');
  assert.ok(!/\bnew\s+Function\b/.test(js), 'new Function() forbidden');
});

check('PIN KDF uses PBKDF2 via requireSubtleCrypto and backup commit uses selected mode', () => {
  const js = read('src/app.js');
  assert.ok(js.includes('requireSubtleCrypto()'), 'missing requireSubtleCrypto() helper');
  assert.ok(js.includes('subtle.deriveBits'), 'PBKDF2 deriveBits missing');
  assert.ok(js.includes('PBKDF2'), 'PBKDF2 algorithm missing');
  assert.ok(js.includes('buildBackupCommit(payload,'), 'buildBackupCommit call missing');
  assert.ok(js.includes('verifyCurrentPinPrompt'), 'PIN change confirmation missing');
});

check('navigation drawer, modal history stack and safe-area CSS stay intact', () => {
  const js = read('src/app.js');
  const css = read('src/app.css');
  assert.ok(js.includes('fdDrawer: true'), 'drawer history state missing');
  assert.ok(js.includes('fdModal: true'), 'modal history state missing');
  assert.ok(js.includes('function setSide(') && js.includes('function applySide('), 'drawer helpers missing');
  assert.ok(css.includes('--fd-safe-top') && css.includes('--fd-safe-bottom'), 'Android safe-area CSS bridge missing');
  assert.ok(css.includes('--fd-safe-left') && css.includes('--fd-safe-right'), 'horizontal safe-area CSS bridge missing');
});

check('version numbers are synchronised across package.json, src/app.js, desktop and android', () => {
  const js = read('src/app.js');
  assert.ok(js.includes(`APP_VERSION = "${version}"`), 'src/app.js APP_VERSION out of sync');
  const desktopPkg = JSON.parse(read('desktop/package.json'));
  assert.equal(desktopPkg.version, version, 'desktop/package.json version mismatch');
  const tauriConf = JSON.parse(read('desktop/tauri.conf.json'));
  assert.equal(tauriConf.version, version, 'desktop/tauri.conf.json version mismatch');
  const cargo = read('desktop/Cargo.toml');
  assert.ok(cargo.includes(`version = "${version}"`), 'desktop/Cargo.toml version mismatch');
  const gradle = read('android/app/build.gradle');
  assert.ok(gradle.includes('package.json') && gradle.includes('versionName appVersionName'),
    'android/app/build.gradle should derive versionName from package.json');
});

check('desktop Tauri wrapper pins compatible versions and enforces offline navigation guard', () => {
  const cargo = read('desktop/Cargo.toml');
  assert.ok(cargo.includes('tauri = { version = "=2.13.1"'), 'tauri version pin changed unexpectedly');
  assert.ok(cargo.includes('tauri-build = { version = "=2.8.1"'), 'tauri-build latest compatible 2.x pin changed unexpectedly');
  assert.ok(cargo.includes('rfd = '), 'desktop rfd dependency for folder picker missing');
  const libRs = read('desktop/src/lib.rs');
  assert.ok(libRs.includes('on_navigation') && libRs.includes('offline_guard'), 'desktop offline navigation guard missing');
  assert.ok(libRs.includes('backup::backup_dir') && libRs.includes('backup::pick_backup_dir')
    && libRs.includes('backup::clear_backup_dir') && libRs.includes('backup::write_backup'),
    'desktop backup Tauri commands missing from invoke_handler');
  const backupRs = read('desktop/src/backup.rs');
  assert.ok(backupRs.includes('app_config_dir'), 'desktop backup folder must persist in app_config_dir');
  assert.ok(backupRs.includes('fd-manager-auto-backup-'), 'desktop backup filename prefix missing');
  const tauriConf = JSON.parse(read('desktop/tauri.conf.json'));
  assert.equal(tauriConf.app.security.csp, null, 'keep Tauri CSP null to avoid conflicting with HTML meta CSP');
  assert.equal(tauriConf.app.withGlobalTauri, false, 'withGlobalTauri should remain false');
  assert.equal(tauriConf.bundle.windows.allowDowngrades, false, 'allowDowngrades should be false');
});

check('Android wrapper hardens WebView, insets, back navigation, backup rules and export size', () => {
  const java = read('android/app/src/main/java/np/fdmanager/test/MainActivity.java');
  assert.ok(java.includes('setAllowFileAccess(false)'));
  assert.ok(java.includes('setAllowContentAccess(false)'));
  assert.ok(java.includes('setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW)'));
  assert.ok(java.includes('setGeolocationEnabled(false)'));
  assert.ok(java.includes('X-Frame-Options'));
  assert.ok(java.includes('Cross-Origin-Opener-Policy'));
  assert.ok(java.includes('Permissions-Policy'));
  assert.ok(java.includes('--fd-safe-top') && java.includes('--fd-safe-bottom')
    && java.includes('--fd-safe-left') && java.includes('--fd-safe-right'));
  assert.ok(java.includes('OnBackInvokedCallback'));
  assert.ok(java.includes('onRenderProcessGone'));
  assert.ok(java.includes('destroyWebView'));
  assert.ok(java.includes('MAX_SAVE_BYTES'));
  assert.ok(java.includes('writeAutoBackup') && java.includes('AUTO_BACKUP_PREFIX'));
  assert.ok(java.includes('url.getPort() == -1') && java.includes('url.getUserInfo() == null'));

  const manifest = read('android/app/src/main/AndroidManifest.xml');
  assert.ok(manifest.includes('android:allowBackup="false"'));
  assert.ok(manifest.includes('android:fullBackupContent="false"'));
  assert.ok(manifest.includes('android:dataExtractionRules="@xml/data_extraction_rules"'));
  assert.ok(manifest.includes('android:enableOnBackInvokedCallback="true"'));
  assert.ok(exists('android/app/src/main/res/xml/data_extraction_rules.xml'));
  assert.ok(exists('android/app/src/main/res/values-v27/styles.xml'));
  assert.ok(exists('android/app/src/main/res/values-v28/styles.xml'));
  assert.ok(!read('android/app/src/main/res/values/styles.xml').includes('windowLayoutInDisplayCutoutMode'),
    'API 28 attribute must only live in values-v28/styles.xml');
});

check('legacy unverified 1.4.0 MSI is removed and SHA256SUMS.txt matches all tracked deliverables', () => {
  assert.ok(!exists('FD-Manager-1.4.0-tauri.msi'), 'legacy FD-Manager-1.4.0-tauri.msi must not be present');
  const sums = read('SHA256SUMS.txt').trim().split('\n').filter(Boolean);
  assert.ok(sums.length >= 3, 'SHA256SUMS.txt must cover exe, msi and apk');
  const seen = new Set();
  for (const line of sums) {
    const m = /^([0-9a-f]{64})\s+(.+)$/.exec(line.trim());
    assert.ok(m, `malformed SHA256SUMS.txt line: ${line}`);
    const [, expected, rel] = m;
    assert.ok(exists(rel), `missing checksummed file: ${rel}`);
    const actual = crypto.createHash('sha256').update(readBuf(rel)).digest('hex');
    assert.equal(actual, expected, `SHA-256 mismatch for ${rel}`);
    seen.add(rel);
  }
  assert.ok(seen.has(`dist/FD-Manager-${version}-Setup.exe`));
  assert.ok(seen.has(`dist/FD-Manager-${version}-Setup.msi`));
  assert.ok(seen.has(`dist/FD-Manager-${version}-debug.apk`));
});

check('dist download pages are valid UTF-8 with LF line endings', () => {
  const decoder = new TextDecoder('utf-8', { fatal: true });
  for (const rel of ['dist/download.html', 'dist/desktop-download.html']) {
    if (!exists(rel)) continue;
    const buf = readBuf(rel);
    assert.ok(!buf.includes(0x0d), `${rel} contains CR line endings`);
    decoder.decode(buf);
  }
});

check('CI workflows verify freshness, restrict auto-publish to main, and use UTF-8/LF writes', () => {
  const ci = read('.github/workflows/ci.yml');
  assert.ok(ci.includes('git diff --exit-code index.html'), 'ci.yml should fail on stale index.html');

  const apk = read('.github/workflows/android-apk.yml');
  assert.ok(!apk.includes("- '**'"), 'android-apk.yml should not auto-publish on every branch');
  assert.ok(apk.includes('scrollable side menu'));
  assert.ok(apk.includes("encoding='utf-8', newline='\\n'"));
  assert.ok(apk.indexOf('publish_with_retry\n') < apk.indexOf('gh release create'),
    'android-apk.yml should push git changes before creating a release');

  const desktop = read('.github/workflows/desktop-setup.yml');
  assert.ok(!desktop.includes("- '**'"), 'desktop-setup.yml should not auto-publish on every branch');
  assert.ok(desktop.includes("encoding='utf-8', newline='\\n'"));
  assert.ok(desktop.indexOf('publish_with_retry\n') < desktop.indexOf('gh release create'),
    'desktop-setup.yml should push git changes before creating a release');
});

check('Python FastAPI backend files are present and configured', () => {
  for (const rel of [
    'backend/requirements.txt',
    'backend/requirements-dev.txt',
    'backend/pyproject.toml',
    'backend/.env.example',
    'backend/README.md',
    'backend/app/main.py',
    'backend/app/config.py',
    'backend/app/db.py',
    'backend/app/models.py',
    'backend/app/auth.py',
    'backend/app/repository.py',
    'backend/tests/test_api.py'
  ]) {
    assert.ok(exists(rel), `missing backend file: ${rel}`);
  }
  const mainPy = read('backend/app/main.py');
  assert.ok(mainPy.includes("connect-src 'self'"), 'FastAPI must enable same-origin connect-src when serving /');
  assert.ok(mainPy.includes('name="fd-api-base"'), 'FastAPI must inject fd-api-base meta tag when serving /');
  const gi = read('.gitignore');
  assert.ok(gi.includes('backend/.venv/') && gi.includes('backend/data/'), '.gitignore must ignore backend venv and SQLite data');
});

check('documentation and changelog are present and record current layout', () => {
  assert.ok(read('android/README.md').includes('## Touch and responsive layout'));
  assert.ok(read('CHANGELOG.md').toLowerCase().includes('touch-friendly mobile navigation'));
  assert.ok(read('BUG-REPORT.md').includes('2026-12-17'));
  assert.ok(read('.gitattributes').includes('*.apk binary'));
  assert.ok(read('.gitattributes').includes('eol=lf'));
});

let failed = 0;
for (const c of checks) {
  try {
    c.fn();
    console.log(`PASS  ${c.name}`);
  } catch (err) {
    failed++;
    console.error(`FAIL  ${c.name}`);
    console.error(`      ${err.stack || err.message}`);
  }
}

console.log(`\n${checks.length - failed}/${checks.length} checks passed.`);
if (failed > 0) process.exit(1);
