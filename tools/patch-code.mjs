/**
 * Code-level brush-up after the copy/asset pass: inline composer paint,
 * splash glyphs, and the small JS strings CSS overrides cannot reach.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'client.js');
let s = fs.readFileSync(file, 'utf8');

function exact(from, to) {
  if (!s.includes(from)) throw new Error('missing: ' + from.slice(0, 100));
  s = s.split(from).join(to);
}

/* --- splash title --- */
exact("['\\u7231', '\\u5F25', '\\u65AF'].forEach", "['\\u9732', '\\u897F', '\\u4E9A'].forEach");
exact("kicker.textContent = 'LUCIA';", "kicker.textContent = 'LUCIA · PYROATH';");

/* --- mountComposerLook: inline styles outrank a stylesheet, so repaint them --- */
exact("card.style.setProperty('color', '#3a1f33', 'important');", "card.style.setProperty('color', '#FFE1E6', 'important');");
exact("card.style.setProperty('caret-color', '#8a3f6a', 'important');", "card.style.setProperty('caret-color', '#E8B4B0', 'important');");
exact(
  "card.style.setProperty('background', 'linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 45%,rgba(190,235,255,.08))', 'important');",
  "card.style.setProperty('background', 'linear-gradient(150deg,rgba(58,27,34,.94),rgba(36,16,23,.86) 48%,rgba(26,11,16,.80))', 'important');",
);
exact(
  "card.style.setProperty('border', '1px solid rgba(255,255,255,.65)', 'important');",
  "card.style.setProperty('border', '1px solid rgba(216,165,160,.55)', 'important');",
);
exact(
  "card.style.setProperty('box-shadow', 'inset 0 1px 1px rgba(255,255,255,.9), inset 0 -2px 8px rgba(120,160,220,.35), inset 3px 0 8px rgba(255,255,255,.3), inset -3px 0 8px rgba(143,220,240,.3), 0 18px 46px -22px rgba(10,20,40,.6), 0 0 32px -14px rgba(255,255,255,.85)', 'important');",
  "card.style.setProperty('box-shadow', '0 20px 44px -24px rgba(0,0,0,.92), inset 0 1px 1px rgba(255,225,230,.4), inset 0 -2px 10px rgba(201,79,92,.22), 0 0 28px -16px rgba(232,180,176,.36)', 'important');",
);
exact(
  "card.style.setProperty('backdrop-filter', 'url(#luc-liquid) blur(0.9px) saturate(165%)', 'important');",
  "card.style.setProperty('backdrop-filter', 'blur(16px) saturate(135%)', 'important');",
);
exact(
  "card.style.setProperty('-webkit-backdrop-filter', 'url(#luc-liquid) blur(0.9px) saturate(165%)', 'important');",
  "card.style.setProperty('-webkit-backdrop-filter', 'blur(16px) saturate(135%)', 'important');",
);
exact(
  "card.style.setProperty('background', 'linear-gradient(105deg,rgba(246,182,212,.95) 0%,rgba(201,166,240,.92) 52%,rgba(143,220,240,.95) 100%)', 'important');",
  "card.style.setProperty('background', '#3A1B22', 'important');",
);
exact(
  "card.style.setProperty('border', '1px solid rgba(255,255,255,.82)', 'important');",
  "card.style.setProperty('border', '1px solid rgba(216,165,160,.35)', 'important');",
);
exact("card.style.setProperty('border-radius', '18px', 'important');", "card.style.setProperty('border-radius', '20px', 'important');");
exact(
  "card.style.setProperty('box-shadow', '0 12px 34px -16px rgba(58,31,51,.5), inset 0 1px 0 rgba(255,255,255,.85), 0 0 26px -14px rgba(242,169,206,.85)', 'important');",
  "card.style.setProperty('box-shadow', '0 18px 42px -24px rgba(0,0,0,.92), 0 0 26px -18px rgba(201,79,92,.55), inset 0 1px 0 rgba(255,225,230,.07)', 'important');",
);
exact(
  "card.style.setProperty('backdrop-filter', 'none', 'important');",
  "card.style.setProperty('backdrop-filter', 'blur(16px) saturate(120%)', 'important');",
);
exact(
  "card.style.setProperty('-webkit-backdrop-filter', 'none', 'important');",
  "card.style.setProperty('-webkit-backdrop-filter', 'blur(16px) saturate(120%)', 'important');",
);
exact("phs[j].style.setProperty('color', 'rgba(58,31,51,.55)', 'important');", "phs[j].style.setProperty('color', 'rgba(255,225,230,.58)', 'important');");
exact("eds[k].style.setProperty('color', '#3a1f33', 'important');", "eds[k].style.setProperty('color', '#FFE1E6', 'important');");
exact(
  "btn.style.setProperty('background', 'linear-gradient(135deg,#ff8fbe 0%,#c9a6f0 52%,#6fdcff 100%)', 'important');",
  "btn.style.setProperty('background', 'linear-gradient(135deg,#D26470 0%,#C94F5C 45%,#8E2D3B 100%)', 'important');",
);
exact("btn.style.setProperty('color', '#fff', 'important');", "btn.style.setProperty('color', '#FFE1E6', 'important');");
exact(
  "btn.style.setProperty('box-shadow', '0 0 18px -4px rgba(242,169,206,.9)', 'important');",
  "btn.style.setProperty('box-shadow', '0 8px 22px -10px rgba(201,79,92,.65)', 'important');",
);
exact(
  "btn.style.setProperty('background', 'rgba(255,255,255,.45)', 'important');",
  "btn.style.setProperty('background', 'rgba(58,27,34,.72)', 'important');",
);
exact("btn.style.setProperty('color', '#3a1f33', 'important');", "btn.style.setProperty('color', '#E8B4B0', 'important');");
exact(
  "btn.style.setProperty('border', '1px solid rgba(255,255,255,.65)', 'important');",
  "btn.style.setProperty('border', '1px solid rgba(216,165,160,.28)', 'important');",
);

/* The cache-buster is unnecessary for a first install, but keeps the URL distinct. */
s = s.replace("side-figure.png?v=4", "side-figure.png?v=2");

fs.writeFileSync(file, s, 'utf8');
console.log('client code patches applied');
