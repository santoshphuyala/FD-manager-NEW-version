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
  const css = read('src/app.css');
  const engine = read('src/finance-calculators.js');
  const app = read('src/app.js');
  const js = engine + '\n' + app;
  let html = read('src/index.template.html');

  if (/<\/style>/i.test(css)) throw new Error('src/app.css contains a closing </style> tag');
  if (/<\/script>/i.test(js)) throw new Error('combined src JavaScript contains a closing </script> tag');

  const handlerBodies = [...js.matchAll(/\son[a-z]+="([^"]*)"/g)].map(m => m[1]);
  const uniqueHandlers = [...new Set(handlerBodies)];
  if (uniqueHandlers.length !== 1 || uniqueHandlers[0] !== 'event.stopPropagation()') {
    throw new Error(`Unexpected inline event handlers: ${JSON.stringify(uniqueHandlers)}`);
  }
  const scriptHash = sha256Base64(js);
  const handlerHash = sha256Base64(uniqueHandlers[0]);

  for (const placeholder of ['__APP_CSS__', '__APP_JS__', '__SCRIPT_HASH__', '__HANDLER_HASH__']) {
    if (!html.includes(placeholder)) throw new Error(`Missing ${placeholder} in src/index.template.html`);
  }
  html = html
    .replace('/*__APP_CSS__*/', () => css)
    .replace('/*__APP_JS__*/', () => js)
    .replace('__SCRIPT_HASH__', () => scriptHash)
    .replace('__HANDLER_HASH__', () => handlerHash);
  return { html, css, js, scriptHash, handlerHash, handlers: uniqueHandlers };
}

if (require.main === module) {
  const { html, scriptHash } = buildHtml();
  fs.writeFileSync(path.join(root, 'index.html'), html);
  console.log(`Built index.html (${Buffer.byteLength(html)} bytes, script sha256-${scriptHash})`);
}

module.exports = { buildHtml, sha256Base64, root };
