'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, fakeLocalStorage, fakeElement } = require('./helpers/load-app.js');

function seedDeposit(app, id = 'dep_1', principal = 100000) {
  app.run(`
    S.deps.push(normalizeDep({
      id: ${JSON.stringify(id)}, holder: 'Ram', bank: 'Nabil Bank',
      principal: ${principal}, rate: 9.5, startDate: '2081-01-01',
      maturityDate: '2082-01-01', payout: 'onMaturity', compounding: 'quarterly'
    }));
  `);
}

test('AUTO_BACKUP filename formatting and validation protect manual backups and reject unsafe names', () => {
  const app = loadApp();
  const d = 'new Date("2026-12-17T08:05:09.042Z")';
  const first = app.run(`AUTO_BACKUP.formatFilename(${d})`);
  assert.equal(first, 'fd-manager-auto-backup-20261217-080509.json');
  const second = app.run(`AUTO_BACKUP.formatFilename(${d}, ${JSON.stringify(first)})`);
  assert.equal(second, 'fd-manager-auto-backup-20261217-080509-042.json');

  assert.equal(app.run(`AUTO_BACKUP.isValidFilename(${JSON.stringify(first)})`), true);
  assert.equal(app.run(`AUTO_BACKUP.isValidFilename(${JSON.stringify(second)})`), true);

  for (const bad of [
    '',
    'fd-manager-backup-20830902-1200.json',
    'fd-manager-auto-backup-.json',
    'fd-manager-auto-backup-20261217.txt',
    '../fd-manager-auto-backup-20261217.json',
    'fd-manager-auto-backup-a/b.json',
    'fd-manager-auto-backup-a\\b.json',
    'fd-manager-auto-backup-a..b.json',
    'fd-manager-auto-backup-a:b.json',
    'fd-manager-auto-backup-a b.json',
    'fd-manager-auto-backup-a\nb.json',
    `fd-manager-auto-backup-${'x'.repeat(120)}.json`
  ]) {
    assert.equal(app.run(`AUTO_BACKUP.isValidFilename(${JSON.stringify(bad)})`), false, `should reject ${JSON.stringify(bad)}`);
  }
});

test('Tauri desktop bridge routes backup_dir, pick_backup_dir, clear_backup_dir, write_backup without passing paths', async () => {
  const calls = [];
  let savedDir = null;
  let written = [];
  const tauriInvoke = async (cmd, args) => {
    calls.push({ cmd, args });
    if (cmd === 'backup_dir') return savedDir;
    if (cmd === 'pick_backup_dir') {
      savedDir = 'C:\\Users\\Santosh\\Dropbox\\FD Backups';
      return savedDir;
    }
    if (cmd === 'clear_backup_dir') {
      savedDir = null;
      return null;
    }
    if (cmd === 'write_backup') {
      assert.ok(args && typeof args === 'object');
      assert.deepEqual(Object.keys(args).sort(), ['content', 'filename', 'keep']);
      assert.equal('dir' in args, false);
      assert.equal('path' in args, false);
      written.push(args);
      return { filename: args.filename, bytes: Buffer.byteLength(args.content), pruned: 1, location: savedDir };
    }
    throw new Error(`unexpected command: ${cmd}`);
  };

  const storage = fakeLocalStorage();
  const app = loadApp({ tauriInvoke, localStorage: storage });
  app.run('S.ready = true;');
  seedDeposit(app, 'dep_desk', 250000);
  // Seed PIN state to confirm it is never included in backup JSON.
  await app.run('Store.kvSet("pinEnabled", true); Store.kvSet("pinHash", "secret-hash");');

  const st0 = app.run('AUTO_BACKUP_CTRL.getState()');
  assert.equal(st0.platform, 'tauri');
  assert.equal(st0.config.destination, 'folder');
  assert.equal(st0.config.enabled, false);
  assert.equal(st0.config.keep, 40);

  // Without a picked folder, run reports needs_folder.
  const missing = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(missing.reason, 'needs_folder');
  assert.equal(written.length, 0);

  // Pick a folder.
  const picked = await app.run('AUTO_BACKUP_CTRL.pickDir()');
  assert.equal(picked, 'C:\\Users\\Santosh\\Dropbox\\FD Backups');

  // Scheduled run writes once.
  const r1 = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(r1.ok, true);
  assert.equal(r1.skipped, false);
  assert.equal(r1.pruned, 1);
  assert.equal(written.length, 1);
  assert.match(written[0].filename, /^fd-manager-auto-backup-\d{8}-\d{6}\.json$/);
  assert.equal(written[0].keep, 40);

  const payload = JSON.parse(written[0].content);
  assert.equal(payload.app, 'FD Manager');
  assert.equal(payload.appVersion, 3);
  assert.equal(payload.autoBackup, true);
  assert.equal(payload.deposits.length, 1);
  assert.equal(payload.deposits[0].id, 'dep_desk');
  assert.equal('pinHash' in payload, false);
  assert.equal(written[0].content.includes('secret-hash'), false);

  // Backup restores cleanly through buildBackupCommit.
  const commit = app.run(`buildBackupCommit(${JSON.stringify(payload)}, ${JSON.stringify(payload.deposits)}, 'replace')`);
  assert.equal(commit.next.deps.length, 1);
  assert.equal(commit.next.deps[0].id, 'dep_desk');

  // localStorage config persists without leaking the raw OS folder path.
  const rawCfg = storage.getItem('fdmanager.autoBackup.v1');
  assert.ok(rawCfg);
  assert.equal(rawCfg.includes('Dropbox'), false);
  assert.equal(rawCfg.includes('Santosh'), false);

  // Scheduled run with unchanged data skips writing.
  const r2 = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(r2.ok, true);
  assert.equal(r2.skipped, true);
  assert.equal(r2.reason, 'unchanged');
  assert.equal(written.length, 1);

  // Manual "Back up now" writes even when unchanged.
  const r3 = await app.run('AUTO_BACKUP_CTRL.run({ manual: true })');
  assert.equal(r3.ok, true);
  assert.equal(r3.skipped, false);
  assert.equal(written.length, 2);

  // Mutating data triggers the next scheduled run.
  seedDeposit(app, 'dep_desk_2', 50000);
  const r4 = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(r4.ok, true);
  assert.equal(r4.skipped, false);
  assert.equal(written.length, 3);

  // Clearing the folder calls clear_backup_dir and resets dir.
  await app.run('AUTO_BACKUP_CTRL.clearDir()');
  assert.equal(savedDir, null);
  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().dir'), null);
});

