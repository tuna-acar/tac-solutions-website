// Erzeugt themes.css, demo.html, alle festen SVG-Dateien und die App-Symbole aus themes.json und src/.
// Aufruf: node build.mjs     Keine Abhängigkeiten. PNG, ICO und PDF nur, wenn rsvg-convert installiert ist.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const at = (...p) => join(root, ...p);
const { default: standard, themes } = JSON.parse(readFileSync(at('themes.json'), 'utf8'));
const src = Object.fromEntries(['logo', 'logo-line', 'icon', 'favicon'].map(n => [n, readFileSync(at('src', `${n}.svg`), 'utf8')]));

// ---------- themes.css
const vars = c => [
  `--tac-ground: ${c.ground};`, `--tac-mark: ${c.mark};`,
  `--tac-surface: ${c.surface};`, `--tac-on-surface: ${c.onSurface};`,
].join(' ');
let css = '/* Automatisch erzeugt aus themes.json. Nicht von Hand ändern, sondern: node build.mjs */\n\n';
css += `:root { ${vars(themes[standard].light)} }\n:root[data-tac-mode="dark"] { ${vars(themes[standard].dark)} }\n`;
css += `@media (prefers-color-scheme: dark) { :root[data-tac-mode="auto"] { ${vars(themes[standard].dark)} } }\n`;
for (const [id, t] of Object.entries(themes)) {
  const s = `[data-tac-theme="${id}"]`;
  css += `\n/* ${t.name} */\n${s} { ${vars(t.light)} }\n${s}[data-tac-mode="dark"] { ${vars(t.dark)} }\n`;
  css += `@media (prefers-color-scheme: dark) { ${s}[data-tac-mode="auto"] { ${vars(t.dark)} } }\n`;
}
writeFileSync(at('themes.css'), css);

// ---------- feste SVG-Dateien: Variablen durch Farben ersetzen
const fix = (svg, { ground, mark }) => svg
  .replace(/var\(--tac-ground,[^)]*\)/g, ground)
  .replace(/var\(--tac-mark,[^)]*\)/g, mark)
  .replace(/ class="[^"]*"/g, '');
const put = (path, data) => { mkdirSync(dirname(at(path)), { recursive: true }); writeFileSync(at(path), data); };

for (const d of ['logo', 'icons']) rmSync(at(d), { recursive: true, force: true });
for (const [id, t] of Object.entries(themes)) {
  for (const mode of ['light', 'dark']) {
    const { ground, mark } = t[mode];
    put(`logo/${id}/logo-${mode}.svg`, fix(src.logo, { mark }));
    put(`logo/${id}/logo-line-${mode}.svg`, fix(src['logo-line'], { mark }));
    put(`icons/${id}/icon-${mode}.svg`, fix(src.icon, { ground, mark }));
  }
  put(`icons/${id}/favicon.svg`, fix(src.favicon, t.light));
}
for (const [name, mark] of [['black', '#000000'], ['white', '#FFFFFF']]) {
  put(`logo/mono/logo-${name}.svg`, fix(src.logo, { mark }));
  put(`logo/mono/logo-line-${name}.svg`, fix(src['logo-line'], { mark }));
}

// ---------- demo.html
const inline = svg => svg.trim().replace(/\n\s*/g, '');
const buttons = Object.entries(themes).map(([id, t]) => `<button type="button" data-theme="${id}" aria-pressed="${id === standard}">${t.name}</button>`).join('');
const parts = { default: standard, buttons, logo: inline(src.logo), 'logo-line': inline(src['logo-line']), icon: inline(src.icon) };
put('demo.html', readFileSync(at('src/demo.html'), 'utf8').replace(/<!--.*?-->\n?/g, '').replace(/\{\{([\w-]+)\}\}/g, (_, k) => parts[k]));

// ---------- PNG, ICO, PDF
const render = (svg, out, ...args) => execFileSync('rsvg-convert', [...args, '-o', at(out), at(svg)]);
try { execFileSync('rsvg-convert', ['--version']); } catch {
  console.log('SVG und CSS sind fertig. PNG, ICO und PDF übersprungen: rsvg-convert fehlt (brew install librsvg).');
  process.exit(0);
}
const ico = pngs => {                                    // ICO-Datei mit eingebetteten PNG-Bildern
  const head = Buffer.alloc(6 + 16 * pngs.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(([size, data], i) => {
    const p = 6 + 16 * i;
    head[p] = size; head[p + 1] = size; head.writeUInt16LE(1, p + 4); head.writeUInt16LE(32, p + 6);
    head.writeUInt32LE(data.length, p + 8); head.writeUInt32LE(offset, p + 12); offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map(p => p[1])]);
};
for (const id of Object.keys(themes)) {
  const dir = `icons/${id}`, icon = `${dir}/icon-light.svg`;
  render(icon, `${dir}/apple-touch-icon.png`, '-w', '180');
  render(icon, `${dir}/icon-192.png`, '-w', '192');
  render(icon, `${dir}/icon-512.png`, '-w', '512');
  const sizes = [[16, `${dir}/favicon.svg`], [32, `${dir}/favicon.svg`], [48, icon]].map(([size, svg]) => {
    render(svg, `${dir}/tmp.png`, '-w', String(size));
    return [size, readFileSync(at(dir, 'tmp.png'))];
  });
  writeFileSync(at(dir, 'favicon.ico'), ico(sizes)); rmSync(at(dir, 'tmp.png'));
}
for (const n of ['logo', 'logo-line']) {
  render(`logo/mono/${n}-black.svg`, `logo/mono/${n}-black.png`, '-w', '2400');
  render(`logo/mono/${n}-black.svg`, `logo/mono/${n}-black.pdf`, '-f', 'pdf');
}
console.log(`Fertig: ${Object.keys(themes).length} Themes.`);
