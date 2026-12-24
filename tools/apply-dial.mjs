import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'client.js');
let s = fs.readFileSync(file, 'utf8');
const swaps = [
  ["(dialVerb() + ' ' + dialNo() + '（已接通）· 点此挂断')", "'已接通 · 点此挂断'"],
  ["(dialVerb() + ' ' + dialNo() + '（开启角色扮演）')", "(dialVerb() + '（开启角色扮演）')"],
  ["(dialVerb() + ' ' + dialNo())", 'dialVerb()'],
  ["'也可以直接点输入卡上那颗「' + dialVerb() + ' ' + dialNo() + '」的键来开关（接通后按钮变绿，再点一次挂断）。", "'也可以直接点输入卡上那颗「' + dialVerb() + '」的键来切换（接通后按钮点亮，再点一次挂断）。"],
];
for (const [from, to] of swaps) {
  if (!s.includes(from)) throw new Error('missing: ' + from);
  s = s.split(from).join(to);
}
fs.writeFileSync(file, s, 'utf8');
console.log('dial copy refined');
