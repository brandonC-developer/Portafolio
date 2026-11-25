// Usage: node scripts/media/depgraph-to-svg.mjs <dependency-cruiser.json> <out.svg>
// Input: `depcruise --collapse "^src/[^/]+" --output-type json src` from the invoicing repo.
// Draws internal modules as layered boxes (callers on the left, domain on the right),
// lists the external libraries each module uses, and states the rule-violation count.
import fs from 'node:fs';

const [, , input, output] = process.argv;
if (!input || !output) {
  console.error('usage: depgraph-to-svg.mjs <deps.json> <out.svg>');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(input, 'utf8'));
const isInternal = (p) => p.startsWith('src/');
const label = (p) => p.replace(/^src\//, '').replace(/\.ts$/, '');
const extName = (p) => {
  const m = p.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/);
  return m ? m[1] : `node:${p.split('/')[0]}`;
};

const modules = data.modules.filter((m) => isInternal(m.source));
const deps = new Map(
  modules.map((m) => [m.source, m.dependencies.map((d) => d.resolved).filter(isInternal)]),
);
const externals = new Map(
  modules.map((m) => [
    m.source,
    [...new Set(m.dependencies.map((d) => d.resolved).filter((r) => !isInternal(r)).map(extName))]
      .filter((n) => !n.startsWith('node:'))
      .sort(),
  ]),
);

// Layer = longest path to a module with no internal dependencies.
const memo = new Map();
const level = (id, seen = new Set()) => {
  if (memo.has(id)) return memo.get(id);
  if (seen.has(id)) return 0;
  seen.add(id);
  const value = Math.max(0, ...(deps.get(id) ?? []).map((d) => level(d, seen) + 1));
  memo.set(id, value);
  return value;
};
for (const id of deps.keys()) level(id);
const maxLevel = Math.max(...memo.values());
const columns = Array.from({ length: maxLevel + 1 }, (_, i) =>
  [...deps.keys()].filter((id) => memo.get(id) === maxLevel - i).sort(),
);

const W = 1600;
const H = 1000;
const C = { bg: '#0B0E11', grid: '#16202a', box: '#13181E', cyan: '#00E5C3', brass: '#C89B3C', bone: '#E4DDD3', muted: '#8F98A3' };
const boxW = 330;
const boxH = 104;
const top = 170;
const bottom = 70;
const colX = columns.map((_, i) => 110 + i * ((W - 220 - boxW) / Math.max(1, columns.length - 1)));
const pos = new Map();
columns.forEach((col, ci) => {
  const gap = (H - top - bottom - col.length * boxH) / (col.length + 1);
  col.forEach((id, ri) => pos.set(id, { x: colX[ci], y: top + gap * (ri + 1) + ri * boxH }));
});

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const parts = [];
parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="'JetBrains Mono', 'Consolas', monospace">`);
parts.push(`<rect width="${W}" height="${H}" fill="${C.bg}"/>`);
for (let x = 0; x <= W; x += 40) parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${C.grid}" stroke-width="1"/>`);
for (let y = 0; y <= H; y += 40) parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>`);
parts.push(`<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.brass}"/></marker></defs>`);
parts.push(`<text x="110" y="78" fill="${C.bone}" font-size="34" letter-spacing="3">MÓDULOS Y DEPENDENCIAS</text>`);
parts.push(`<text x="110" y="118" fill="${C.muted}" font-size="22">Generado con dependency-cruiser · ${data.summary.violations.length} violaciones de frontera · ${modules.length} módulos</text>`);

for (const [from, list] of deps) {
  const a = pos.get(from);
  for (const to of list) {
    const b = pos.get(to);
    if (!a || !b) continue;
    const x1 = a.x + boxW;
    const y1 = a.y + boxH / 2;
    const x2 = b.x;
    const y2 = b.y + boxH / 2;
    const mx = (x1 + x2) / 2;
    parts.push(`<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 4},${y2}" fill="none" stroke="${C.brass}" stroke-opacity="0.75" stroke-width="2.2" marker-end="url(#arrow)"/>`);
  }
}

for (const [id, p] of pos) {
  const ext = externals.get(id) ?? [];
  parts.push(`<rect x="${p.x}" y="${p.y}" width="${boxW}" height="${boxH}" fill="${C.box}" stroke="${C.cyan}" stroke-width="2"/>`);
  parts.push(`<text x="${p.x + 20}" y="${p.y + 44}" fill="${C.cyan}" font-size="28" letter-spacing="1">${esc(label(id))}</text>`);
  const extText = ext.length ? ext.join(' · ') : 'sin librerías externas';
  parts.push(`<text x="${p.x + 20}" y="${p.y + 80}" fill="${C.muted}" font-size="18">${esc(extText.length > 30 ? extText.slice(0, 29) + '…' : extText)}</text>`);
}

parts.push(`<text x="110" y="${H - 28}" fill="${C.muted}" font-size="18">Las flechas apuntan al módulo del que se depende. Los módulos de la izquierda usan a los de la derecha.</text>`);
parts.push('</svg>');
fs.writeFileSync(output, parts.join('\n'));
console.log(`wrote ${output}: ${modules.length} modules, ${columns.length} layers`);
