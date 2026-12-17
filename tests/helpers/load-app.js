'use strict';

/**
 * Load the generated inline app script into a Node VM with enough fake browser
 * globals to exercise pure logic, storage and sanitisation without a browser.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const { TextEncoder, TextDecoder } = require('node:util');
const { Blob } = require('node:buffer');

const root = path.resolve(__dirname, '..', '..');

function extractScript() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const m = /<script>([\s\S]*?)<\/script>/.exec(html);
  if (!m) throw new Error('No inline <script> found in index.html');
  return m[1];
}

function fakeElement(tag = 'div') {
  const children = [];
  const listeners = new Map();
  const el = {
    tagName: tag.toUpperCase(),
    nodeType: 1,
    style: {},
    dataset: {},
    className: '',
    innerHTML: '',
    textContent: '',
    value: '',
    checked: false,
    hidden: false,
    offsetWidth: 0,
    scrollTop: 0,
    files: [],
    children,
    get childElementCount() { return children.length; },
    classList: {
      _set: new Set(),
      add(...names) { names.forEach(n => this._set.add(n)); },
      remove(...names) { names.forEach(n => this._set.delete(n)); },
      toggle(name, force) {
        if (force === undefined) this._set.has(name) ? this._set.delete(name) : this._set.add(name);
        else force ? this._set.add(name) : this._set.delete(name);
      },
      contains(name) { return this._set.has(name); }
    },
    appendChild(child) { children.push(child); child.parentNode = el; return child; },
    removeChild(child) { const i = children.indexOf(child); if (i >= 0) children.splice(i, 1); return child; },
    remove() { if (el.parentNode) el.parentNode.removeChild(el); },
    contains(node) { return children.includes(node) || children.some(c => c.contains && c.contains(node)); },
    _queryCache: new Map(),
    querySelector(sel) {
      if (!el._queryCache.has(sel)) el._queryCache.set(sel, fakeElement());
      return el._queryCache.get(sel);
    },
    querySelectorAll() { return []; },
    addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn); },
    removeEventListener(type, fn) {
      const arr = listeners.get(type) || [];
      const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1);
    },
    dispatch(type, event = {}) { (listeners.get(type) || []).forEach(fn => fn(event)); },
    attributes: {},
    focus() {}, click() {},
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null; },
    removeAttribute(name) { delete this.attributes[name]; },
    getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0, bottom: 0, right: 0 }; },
    insertAdjacentHTML() {}, closest() { return null; }
  };
  return el;
}

function fakeLocalStorage() {
  const map = new Map();
  return {
    getItem(k) { return map.has(String(k)) ? map.get(String(k)) : null; },
    setItem(k, v) { map.set(String(k), String(v)); },
    removeItem(k) { map.delete(String(k)); },
    clear() { map.clear(); },
    key(i) { return [...map.keys()][i] ?? null; },
    get length() { return map.size; },
    _map: map
  };
}

function fakeIndexedDB() {
  const stores = {
    deposits: new Map(),
    kv: new Map(),
    audit: [],
    attachments: new Map()
  };
  const indexes = {
    deposits: new Set(['holder', 'bank', 'maturity', 'status']),
    kv: new Set(),
    audit: new Set(['ts']),
    attachments: new Set()
  };
  let auditId = 0;
  const makeIndexNames = set => ({
    contains: name => set.has(name),
    get length() { return set.size; }
  });
  const cloneStores = () => ({
    deposits: new Map(stores.deposits),
    kv: new Map(stores.kv),
    audit: stores.audit.slice(),
    attachments: new Map(stores.attachments),
    auditId
  });
  const restoreStores = snap => {
    stores.deposits.clear(); snap.deposits.forEach((v, k) => stores.deposits.set(k, v));
    stores.kv.clear(); snap.kv.forEach((v, k) => stores.kv.set(k, v));
    stores.audit.splice(0, stores.audit.length, ...snap.audit);
    stores.attachments.clear(); snap.attachments.forEach((v, k) => stores.attachments.set(k, v));
    auditId = snap.auditId;
  };
  const db = {
    name: 'fdmanager',
    version: 3,
    objectStoreNames: { contains: name => Object.prototype.hasOwnProperty.call(stores, name) },
    createObjectStore(name) {
      if (!stores[name]) stores[name] = new Map();
      if (!indexes[name]) indexes[name] = new Set();
      return {
        indexNames: makeIndexNames(indexes[name]),
        createIndex(idx) { indexes[name].add(idx); },
        deleteIndex(idx) { indexes[name].delete(idx); }
      };
    },
    close() { if (typeof db.onclose === 'function') db.onclose(); },
    transaction(names, mode) {
      const snapshot = mode === 'readwrite' ? cloneStores() : null;
      let aborted = false;
      const t = {
        mode,
        error: null,
        oncomplete: null,
        onerror: null,
        onabort: null,
        abort() {
          if (aborted) return;
          aborted = true;
          if (snapshot) restoreStores(snapshot);
          if (!t.error) { const e = new Error('AbortError'); e.name = 'AbortError'; t.error = e; }
          queueMicrotask(() => { if (typeof t.onabort === 'function') t.onabort({ target: t }); });
        },
        objectStore(name) {
          const data = stores[name];
          const idxSet = indexes[name] || new Set();
          const request = result => {
            const req = { result, error: null, onsuccess: null, onerror: null };
            queueMicrotask(() => { if (!aborted && req.onsuccess) req.onsuccess({ target: req }); });
            return req;
          };
          return {
            indexNames: makeIndexNames(idxSet),
            createIndex(idx) { idxSet.add(idx); },
            deleteIndex(idx) { idxSet.delete(idx); },
            getAll() {
              const arr = data instanceof Map ? [...data.values()] : data.slice();
              return request(arr);
            },
            get(key) {
              return request(data instanceof Map ? data.get(key) : undefined);
            },
            put(value) {
              if (name === 'kv') data.set(value.k, value);
              else if (name === 'audit') { /* handled by add */ }
              else data.set(value.id, value);
              return request(value && (value.k || value.id));
            },
            add(value) {
              if (name === 'audit') {
                const row = { ...value, id: value.id || ++auditId };
                data.push(row);
                return request(row.id);
              }
              return this.put(value);
            },
            delete(key) { data.delete(key); return request(undefined); },
            clear() { data instanceof Map ? data.clear() : data.splice(0, data.length); return request(undefined); }
          };
        }
      };
      setTimeout(() => { if (!aborted && t.oncomplete) t.oncomplete(); }, 0);
      return t;
    }
  };
  return {
    open(_name, version) {
      if (version != null) db.version = version;
      const upgradeTx = {
        objectStore(name) {
          const idxSet = indexes[name] || (indexes[name] = new Set());
          return {
            indexNames: makeIndexNames(idxSet),
            createIndex(idx) { idxSet.add(idx); },
            deleteIndex(idx) { idxSet.delete(idx); }
          };
        }
      };
      const req = { result: db, error: null, transaction: upgradeTx, onupgradeneeded: null, onsuccess: null, onerror: null, onblocked: null };
      queueMicrotask(() => {
        if (req.onupgradeneeded) req.onupgradeneeded({ target: req });
        if (req.onsuccess) req.onsuccess({ target: req });
      });
      return req;
    },
    _stores: stores,
    _indexes: indexes,
    _db: db
  };
}

