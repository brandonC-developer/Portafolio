// Builds CV-Brandon-Cardenas-Estrada.docx from raw WordprocessingML (no external deps).
// Usage: node build-cv.mjs <out.docx>
import fs from 'node:fs';
import zlib from 'node:zlib';

const OUT = process.argv[2];

// ---------- content ----------
const NAME = 'Brandon Cárdenas Estrada';
const TITLE = 'Backend & Full-Stack Developer · Node.js · TypeScript';
const CONTACT = [
  { text: 'Cartago, Costa Rica' },
  { text: 'crbrandon.it@gmail.com', url: 'mailto:crbrandon.it@gmail.com' },
  { text: 'linkedin.com/in/brandon-cardenas-estrada', url: 'https://www.linkedin.com/in/brandon-cardenas-estrada' },
  { text: 'github.com/brandonC-developer', url: 'https://github.com/brandonC-developer' },
];
const AVAILABILITY = 'Disponible para empleo: presencial en Cartago, híbrido en el GAM o remoto.';

const PROFILE =
  'Desarrollador full-stack con 1 año en tobipets.com (Node.js, TypeScript, React, Next.js, MySQL, Redis), donde inicié el uso de agentes de IA en el departamento de TI. Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado con pruebas. Estudiante de Ingeniería Informática (UNED).';

const SKILLS = [
  ['Tecnologías de trabajo', 'Node.js, TypeScript, JavaScript, React, Next.js, MySQL, Redis, Google Maps API, Medusa.js, WooCommerce, Git, Docker.'],
  ['Desarrollo con agentes de IA', 'Claude Code, Cursor, Antigravity; agentes de investigación, revisión y verificación; agent skills; investigación de buenas prácticas con fuentes.'],
  ['Análisis', 'elicitación de requisitos, ingeniería inversa de reglas de negocio, casos de uso.'],
];

const EXPERIENCE = {
  head: 'Full-Stack Developer — tobipets.com',
  meta: 'Costa Rica · diciembre 2025 – presente',
  bullets: [
    'Primer encargo: durante un mes investigué herramientas de desarrollo con agentes de IA, entre ellas Cursor y Antigravity, y diseñé el stack de agentes y la metodología de trabajo para el departamento de TI.',
    'Con ese stack comenzó el uso de agentes de IA entre el personal de TI; apoyé al equipo en su adopción.',
    'Desarrollo funcionalidades web y backend con Node.js, React, Next.js, MySQL y Redis usando agentes de IA, con revisión exhaustiva del código antes de integrarlo.',
    'Construí el sistema que vincula cada mascota con su hogar en la cuenta del cliente (edad, raza, padecimientos y otras características), para tomar decisiones con datos de cada usuario y sus mascotas.',
    'Rediseñé el mapa interactivo de Google Maps para gestionar los pedidos directamente sobre la dirección de entrega.',
    'Participo en la migración de WooCommerce a Medusa: analizo el comportamiento actual, extraigo las reglas de negocio por ingeniería inversa y documento especificaciones y casos de uso.',
  ],
};

const EDUCATION = [
  ['Bachillerato en Ingeniería Informática', ' — Universidad Estatal a Distancia (UNED) · mayo 2026 – diciembre 2028 (en curso)'],
  ['Diplomado en Tecnologías de la Información', ' — Colegio Universitario de Cartago (CUC) · abril 2022 – diciembre 2026'],
  ['Ingeniería Electrónica (no concluida)', ' — Tecnológico de Costa Rica (TEC). Base en electrónica y diseño de placas de circuito impreso (PCB).'],
];
const LANGUAGES = 'Español nativo · Inglés profesional · Alemán elemental';

