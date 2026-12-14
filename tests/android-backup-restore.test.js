'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, fakeElement } = require('./helpers/load-app.js');

const emiInput = {
  principal: 100000, annualRate: 10, periods: 12, periodsPerYear: 12,
  rateConversion: 'nominal', timing: 'arrears', calendar: 'ad',
  startDate: '2026-01-01', fee: 0
};

const androidHost = calls => ({
  platform: () => 'android',
  saveBase64: (filename, mimeType, dataUrl) => calls.push({ filename, mimeType, dataUrl }),
  printPage: () => {}
});

function fileInput(file) {
  const input = fakeElement('input');
  input.files = [file];
  input.style = {};
  let pending = Promise.resolve();
  input.click = function () {
    pending = this.onchange ? Promise.resolve(this.onchange()) : Promise.resolve();
  };
  input._pending = () => pending;
  return input;
}

const tick = () => new Promise(resolve => setTimeout(resolve, 0));

test('Android WebView bridge routes text downloads through the native saver', async () => {
  const calls = [];
  const app = loadApp({ androidHost: androidHost(calls) });
  assert.equal(app.run('typeof window.AndroidHost'), 'object');
  assert.equal(app.run('document.documentElement.classList.contains("on-android")'), true);

  app.run('downloadText("hello backup", "backup.json", "application/json")');
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].filename, 'backup.json');
  assert.equal(calls[0].mimeType, 'application/json');
  assert.match(calls[0].dataUrl, /^data:application\/json;base64,/);
  const text = Buffer.from(calls[0].dataUrl.split(',')[1], 'base64').toString('utf8');
  assert.equal(text, 'hello backup');
});

test('readTextFile uses FileReader even when File.text is unavailable', async () => {
  const app = loadApp({ androidHost: androidHost([]) });
  app.context.__testFile = {
    name: 'backup.json', size: 11, type: 'application/json', _text: '{"ok":true}'
  };
  assert.equal(await app.run('readTextFile(globalThis.__testFile)'), '{"ok":true}');
});

test('Android WebView backup and restore round-trip deposits and calculator scenarios', async () => {
  const calls = [];
  const app = loadApp({ androidHost: androidHost(calls) });
  const scenario = {
    schema: 1, id: 'calc_android', tool: 'emi', name: 'Android EMI',
    calendar: 'ad', input: emiInput,
    createdAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-14T00:00:00Z'
  };
  app.run(`
    globalThis.confirmDialog = async () => "replace";
    globalThis.renderShell = () => {};
    globalThis.render = () => {};
    globalThis.applyLang = () => {};
    globalThis.toast = () => {};
    globalThis.logAudit = async () => {};
    S.deps = [normalizeDep({
      id: 'dep_android', holder: 'Android Test', bank: 'Test Bank',
      principal: 100000, rate: 10, startDate: '2081-01-01',
      maturityDate: '2082-01-01', payout: 'onMaturity', compounding: 'quarterly'
    })];
    S.calcScenarios = sanitizeCalcScenarios([${JSON.stringify(scenario)}]);
  `);

  await app.run('backupJson()');
  await tick();
  assert.equal(calls.length, 1);
  assert.match(calls[0].filename, /^fd-manager-backup-.*\.json$/);
  assert.equal(calls[0].mimeType, 'application/json');
  const backupText = Buffer.from(calls[0].dataUrl.split(',')[1], 'base64').toString('utf8');
  const payload = JSON.parse(backupText);
  assert.equal(payload.app, 'FD Manager');
  assert.equal(payload.appVersion, 3);
  assert.equal(payload.deposits.length, 1);
  assert.equal(payload.calcScenarios.length, 1);

  app.run('S.deps = []; S.calcScenarios = [];');
  const file = {
    name: 'fd-manager-backup.json', size: backupText.length,
    type: 'application/json', text: async () => backupText
  };
  const input = fileInput(file);
  const originalCreate = app.document.createElement;
  app.document.createElement = tag => tag === 'input' ? input : originalCreate(tag);

  app.run('restoreJson()');
  await input._pending();

  assert.equal(app.run('S.deps.length'), 1);
  assert.equal(app.run('S.deps[0].holder'), 'Android Test');
  assert.equal(app.run('S.calcScenarios.length'), 1);
  assert.equal(app.run('S.calcScenarios[0].id'), 'calc_android');
  const stored = await app.run(`Store.kvGet('calcScenarios', [])`);
  assert.equal(Array.from(stored).length, 1);
  assert.equal(stored[0].id, 'calc_android');
});
