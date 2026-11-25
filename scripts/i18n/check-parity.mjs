// Usage: node scripts/i18n/check-parity.mjs <distDir>
// Checks that every ES page has its EN twin (and back), correct <html lang>, symmetric hreflang,
// and that internal links never cross languages. Exits 1 listing problems.
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
// Mirror of src/i18n/routes.ts (kept small on purpose).
const PAIRS = [
  ['/', '/en/'],
  ['/proyectos/', '/en/projects/'],
  ['/sobre-mi/', '/en/about/'],
];
const PROJECT = ['/proyectos/', '/en/projects/'];
const SHARED = [/^\/_astro\//, /^\/media\//, /^\/cv-brandon-cardenas-estrada(-en)?\.pdf$/, /^\/favicon/, /^\/og\.png$/, /^\/sitemap/, /^\/robots\.txt$/];

const pages = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html') pages.push('/' + path.relative(dist, path.dirname(full)).split(path.sep).join('/') + (path.dirname(full) === dist ? '' : '/'));
  }
};
walk(dist);
const set = new Set(pages.map((p) => p.replace(/\/+/g, '/')));
const problems = [];

const twinOf = (url) => {
  for (const [es, en] of PAIRS) {
    if (url === es) return en;
    if (url === en) return es;
  }
  if (url.startsWith(PROJECT[0]) && url !== PROJECT[0]) return PROJECT[1] + url.slice(PROJECT[0].length);
  if (url.startsWith(PROJECT[1]) && url !== PROJECT[1]) return PROJECT[0] + url.slice(PROJECT[1].length);
  return null;
};

for (const url of set) {
  const isEn = url.startsWith('/en/');
  const twin = twinOf(url);
  if (!twin) { problems.push(`${url}: no route mapping`); continue; }
  if (!set.has(twin)) problems.push(`${url}: missing twin ${twin}`);
  const html = fs.readFileSync(path.join(dist, url, 'index.html'), 'utf8');
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (lang !== (isEn ? 'en' : 'es')) problems.push(`${url}: <html lang="${lang}">`);
  const alts = Object.fromEntries([...html.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map((m) => [m[1], new URL(m[2], 'http://x').pathname]));
  const self = url;
  const expectEs = isEn ? twin : self;
  const expectEn = isEn ? self : twin;
  // hreflang must already be in canonical trailing-slash form, so it is compared as-is.
  const norm = (p) => p;
  if (norm(alts.es) !== expectEs) problems.push(`${url}: hreflang es → ${alts.es} (expected ${expectEs})`);
  if (norm(alts.en) !== expectEn) problems.push(`${url}: hreflang en → ${alts.en} (expected ${expectEn})`);
  if (norm(alts['x-default']) !== expectEs) problems.push(`${url}: hreflang x-default → ${alts['x-default']}`);
  for (const m of html.matchAll(/<a\s[^>]*href="([^"#][^"]*)"[^>]*>/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:)/.test(href) || href.startsWith('#')) continue;
    const p = href.split('#')[0].split('?')[0];
    if (!p || SHARED.some((r) => r.test(p))) continue;
    // The language switcher is the one allowed cross-language link (it carries hreflang).
    if (m[0].includes('hreflang=')) continue;
    const linkIsEn = p === '/en' || p.startsWith('/en/');
    if (linkIsEn !== isEn) problems.push(`${url}: link crosses language → ${href}`);
  }
}

if (problems.length) {
  console.log(`PARITY FAIL (${problems.length})`);
  for (const p of [...new Set(problems)].slice(0, 60)) console.log(' -', p);
  process.exit(1);
}
console.log(`PARITY OK: ${set.size} pages`);
