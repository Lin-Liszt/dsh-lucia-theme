/**
 * Second pass: replace Aemeath's copy, nine quotes, scene/avatar lists and the
 * embedded character artwork with Lucia: Pyroath material.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLIENT = path.join(ROOT, 'client.js');
const HOST = path.join(ROOT, 'index.js');
const uris = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'embedded-uris.json'), 'utf8'));

let s = fs.readFileSync(CLIENT, 'utf8');

function replaceLiteral(text, from, to) {
  if (!text.includes(from)) throw new Error('literal not found: ' + from);
  return text.split(from).join(to);
}
function replaceRegex(text, re, replacement, label) {
  const before = text;
  text = text.replace(re, replacement);
  if (text === before) throw new Error('regexp did not change: ' + label);
  return text;
}

/* ---- lucia copy and palette words ---- */
const literals = [
  ['爱弥斯', '露西亚'],
  ['星语', '誓言'],
  ['全息终端', '誓焰终端'],
  ['但愿我会让你感到骄傲，但愿我没有让你失望', '我会记得你，直到红莲熄灭的那一天'],
  ['但愿我会让你感到骄傲，<br>但愿我没有让你失望', '我会记得你，<br>直到红莲熄灭的那一天'],
  ['怎样的我，才能令你骄傲呢？', '我会记得你，直到红莲熄灭的那一天。'],
  ['\\u98de\\u5427\\uff0c\\u671d\\u5411\\u6625\\u5929', '灰鸦小队 · 队长'],
  ['009072', 'LUCIA'],
  ['\\u767d\\u5e95', '玫瑰笺'],
  ['\\u6db2\\u6001\\u73bb\\u7483', '誓约玻璃'],
  ['HARNESS', 'GRAY RAVEN'],
  ['\\u8054\\u7edc', '共鸣'],
  ['\\u661f\\u70ac\\u5b66\\u9662', '空中花园'],
];
for (const [from, to] of literals) s = replaceLiteral(s, from, to);

/* ---- the nine quotes (also feeds the rotating title-bar lines) ---- */
s = replaceRegex(
  s,
  /const LUCIA_IDLE_LINES = \[[\s\S]*?\n    \];/,
  `const LUCIA_IDLE_LINES = [
      '我会记得你，直到红莲熄灭的那一天。',
      '誓约不是誓言，是我选择守护你的每一天。',
      '深红燃烧过的地方，留下过我的名字。',
      '记忆会消失，但你仍然是我要守护的人。',
      '红莲不灭，誓约不止。',
      '我不怕战斗，只怕忘记你曾存在过。',
      '以这身躯为誓，守护你到时间尽头。',
      '玫瑰会凋零，但我的誓约不会。',
      '每一次燃烧，都是为了再次确认你的温度。',
    ];`,
  'nine quotes',
);
s = replaceRegex(
  s,
  /const PHASES_LUCIA = \{[\s\S]*?\n    \};/,
  `const PHASES_LUCIA = {
      idle: { lines: LUCIA_IDLE_LINES, interval: 20000, color: '#D8A5A0' },
      working: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#E8B4B0' },
      approval: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#FFE1E6' },
      error: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#C94F5C' },
    };`,
  'phase colors',
);

/* ---- built-in scenes, labels and default framing ---- */
s = replaceRegex(
  s,
  /const SCENE_SRC = \[[\s\S]*?\n    \];/,
  `const SCENE_SRC = [
      '/lucia-theme/bg-1.mp4',
      '/lucia-theme/bg-2.mp4',
    ];`,
  'SCENE_SRC',
);
s = replaceRegex(
  s,
  /const SCENE_LABELS = \[[^\n]+\];/,
  "const SCENE_LABELS = ['露西亚 · 花嫁 1', '露西亚 · 花嫁 2'];",
  'SCENE_LABELS',
);
s = replaceRegex(
  s,
  /const SCENE_POSITION = \[[^\n]+\];/,
  "const SCENE_POSITION = ['50% 43%', '46% 50%', '50% 50%'];",
  'SCENE_POSITION',
);
s = replaceLiteral(s, 'const PRESET = {"version": 1, "look": {"surface": 50, "video": 100, "veil": 0, "status": "", "frame": true, "scene": 4,', 'const PRESET = {"version": 1, "look": {"surface": 50, "video": 100, "veil": 14, "status": "", "frame": true, "scene": 1,');
s = replaceLiteral(s, 'const DIAL_NUMBER = \'LUCIA\';', 'const DIAL_NUMBER = \'\';');

/* ---- inline portraits and brand art ---- */
s = replaceRegex(
  s,
  /const FACES = \[[\s\S]*?\];    const skin = 'lucia';/,
  `const FACES = [
      '${uris.faces[0]}',
      '${uris.faces[1]}',
      '${uris.faces[2]}',
    ];    const skin = 'lucia';`,
  'FACES',
);
s = replaceRegex(
  s,
  /const BUILTIN_FACE_LABELS = \[[^\n]+\];/,
  "const BUILTIN_FACE_LABELS = ['雪绒 · 原画', '晨光 · 元气', '星愿 · 比心'];",
  'face labels',
);

function replaceDecl(text, name, uri) {
  const re = new RegExp('(    const ' + name + " = ')[^']+(';)");
  if (!re.test(text)) throw new Error('declaration not found: ' + name);
  return text.replace(re, (_, a, b) => a + uri + b);
}
for (const [name, key] of [['MARK', 'mark'], ['BRAND', 'brand'], ['HEAD', 'head'], ['WORDMARK', 'wordmark'], ['FLOPPY', 'floppy']]) {
  s = replaceDecl(s, name, uris[key]);
}

function replaceQuotedUrlAfter(text, marker, uri) {
  const at = text.indexOf(marker);
  if (at < 0) throw new Error('url marker not found: ' + marker);
  const start = at + marker.length;
  const end = text.indexOf('")', start);
  if (end < 0) throw new Error('url end not found: ' + marker);
  return text.slice(0, start) + uri + text.slice(end);
}
s = replaceQuotedUrlAfter(s, '--luc-icon:url("', uris.new_session);
{
  // Anchor on the hero hitbox, then take the next background:url(" — the
  // header's small generic icons also use this literal, so do not grab the
  // first occurrence in the file.
  const heroAt = s.indexOf("'.WOwLGG_fishHitbox{");
  if (heroAt < 0) throw new Error('hero hitbox block not found');
  const bgAt = s.indexOf('background:url("', heroAt);
  if (bgAt < 0) throw new Error('hero portrait url not found');
  s = s.slice(0, bgAt + 'background:url("'.length) + uris.hero_face + s.slice(s.indexOf('")', bgAt + 'background:url("'.length));
}

fs.writeFileSync(CLIENT, s, 'utf8');
console.log('client content pass written', s.length);

/* ---- host half: weather labels and prompt framing ---- */
let h = fs.readFileSync(HOST, 'utf8');
for (const [from, to] of [
  ['爱弥斯', '露西亚'],
  ['爱弥斯', '露西亚'],
  ['海特洛', '空中花园'],
  ['星炬学院', '空中花园'],
  ['009072', 'LUCIA'],
  ['爱弥斯', '露西亚'],
]) h = h.replaceAll(from, to);
// labelLucia comes from the global `Aemeath` -> `Lucia` rename in pass 1.
h = h.replaceAll("label: '空中花园'", "label: '空中花园'");
h = h.replaceAll("labelLucia: '空中花园'", "labelLucia: '空中花园'");
fs.writeFileSync(HOST, h, 'utf8');
console.log('host content pass written', h.length);
