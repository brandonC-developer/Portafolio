# Prioridades altas del reporte UX — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que quien revise el portafolio encuentre en segundos quién eres, qué hiciste en cada proyecto y la prueba que lo respalda. Además, unificar los datos que hoy se contradicen y dejar el CV a un clic.

**Architecture:** Son cambios de contenido y de orden en componentes Astro que ya existen. No se añaden dependencias.
- **Datos:** salen de `src/data/projects.ts` (`metrics` y `methodology.myRole`) y de `src/data/profile.ts`. No se duplican cifras: el panel del inicio lee las métricas que ya tiene cada proyecto.
- **CV en PDF:** los botones se muestran con `cvHref` (`src/lib/cv.ts`) y aparecen solos cuando el PDF exista.

**Tech Stack:** Astro 5, TypeScript y Tailwind 4. Verificación con `npx --no-install astro check`, `npx --no-install astro build`, `grep` sobre `dist/` y una revisión en el navegador (pnpm no está en el PATH de bash).

**Spec:** `docs/reporte-ux-portafolio-2026-11-25.md`, prioridades **A** de la sección 5. La sexta prioridad A (**versión en inglés**) queda **fuera de este plan**: necesita rutas `/en/`, un diccionario de textos y traducir unas 4 000 palabras de datos, y tendrá su propio plan.

## Global Constraints

- **Disponibilidad, un solo texto en todo el sitio**, igual que en el CV: `Presencial en Cartago · Híbrido en el GAM · Remoto`. Se guarda en `PROFILE.availability`.
- **Estado de SICOP:** `'Documentado'` pasa a llamarse **`'En investigación'`** en todo el código y en el texto visible.
- **No queda jerga** en la interfaz: sin «expediente», «dossier» ni «arquitecturas documentadas».
- **Frase de transparencia:** aparece **una sola vez por ficha**, en el bloque «Mi rol», y se quita de la sección de metodología. SICOP conserva su texto propio («Aún no hay código…»).
- Mínimo **12 px**. Sin cifras nuevas: solo las que ya están en `metrics`.
- **Cambios del usuario sin confirmar:** son la galería arriba y el cuerpo en 2 columnas en `[slug].astro`, `ProjectMedia.astro` y `Hero.astro`. Se conservan y se construye encima.

## Review Focus

1. **Cifras del panel del inicio que se desincronizan:** si el panel copiara los valores, cambiarían en un sitio y no en otro. Por eso los lee de `metrics` por etiqueta, y el build debe fallar si la etiqueta no existe (Task 2, paso 1).
2. **Estado renombrado:** los enlaces antiguos `/proyectos?estado=Documentado` no deben romper el filtro; caen en «Todos» (Task 3, paso 3).
3. **CV con y sin PDF:** sin PDF, ningún enlace roto; con PDF, el botón aparece en el encabezado, el inicio, el pie y «Sobre mí» (Task 4, paso 4).
4. **Ficha en móvil:** la franja de cifras y «Mi rol» no deben empujar la prueba visual fuera de la segunda pantalla a 390 px (Task 6).
5. **Accesibilidad de la franja de cifras:** el número y su etiqueta deben leerse juntos con lector de pantalla, usando `<dl>` con `<dt>`/`<dd>`.

---

### Task 0: Guardar los cambios pendientes del usuario

- [ ] **Step 1:** `git status --short`. Esperado: los 3 archivos modificados del usuario y el reporte sin seguimiento.
- [ ] **Step 2:** **Preguntar al usuario** si confirma sus cambios tal como están. Solo si responde que sí:

```bash
git add "src/pages/proyectos/[slug].astro" src/components/projects/ProjectMedia.astro src/components/sections/Hero.astro docs/reporte-ux-portafolio-2026-11-25.md docs/superpowers/plans/2026-11-25-ux-prioridades-altas.md
git commit -m "feat(project-page): media first, two-column body; add UX report and plan"
```
Si dice que no, el plan se ejecuta igual sobre el árbol de trabajo y sus cambios entran en el commit de la Task 1.

### Task 1: Ficha de proyecto — resultados y «Mi rol» arriba, prueba a tamaño medio

**Files:**
- Create: `src/components/projects/ProjectSummary.astro`
- Modify: `src/pages/proyectos/[slug].astro`, `src/components/projects/ProjectMethodology.astro`, `src/components/projects/ProjectMedia.astro`
- Modify: `src/data/projects.ts` (exporta `transparencyText`)

**Interfaces:**
- Produces (en `projects.ts`):
  - `export const DEFAULT_TRANSPARENCY: string`, que se mueve aquí desde `ProjectMethodology.astro`;
  - `export function transparencyText(project: Project): string`, que devuelve `project.methodology.transparency ?? DEFAULT_TRANSPARENCY`.
