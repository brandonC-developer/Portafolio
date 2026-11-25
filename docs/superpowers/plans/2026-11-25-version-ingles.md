# Versión en inglés del portafolio y del CV — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que una empresa que trabaja en inglés pueda revisar el portafolio y el CV completos en inglés, con un selector de idioma visible. La versión en español no cambia.

**Architecture:** Se adopta el patrón que CV2 ya validó en su ADR-0002 (`E:/Proyectos/Portafolio/CV2/docs/decisions/ADR-0002-rutas-i18n.md`):
- **Rutas.** El i18n de Astro funciona con `prefixDefaultLocale: false`: el español sigue en `/` y el inglés vive en `/en/`. Cada ruta en inglés es su propia página, con el segmento traducido (`/en/projects/`, `/en/about/`). Los *slugs* de proyecto no se traducen.
- **Páginas finas.** Las 4 páginas actuales, que hoy tienen mucha lógica, pasan a componentes de página que reciben el idioma. Así las versiones ES y EN quedan en 3 líneas cada una.
- **Textos de interfaz.** Viven en `src/i18n/ui.ts`, y `satisfies` obliga a que inglés y español tengan las mismas claves.
- **Textos de los proyectos.** Se traducen en `src/data/projects.en.ts`, con un tipo que hace fallar `astro check` si falta un proyecto o un campo.
- **Enlaces internos.** Todos salen de `src/i18n/routes.ts`.

**Tech Stack:** Astro 5 (i18n routing y `Astro.currentLocale`), TypeScript, Tailwind 4 y `@astrojs/sitemap` con `i18n`. Verificación con `npx --no-install astro check`, `npx --no-install astro build`, un script de paridad propio y el navegador.

**Spec:** prioridad A6 de `docs/reporte-ux-portafolio-2026-11-25.md`: «versión en inglés del inicio, las fichas y el CV». Motivo: las multinacionales de Costa Rica trabajan en inglés (CINDE) y el CV declara «Inglés profesional». Pedido del usuario del 2026-11-25: «sigue con el plan en inglés».

**Volumen a traducir:** unas 5 200 palabras en `projects.ts`, unas 1 000 en «Sobre mí», unas 700 en los diagramas de arquitectura y unos 120 textos de interfaz repartidos en 19 archivos.

## Global Constraints

- **La salida en español no cambia.** En las Tasks 2 y 3, el HTML ES de `dist/` debe ser idéntico al anterior, salvo los *hashes* de los recursos, `<link rel="alternate" hreflang>` y el selector de idioma.
- **Ninguna URL interna escrita a mano:** todas se generan con `path(lang, key, slug?)` de `routes.ts`.
- **Las cifras no se traducen**, salvo el formato numérico: en inglés, punto decimal («99.57 %» pasa a «99.57%» y «97,8 %» a «97.8%») y «3,625» con coma de millares.
- **Glosario fijo** (se usa siempre igual):

  | Español | Inglés |
  |---|---|
  | agentes de IA | AI agents |
  | Mi rol | My role |
  | Cómo guié a los agentes | How I guided the agents |
  | Pruebas verificables | Verifiable proof |
  | Ver prueba | See proof |
  | En desarrollo | In development |
  | Prototipo | Prototype |
  | En investigación | In research |
  | Decisiones clave | Key decisions |
  | Verificado / Pendiente | Verified / Pending |
  | Estado y próximos pasos | Status and next steps |
  | decisión de arquitectura (ADR) | architecture decision record (ADR) |
  | Hacienda | Costa Rica's tax authority (Hacienda) |
  | Disponibilidad | Available: on-site in Cartago · hybrid in the GAM (San José metro area) · remote |

