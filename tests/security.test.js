'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app.js');

const app = loadApp();
const { run } = app;

test('data-URI and attachment validators reject executable payloads', () => {
  const evil = 'data:image/png" onerror="alert(1)';
  assert.equal(run(`safeDataImageUrl(${JSON.stringify(evil)})`), '');
  assert.equal(run(`safeDataImageUrl('data:text/html;base64,PHNjcmlwdD4=')`), '');
  assert.equal(run(`safeDataImageUrl('data:image/png;base64,aGVsbG8=')`), 'data:image/png;base64,aGVsbG8=');
  assert.equal(run(`safeBase64('!!!not-base64!!!')`), '');
  assert.equal(run(`safeBase64('aGVsbG8=')`), 'aGVsbG8=');
  assert.equal(run(`safeMimeType('image/png" onerror="x')`), 'application/octet-stream');
  assert.equal(run(`safeMimeType('image/png')`), 'image/png');
  const brand = run(`sanitizeBrand({name:'A\\u0001B', logo:${JSON.stringify(evil)}, pan:'<img>'})`);
  assert.equal(brand.logo, '');
  assert.equal(brand.name, 'A B');
  assert.equal(brand.pan, '<img>');
  assert.equal(run(`sanitizeAttachment({id:'x',b64:'!!!',mime:'image/png'})`), null);
  const att = run(`sanitizeAttachment({id:'x',b64:'aGVsbG8=',mime:'image/png" x="y',name:'cert.png'})`);
  assert.equal(att.mime, 'application/octet-stream');
  assert.equal(att.b64, 'aGVsbG8=');
});

test('auxiliary backup records cannot pollute prototypes or carry control characters', () => {
  const cleaned = run(`sanitizeAuxRecords([JSON.parse('{"__proto__":{"polluted":true},"a":"x\\\\u0001y","n":42}')])`);
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].a, 'x y');
  assert.equal(cleaned[0].n, 42);
  assert.equal(Object.prototype.polluted, undefined);
  assert.equal('polluted' in cleaned[0], false);
});

test('modal titles, subtitles and confirmation messages are escaped', () => {
  const wrapHtml = run(`Modal.open('body', {title:'<img src=x onerror=alert(1)>', sub:'<b>sub</b>'}).innerHTML`);
  assert.ok(wrapHtml.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(wrapHtml.includes('&lt;b&gt;sub&lt;/b&gt;'));
  assert.ok(!wrapHtml.includes('<img src=x onerror=alert(1)>'));

  const pending = run(`confirmDialog({title:'T',message:'<img src=x onerror=alert(1)>',confirmText:'OK'})`);
  const html = run(`Modal._el.innerHTML`);
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  run(`Modal._el.querySelector('[data-no]').onclick()`);
  assert.equal(typeof pending.then, 'function');
});

test('confirmDialog result callback reads extra controls before closing', async () => {
  const pending = run(`confirmDialog({title:'T',message:'M',confirmText:'OK',result: () => 'replace'})`);
  run(`Modal._el.querySelector('[data-yes]').onclick()`);
  assert.equal(await pending, 'replace');
});

test('CSV formula injection is neutralised with leading whitespace or CR', () => {
  const csv = run(`toCSV([['h'],[' =1+1'],['\\r=1+1'],['@SUM(1)'],['+1+1'],[-100]])`);
  assert.ok(csv.includes('"\' =1+1"'));
  assert.ok(csv.includes('"\'\r=1+1"'));
  assert.ok(csv.includes('"\'@SUM(1)"'));
  assert.ok(csv.includes('"\'+1+1"'));
  assert.ok(csv.includes('-100'));
  assert.ok(!csv.includes("'-100"));
});

test('ICS escapes CR/LF and never emits a raw UID line injection', () => {
  const escaped = run(`icsEscape('a\\r\\nSUMMARY:Injected\\r\\nX-EVIL:1')`);
  assert.equal(escaped, 'a\\r\\nSUMMARY:Injected\\r\\nX-EVIL:1');
  const ics = run(`buildIcs([{uid:'id\\r\\nSUMMARY:Injected\\r\\nX-EVIL:1',date:{y:2081,m:1,d:1},end:{y:2081,m:1,d:2},title:'t',desc:'d',alarm:false}])`);
  assert.ok(ics.includes('UID:id\\r\\nSUMMARY:Injected\\r\\nX-EVIL:1@fd-manager'));
  assert.ok(!ics.includes('\r\nSUMMARY:Injected'));
  assert.ok(!ics.includes('\r\nX-EVIL:1'));
});

test('PIN uses PBKDF2 with salt and a persisted escalating lockout', async () => {
  const salt1 = run('pinSaltB64()');
  const salt2 = run('pinSaltB64()');
  assert.notEqual(salt1, salt2);
  const h1 = await run(`pinKdfHex('123456', ${JSON.stringify(salt1)}, 1000)`);
  const h2 = await run(`pinKdfHex('123456', ${JSON.stringify(salt2)}, 1000)`);
  assert.notEqual(h1, h2);
  assert.equal(h1.length, 64);

  run(`S.pinEnabled = true; S.pinAuth = {
    v: 2, kdf: 'PBKDF2-SHA256', iterations: 1000,
    salt: ${JSON.stringify(salt1)}, hash: ${JSON.stringify(h1)},
    len: 6, attempts: 0, lockedUntil: 0
  };`);
  const good = await run(`verifyPin('123456')`);
  assert.equal(good.ok, true);

  let last;
  for (let i = 0; i < 5; i++) last = await run(`verifyPin('000000')`);
  assert.equal(last.ok, false);
  assert.equal(last.locked, true);
  assert.ok(last.remaining > 0);
  const locked = await run(`verifyPin('123456')`);
  assert.equal(locked.locked, true);
  assert.equal(run('S.pinAuth.attempts'), 5);
});

test('legacy fast SHA-256 PIN is upgraded on first successful unlock', async () => {
  run(`S.pinAuth = null; S.pinEnabled = true; S.pinSalt = ''; S.pinLen = 4;`);
  const legacyHash = await run(`sha256Hex('::1234::fdm')`);
  run(`S.pinHash = ${JSON.stringify(legacyHash)};`);
  const result = await run(`verifyPin('1234')`);
  assert.equal(result.ok, true);
  assert.equal(result.upgraded, true);
  assert.equal(run('S.pinAuth.kdf'), 'PBKDF2-SHA256');
  assert.equal(run('S.pinHash'), null);
});