- Produces: el componente `ProjectSummary.astro`, con la prop `project: Project`.

- [ ] **Step 1: `ProjectSummary.astro`**, dos bloques seguidos:
  1. **Franja de resultados:** un `<dl class="grid grid-cols-2 gap-3 md:grid-cols-4">` con `project.metrics`. Cada métrica es un `<div>` que contiene `<dt>` (la etiqueta, `font-mono text-xs uppercase text-muted`) y `<dd>` (el valor, `font-display text-xl text-bone`). Marco `border border-border-subtle bg-surface/60 p-3`.
  2. **«Mi rol»:** recuadro con el borde izquierdo cian. Debajo de `<h2>Mi rol</h2>` van `transparencyText(project)` en `text-bone` y `project.methodology.myRole` en `text-bone/90`, como máximo unas 70 palabras en total.
- [ ] **Step 2:** En `[slug].astro`, insertar `<ProjectSummary project={project} />` **entre el bloque título/resumen y la galería**. Orden final de la cabecera: badges, título, resumen, categorías/tecnologías, **resultados, Mi rol** y galería.
- [ ] **Step 3: Quitar la duplicación.** En `ProjectMethodology.astro`, eliminar el recuadro de transparencia y la línea «Mi rol:». La sección conserva el enfoque, el proceso, los agentes, las reglas y la evidencia.
- [ ] **Step 4: Prueba visual a tamaño medio** en `ProjectMedia.astro`:
  - en la galería de una sola imagen, el contenedor pasa a `max-w-3xl` y la imagen se limita a `max-h-[480px]`;
  - las imágenes de teléfono, a `max-h-[460px]`; el clip, a `max-h-[520px]`;
  - cada imagen que no sea de teléfono va envuelta en `<a href={fullSrc} target="_blank" rel="noopener">`, con `fullSrc` obtenido de `getImage({ src, width: 1600, format: 'webp' })`, y el `<figcaption>` añade «Ver en grande ↗».
- [ ] **Step 5: Quitar la repetición de tecnologías.** Si `ArchitectureDiagram` vuelve a listar `project.technologies`, se mantiene solo la fila de la cabecera. En esa fila se elimina el separador «|» sobrante.
- [ ] **Step 6: Verificar**

```bash
npx --no-install astro check && npx --no-install astro build
for s in facturacion-electronica-cr app-apart app-scan portafolio-3d sicop-it; do
  echo "$s: mirol=$(grep -c '>Mi rol<' dist/proyectos/$s/index.html) dt=$(grep -o '<dt' dist/proyectos/$s/index.html | wc -l) transp=$(grep -c 'El código lo escribieron agentes de IA\|Aún no hay código' dist/proyectos/$s/index.html)"
done
```
Esperado: `mirol=1`, `dt` ≥ 4 y `transp=1` en las 5 fichas.

- [ ] **Step 7: Commit** `feat(project-page): results strip and role first, medium-size evidence`

### Task 2: Inicio — el panel «Resumen» pasa a mostrar pruebas verificables

**Files:**
- Modify: `src/components/sections/Hero.astro`
- Modify: `src/data/profile.ts` (`availability`)

**Interfaces:**
- Produces: `PROFILE.availability: 'Presencial en Cartago · Híbrido en el GAM · Remoto'`.
- Consumes: `PROJECTS` y `getProjectBySlug` de `projects.ts`.

- [ ] **Step 1: Lista de pruebas en `Hero.astro`**, solo con referencias y sin valores copiados:

```ts
const HERO_PROOFS = [
  { slug: 'app-apart', metric: 'PRUEBAS', caption: 'pruebas automatizadas en la app de alquileres', anchor: '#pruebas' },
  { slug: 'facturacion-electronica-cr', metric: 'DECISIONES', caption: 'decisiones de arquitectura documentadas', anchor: '#decisiones' },
  { slug: 'portafolio-3d', metric: 'PRUEBAS', caption: 'pruebas unitarias en el portafolio 3D', anchor: '#pruebas' },
] as const;
```
  Para cada entrada se resuelve `getProjectBySlug(slug).metrics.find(m => m.label === metric)`. Si falta el proyecto o la métrica, se hace `throw new Error(...)` para que falle el build. El número grande se toma del primer bloque de dígitos del valor (`/^[\d\s.,]+/`, por ejemplo «171»).