- **Frase de transparencia en inglés (texto exacto):** «The code was written by AI agents. My work was to design the method, define and constrain the agents, make the decisions and verify the results.» Para SICOP: «There is no code yet: the agents research and review documents under my rules, and I make every decision.»
- **Puesto en inglés:** «Backend & Full-Stack Developer · Node.js · TypeScript», igual que en español.
- Mínimo **12 px**; `<html lang="en">` en las páginas EN; atributos `alt` en inglés.
- **Nada se publica sin revisión humana.** El usuario revisa el texto inglés antes de fusionar (Task 8).

## Review Focus

1. **Español residual en páginas EN:** botones, `aria-label`, `alt`, `<title>`, textos generados por scripts de cliente («Mostrando…», «Email copiado») y el diagrama de arquitectura. Lo comprueba el detector de la Task 7.
2. **Enlaces que cruzan de idioma:** un enlace en `/en/…` que lleve a una página en español (por ejemplo «Ver prueba» → `/proyectos/…`). Lo comprueba el script de paridad de la Task 7.
3. **`hreflang` incompletos o asimétricos:** cada página ES apunta a su par EN y viceversa, más `x-default` hacia ES.
4. **CV equivocado:** desde `/en/` debe descargarse el CV en inglés y desde `/` el CV en español.
5. **Regresión en español** al extraer las páginas a componentes, que se controla con el `diff` de las Tasks 2 y 3.

---

### Task 1: Base i18n — configuración, diccionario y rutas

**Files:**
- Modify: `astro.config.mjs`
- Create: `src/i18n/ui.ts`, `src/i18n/routes.ts`, `src/i18n/lang.ts`
- Create: `scripts/i18n/check-parity.mjs`

**Interfaces:**
- Produces:

```ts
// lang.ts
export type Lang = 'es' | 'en';
export const LANGS: readonly Lang[];
export function langOf(astro: { currentLocale?: string }): Lang;   // 'en' si currentLocale === 'en'; si no, 'es'
// ui.ts
export const ui: { es: Record<UiKey, string>; en: Record<UiKey, string> };  // en: `satisfies Record<keyof typeof es, string>`
export function t(lang: Lang): (key: UiKey, vars?: Record<string, string | number>) => string;  // reemplaza {var}
// routes.ts
export type RouteKey = 'home' | 'projects' | 'project' | 'about';
export function path(lang: Lang, key: RouteKey, slug?: string): string;   // usa withBase; es: '/', '/proyectos', '/proyectos/{slug}', '/sobre-mi'; en: '/en', '/en/projects', '/en/projects/{slug}', '/en/about'
export function alternate(lang: Lang, key: RouteKey, slug?: string): { lang: Lang; href: string };
```

- [ ] **Step 1: Configuración.** En `astro.config.mjs`:
  - `i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } }`;
  - `sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-CR', en: 'en' } } })`.
- [ ] **Step 2:** Crear `lang.ts`, `routes.ts` y `ui.ts`, este con el diccionario **solo en español** de momento (se llena en la Task 3). El inglés se declara con las mismas claves y `satisfies`, por lo que `astro check` falla si falta alguna.
- [ ] **Step 3: `scripts/i18n/check-parity.mjs <distDir>`**, que hace lo siguiente:
  - recorre `dist/**/index.html`;
  - deduce cada par de páginas con la tabla de `routes.ts` (duplicada como JSON dentro del script);
  - comprueba que toda página ES tenga su par EN y al revés;
  - comprueba que cada página tenga `<html lang>` correcto;
  - comprueba que cada página tenga `<link rel="alternate" hreflang="es|en|x-default">` apuntando a su par;
  - comprueba que ningún `href` interno de una página EN apunte fuera de `/en/` (y al revés), con excepción de los archivos de `/_astro/`, el CV y `/media/`.
  Sale con código 1 y lista los problemas.
- [ ] **Step 4: Verificar.**
  - `npx --no-install astro check` da 0 errores.
  - `npx --no-install astro build` funciona y el HTML ES es idéntico al anterior: `diff` de `dist/index.html` antes y después, normalizando los *hashes* con `sed 's/\.[A-Za-z0-9_-]\{8\}\././g'`. Esperado: sin diferencias.
  - `node scripts/i18n/check-parity.mjs dist` **falla** listando las 4 páginas EN que faltan. Es el RED que guía las Tasks 4 y 5.
