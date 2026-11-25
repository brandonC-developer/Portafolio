// node scripts/i18n/review-table.mjs > docs/i18n/revision-ingles.md
// Side-by-side ES ↔ EN table of every translated text (UI dictionary + project data), for human review.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const pnpm = path.resolve('node_modules/.pnpm');
const esbuildDir = fs.readdirSync(pnpm).find((d) => d.startsWith('esbuild@'));
const esbuild = require(path.join(pnpm, esbuildDir, 'node_modules/esbuild'));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'i18n-review-'));
const out = path.join(tmp, 'bundle.mjs');
esbuild.buildSync({
  stdin: { contents: "export { ui } from './src/i18n/ui.ts'; export { PROJECTS } from './src/data/projects.ts'; export { PROJECTS_EN } from './src/data/projects.en.ts';", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, platform: 'node', format: 'esm', outfile: out,
  loader: { '.svg': 'empty', '.png': 'empty', '.jpg': 'empty' }, logLevel: 'error',
});
const { ui, PROJECTS, PROJECTS_EN } = await import(pathToFileURL(out).href);

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const lines = [];
lines.push('# Revisión del inglés — tabla ES ↔ EN', '');
lines.push('Generado con `node scripts/i18n/review-table.mjs`. Marca en la columna «Cambio» lo que quieras corregir (o escribe la versión buena); después se aplica, se reconstruye el sitio y se regenera el CV en inglés.', '');
lines.push('Textos que también hay que leer en el sitio (están en componentes, no en esta tabla): `src/components/sections/HowIWork.astro`, `ExperienceHighlight.astro`, `About.astro`, `src/components/pages/AboutPage.astro` (trayectoria, principios, tecnologías) y `src/components/projects/ArchitectureDiagram.astro` (diagramas). CV en inglés: `doc/CV-Brandon-Cardenas-Estrada-EN.pdf`.', '');

lines.push('## 1. Interfaz (diccionario)', '', '| Clave | Español | English | Cambio |', '|---|---|---|---|');
for (const key of Object.keys(ui.es)) lines.push(`| \`${key}\` | ${cell(ui.es[key])} | ${cell(ui.en[key])} | |`);

const flat = (obj, prefix = '') => {
  const rows = [];
  if (obj == null) return rows;
  if (typeof obj === 'string' || typeof obj === 'number') return [[prefix, String(obj)]];
  if (Array.isArray(obj)) obj.forEach((v, i) => rows.push(...flat(v, `${prefix}[${i + 1}]`)));
  else for (const [k, v] of Object.entries(obj)) {
    if (['src', 'poster', 'webm', 'device', 'kind', 'durationSeconds'].includes(k)) continue;
    rows.push(...flat(v, prefix ? `${prefix}.${k}` : k));
  }
  return rows;
};

lines.push('', '## 2. Proyectos', '');
for (const p of PROJECTS) {
  const en = PROJECTS_EN[p.slug];
  const es = {
    title: p.title, summary: p.summary, categories: p.categories, technologies: p.technologies, problem: p.problem,
    solution: p.solution, keyDecisions: p.keyDecisions, verification: p.verification, statusAndNextSteps: p.statusAndNextSteps,
    disclaimer: p.disclaimer, metrics: p.metrics, methodology: p.methodology,
    cover: p.cover && { alt: p.cover.alt, caption: p.cover.caption }, coverAfter: p.coverAfter && { alt: p.coverAfter.alt, caption: p.coverAfter.caption },
    gallery: p.gallery?.map((g) => ({ alt: g.alt, caption: g.caption })), clipCaption: p.clip?.caption,
  };
  const esRows = new Map(flat(es));
  const enRows = new Map(flat(en));
  lines.push(`### ${p.title} (\`${p.slug}\`)`, '', '| Campo | Español | English | Cambio |', '|---|---|---|---|');
  for (const field of new Set([...esRows.keys(), ...enRows.keys()])) {
    lines.push(`| ${field} | ${cell(esRows.get(field))} | ${cell(enRows.get(field))} | |`);
  }
  lines.push('');
}
process.stdout.write(lines.join('\n') + '\n');
fs.rmSync(tmp, { recursive: true, force: true });
