import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const client = fs.readFileSync(path.join(ROOT, 'client.js'), 'utf8');
const host = fs.readFileSync(path.join(ROOT, 'index.js'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const preset = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'preset.json'), 'utf8'));
const skin = fs.readFileSync(path.join(ROOT, 'tools', 'lucia-skin.css'), 'utf8');
const uris = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'embedded-uris.json'), 'utf8'));
const newSessionSvg = fs.readFileSync(path.join(ROOT, 'tools', 'artwork', 'new-session-icon.svg'), 'utf8');

const EXPECTED_QUOTES = [
  '我会记得你，直到红莲熄灭的那一天。',
  '誓约不是誓言，是我选择守护你的每一天。',
  '深红燃烧过的地方，留下过我的名字。',
  '记忆会消失，但你仍然是我要守护的人。',
  '红莲不灭，誓约不止。',
  '我不怕战斗，只怕忘记你曾存在过。',
  '以这身躯为誓，守护你到时间尽头。',
  '玫瑰会凋零，但我的誓约不会。',
  '每一次燃烧，都是为了再次确认你的温度。',
];
const quoteBlock = client.match(/const LUCIA_IDLE_LINES = \[([\s\S]*?)\n    \];/);
assert.ok(quoteBlock, 'nine-quote block exists');
const quoteItems = [...quoteBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
assert.deepEqual(quoteItems, EXPECTED_QUOTES, 'all nine quotes match the requested copy in order');
console.log('PASS nine quotes');

for (const required of [
  '我会记得你，直到红莲熄灭的那一天',
  '露西亚 · 誓言',
  '空中花园',
  '共鸣',
  "id: 'dsh-lucia-theme'",
  "const SOURCE = 'dsh-lucia-theme'",
]) assert.ok(client.includes(required), 'client contains ' + required);
assert.ok(host.includes("label: '空中花园'"));
assert.ok(host.includes("labelLucia: '空中花园'"));
assert.ok(client.includes("'正在与露西亚共鸣'"), 'active resonance state uses the requested wording');
assert.ok(!client.includes('已接通'), 'old call-state label removed');
assert.ok(!client.includes('语音线路接通'), 'old call-state status removed');
assert.ok(!client.includes('luc-status'), 'retired title-bar quote plate fully removed');
assert.ok(!client.includes('PHASES_LUCIA'), 'retired title-bar quote rotation removed');
assert.ok(!client.includes('固定台词'), 'retired fixed-line setting removed');
assert.ok(client.includes('LUCIA_IDLE_LINES[index]'), 'nine vows still feed only the right-hand vow card');
for (const piece of [
  'const SPLASH_SOURCES = [BOOT_SRC];',
  'const SPLASH_TOTAL_MS = 6400;',
  "video.className = index === 0 ? 'luc-splash-media is-live' : 'luc-splash-media';",
]) assert.ok(client.includes(piece), 'single-wallpaper boot code: ' + piece);
assert.ok(client.includes('if (lookState.splash !== false && !window.__DSH_LUCIA_EARLY__) mountSplash();'), 'progress-bar prelude suppresses the duplicate title film');
assert.ok(!client.includes('SPLASH_SCENE_MS'), 'two-wallpaper rotation setting removed');
assert.ok(!client.includes('switchScene('), 'two-wallpaper crossfade removed');
assert.ok(!client.includes('bootSrcFor'));
assert.ok(!client.includes('auto = setTimeout(finish, 6400)'));
{
  const start = host.indexOf('const EARLY_BOOT_SCRIPT = ');
  const lineEnd = host.indexOf('\n', start);
  const line = host.slice(start, lineEnd);
  const q1 = line.indexOf('"');
  const q2 = line.lastIndexOf('"');
  const early = JSON.parse(line.slice(q1, q2 + 1));
  assert.ok(early.includes('class="is-live" src="/lucia-theme/bg-2.mp4"'));
  assert.ok(!early.includes('bg-1.mp4'), 'early boot only shows bridal 2');
  assert.ok(!early.includes('rotate=setInterval('), 'early boot has no slideshow timer');
  assert.ok(early.includes('Math.max(2400,Date.now()-start+1000)'));
  assert.ok(early.includes('<div class="luc-early-bar"><i></i></div>'), 'progress-bar prelude present');
  assert.ok(host.includes('filter:brightness(1.06) contrast(1.02) saturate(1.05)'), 'progress-bar prelude is lifted rather than crushed by the veil');
  assert.ok(host.includes('rgba(18,7,10,.34),rgba(18,7,10,.06) 52%,rgba(18,7,10,.01)'), 'progress-bar prelude veil is lighter');
}
{
  const faceBlock = client.match(/const FACES = \[([\s\S]*?)\];    const skin = 'lucia';/);
  assert.ok(faceBlock, 'inline face block exists');
  assert.equal((faceBlock[1].match(/data:image\/webp;base64,/g) || []).length, 3, 'three built-in avatars');
  assert.ok(client.includes("const BUILTIN_FACE_LABELS = ['雪绒 · 原画', '晨光 · 元气', '星愿 · 比心'];"));
  assert.ok(!client.includes('誓焰 · 绯金'), 'removed the wine-tinted duplicate avatar');
  assert.ok(!client.includes('红莲 · 瞳'), 'removed the eye-crop duplicate avatar');
  assert.ok(skin.includes('html body .luc-ctx .luc-track > i'), 'live context fill uses the skin rule');
  assert.ok(skin.includes('linear-gradient(90deg, #C94F5C 0%, #D8A5A0 60%, #E8B4B0 100%)'));
  assert.ok(client.includes("card.style.setProperty('backdrop-filter', 'url(#luc-liquid) blur(0.9px) saturate(165%)', 'important');"), 'bottom composer uses Aemeath liquid refraction');
  assert.ok(client.includes("linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 45%,rgba(190,235,255,.08))"), 'bottom composer uses translucent white liquid surface');
  assert.ok(skin.includes('/* ---- liquid-glass composer'), 'liquid composer contrast rules present');
  assert.ok(skin.includes('html body[data-luc-glass="liquid"] .luc-pan,'), 'liquid mode styles the dock cards');
  assert.ok(skin.includes('html body[data-luc-glass="liquid"] .luc-title'), 'liquid mode title ink');
  assert.ok(skin.includes('html body[data-luc-glass="liquid"] :has(> [data-composer-dock])'), 'liquid mode clears the bottom band');
  assert.ok(skin.includes('html body :has(> [data-composer-dock] .luc-dock)'), 'bottom band only applies when the Lucia dock cards exist');
  assert.ok(/html body \.an3WzG_header \{[\s\S]*?backdrop-filter: url\(#luc-liquid\)/.test(skin), 'header uses the same SVG liquid refraction in both modes');
  assert.ok(!skin.includes('html body[data-luc-glass="liquid"] .an3WzG_header'), 'header transparency is no longer liquid-only');
  assert.ok(!client.includes("? 'linear-gradient(135deg,#ff8fbe 0%,#c9a6f0 52%,#6fdcff 100%)'"), 'liquid send key no longer uses Aemeath colour');
  assert.ok(newSessionSvg.includes('Four-point Pyroath star') && !newSessionSvg.includes('Vow rings'), 'new-session icon is the Pyroath four-point star');
  assert.ok(client.includes('--luc-icon:url("' + uris.new_session + '")'), 'new-session CSS uses the regenerated Pyroath-star data URI');
  assert.ok(client.includes("const FLOPPY = '" + uris.floppy + "';"), 'floppy alias follows the new icon');
}
console.log('PASS required labels');

for (const forbidden of ['爱弥斯', '星语', '009072', '联络', '海特洛', '星炬学院', '星炬', '花海 1', 'Anchored in love', '猫耳兜帽', '心形手势', '白底', '液态玻璃', '漂泊者']) {
  assert.equal(client.includes(forbidden), false, 'client free of old copy: ' + forbidden);
  assert.equal(host.includes(forbidden), false, 'host free of old copy: ' + forbidden);
}
assert.equal(client.includes('DBG '), false);
assert.equal(client.includes('DBG '), false);
assert.equal(client.includes('aemeath'), false);
assert.equal(host.includes('aemeath'), false);
console.log('PASS old Aemeath copy removed from runtime files');

assert.deepEqual(preset.look.scene, 1);
assert.deepEqual(preset.look.veil, 14);
assert.equal(preset.look.surface, 50);
assert.equal(preset.face, 0);
assert.equal(pkg.name, 'dsh-lucia-theme');
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
console.log('PASS manifest/preset');

for (const color of ['#1A0B10', '#12070A', '#3A1B22', '#C94F5C', '#D8A5A0', '#E8B4B0', '#FFE1E6', '#F5E6E8', '#A79599', 'rgba(216, 165, 160, 0.35)', 'rgba(201, 79, 92, 0.35)']) {
  assert.ok(skin.toUpperCase().includes(color.toUpperCase()), 'skin carries palette ' + color);
}
assert.ok(skin.includes('.luc-lib-mask'));
assert.ok(skin.includes('position: fixed !important'));
console.log('PASS palette + library layout');

for (const rel of ['assets/bg-1.mp4', 'assets/bg-2.mp4', 'assets/boot.mp4', 'assets/side-figure.png', 'assets/persona.md', 'assets/preset.json', 'assets/pixel.ttf', 'icon.png', 'docs/LUCIA.md', 'docs/preview.webp']) {
  assert.ok(fs.existsSync(path.join(ROOT, rel)), 'asset exists: ' + rel);
}
for (const rel of ['assets/bg-3.mp4', 'assets/side-figure.jpg']) {
  assert.equal(fs.existsSync(path.join(ROOT, rel)), false, 'obsolete asset removed: ' + rel);
}
console.log('PASS assets');

console.log('ALL CONTENT CHECKS PASS');