- [ ] **Step 5: Commit** `feat(i18n): locales, typed UI dictionary, route map and parity check`

### Task 2: Páginas finas — extraer la lógica a componentes de página

**Files:**
- Create: `src/components/pages/HomePage.astro`, `ProjectsPage.astro`, `ProjectPage.astro`, `AboutPage.astro` (cada uno con la prop `lang: Lang`; `ProjectPage` además con `project`)
- Modify: `src/pages/index.astro`, `src/pages/proyectos/index.astro`, `src/pages/proyectos/[slug].astro`, `src/pages/sobre-mi.astro`, que quedan como envoltorios de 3 a 8 líneas (los estilos `<style>` y los `<script>` se mueven con su componente)

- [ ] **Step 1:** Mover el contenido de cada página a su componente **sin cambiar el marcado**, solo las rutas de importación. `getStaticPaths` se queda en `[slug].astro`.
- [ ] **Step 2: Verificar la regresión.** Build y `diff` del HTML ES normalizado, de las 9 páginas, contra el build de la Task 1. Esperado: idéntico. Además `astro check` da 0 errores.
- [ ] **Step 3: Commit** `refactor(pages): thin page files over page components`

### Task 3: Textos de interfaz al diccionario, en español y en inglés

**Files:**
- Modify: `src/i18n/ui.ts` (diccionario completo ES y EN)
- Modify: `Header.astro`, `Footer.astro`, `BaseLayout.astro`, `Hero.astro`, `HowIWork.astro`, `ExperienceHighlight.astro`, `ProjectsGrid.astro`, `ProjectCard.astro`, `ProjectCover.astro`, `ResearchList.astro`, `About.astro`, `ProjectSummary.astro`, `ProjectMethodology.astro`, `ProjectMedia.astro`, `src/pages/404.astro`, los 4 componentes de página, `src/lib/projects/status.ts` y `src/lib/projects/filter.ts`
- Modify: `src/lib/cv.ts`

**Interfaces:**
- Consumes: `langOf`, `t`, `path` y `alternate` de la Task 1.
- Produces: `cvHref(lang: Lang): string | undefined`, que en ES usa `/cv-brandon-cardenas-estrada.pdf` y en EN `/cv-brandon-cardenas-estrada-en.pdf`. Cada uno solo existe si el archivo está.
- Produces: `statusLabel(status: ProjectStatus, lang: Lang): string`. El valor interno del estado sigue en español porque es la clave de los datos.

- [ ] **Step 1: Sustituir cada texto visible**, incluidos `aria-label`, `title` y `alt` fijos, por `tr('clave')`, donde `const tr = t(langOf(Astro))`. Las URLs internas pasan a `path(...)`.
- [ ] **Step 2: Scripts de cliente.** `filter.ts` y el botón de copiar correo reciben sus textos en atributos `data-*` desde el servidor, por ejemplo `data-msg-count="Showing {visible} of {total} projects."` y `data-msg-empty`. No llevan textos fijos en el código.
- [ ] **Step 3: `BaseLayout`.**
  - `<html lang={lang}>`;
  - `og:locale` con `es_CR` o `en_US`;
  - `<link rel="alternate" hreflang>` para es, en y `x-default`, a partir de una prop `alternates` que pasa cada página;
  - el nombre del sitio en `<title>` no cambia.
- [ ] **Step 4: Selector de idioma en `Header`.** Es un enlace «EN» o «ES» antes del botón principal, con `hreflang` y `lang`. Lleva a la página equivalente: la de la misma ficha, no al inicio. Su `aria-label` es «Read in English» o «Leer en español».
- [ ] **Step 5: Diccionario EN.** Completar el inglés de todas las claves con el glosario. `astro check` debe dar 0 errores, lo que confirma que no falta ninguna clave.
- [ ] **Step 6: Verificar.** Build y `diff` del HTML ES normalizado contra la Task 2. Las únicas diferencias permitidas son las líneas `hreflang` y el enlace del selector «EN». Esperado: nada más.
- [ ] **Step 7: Commit** `feat(i18n): UI strings through the dictionary, language switcher and hreflang`

