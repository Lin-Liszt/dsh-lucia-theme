import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'index.js');
let s = fs.readFileSync(file, 'utf8');

if (s.includes("  ['/lucia-theme/bg-3.mp4', path.join(PACKAGE_ROOT, 'assets', 'bg-3.mp4')],\n")) {
  s = s.replace("  ['/lucia-theme/bg-3.mp4', path.join(PACKAGE_ROOT, 'assets', 'bg-3.mp4')],\n", '');
}
s = s.replace('/* Boot animation: the 4K flower-field clip. */', '/* Boot animation: Lucia\'s bridal-sky clip. */');

function rewriteStringConst(source, name, mutate) {
  const marker = 'const ' + name + ' = ';
  const start = source.indexOf(marker);
  if (start < 0) throw new Error('missing const ' + name);
  const lineEnd = source.indexOf('\n', start);
  const line = source.slice(start, lineEnd);
  const q1 = line.indexOf('"');
  const q2 = line.lastIndexOf('"');
  const raw = line.slice(q1, q2 + 1);
  const text = JSON.parse(raw);
  const changed = mutate(text);
  return source.slice(0, start) + marker + JSON.stringify(changed) + source.slice(lineEnd);
}

s = rewriteStringConst(s, 'EARLY_BOOT_STYLE', (text) => {
  const pairs = [
    ['background:radial-gradient(120% 90% at 60% 30%,#fff6fb,#ffe9f3 70%,#e9f6ff)', 'background:radial-gradient(120% 90% at 60% 30%,#32141D,#1A0B10 68%,#12070A)'],
    ['linear-gradient(180deg,rgba(24,14,30,.04),rgba(24,14,30,.30))', 'linear-gradient(90deg,rgba(18,7,10,.58),rgba(18,7,10,.12) 52%,rgba(18,7,10,.04)),linear-gradient(180deg,rgba(18,7,10,.04),rgba(18,7,10,.62))'],
    ['color:rgba(255,255,255,.94);', 'color:#FFE1E6;'],
    ['text-shadow:0 1px 12px rgba(0,0,0,.35)', 'text-shadow:0 2px 16px rgba(18,7,10,.85),0 0 24px rgba(201,79,92,.28)'],
    ['background:rgba(255,255,255,.25);', 'background:rgba(255,225,230,.18);'],
    ['background:linear-gradient(90deg,#ffd0e6,#e6d4fb 48%,#bfe3ff);', 'background:linear-gradient(90deg,#C94F5C,#D8A5A0 48%,#E8B4B0);'],
    ['box-shadow:0 0 12px rgba(200,170,255,.8);', 'box-shadow:0 0 12px rgba(201,79,92,.65);'],
    ['color:rgba(255,255,255,.72);', 'color:rgba(255,225,230,.72);'],
  ];
  for (const [from, to] of pairs) {
    if (!text.includes(from)) throw new Error('early style missing: ' + from);
    text = text.split(from).join(to);
  }
  return text;
});

s = rewriteStringConst(s, 'EARLY_BOOT_SCRIPT', (text) => {
  const pairs = [
    ['但愿我会让你感到骄傲，但愿我没有让你失望', '我会记得你，直到红莲熄灭的那一天。'],
    ['LUCIA · BOOT', 'LUCIA · PYROATH  /  VOW'],
  ];
  for (const [from, to] of pairs) {
    if (!text.includes(from)) throw new Error('early script missing: ' + from);
    text = text.split(from).join(to);
  }
  return text;
});

fs.writeFileSync(file, s, 'utf8');
console.log('host polish applied', s.length);
