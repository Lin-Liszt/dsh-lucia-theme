/**
 * Same-origin gate test for the Host half (`index.js`).
 *
 * Loads the plugin with a fake Cordis context, replays requests through the handlers the plugin
 * actually registered, and asserts that a cross-site request never reaches a route while a
 * same-origin one (and a headerless local client) still does.
 */
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lucia-guard-'));
process.env.DSH_HOME = tmp;
process.env.LUCIA_PERSONA_STATE = path.join(tmp, 'lucia-theme', 'persona.json');

const mod = await import(new URL('../index.js', import.meta.url).href);
const { apply, isCrossOrigin } = mod;

/* --- the headers themselves ------------------------------------------------ */

assert.equal(isCrossOrigin({ headers: {} }), false, 'no headers = local client');
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', 'sec-fetch-site': 'same-origin' } }),
  false,
  'same-origin fetch passes',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', 'sec-fetch-site': 'cross-site' } }),
  true,
  'cross-site fetch rejected',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', origin: 'http://evil.example' } }),
  true,
  'foreign Origin rejected',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', origin: 'http://127.0.0.1:54466' } }),
  false,
  'matching Origin passes',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', origin: 'http://127.0.0.1:1' } }),
  true,
  'same-site other port rejected via Origin',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', origin: 'null' } }),
  true,
  'opaque Origin rejected',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', origin: 'not a url' } }),
  true,
  'unparsable Origin rejected',
);
assert.equal(
  isCrossOrigin({ headers: { host: '127.0.0.1:54466', 'sec-fetch-site': 'none' } }),
  false,
  'direct navigation passes',
);
console.log('PASS headers');

/* --- replay through the registered handlers -------------------------------- */

const registrations = [];
const child = {
  effect(fn) {
    return fn();
  },
  get() {
    return null;
  },
  webServer: {
    register(spec) {
      registrations.push(spec);
      return () => {};
    },
  },
};
const ctx = {
  effect(fn) {
    return fn();
  },
  inject(names, callback) {
    if (names.includes('systemPrompt')) callback({});
    if (names.includes('webServer')) callback(child);
  },
  logger: { warn() {} },
};
apply(ctx);
assert.equal(registrations.length, 16, 'sixteen routes: two scenes + boot + thirteen data routes');
console.log('PASS registration');

function route(pathname) {
  const spec = registrations.find((entry) => entry.path === pathname);
  assert.ok(spec, 'route registered: ' + pathname);
  return spec;
}

function run(spec, { method = 'GET', headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = spec.path;
    req.headers = headers;
    req.setEncoding = () => {};
    req.destroy = () => {};
    if (body != null) {
      setImmediate(() => {
        req.emit('data', body);
        req.emit('end');
      });
    }
    const res = new EventEmitter();
    res.headersSent = false;
    res.writeHead = (code, extra) => {
      res.statusCode = code;
      res.headers = extra || {};
      res.headersSent = true;
    };
    res.end = (chunk) => {
      if (chunk) res.body = (res.body || '') + chunk;
      resolve(res);
    };
    try {
      spec.handler(req, res);
    } catch (error) {
      reject(error);
    }
  });
}

const host = '127.0.0.1:54466';
const sameOrigin = { host, 'sec-fetch-site': 'same-origin' };

for (const spec of registrations) {
  const res = await run(spec, { headers: { host, 'sec-fetch-site': 'cross-site' }, body: '{}' });
  assert.equal(res.statusCode, 403, 'cross-site rejected on ' + spec.path);
  assert.match(String(res.body), /cross-origin request rejected/);
}
console.log('PASS every route rejects cross-site');

{
  const res = await run(route('/lucia-theme/metrics'), { headers: sameOrigin });
  assert.equal(res.statusCode, 200, 'same-origin metrics allowed');
  const payload = JSON.parse(res.body);
  assert.ok(payload && payload.mem, 'metrics payload served');
}
{
  const res = await run(route('/lucia-theme/metrics'), { headers: { host } });
  assert.equal(res.statusCode, 200, 'headerless local client (curl) allowed');
}
console.log('PASS same-origin + local client allowed');

{
  const stateFile = process.env.LUCIA_PERSONA_STATE;
  const persona = route('/lucia-theme/persona');
  const cross = await run(persona, {
    method: 'POST',
    headers: { host, 'sec-fetch-site': 'cross-site' },
    body: '{"enabled":true}',
  });
  assert.equal(cross.statusCode, 403);
  assert.equal(fs.existsSync(stateFile), false, 'cross-site POST never writes state');

  const ok = await run(persona, {
    method: 'POST',
    headers: { host, 'sec-fetch-site': 'same-origin', origin: 'http://' + host },
    body: '{"enabled":true,"workRoleplay":false}',
  });
  assert.equal(ok.statusCode, 200, 'same-origin POST still works');
  const stored = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  assert.equal(stored.enabled, true);
}
console.log('PASS persona write path');

{
  const video = route('/lucia-theme/bg-1.mp4');
  const res = await run(video, { headers: { host, 'sec-fetch-site': 'cross-site' } });
  assert.equal(res.statusCode, 403, 'cross-site media tag rejected');
}
{
  const res = await run(route('/lucia-theme/preset'), {
    method: 'DELETE',
    headers: { host, origin: 'http://evil.example' },
  });
  assert.equal(res.statusCode, 403, 'cross-site DELETE rejected');
}
console.log('PASS video + preset delete');

fs.rmSync(tmp, { recursive: true, force: true });
console.log('ALL PASS');