### Task 4: Contenido de los proyectos en inglés

**Files:**
- Create: `src/data/projects.en.ts`
- Modify: `src/data/projects.ts` (exporta `ProjectText`, `getProjects(lang)`, `getProjectBySlug(slug, lang)` y `getBuiltProjects(lang)`/`getResearchProjects(lang)`; las constantes actuales se mantienen para ES)
- Modify: `src/components/projects/ArchitectureDiagram.astro` (los textos de `DIAGRAMS` pasan a `{ es, en }`)
- Modify: `src/data/profile.ts` (la disponibilidad en EN) y `ExperienceHighlight.astro`/`AboutPage.astro` (la trayectoria y las viñetas en `{ es, en }`)

**Interfaces:**

```ts
export type ProjectText = Pick<Project,
  'title' | 'summary' | 'categories' | 'problem' | 'solution' | 'keyDecisions' |
  'verification' | 'statusAndNextSteps' | 'disclaimer' | 'metrics' | 'methodology'> & {
  coverAlt?: string; coverCaption?: string; coverAfterAlt?: string; coverAfterCaption?: string;
  galleryText?: readonly { alt: string; caption?: string }[]; clipCaption?: string;
};
// projects.en.ts
export const PROJECTS_EN: Record<ProjectSlug, ProjectText>;   // ProjectSlug = union de los 5 slugs: si falta uno, error de tipos
export function getProjects(lang: Lang): readonly Project[];  // es: PROJECTS; en: PROJECTS fusionado campo a campo con PROJECTS_EN
```

- [ ] **Step 1: Comprobar el tipo antes de traducir (RED).** Crear `PROJECTS_EN` vacío y tipado. `astro check` debe **fallar**, nombrando los 5 slugs que faltan.
- [ ] **Step 2: Traducir los 5 proyectos** con el glosario. Reglas:
  - frases cortas y voz activa;
  - las cifras con formato inglés;
  - las etiquetas de métricas en inglés («TESTS», «DECISIONS», «PARTS»…), pero las etiquetas que usa `HERO_PROOFS` (`PRUEBAS`, `DECISIONES`) se buscan siempre en los datos **ES** para obtener el número, así que no se rompen;
  - los nombres de agentes, skills y archivos (`revisor-de-tarea`, `AGENTS.md`) **no se traducen**, porque son nombres reales;
  - su descripción sí se traduce.
- [ ] **Step 3: Diagramas, experiencia, «Sobre mí» y disponibilidad**, con la misma estructura `{ es, en }`.
- [ ] **Step 4: Verificar.** `astro check` da 0 errores (GREEN). Build y el `diff` ES sigue idéntico.
- [ ] **Step 5: Commit** `feat(i18n): English project content, diagrams and profile`

### Task 5: Páginas en inglés

**Files:**
- Create: `src/pages/en/index.astro`, `src/pages/en/projects/index.astro`, `src/pages/en/projects/[slug].astro`, `src/pages/en/about.astro`

- [ ] **Step 1:** Cada página EN es un envoltorio que llama al componente de página con `lang="en"` (y, en `[slug]`, `getStaticPaths` sobre `getProjects('en')`). El 404 sigue siendo uno solo y bilingüe: el título y el texto aparecen en los dos idiomas.
- [ ] **Step 2: Verificar.**
  - build;
  - `node scripts/i18n/check-parity.mjs dist` sale con código 0 (GREEN de la Task 1);
  - `ls dist/en/projects/*/index.html | wc -l` da 5.
- [ ] **Step 3: Commit** `feat(i18n): English pages`

### Task 6: CV en inglés