test('desktop Tauri bridge is gated off when AndroidHost or mobile user-agent is present', () => {
  let called = 0;
  const tauriInvoke = async () => { called++; return 'nope'; };
  const androidApp = loadApp({
    tauriInvoke,
    androidHost: { platform: () => 'android', saveBase64: () => {}, printPage: () => {} }
  });
  assert.equal(androidApp.run('DesktopBackupBridge.isAvailable()'), false);
  assert.equal(androidApp.run('AUTO_BACKUP_CTRL.getState().platform'), 'browser');
  assert.equal(called, 0);

  const mobileUaApp = loadApp({
    tauriInvoke,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'
  });
  assert.equal(mobileUaApp.run('DesktopBackupBridge.isAvailable()'), false);
  assert.equal(called, 0);
});

test('Android WebView auto-backup writes via AndroidHost.writeAutoBackup and handles errors', async () => {
  const saved = [];
  let failNext = false;
  const androidHost = {
    platform: () => 'android',
    saveBase64: () => {},
    printPage: () => {},
    autoBackupLocation: () => 'Documents/Backups',
    writeAutoBackup: (filename, content, keep) => {
      if (failNext) return JSON.stringify({ ok: false, error: 'Disk full' });
      saved.push({ filename, content, keep });
      return JSON.stringify({ ok: true, filename, bytes: content.length, pruned: 2, location: 'Documents/Backups' });
    }
  };
  const app = loadApp({ androidHost });
  app.run('S.ready = true;');
  seedDeposit(app, 'dep_and', 75000);

  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().platform'), 'android');
  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().config.destination'), 'android');

  const ok = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(ok.ok, true);
  assert.equal(ok.location, 'Documents/Backups');
  assert.equal(ok.pruned, 2);
  assert.equal(saved.length, 1);
  assert.equal(saved[0].keep, 40);

  failNext = true;
  const err = await app.run('AUTO_BACKUP_CTRL.run({ manual: true })');
  assert.equal(err.ok, false);
  assert.equal(err.error, 'Disk full');
  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().config.lastStatus'), 'error');
});

