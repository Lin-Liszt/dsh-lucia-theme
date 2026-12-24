/** Re-inject tools/lucia-skin.css into the single-file client bundle. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'client.js');
const css = fs.readFileSync(path.join(ROOT, 'tools', 'lucia-skin.css'), 'utf8');
let s = fs.readFileSync(file, 'utf8');

const expression = '    const LUCIA_SKIN = ' + JSON.stringify(css) + ';\n';
const block = '    /* LUCIA_SKIN_BEGIN */\n' + expression + '    /* LUCIA_SKIN_END */\n';
if (s.includes('    /* LUCIA_SKIN_BEGIN */')) {
  s = s.replace(/    \/\* LUCIA_SKIN_BEGIN \*\/[\s\S]*?    \/\* LUCIA_SKIN_END \*\/\n/, block);
} else {
  const anchor = '    const h = React.createElement;\n';
  if (!s.includes(anchor)) throw new Error('React anchor not found');
  s = s.replace(anchor, anchor + block);
}

// Append the skin to the three style paint paths.  Idempotent via exact
// detection of the result, and the bundle syntax is checked right after.
const normalCssEnd = "    ].join('\\n');\n\n\n    function Style() {";
const skinnedCssEnd = "    ].join('\\n') + '\\n' + LUCIA_SKIN;\n\n\n    function Style() {";
if (s.includes(normalCssEnd)) s = s.replace(normalCssEnd, skinnedCssEnd);
else if (!s.includes(skinnedCssEnd)) throw new Error('main CSS end anchor not found');

for (const [plain, skinned] of [
  ['        style.textContent = SPLASH_CSS;', "        style.textContent = SPLASH_CSS + '\\n' + LUCIA_SKIN;"],
  ['      style.textContent = BACKDROP_CSS + FRAME_CSS;', "      style.textContent = BACKDROP_CSS + FRAME_CSS + '\\n' + LUCIA_SKIN;"],
]) {
  if (s.includes(plain)) s = s.replace(plain, skinned);
  else if (!s.includes(skinned)) throw new Error('style paint anchor not found: ' + plain);
}

fs.writeFileSync(file, s, 'utf8');
console.log('skin injected:', css.length, 'CSS chars; client', s.length);
