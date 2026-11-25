// Usage: node scripts/media/sicop-estados-svg.mjs <out.svg>
// Data: SICOP IT/DOC/investigacion/04-analisis-observatorio.md:48 (October 2026 file, 3 625 procedures).
// Only the three largest statuses are itemised in that document; the remaining nine are grouped.
import fs from 'node:fs';

const out = process.argv[2];
const TOTAL = 3625;
const rows = [
  { name: 'En evaluación', value: 1266 },
  { name: 'En recepción de ofertas', value: 807 },
  { name: 'Contrato', value: 710 },
];
rows.push({ name: 'Otros 9 estados', value: TOTAL - rows.reduce((sum, row) => sum + row.value, 0) });

const W = 1600;
const H = 1000;
const C = { bg: '#0B0E11', grid: '#1a222b', bar: '#00E5C3', bone: '#E4DDD3', muted: '#8F98A3', axis: '#2c3742' };
const left = 470;
const right = 150;
const top = 250;
const rowH = 150;
const barH = 64;
const max = 1400;
const scale = (v) => ((W - left - right) * v) / max;
const fmt = (n) => n.toLocaleString('es-CR').replace(/ |\./g, ' ');

const p = [];
p.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="'Alegreya Sans', 'Segoe UI', sans-serif">`);
p.push(`<rect width="${W}" height="${H}" fill="${C.bg}"/>`);
p.push(`<text x="110" y="96" fill="${C.bone}" font-size="40" font-family="'JetBrains Mono', Consolas, monospace" letter-spacing="2">PROCEDIMIENTOS POR ESTADO</text>`);
p.push(`<text x="110" y="146" fill="${C.muted}" font-size="28">Archivo de octubre de 2026 del Observatorio de Compra Pública · ${fmt(TOTAL)} procedimientos</text>`);

for (let v = 0; v <= max; v += 200) {
  const x = left + scale(v);
  p.push(`<line x1="${x}" y1="${top - 30}" x2="${x}" y2="${top + rows.length * rowH - 40}" stroke="${C.grid}" stroke-width="1"/>`);
  p.push(`<text x="${x}" y="${top + rows.length * rowH}" fill="${C.muted}" font-size="22" text-anchor="middle">${fmt(v)}</text>`);
}
p.push(`<line x1="${left}" y1="${top - 30}" x2="${left}" y2="${top + rows.length * rowH - 40}" stroke="${C.axis}" stroke-width="2"/>`);

rows.forEach((row, i) => {
  const y = top + i * rowH;
  const w = scale(row.value);
  const r = 4;
  // Bar anchored on the baseline with a 4px rounded data end.
  p.push(`<path d="M${left},${y} H${left + w - r} Q${left + w},${y} ${left + w},${y + r} V${y + barH - r} Q${left + w},${y + barH} ${left + w - r},${y + barH} H${left} Z" fill="${C.bar}" fill-opacity="${i === 3 ? 0.45 : 0.9}"/>`);
  p.push(`<text x="${left - 24}" y="${y + barH / 2 + 10}" fill="${C.bone}" font-size="30" text-anchor="end">${row.name}</text>`);
  p.push(`<text x="${left + w + 16}" y="${y + barH / 2 + 10}" fill="${C.bone}" font-size="30" font-family="'JetBrains Mono', Consolas, monospace">${fmt(row.value)}</text>`);
});

p.push(`<text x="110" y="${H - 50}" fill="${C.muted}" font-size="22">Fuente: Observatorio de Compra Pública (datos abiertos); análisis propio. El documento detalla solo los tres estados más frecuentes.</text>`);
p.push('</svg>');
fs.writeFileSync(out, p.join('\n'));
console.log('wrote', out);