// ---------- English content (same structure) ----------
const LANG = process.argv[4] === 'en' ? 'en' : 'es';
const H = {
  es: { profile: 'Perfil profesional', skills: 'Habilidades técnicas', experience: 'Experiencia', education: 'Educación', languages: 'Idiomas', htmlLang: 'es', docLang: 'es-CR' },
  en: { profile: 'Professional summary', skills: 'Technical skills', experience: 'Experience', education: 'Education', languages: 'Languages', htmlLang: 'en', docLang: 'en-US' },
};
const EN = {
  TITLE,
  AVAILABILITY: 'Available for employment: on-site in Cartago, hybrid in the GAM (San José metro area) or remote.',
  PROFILE:
    'Full-stack developer with 1 year at tobipets.com (Node.js, TypeScript, React, Next.js, MySQL, Redis), where I started the use of AI agents in the IT department. I lead development with AI agents: I design the method and the research, review and verification agents, and I check every result with tests. Computer Engineering student (UNED).',
  SKILLS: [
    ['Day-to-day technologies', 'Node.js, TypeScript, JavaScript, React, Next.js, MySQL, Redis, Google Maps API, Medusa.js, WooCommerce, Git, Docker.'],
    ['Development with AI agents', 'Claude Code, Cursor, Antigravity; research, review and verification agents; agent skills; best-practice research with sources.'],
    ['Analysis', 'requirements elicitation, business-rule reverse engineering, use cases.'],
  ],
  EXPERIENCE: {
    head: 'Full-Stack Developer — tobipets.com',
    meta: 'Costa Rica · December 2025 – present',
    bullets: [
      'First assignment: for a month I researched AI-agent development tools, including Cursor and Antigravity, and designed the agent stack and working method for the IT department.',
      'That stack is how the IT staff started using AI agents; I supported the team in adopting them.',
      'I build web and backend features with Node.js, React, Next.js, MySQL and Redis using AI agents, with a thorough code review before every merge.',
      'Built the system that links each pet to its household in the customer account (age, breed, conditions and other traits), to make decisions based on each user\'s and pet\'s data.',
      'Redesigned the interactive Google Maps view to manage orders directly on the delivery address.',
      'I take part in the WooCommerce to Medusa migration: I analyze current behavior, extract business rules by reverse engineering and document specifications and use cases.',
    ],
  },
  EDUCATION: [
    ['B.Sc. in Computer Engineering', ' — Universidad Estatal a Distancia (UNED) · May 2026 – December 2028 (in progress)'],
    ['IT Associate Degree', ' — Colegio Universitario de Cartago (CUC) · April 2022 – December 2026'],
    ['Electronics Engineering (not completed)', ' — Instituto Tecnológico de Costa Rica (TEC). Background in electronics and printed circuit board (PCB) design.'],
  ],
  LANGUAGES: 'Spanish (native) · English (professional) · German (basic)',
};
const ES = { TITLE, AVAILABILITY, PROFILE, SKILLS, EXPERIENCE, EDUCATION, LANGUAGES };
const D = LANG === 'en' ? EN : ES;
const HD = H[LANG];

// ---------- XML helpers ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const run = (text, { b = false, color, size } = {}) =>
  `<w:r><w:rPr>${b ? '<w:b/>' : ''}${color ? `<w:color w:val="${color}"/>` : ''}${size ? `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>` : ''}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const rels = [];
const link = (text, url) => {
  const id = `rIdL${rels.length + 1}`;
  rels.push({ id, url });
  return `<w:hyperlink r:id="${id}"><w:r><w:rPr><w:rStyle w:val="Hyperlink"/></w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:hyperlink>`;
};
const p = (inner, { style, keepNext = false, spacingAfter } = {}) =>
  `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${keepNext ? '<w:keepNext/>' : ''}${spacingAfter !== undefined ? `<w:spacing w:after="${spacingAfter}"/>` : ''}</w:pPr>${inner}</w:p>`;
const bullet = (inner) => `<w:p><w:pPr><w:pStyle w:val="ListBullet"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr></w:pPr>${inner}</w:p>`;
const heading = (text) => p(run(text), { style: 'Heading1' });
const sep = run('  ·  ', { color: '7A7A7A' });

// ---------- body ----------
const body = [];
body.push(p(run(NAME), { style: 'Title' }));
body.push(p(run(D.TITLE, { b: true }), { style: 'Subtitle' }));
body.push(p(CONTACT.map((c) => (c.url ? link(c.text, c.url) : run(c.text))).join(sep), { style: 'Contact' }));
body.push(p(run(D.AVAILABILITY), { style: 'Contact' }));

body.push(heading(HD.profile));
body.push(p(run(D.PROFILE)));

body.push(heading(HD.skills));
for (const [k, v] of D.SKILLS) body.push(p(run(`${k}: `, { b: true }) + run(v), { spacingAfter: 60 }));

body.push(heading(HD.experience));
body.push(p(run(D.EXPERIENCE.head, { b: true }) + run(` · ${D.EXPERIENCE.meta}`, { color: '555555' }), { keepNext: true, spacingAfter: 60 }));
for (const b of D.EXPERIENCE.bullets) body.push(bullet(run(b)));


body.push(heading(HD.education));
for (const [k, v] of D.EDUCATION) body.push(bullet(run(k, { b: true }) + run(v)));

body.push(heading(HD.languages));
body.push(p(run(D.LANGUAGES)));

const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document ${NS}><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1080" w:right="1152" w:bottom="1080" w:left="1152" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;

const FONT = 'Calibri';
const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles ${NS}>
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}" w:cs="${FONT}" w:eastAsia="${FONT}"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="${HD.docLang}"/></w:rPr></w:rPrDefault>
<w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="0" w:after="40"/></w:pPr><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}"/><w:b/><w:sz w:val="40"/><w:szCs w:val="40"/><w:color w:val="1F2A30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr><w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/><w:color w:val="0B6E5F"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Contact"><w:name w:val="Contact"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="0" w:after="20"/></w:pPr><w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="333333"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="220" w:after="80"/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="0B6E5F"/></w:pBdr><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="1F2A30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListBullet"><w:name w:val="List Bullet"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="50"/><w:ind w:left="360" w:hanging="240"/></w:pPr></w:style>
<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:color w:val="0B6E5F"/><w:u w:val="single"/></w:rPr></w:style>
</w:styles>`;

const numberingXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering ${NS}>
<w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="240"/></w:pPr><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}"/><w:color w:val="0B6E5F"/></w:rPr></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
</w:numbering>`;

const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
<Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
${rels.map((r) => `<Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${esc(r.url)}" TargetMode="External"/>`).join('\n')}
</Relationships>`;

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
</Types>`;

const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
</Relationships>`;

const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<dc:title>CV — ${esc(NAME)}</dc:title><dc:creator>${esc(NAME)}</dc:creator><dc:language>${HD.docLang}</dc:language>
</cp:coreProperties>`;

// ---------- minimal ZIP writer (deflate, forward-slash names) ----------
const files = [
  ['[Content_Types].xml', contentTypes],
  ['_rels/.rels', rootRels],
  ['docProps/core.xml', core],
  ['word/document.xml', documentXml],
  ['word/styles.xml', stylesXml],
  ['word/numbering.xml', numberingXml],
  ['word/_rels/document.xml.rels', docRels],
];
const locals = [];
const centrals = [];
let offset = 0;
for (const [name, text] of files) {
  const data = Buffer.from(text, 'utf8');
  const comp = zlib.deflateRawSync(data);
  const crc = zlib.crc32(data) >>> 0;
  const nameBuf = Buffer.from(name, 'utf8');
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(8, 8);
  lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0x21, 12); lh.writeUInt32LE(crc, 14);
  lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(nameBuf.length, 26); lh.writeUInt16LE(0, 28);
  locals.push(lh, nameBuf, comp);
  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(8, 10);
  ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0x21, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24);
  ch.writeUInt16LE(nameBuf.length, 28); ch.writeUInt32LE(offset, 42);
  centrals.push(ch, nameBuf);
  offset += 30 + nameBuf.length + comp.length;
}
const cd = Buffer.concat(centrals);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
fs.writeFileSync(OUT, Buffer.concat([...locals, cd, end]));
console.log('wrote', OUT, files.length, 'parts,', rels.length, 'links');

// ---------- HTML twin (for the PDF, printed by headless Chrome) ----------
if (process.argv[3]) {
  const h = (s) => esc(s);
  const li = (s) => `<li>${s}</li>`;
  const contact = CONTACT.map((c) => (c.url ? `<a href="${h(c.url)}">${h(c.text)}</a>` : h(c.text))).join('<span class="sep"> · </span>');
  const html = `<!doctype html><html lang="${HD.htmlLang}"><head><meta charset="utf-8"><title>CV — ${h(NAME)}</title><style>
@page { size: letter; margin: 0.6in 0.75in; }
* { box-sizing: border-box; }
body { font-family: Calibri, Carlito, 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.32; color: #1a1a1a; margin: 0; }
h1 { font-size: 20pt; margin: 0 0 2pt; color: #1F2A30; }
.sub { font-size: 12pt; font-weight: 700; color: #0B6E5F; margin: 0 0 4pt; }
.contact { font-size: 10pt; color: #333; margin: 0 0 1pt; }
.sep { color: #7a7a7a; }
a { color: #0B6E5F; white-space: nowrap; }
.keep { break-inside: avoid; }
h2 { font-size: 13pt; color: #1F2A30; border-bottom: 1px solid #0B6E5F; padding-bottom: 1pt; margin: 11pt 0 4pt; break-after: avoid; }
p { margin: 0 0 5pt; }
ul { margin: 0 0 5pt; padding-left: 16pt; }
li { margin: 0 0 2.5pt; }
li::marker { color: #0B6E5F; }
.item { break-inside: avoid; }
.head { margin: 5pt 0 2pt; break-after: avoid; }
.meta { color: #555; }
.intro { color: #333; }
</style></head><body>
<h1>${h(NAME)}</h1>
<p class="sub">${h(D.TITLE)}</p>
<p class="contact">${contact}</p>
<p class="contact">${h(D.AVAILABILITY)}</p>
<h2>${HD.profile}</h2><p>${h(D.PROFILE)}</p>
<h2>${HD.skills}</h2>${D.SKILLS.map(([k, v]) => `<p><strong>${h(k)}:</strong> ${h(v)}</p>`).join('')}
<h2>${HD.experience}</h2><div class="item"><p class="head"><strong>${h(D.EXPERIENCE.head)}</strong> <span class="meta">· ${h(D.EXPERIENCE.meta)}</span></p><ul>${D.EXPERIENCE.bullets.map((b) => li(h(b))).join('')}</ul></div>
<h2>${HD.education}</h2><ul>${D.EDUCATION.map(([k, v]) => li(`<strong>${h(k)}</strong>${h(v)}`)).join('')}</ul>
<h2>${HD.languages}</h2><p>${h(D.LANGUAGES)}</p>
</body></html>`;
  fs.writeFileSync(process.argv[3], html);
  console.log('wrote', process.argv[3]);
}
