#!/usr/bin/env node
'use strict';

/**
 * Build the checked-in single-file app from src/.
 *
 * The pure calculator engine is concatenated before the UI/application code
 * into one inline script. The CSP script hash is derived from those exact
 * JavaScript bytes. Editing either source file without rebuilding would leave
 * a stale hash and break the page, so CI runs `npm run verify` after checkout.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const sha256Base64 = value => crypto.createHash('sha256').update(value, 'utf8').digest('base64');

function buildHtml() {
  const pkg = JSON.parse(read('package.json'));
  const version = String(pkg.version || '').trim();
  if (!/^\d+\.\d+\.\d+/.test(version)) throw new Error(`Invalid package.json version: ${version}`);

  const css = read('src/app.css');
  const engine = read('src/finance-calculators.js');
  const autoBackup = read('src/auto-backup.js');
  let app = read('src/app.js');
  const verRe = /^const APP_VERSION = "[^"]+";/m;
  if (!verRe.test(app)) throw new Error('Missing APP_VERSION declaration in src/app.js');
  app = app.replace(verRe, `const APP_VERSION = ${JSON.stringify(version)};`);
  const js = engine + '\n' + autoBackup + '\n' + app;
  let html = read('src/index.template.html');

  if (/<\/style>/i.test(css)) throw new Error('src/app.css contains a closing </style> tag');
  if (/<\/script>/i.test(js)) throw new Error('combined src JavaScript contains a closing </script> tag');

  const inlineHandlers = [
    ...html.matchAll(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*')/gi),
    ...js.matchAll(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*')/gi)
  ].map(m => m[0].trim());
  if (inlineHandlers.length) {
    throw new Error(`Inline HTML event handlers are forbidden: ${JSON.stringify([...new Set(inlineHandlers)])}`);
  }
  const scriptHash = sha256Base64(js);

  for (const placeholder of ['__APP_CSS__', '__APP_JS__', '__SCRIPT_HASH__']) {
    if (!html.includes(placeholder)) throw new Error(`Missing ${placeholder} in src/index.template.html`);
  }
  if (html.includes('__HANDLER_HASH__') || html.includes('unsafe-hashes')) {
    throw new Error('src/index.template.html must not contain __HANDLER_HASH__ or unsafe-hashes');
  }
  html = html
    .replace('/*__APP_CSS__*/', () => css)
    .replace('/*__APP_JS__*/', () => js)
    .replace('__SCRIPT_HASH__', () => scriptHash);
  return { html, css, js, version, scriptHash, handlers: [] };
}

if (require.main === module) {
  const { html, scriptHash } = buildHtml();
  fs.writeFileSync(path.join(root, 'index.html'), html);
  console.log(`Built index.html (${Buffer.byteLength(html)} bytes, script sha256-${scriptHash})`);
}

module.exports = { buildHtml, sha256Base64, root };
