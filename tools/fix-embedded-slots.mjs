import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'client.js');
const original = 'E:/dsh-workspace/aemeath-theme/publish/dsh-aemeath-theme/client.js';
const uris = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'embedded-uris.json'), 'utf8'));
let s = fs.readFileSync(file, 'utf8');
const originalData = fs.readFileSync(original, 'utf8').match(/data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g);
const matches = [...s.matchAll(/data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g)];
if (matches.length !== 13) throw new Error('expected 13 embedded images, got ' + matches.length);
// Slot 9 (0-based) is the header's "more" pixel icon; pass 2 accidentally
// overwrote it while aiming for the headline portrait. Restore it here.
s = s.slice(0, matches[9].index) + originalData[9] + s.slice(matches[9].index + matches[9][0].length);
// Refresh offsets after the length change, then put the Lucia portrait into
// the actual fishHitbox rule that follows the headline override.
const heroAt = s.indexOf("'.WOwLGG_fishHitbox{width:52px");
if (heroAt < 0) throw new Error('hero block missing');
const bgAt = s.indexOf('background:url("', heroAt);
const start = bgAt + 'background:url("'.length;
const end = s.indexOf('")', start);
if (bgAt < 0 || end < 0) throw new Error('hero portrait URL missing');
s = s.slice(0, start) + uris.hero_face + s.slice(end);
fs.writeFileSync(file, s, 'utf8');
console.log('embedded slots fixed');