function loadApp(options = {}) {
  const script = extractScript();
  const androidHost = options.androidHost;
  const errors = [];
  const documentListeners = new Map();
  const windowListeners = new Map();
  const asyncHistory = !!options.asyncHistory;
  const history = {
    state: null,
    _stack: [null],
    pushState(state) { this.state = state; this._stack.push(state); },
    back() {
      if (this._stack.length < 2) return;
      this._stack.pop();
      const nextState = this._stack[this._stack.length - 1];
      const fire = () => {
        this.state = nextState;
        (windowListeners.get('popstate') || []).slice().forEach(fn => fn({ state: nextState }));
      };
      if (asyncHistory) queueMicrotask(fire);
      else fire();
    }
  };
  const body = fakeElement('body');
  const head = fakeElement('head');
  const documentElement = fakeElement('html');
  documentElement.style.setProperty = (k, v) => { documentElement.style[k] = v; };
  const appEl = fakeElement('div');
  const toastHost = fakeElement('div');
  const bootScreen = fakeElement('div');

  const apiBaseMeta = options.apiBase !== undefined
    ? { getAttribute: name => (name === 'content' ? String(options.apiBase) : null) }
    : null;
  const sessionStorage = options.sessionStorage || fakeLocalStorage();

  const document = {
    body, head, documentElement,
    title: '',
    readyState: 'loading',
    visibilityState: 'visible',
    createElement: tag => fakeElement(tag),
    createTextNode: text => ({ textContent: text, nodeType: 3 }),
    addEventListener(type, fn) { if (!documentListeners.has(type)) documentListeners.set(type, []); documentListeners.get(type).push(fn); },
    removeEventListener(type, fn) {
      const arr = documentListeners.get(type) || [];
      const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1);
    },
    querySelector(sel) {
      if (sel === 'meta[name="fd-api-base"]') return apiBaseMeta;
      if (sel === '#app') return appEl;
      if (sel === '#toastHost') return toastHost;
      if (sel === '#bootScreen') return bootScreen;
      if (sel === '#printHost') return fakeElement('div');
      if (sel.startsWith('.')) {
        const cls = sel.slice(1);
        return body.children.find(c => c.className && c.className.split(/\s+/).includes(cls)) || null;
      }
      return null;
    },
    querySelectorAll() { return []; },
    getElementById(id) { return document.querySelector('#' + id); },
    contains(node) { return body.contains(node); },
    _listeners: documentListeners
  };

  const localStorage = options.localStorage || fakeLocalStorage();
  const indexedDB = options.indexedDB || fakeIndexedDB();
  const cryptoImpl = Object.prototype.hasOwnProperty.call(options, 'crypto') ? options.crypto : webcrypto;
  const window = {
    document,
    localStorage,
    indexedDB,
    crypto: cryptoImpl,
    navigator: { vibrate: undefined, share: undefined, userAgent: options.userAgent || 'node-vm' },
    location: { href: 'https://fd-manager.local/' },
    history,
    addEventListener(type, fn) { if (!windowListeners.has(type)) windowListeners.set(type, []); windowListeners.get(type).push(fn); },
    removeEventListener(type, fn) {
      const arr = windowListeners.get(type) || [];
      const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1);
    },
    scrollTo() {},
    print() {},
    open() { return null; },
    _listeners: windowListeners
  };
  if (androidHost) window.AndroidHost = androidHost;
  if (typeof options.tauriInvoke === 'function') {
    window.isTauri = true;
    window.__TAURI_INTERNALS__ = { invoke: options.tauriInvoke };
  }

  class MutationObserver {
    constructor(fn) { this.fn = fn; }
    observe() {}
    disconnect() {}
  }
  class FileReader {
    readAsDataURL(blob) {
      Promise.resolve(blob && typeof blob.text === 'function'
        ? blob.text()
        : String((blob && blob._text) || ''))
        .then(text => {
          const mime = (blob && blob.type) || 'application/octet-stream';
          this.result = `data:${mime};base64,${Buffer.from(text, 'utf8').toString('base64')}`;
          if (this.onload) this.onload({ target: this });
        })
        .catch(error => {
          this.error = error;
          if (this.onerror) this.onerror({ target: this, error });
        });
    }
    readAsText(file) {
      Promise.resolve(file && typeof file.text === 'function'
        ? file.text()
        : String((file && file._text) || ''))
        .then(text => {
          this.result = text;
          if (this.onload) this.onload({ target: this });
        })
        .catch(error => {
          this.error = error;
          if (this.onerror) this.onerror({ target: this, error });
        });
    }
  }

  const sandbox = {
    console: { log() {}, warn() {}, error(...a) { errors.push(a.join(' ')); } },
    window,
    self: window,
    history,
    document,
    localStorage,
    sessionStorage,
    indexedDB,
    fetch: options.fetch,
    AbortController: globalThis.AbortController,
    navigator: window.navigator,
    location: window.location,
    crypto: cryptoImpl,
    TextEncoder, TextDecoder, Blob,
    atob: globalThis.atob, btoa: globalThis.btoa,
    URL: globalThis.URL,
    FileReader, MutationObserver,
    requestAnimationFrame: fn => setTimeout(fn, 0),
    cancelAnimationFrame: id => clearTimeout(id),
    setTimeout, clearTimeout, setInterval, clearInterval,
    queueMicrotask, structuredClone: globalThis.structuredClone,
    alert() {}, confirm() { return false; }, prompt() { return null; },
    addEventListener: window.addEventListener.bind(window),
    removeEventListener: window.removeEventListener.bind(window),
    AndroidHost: androidHost
  };
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);
  vm.runInContext(script, context, { filename: 'index.html:inline-script', displayErrors: true });

  const run = code => vm.runInContext(code, context, { displayErrors: true });
  return { context, run, document, window, localStorage, indexedDB, appEl, bootScreen, errors, script };
}

module.exports = { loadApp, extractScript, fakeLocalStorage, fakeIndexedDB, fakeElement };
