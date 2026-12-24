const fs = require('node:fs');

const file = process.argv[2];
const code = fs.readFileSync(file, 'utf8');

const stubEl = () => ({
  style: { setProperty() {}, removeProperty() {} }, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  setAttribute() {}, getAttribute() { return null; }, appendChild() {}, remove() {}, addEventListener() {},
  querySelector() { return null; }, querySelectorAll() { return []; }, closest() { return null; },
  getBoundingClientRect() { return { width: 0, height: 0, top: 0, left: 0 }; },
  focus() {}, getContext() { return null; }, setAttribute() {}, append() {}, removeAttribute() {},
});

global.window = {
  __ModuleLoader__: { load(m) { global.__mod = m; } },
  localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
  location: { origin: 'http://127.0.0.1', href: 'http://127.0.0.1/' },
  addEventListener() {}, removeEventListener() {},
  matchMedia() { return { matches: false, addEventListener() {}, addListener() {} }; },
  innerWidth: 1440, innerHeight: 900, devicePixelRatio: 1,
  requestAnimationFrame() { return 0; }, cancelAnimationFrame() {},
};
global.document = {
  documentElement: { classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, style: {}, setAttribute() {} },
  head: { appendChild() {} },
  body: { appendChild() {}, classList: { add() {}, remove() {}, toggle() {} } },
  querySelector() { return null; },
  querySelectorAll() { return []; },
  getElementById() { return null; },
  createElement: stubEl,
  createTextNode() { return stubEl(); },
  addEventListener() {},
  title: '',
};
global.localStorage = global.window.localStorage;
global.fetch = () => Promise.reject(new Error('offline'));
global.setInterval = () => 0;
global.clearInterval = () => {};
global.setTimeout = (fn) => 0;
global.clearTimeout = () => {};
global.requestAnimationFrame = () => 0;
global.cancelAnimationFrame = () => {};
global.MutationObserver = class { observe() {} disconnect() {} };
global.ResizeObserver = class { observe() {} disconnect() {} };
global.getComputedStyle = () => ({ getPropertyValue() { return ''; } });

const ReactStub = {
  createElement() { return {}; },
  useState(v) { return [typeof v === 'function' ? v() : v, () => {}]; },
  useEffect() {}, useLayoutEffect() {}, useRef() { return { current: null }; },
  useMemo(f) { return f(); }, useCallback(f) { return f; },
  Fragment: 'Fragment',
};

// Universal stub: callable, indexable, returns itself.
const anyStub = new Proxy(function () {}, {
  get(_t, prop) {
    if (prop === 'then') return undefined;
    if (prop === Symbol.toPrimitive) return () => '';
    return anyStub;
  },
  apply() { return anyStub; },
  construct() { return anyStub; },
});

try {
  new Function(code)();
  const mod = global.__mod;
  const api = mod.factory(() => ReactStub);
  console.log('factory OK');
  api.apply(anyStub);
  console.log('apply OK');
} catch (error) {
  console.log('RUNTIME ERROR:', error && error.message);
  console.log((error && error.stack || '').split('\n').slice(0, 5).join('\n'));
  process.exit(1);
}