**Files:**
- Modify: `scripts/cv/build-cv.mjs` (contenido en `{ es, en }` y un argumento `--lang en`)
- Create: `public/cv-brandon-cardenas-estrada-en.pdf`, `doc/CV-Brandon-Cardenas-Estrada-EN.docx`

- [ ] **Step 1:** Mover el contenido del script a un objeto `CONTENT = { es: {...}, en: {...} }`, con el mismo texto del CV en inglés que el de la Task 4 (proyectos, experiencia y glosario). Títulos de sección: Professional summary, Technical skills, Experience, Projects, Education, Additional training, Languages. Fechas en formato inglés (por ejemplo «December 2025 – present»).
- [ ] **Step 2:** Generar el DOCX y el HTML EN, e imprimir el PDF con Chrome, igual que en la versión en español: `chrome --headless=new --no-pdf-header-footer --print-to-pdf`. Ruta de Chrome: `C:\Program Files\Google\Chrome\Application\chrome.exe`.
- [ ] **Step 3: Verificar.** Leer el PDF y comprobar:
  - a lo sumo 2 páginas carta;
  - ningún enlace partido;
  - ninguna sección huérfana al pie.
  El build muestra «Download CV» en `/en/` y enlaza el PDF EN:

```bash
grep -oE 'href="/cv-brandon-cardenas-estrada-en.pdf"[^>]*download' dist/en/index.html | wc -l   # 3
grep -c 'cv-brandon-cardenas-estrada-en.pdf' dist/index.html                                    # 0
```
- [ ] **Step 4: Commit** `feat(cv): English CV (PDF) and bilingual generator`

### Task 7: Verificación final

- [ ] **Step 1: Detector de español residual** en `dist/en/**/*.html`. Se ignoran los nombres propios y los nombres de archivos o agentes. Se usa una lista de palabras frecuentes en interfaz: `Ver |Proyecto|Sobre mí|Contactar|Pruebas|Decisiones|Estado|Descargar|Mostrando|Ningún|Verificado|Pendiente|Cómo|Mi rol|años|según`.

```bash
grep -rhoE '>[^<]*(Ver |Proyecto |Sobre mí|Contactar|Pruebas|Decisiones|Estado|Descargar|Mostrando|Ningún|Verificado|Pendiente|Cómo |Mi rol)[^<]*<' dist/en | sort -u
```
  Esperado: vacío. Revisar cada aparición; las excepciones legítimas, como nombres propios, se anotan en el registro.
- [ ] **Step 2: Paridad y `hreflang`.** `node scripts/i18n/check-parity.mjs dist` sale con código 0.
- [ ] **Step 3: En el navegador, a 1280 y 390 px**, en las 9 páginas ES y sus 9 equivalentes EN:
  - textos de menos de 12 px: 0;
  - imágenes sin `alt`: 0;
  - enlaces `#` rotos: 0;
  - desbordamiento horizontal: ninguno;
  - el selector EN/ES lleva a la página equivalente (por ejemplo, de la ficha de facturación ES a la ficha de facturación EN);
  - el filtro de `/en/projects` muestra «Showing 5 of 5 projects.».
- [ ] **Step 4:** Cerrar el servidor y la pestaña.

### Task 8: Revisión humana del inglés

- [ ] **Step 1:** Generar `docs/i18n/revision-ingles.md` con una tabla ES ↔ EN de todos los textos visibles: el diccionario, los 5 proyectos, la experiencia y el CV.
- [ ] **Step 2: Pedir al usuario** que la revise y marque los cambios. Aplicarlos, reconstruir y regenerar el CV EN. Sin esta revisión, la rama no se fusiona.

---

## Fuera de este plan

- Traducir los *slugs* de proyecto: se mantienen como identificadores.
- Selección automática del idioma según el navegador. Va en contra de compartir enlaces estables: quien comparte `/en/` espera que se abra en inglés.
- Encabezado fijo de 170 px en las fichas en móvil (detectado el 2026-11-25): es una mejora de UX aparte.
