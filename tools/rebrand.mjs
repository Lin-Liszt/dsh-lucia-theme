/**
 * First pass: give the Aemeath clone a distinct package / runtime namespace.
 *
 * The source is a live, installed 1.9.16 theme.  Both themes use global
 * stylesheets and host routes, so every runtime identifier has to move:
 * package and bundle id, route prefix, DOM ids/classes, CSS custom properties,
 * localStorage keys, host state directory, and theme token source name.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEXT_FILES = [
  'client.js', 'index.js', 'package.json', 'README.md', 'CREDITS.md', 'NOTICE.md',
  'PUBLISHING.md', 'cordis.patch.yml', 'locale/zh.json', 'locale/en.json',
  'scripts/pack-release.mjs', '.gitignore', '.gitattributes',
];

function rebrand(s) {
  return s
    .replaceAll('dsh-aemeath-theme', 'dsh-lucia-theme')
    .replaceAll('aemeath-theme', 'lucia-theme')
    .replaceAll('AemeathPixel', 'LuciaPixel')
    .replaceAll('Aemeath', 'Lucia')
    .replaceAll('aemeath', 'lucia')
    .replaceAll('AEMEATH', 'LUCIA')
    .replaceAll('amice-theme', 'lucia-legacy-theme')
    .replace(/(?<![A-Za-z0-9])aem-/g, 'luc-');
}

for (const rel of TEXT_FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  const after = rebrand(before);
  if (after !== before) fs.writeFileSync(file, after, 'utf8');
  console.log('rebranded', rel, before.length, '->', after.length);
}