- [ ] **Step 2: Cuerpo del panel.** Se sustituye el SVG decorativo y los dos `<dl>` de «Perfil operativo» por 3 enlaces apilados. Cada uno lleva el número grande (`font-display text-3xl text-cyan`), la leyenda (`caption`) y «Ver prueba →»; enlaza a `/proyectos/{slug}{anchor}`. La cabecera del panel pasa de «Resumen» a **«Pruebas verificables»**, y se mantiene el punto «Disponible».
- [ ] **Step 3: Disponibilidad.** La línea inferior del panel pasa de «Disponible // CR · Remoto» a `{PROFILE.availability}`.
- [ ] **Step 4: Verificar**

```bash
npx --no-install astro build
grep -o 'Ver prueba' dist/index.html | wc -l          # 3
grep -c 'CR · Remoto' dist/index.html                 # 0
grep -c 'Híbrido en el GAM' dist/index.html           # ≥1
```
  Prueba de fallo: cambiar temporalmente `metric: 'PRUEBAS'` por `'PRUEBA'` en la primera entrada y ejecutar el build. Debe fallar con el mensaje del `throw`. Después se revierte el cambio.
- [ ] **Step 5: Commit** `feat(home): hero panel shows three verifiable proofs`

### Task 3: Coherencia — estado, jerga y disponibilidad

**Files:**
- Modify: `src/data/projects.ts`, `src/lib/projects/status.ts`, `src/lib/projects/filter.ts`, `src/pages/proyectos/index.astro`, `src/pages/sobre-mi.astro`

- [ ] **Step 1: Renombrar el estado.** `'Documentado'` pasa a `'En investigación'` en:
  - la unión `ProjectStatus`;
  - `PROJECT_STATUSES`;
  - `RESEARCH_STATUS`;
  - el `byStatus` inicial de `getProjectCounts`;
  - `status: 'Documentado'` de SICOP;
  - `STATUS_TONE`, que mantiene el tono `'muted'`.
  Después, `grep -rn "Documentado" src` no debe devolver nada.
- [ ] **Step 2: Jerga.**
  - `filter.ts:157`: «expedientes» pasa a «proyectos».
  - `proyectos/index.astro:47`: el texto pasa a «Todos mis proyectos: con código funcionando y en investigación.».
  - Revisar el resto con `grep -rniE "expediente|dossier|documentadas" src --include=*.astro --include=*.ts | grep -v "data-dossier\|Dossier[A-Z]\|__dossier"`. Esperado: nada visible.
- [ ] **Step 3: Enlaces antiguos.** En `filter.ts`, el parámetro `estado` de la URL que no esté en `PROJECT_STATUSES` cae en `'all'`. Si ya lo hace, solo se comprueba en el paso 5.
- [ ] **Step 4: «Sobre mí».** La disponibilidad de los metadatos pasa a `PROFILE.availability`.
- [ ] **Step 5: Verificar.** `npx --no-install astro check && npx --no-install astro build`, y además:
  - `grep -c "En investigación" dist/proyectos/index.html` da ≥ 2 (filtro y fila de SICOP);
  - `grep -rc "Documentado" dist --include=*.html` da 0 en todos los archivos;
  - en el navegador, `/proyectos?estado=Documentado` muestra los 5 proyectos.
- [ ] **Step 6: Commit** `fix: unify research status, availability and remaining jargon`

### Task 4: CV a un clic y el audio al pie

**Files:**
- Modify: `src/components/layout/Header.astro`, `src/components/layout/Footer.astro`, `src/components/sections/Hero.astro`, `src/pages/sobre-mi.astro`

- [ ] **Step 1: Encabezado.** El botón de audio se va al pie. En su lugar:
  - si existe `cvHref`: `<a href={cvHref} download class="bevel-action bevel-action--brass">Descargar CV</a>`;
  - si no: `<a href="#contacto" class="bevel-action bevel-action--subtle">Contactar</a>`.
- [ ] **Step 2: Pie.** El `<button data-audio-toggle>`, con la misma estructura y los mismos atributos `data-audio-state` y `data-audio-dot`, va junto al copyright. `sfx.ts` busca `[data-audio-toggle]` en todo el documento, así que no hay que tocarlo. En la zona de contacto se añaden:
  - el enlace «CV (PDF)», solo si existe `cvHref`;
  - una línea con `PROFILE.availability`.
- [ ] **Step 3: Botones del hero.** Quedan «Ver proyectos», luego «Descargar CV (PDF)» si existe `cvHref` (si no, «Sobre mí») y luego «Contactar». Se elimina el botón condicional duplicado que se añadió antes. En «Sobre mí» se añade «Contactar» (`#contacto`) junto a los botones existentes.
- [ ] **Step 4: Verificar los dos estados**

