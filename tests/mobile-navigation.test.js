'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, fakeElement } = require('./helpers/load-app.js');

function drawerElements(app) {
  const side = fakeElement('aside');
  const scrim = fakeElement('div');
  const menu = fakeElement('button');
  const close = fakeElement('button');
  const original = app.document.querySelector;
  app.document.querySelector = sel => {
    if (sel === '#side') return side;
    if (sel === '#scrim') return scrim;
    if (sel === '#menuBtn') return menu;
    if (sel === '#sideCloseBtn') return close;
    return original(sel);
  };
  return { side, scrim, menu, close };
}

test('the shell renders every navigation option in a dedicated scroll region', () => {
  const app = loadApp();
  const shell = app.run('renderShell.toString()');
  assert.match(shell, /class="side-scroll"/);
  assert.match(shell, /id="sideCloseBtn"/);
  assert.match(shell, /aria-expanded="false"/);
  assert.match(shell, /NAV\.map/);
  assert.equal(app.run('NAV.length'), 18);
});

test('drawer state locks background scrolling and exposes an accessible toggle', () => {
  const app = loadApp();
  const { side, scrim, menu } = drawerElements(app);
  app.run('setSide(true)');
  assert.equal(side.classList.contains('open'), true);
  assert.equal(scrim.classList.contains('show'), true);
  assert.equal(app.document.body.classList.contains('drawer-open'), true);
  assert.equal(menu.getAttribute('aria-expanded'), 'true');
  assert.equal(app.window.history.state.fdDrawer, true);

  app.run('closeSide()');
  assert.equal(side.classList.contains('open'), false);
  assert.equal(scrim.classList.contains('show'), false);
  assert.equal(app.document.body.classList.contains('drawer-open'), false);
  assert.equal(menu.getAttribute('aria-expanded'), 'false');
  assert.equal(app.window.history.state, null);
});

test('hardware back / popstate closes the drawer without an extra history pop', () => {
  const app = loadApp({ androidHost: { platform: () => 'android', saveBase64() {}, printPage() {} } });
  const { side, scrim, menu } = drawerElements(app);
  app.run('setSide(true)');
  assert.equal(app.window.history.state.fdDrawer, true);

  app.window.history.back();
  assert.equal(side.classList.contains('open'), false);
  assert.equal(scrim.classList.contains('show'), false);
  assert.equal(app.document.body.classList.contains('drawer-open'), false);
  assert.equal(menu.getAttribute('aria-expanded'), 'false');
  assert.equal(app.window.history.state, null);
  assert.equal(app.run('sideHistoryOpen'), false);
});