test('plain browser falls back to download, skips initial empty state, and skips unchanged snapshots', async () => {
  const downloads = [];
  const app = loadApp();
  app.run('S.ready = true;');
  app.context.__dl = (text, filename, mime) => downloads.push({ text, filename, mime });
  app.run('downloadText = (t, f, m) => globalThis.__dl(t, f, m);');

  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().platform'), 'browser');
  assert.equal(app.run('AUTO_BACKUP_CTRL.getState().config.destination'), 'download');

  // Empty state skipped on scheduled run.
  const empty = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(empty.ok, true);
  assert.equal(empty.skipped, true);
  assert.equal(empty.reason, 'empty');
  assert.equal(downloads.length, 0);

  // Add deposit -> writes.
  seedDeposit(app, 'dep_web', 12000);
  const first = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(first.ok, true);
  assert.equal(first.skipped, false);
  assert.equal(downloads.length, 1);
  assert.equal(downloads[0].mime, 'application/json');

  // Unchanged -> skipped.
  const second = await app.run('AUTO_BACKUP_CTRL.run({ manual: false })');
  assert.equal(second.skipped, true);
  assert.equal(second.reason, 'unchanged');
  assert.equal(downloads.length, 1);
});

test('oversized snapshot retries without heavy blobs and fails cleanly if still too large', async () => {
  const app = loadApp();
  const storage = fakeLocalStorage();
  const writes = [];
  app.context.__cfg = { storage, writes };

  const res = await app.run(`(async () => {
    const ctrl = AUTO_BACKUP.createController({
      getStorage: () => globalThis.__cfg.storage,
      maxBytes: 1500,
      buildData: async ({ includeBlobs }) => ({
        app: 'FD Manager',
        appVersion: 3,
        deposits: [{ id: 'd1', principal: 1000 }],
        brand: { name: 'Co', logo: includeBlobs ? 'data:image/png;base64,' + 'A'.repeat(2000) : '' },
        attachments: includeBlobs ? [{ id: 'a1', b64: 'B'.repeat(2000) }, { id: 'a2', b64: 'C'.repeat(2000) }] : []
      }),
      download: (text, filename) => globalThis.__cfg.writes.push({ text, filename })
    });
    const r1 = await ctrl.run({ manual: false });
    const r2 = await ctrl.run({ manual: false });
    return { r1, r2, cfg: ctrl.loadConfig() };
  })()`);

  assert.equal(res.r1.ok, true);
  assert.equal(res.r1.omittedBlobs, true);
  assert.equal(res.r1.omittedAttachmentCount, 2);
  assert.equal(writes.length, 1);
  const parsed = JSON.parse(writes[0].text);
  assert.equal(parsed.attachments.length, 0);
  assert.equal(parsed.brand.logo, '');
  assert.equal(parsed.omittedBlobs, true);
  assert.equal(parsed.deposits.length, 1);
  // Still deduplicated on unchanged full data.
  assert.equal(res.r2.skipped, true);
  assert.equal(res.r2.reason, 'unchanged');

  // If still oversized after stripping blobs, returns error.
  const tooBig = await app.run(`(async () => {
    const ctrl = AUTO_BACKUP.createController({
      getStorage: () => globalThis.__cfg.storage,
      maxBytes: 100,
      buildData: async () => ({
        app: 'FD Manager',
        appVersion: 3,
        deposits: [{ id: 'd1', notes: 'Z'.repeat(500) }],
        brand: {},
        attachments: []
      }),
      download: () => globalThis.__cfg.writes.push({ unexpected: true })
    });
    return ctrl.run({ manual: true });
  })()`);
  assert.equal(tooBig.ok, false);
  assert.match(tooBig.error, /32 MB/);
  assert.equal(writes.length, 1);
});

