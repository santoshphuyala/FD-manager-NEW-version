'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, fakeLocalStorage } = require('./helpers/load-app.js');

function useFallback(app) {
  app.run('STORAGE_MODE = "localStorage"; FALLBACK_LOADED = true; loadFallbackIntoMemory();');
}

test('IndexedDB Store.commit applies multiple stores in one transaction', async () => {
  const app = loadApp();
  await app.run(`Store.commit([
    { type: 'deposits.put', value: { id: 'd1', principal: 100 } },
    { type: 'kv.set', key: 'mode', value: 'indexeddb' },
    { type: 'attachments.put', value: { id: 'a1', b64: 'aGVsbG8=' } },
    { type: 'audit.add', value: { ts: '2026-12-14T00:00:00Z', type: 'test' } }
  ])`);
  assert.equal(await app.run(`Store.kvGet('mode', null)`), 'indexeddb');
  assert.equal((await app.run(`Store.all()`)).length, 1);
  assert.equal((await app.run(`Store.attachGet('a1')`)).b64, 'aGVsbG8=');
  assert.equal((await app.run(`Store.auditAll()`)).length, 1);
  assert.equal(app.indexedDB._stores.deposits.get('d1').principal, 100);
});

test('localStorage fallback commit is one atomic snapshot write', async () => {
  const app = loadApp();
  useFallback(app);
  const originalSet = app.localStorage.setItem;
  let writes = 0;
  app.localStorage.setItem = (k, v) => { writes++; return originalSet.call(app.localStorage, k, v); };

  await app.run(`Store.commit([
    { type: 'deposits.put', value: { id: 'd1', principal: 100 } },
    { type: 'deposits.put', value: { id: 'd2', principal: 200 } },
    { type: 'kv.set', key: 'mode', value: 'fallback' },
    { type: 'attachments.put', value: { id: 'a1', b64: 'aGVsbG8=' } }
  ])`);
  assert.equal(writes, 1);
  assert.equal(await app.run(`Store.kvGet('mode', null)`), 'fallback');
  assert.equal((await app.run(`Store.all()`)).length, 2);
  const snap = JSON.parse(app.localStorage.getItem('fdmanager.fallback.v2'));
  assert.equal(snap.deposits.length, 2);
  assert.equal(snap.attachments.length, 1);
  assert.equal(snap.kv.find(x => x.k === 'mode').v, 'fallback');
});

test('a failed localStorage write leaves in-memory state unchanged', async () => {
  const app = loadApp();
  useFallback(app);
  await app.run(`Store.commit([{ type: 'deposits.put', value: { id: 'd1', principal: 100 } }])`);
  app.localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
  await assert.rejects(
    app.run(`Store.commit([{ type: 'deposits.put', value: { id: 'd2', principal: 200 } }])`),
    /full or unavailable/
  );
  const ids = Array.from(await app.run(`Store.all()`), d => d.id);
  assert.deepEqual(ids, ['d1']);
});

test('fallback snapshot survives a simulated reload', async () => {
  const storage = fakeLocalStorage();
  const first = loadApp({ localStorage: storage });
  useFallback(first);
  await first.run(`Store.commit([{ type: 'deposits.put', value: { id: 'persist', principal: 42 } }])`);

  const second = loadApp({ localStorage: storage });
  useFallback(second);
  const rows = await second.run(`Store.all()`);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 'persist');
});

test('volatile mode refuses writes instead of silently losing data', async () => {
  const app = loadApp();
  app.run('STORAGE_MODE = "volatile"; FALLBACK_LOADED = true;');
  await assert.rejects(app.run(`Store.kvSet('x', 1)`), /No durable storage/);
});

test('buildBackupCommit validates before producing destructive operations', () => {
  const app = loadApp();
  const result = app.run(`(() => {
    const list = [normalizeDep({id:'safe',principal:1000,rate:10,startDate:'2081-01-01',maturityDate:'2082-01-01'})];
    const c = buildBackupCommit({receipts:[{id:'r1',amount:5}],brand:{name:'<b>'}}, list, 'replace');
    return { types: c.ops.map(o => o.type), deps: c.next.deps.length, brand: c.next.brand.name };
  })()`);
  assert.ok(result.types.includes('deposits.clear'));
  assert.ok(result.types.includes('attachments.clear'));
  assert.ok(result.types.includes('deposits.putMany'));
  assert.equal(result.deps, 1);
  assert.equal(result.brand, '<b>');
});
