'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

test('without fd-api-base meta tag, getApiBase is empty and Store stays offline on IndexedDB', async () => {
  let fetched = 0;
  const app = loadApp({
    fetch: async () => { fetched++; throw new Error('must not call fetch offline'); }
  });
  assert.equal(app.run('getApiBase()'), '');
  await app.run('Store.kvSet("prefs", { lang: "en" })');
  const prefs = await app.run('Store.kvGet("prefs", null)');
  assert.equal(prefs.lang, 'en');
  assert.equal(fetched, 0);
});

test('getApiBase rejects absolute and protocol-relative URLs', () => {
  for (const bad of ['https://evil.example/api', 'http://localhost:8080/api', '//evil.example/api', 'javascript:alert(1)', 'api']) {
    const app = loadApp({ apiBase: bad });
    assert.equal(app.run('getApiBase()'), '', `should reject ${bad}`);
  }
  const ok = loadApp({ apiBase: '/api/' });
  assert.equal(ok.run('getApiBase()'), '/api');
});

test('Store routes calls through same-origin FastAPI endpoints when STORAGE_MODE is api', async () => {
  const calls = [];
  const kv = new Map();
  const mockFetch = async (url, init = {}) => {
    calls.push({ url, method: init.method || 'GET', headers: init.headers || {}, credentials: init.credentials, body: init.body });
    const makeRes = (status, data) => ({
      ok: status >= 200 && status < 300,
      status,
      headers: { get: k => (k.toLowerCase() === 'content-type' ? 'application/json' : null) },
      json: async () => data
    });
    if (url === '/api/kv/prefs' && init.method === 'PUT') {
      const parsed = JSON.parse(init.body);
      kv.set('prefs', parsed.v);
      return makeRes(200, { k: 'prefs', v: parsed.v });
    }
    if (url === '/api/kv/prefs' && init.method === 'GET') {
      return kv.has('prefs') ? makeRes(200, { k: 'prefs', v: kv.get('prefs') }) : makeRes(404, { detail: 'missing' });
    }
    if (url === '/api/kv/missing' && init.method === 'GET') return makeRes(404, { detail: 'missing' });
    if (url === '/api/deposits/fd_1' && init.method === 'DELETE') return makeRes(404, { detail: 'missing' });
    if (url === '/api/store/commit' && init.method === 'POST') return makeRes(200, { ok: true, applied: JSON.parse(init.body).ops.length });
    return makeRes(200, []);
  };

  const app = loadApp({ apiBase: '/api', fetch: mockFetch });
  app.run('STORAGE_MODE = "api"; setApiToken("tok-123");');

  await app.run('Store.kvSet("prefs", { lang: "en" })');
  const got = await app.run('Store.kvGet("prefs", null)');
  assert.equal(got.lang, 'en');
  assert.equal(await app.run('Store.kvGet("missing", "fallback")'), 'fallback');
  await app.run('Store.remove("fd_1")'); // 404 ignored like IDB delete
  await app.run('Store.commit([{ type: "deposits.clear" }])');

  assert.ok(calls.length >= 5);
  assert.ok(calls.every(c => c.credentials === 'same-origin'));
  assert.ok(calls.every(c => c.headers.Authorization === 'Bearer tok-123'));
  assert.ok(calls.some(c => c.url === '/api/store/commit' && c.method === 'POST'));
});

test('boot loads initial FastAPI state in one /store/bootstrap request and hides bootScreen', async () => {
  const urls = [];
  const mockFetch = async url => {
    urls.push(url);
    return {
      ok: true,
      status: 200,
      headers: { get: k => (k.toLowerCase() === 'content-type' ? 'application/json' : null) },
      json: async () => ({
        status: 'ok',
        storage: 'sqlite',
        version: '1.5.0',
        deposits: [{ id: 'fd_boot', holder: 'A', bank: 'B', principal: 1000, rate: 8, startDate: '2082-01-01', maturityDate: '2083-01-01', status: 'active' }],
        kv: { prefs: { lang: 'en', num: 'en', accent: 'teal' } },
        audit: [{ id: 1, action: 'a' }, { id: 2, action: 'b' }]
      })
    };
  };

  const app = loadApp({ apiBase: '/api', fetch: mockFetch });
  await app.run('boot()');
  assert.deepEqual(urls, ['/api/store/bootstrap?auditLimit=50']);
  assert.equal(app.run('STORAGE_MODE'), 'api');
  assert.equal(app.run('S.deps.length'), 1);
  assert.equal(app.run('S.accent'), 'teal');
  assert.equal(app.run('S.audit[0].id'), 2);
  // Even when minimal fake DOM fails inside renderShell, bootScreen is still dismissed.
  assert.equal(app.bootScreen.classList.contains('hide'), true);
});