test('scheduler registers no timers when disabled, validates intervals, and runs on overdue check / visibilitychange', async () => {
  const app = loadApp();
  const storage = fakeLocalStorage();
  const timers = { timeouts: new Map(), intervals: new Map(), nextId: 1 };
  let now = Date.parse('2026-12-17T00:00:00Z');
  let runCount = 0;
  const listeners = new Map();
  const fakeDoc = {
    visibilityState: 'hidden',
    addEventListener: (t, fn) => { listeners.set(t, (listeners.get(t) || []).concat(fn)); },
    removeEventListener: (t, fn) => { listeners.set(t, (listeners.get(t) || []).filter(f => f !== fn)); }
  };
  app.context.__s = {
    storage, timers, fakeDoc,
    now: () => now,
    onWrite: () => { runCount++; }
  };

  const ctrl = app.run(`AUTO_BACKUP.createController({
    getStorage: () => globalThis.__s.storage,
    now: () => globalThis.__s.now(),
    document: globalThis.__s.fakeDoc,
    setTimeout: (fn, ms) => { const id = globalThis.__s.timers.nextId++; globalThis.__s.timers.timeouts.set(id, { fn, ms }); return id; },
    clearTimeout: id => globalThis.__s.timers.timeouts.delete(id),
    setInterval: (fn, ms) => { const id = globalThis.__s.timers.nextId++; globalThis.__s.timers.intervals.set(id, { fn, ms }); return id; },
    clearInterval: id => globalThis.__s.timers.intervals.delete(id),
    buildData: async () => ({ app: 'FD Manager', appVersion: 3, deposits: [{ id: 'd' }], attachments: [] }),
    download: () => globalThis.__s.onWrite()
  })`);

  ctrl.start();
  assert.equal(timers.timeouts.size, 0);
  assert.equal(timers.intervals.size, 0);

  // Invalid interval normalizes to 60; valid intervals persist.
  ctrl.setIntervalMin(999);
  assert.equal(ctrl.loadConfig().intervalMin, 60);
  for (const iv of [30, 60, 360, 1440]) {
    ctrl.setIntervalMin(iv);
    assert.equal(ctrl.loadConfig().intervalMin, iv);
  }
  ctrl.setIntervalMin(30);

  // Enabling registers timers and sets enabledAt.
  ctrl.setEnabled(true);
  assert.equal(timers.timeouts.size, 1);
  assert.equal(timers.intervals.size, 1);
  assert.equal(ctrl.isDue(now), false);

  // Advance 29 min -> still not due.
  now += 29 * 60 * 1000;
  assert.equal(ctrl.isDue(now), false);

  // Advance 1 more min -> due; visibilitychange to visible triggers backup.
  now += 60 * 1000;
  assert.equal(ctrl.isDue(now), true);
  fakeDoc.visibilityState = 'visible';
  for (const fn of listeners.get('visibilitychange') || []) fn();
  await new Promise(r => setTimeout(r, 15));
  assert.equal(runCount, 1);

  // Disabling clears all timers and listeners.
  ctrl.setEnabled(false);
  assert.equal(timers.timeouts.size, 0);
  assert.equal(timers.intervals.size, 0);
  assert.equal((listeners.get('visibilitychange') || []).length, 0);
});

test('Settings auto-backup card renders all controls and escapes folder path and error text', async () => {
  const evilDir = 'C:\\Users\\<img src=x onerror=alert(1)>\\Dropbox';
  const app = loadApp({
    tauriInvoke: async cmd => {
      if (cmd === 'backup_dir') return evilDir;
      if (cmd === 'write_backup') throw new Error('<b>boom</b>');
      return null;
    }
  });
  app.run('S.ready = true;');
  await app.run('AUTO_BACKUP_CTRL.refreshDir()');
  await app.run('AUTO_BACKUP_CTRL.run({ manual: true })');

  const view = fakeElement('div');
  // Stub global $ for renderSettings' non-scoped lookups.
  const origQS = app.document.querySelector.bind(app.document);
  const elCache = new Map();
  app.document.querySelector = sel => {
    if (sel === 'meta[name="fd-api-base"]') return origQS(sel);
    if (!elCache.has(sel)) elCache.set(sel, fakeElement('div'));
    return elCache.get(sel);
  };
  app.context.__view = view;
  app.run('renderSettings(globalThis.__view)');

  for (const id of ['autoBackupCard', 'abChip', 'abStatus', 'abEnabled', 'abInterval', 'abDest', 'abPickDir', 'abClearDir', 'abRunNow', 'abFolderPath']) {
    assert.ok(view.innerHTML.includes(`id="${id}"`), `missing #${id} in settings card`);
  }
  assert.ok(view.innerHTML.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!view.innerHTML.includes('<img src=x onerror=alert(1)>'));
  assert.ok(view.innerHTML.includes('&lt;b&gt;boom&lt;/b&gt;'));
  assert.ok(!view.innerHTML.includes('<b>boom</b>'));

  // Toggle interval via wired handler.
  view.querySelector('#abInterval').onchange({ target: { value: '360' } });
  assert.equal(app.run('AUTO_BACKUP_CTRL.loadConfig().intervalMin'), 360);
});