```bash
npx --no-install astro build
grep -c 'data-audio-toggle' dist/index.html                       # 1 (en el pie)
node -e "const h=require('fs').readFileSync('dist/index.html','utf8').match(/<header[\s\S]*?<\/header>/)[0]; console.log(/AUDIO/.test(h)?1:0)"   # 0
grep -c '>Descargar CV' dist/index.html                           # 0 sin PDF
# Con un PDF temporal, que NO se confirma:
printf '%%PDF-1.4\n%%EOF\n' > public/cv-brandon-cardenas-estrada.pdf
npx --no-install astro build && grep -o '>Descargar CV[^<]*' dist/index.html dist/sobre-mi/index.html | wc -l   # ≥3
rm public/cv-brandon-cardenas-estrada.pdf && npx --no-install astro build && git status --short public   # vacío
```
  En el navegador, al hacer clic en «Audio» en el pie, el estado cambia a ON y luego a OFF.
- [ ] **Step 5: Commit** `feat(layout): CV call to action in header; audio toggle moves to footer`

### Task 5: Inicio — «Cómo trabajo» justo después del hero

**Files:**
- Create: `src/components/sections/HowIWork.astro`
- Modify: `src/components/sections/About.astro`, `src/pages/index.astro`

- [ ] **Step 1: `HowIWork.astro`.** Sección compacta con el rótulo «Cómo trabajo» y el título «Dirijo el desarrollo con agentes de IA». Lleva una **fila de 4 pasos** (`grid md:grid-cols-4`), cada uno con número, nombre en negrita y una línea. El texto se mueve tal cual de la lista «Mi método con agentes» de `About.astro`. Debajo, la línea «En mis proyectos el código lo escriben agentes de IA; cada ficha explica cómo los guié y qué está verificado.»
- [ ] **Step 2:** En `About.astro`, eliminar la lista del método y esa línea final. Queda el párrafo de enfoque y la tabla «Especificación técnica».
- [ ] **Step 3: Orden de `index.astro`:** `Hero`, `HowIWork`, `ProjectsGrid`, `ExperienceHighlight`, `ResearchList` y `About`.

  Los proyectos ya están ordenados por relevancia para el puesto (facturación, alquileres, App Scan y portafolio 3D), así que no se tocan.
- [ ] **Step 4: Verificar.** Build, y después:
  - `grep -c "Dirijo el desarrollo con agentes de IA" dist/index.html` da 1;
  - `grep -c "Mi método con agentes" dist/index.html` da 0, sin duplicado;
  - en `dist/index.html`, el orden de los títulos visibles es «Cómo trabajo», «Proyectos con código» y «Experiencia» (comprobarlo con `grep -o` y el número de línea).
- [ ] **Step 5: Commit** `feat(home): show the AI-agent method right after the hero`

### Task 6: Verificación final en el navegador

- [ ] **Step 1:** `npx --no-install astro preview --port 4329`.
- [ ] **Step 2: Medir a 1280 px y 390 px** las páginas `/`, `/proyectos`, `/sobre-mi` y las 5 fichas:
  - pantallas de alto;
  - textos de menos de 12 px (debe dar 0);
  - imágenes sin `alt` (0);
  - desbordamiento horizontal (ninguno);
  - enlaces `#` rotos (0).
  Comparar las pantallas de alto del inicio con las de antes (4,7 en escritorio y 7,7 en móvil) y anotar el resultado en el registro.
- [ ] **Step 3: Review Focus 4.** En cada ficha a 390 px, la parte de arriba de la galería debe empezar antes de 2 × 844 px. Si no, reducir la franja a 2 columnas con solo 2 cifras en móvil (`grid-cols-2`, `nth-child(n+3):hidden` bajo `md`).
- [ ] **Step 4: Recorrido de 60 s.** Hacer capturas del inicio y de la ficha de facturación en la primera pantalla, y comprobar que sin desplazarse se lee:
  - inicio: puesto, 3 pruebas y botones;
  - ficha: qué es, cifras y «Mi rol».
- [ ] **Step 5:** Cerrar el servidor y la pestaña.

---

## Fuera de este plan

- **Versión en inglés**, prioridad A: tendrá un plan propio con rutas `/en/`, un diccionario de textos de interfaz, los datos de proyectos traducidos y `hreflang`.
- **Prioridades M y B** del reporte: índice corto en la ficha, viñetas de experiencia más cortas, título de valor en «Sobre mí», una línea de rol en las tarjetas, entre otras.
- **CV en PDF:** sigue esperando a que exportes el CV corregido. Con este plan, los botones aparecen solos en cuanto exista `public/cv-brandon-cardenas-estrada.pdf`.
