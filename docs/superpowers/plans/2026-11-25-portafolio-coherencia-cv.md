# Portafolio ↔ CV: coherencia antes de publicar — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que el portafolio y el CV cuenten la misma historia (rol con agentes de IA, stack real, proyecto de alquileres en dos partes) y corregir los problemas de legibilidad antes de publicar.

**Architecture:** Sitio estático Astro 5 + Tailwind 4. Casi todo el contenido vive en `src/data/projects.ts`, `src/data/profile.ts` y en arrays dentro de los componentes `.astro`. El trabajo es de copy y de datos, más una separación «con código / en investigación» que se calcula desde `PROJECTS`.

**Tech Stack:** Astro 5, TypeScript, Tailwind 4, pnpm. No hay pruebas unitarias. La verificación se hace con `pnpm astro check`, `pnpm build`, `grep` sobre `dist/` y una revisión en el navegador.

**Spec:** la revisión del portafolio y el CV nuevo que el usuario pegó en la conversación del 2026-11-25. Decisiones del usuario:
1. Alquileres es **un proyecto con dos partes**: la app Android (hecha, 171 pruebas) y la versión web Django/PostgreSQL (siguiente fase).
2. SICOP IT pasa a una sección **«En investigación»**: sale de la cuadrícula y del contador, y su ficha se conserva.
3. El PDF del CV viene de `doc/CV (2).pdf`. **Ese archivo es la versión ANTERIOR** (sin la parte de agentes de IA, con Python en Backend y Django presentado como hecho). Ver la Task 7.

## Global Constraints

- Idioma de toda la interfaz: español. Tono directo y sin jerga temática en los textos que el usuario debe entender para actuar (botones y títulos).
- Puesto visible: `Backend & Full-Stack Developer` con `Node.js · TypeScript`, igual que el encabezado del CV.
- Stack de producción = `Node.js, TypeScript, React, Next.js, MySQL, Redis`. Python, Django y Kotlin solo aparecen como «tecnologías en proyectos dirigidos con IA», nunca como stack principal.
- Fórmula del rol (usarla igual en todo el sitio): «Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado.»
- Tamaño mínimo de texto: 12 px (`text-xs`). Prohibido `text-[9px]`, `text-[10px]` y `text-[11px]` en `src/`.
- Las URLs existentes (`/proyectos/app-apart`, `/proyectos/sicop-it`, etc.) no cambian.
- El audio arranca apagado. **Ya es así:** `src/lib/audio/sfx.ts:12-17` solo lo enciende si `localStorage['hud-audio-enabled'] === 'true'`. No se toca el código; solo se comprueba en la Task 8.

## Review Focus

1. **Afirmaciones de la parte web de alquileres:** la restricción de exclusión, los roles y el chat solo pueden aparecer como hechos si existen y están probados. Mientras no esté confirmado, deben decir «diseñado» o «en desarrollo». Se comprueba con la búsqueda de la Task 2, paso 4.
2. **Contadores que se desincronizan:** `Registro activo // 01–04` está escrito a mano. Si cambia el número de proyectos, el rótulo debe seguir siendo correcto. Se comprueba en la Task 3, paso 4.
3. **Botón «Descargar CV» con un PDF desactualizado:** el botón aparece en cuanto existe un archivo en `public/`. Si es el CV viejo, contradice el sitio. Lo cubre la Task 7, paso 1.
4. **Navegación «siguiente proyecto»:** `getNextProject` recorre todos los proyectos, también SICOP. Es aceptable, pero el enlace debe seguir funcionando. Se comprueba en la Task 3, paso 4.
5. **Versión impresa de «Sobre mí»:** el botón «Imprimir / Guardar PDF» imprime el stack y la trayectoria. El texto nuevo no debe romper la impresión (`print-avoid-break`). Se comprueba en la Task 8.

---

### Task 0: Guardar el trabajo pendiente

Hay cambios sin confirmar (enlace al empleador, `src/lib/cv.ts`, textos más claros en `projects.ts`). Hay que confirmarlos aparte para que el resto del trabajo se revise limpio.

- [ ] **Step 1:** `pnpm astro check && pnpm build`. Resultado esperado: 0 errores.
- [ ] **Step 2: Commit**

```bash
git add src/ && git commit -m "feat: link employer, conditional CV download, plainer project copy"
```

### Task 1: Hero y capacidades: puesto visible, rol con IA, stack real

**Files:**
- Modify: `src/components/sections/Hero.astro`
- Modify: `src/components/sections/About.astro`
- Modify: `src/pages/index.astro` (meta `description`)

- [ ] **Step 1: Hero, columna izquierda**
  - Línea pequeña de arriba: `Brandon Cárdenas Estrada // Cartago, Costa Rica`.
  - `h1`: `Backend & Full-Stack Developer` y, debajo dentro del mismo `h1`, en `text-brass` y con un tamaño menor, `Node.js · TypeScript`. El lema «Backend sólido, arquitectura verificable» se elimina.
  - Párrafo (texto exacto):
    > Desarrollador full-stack en {PROFILE.employer link}, con Node.js, TypeScript, React y Next.js. Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado.
  - CTA `Explorar expedientes` → `Ver proyectos`.
- [ ] **Step 2: Hero, panel derecho**
  - `aria-label` y título `Dossier técnico` → `Resumen`. `Estado: Online` → `Disponible` (se conserva el punto cian).
  - `Core Stack: Node · TS · Py` → `Stack: Node · TS · React`.
  - `Rigor: Stryker · ADRs` → `Método: Agentes de IA`.
  - `Expedientes: {projectCount} activos` → `Proyectos: {projectCount} con código`, con `projectCount` calculado desde `BUILT_PROJECTS` (Task 3). La Task 1 se puede hacer antes, usando `PROJECTS` de forma provisional.
- [ ] **Step 3: About.astro**
  - Primer párrafo (texto exacto):
    > Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado con pruebas reales. Cada proyecto separa con transparencia qué está **verificado** y qué sigue pendiente.
  - `specs`: fila 1 `Producción` → primary `NODE.JS / TYPESCRIPT / REACT / NEXT.JS`, secondary `MYSQL / REDIS / MEDUSA.JS / GOOGLE MAPS`. Fila 2 `Desarrollo con IA` → `CLAUDE CODE / CURSOR / ANTIGRAVITY` y `AGENTES DE INVESTIGACIÓN · REVISIÓN · VERIFICACIÓN`. Fila 3 `Proyectos dirigidos con IA` → `PYTHON / DJANGO / POSTGRESQL / KOTLIN` y `STRYKER / DEPENDENCY-CRUISER / XSD / XADES-EPES`.
  - Rótulo `Criterio de ingeniería // Método` → `Cómo trabajo`. Botón `Leer dossier personal` → `Ver trayectoria`.
- [ ] **Step 4: `index.astro`**: `description` → «Portafolio de Brandon Cárdenas Estrada, Backend & Full-Stack Developer (Node.js, TypeScript). Proyectos desarrollados con agentes de IA y verificados con pruebas.»
- [ ] **Step 5: Verificar**

```bash
pnpm build && grep -c "Python" dist/index.html
```
Resultado esperado: `0`. Y `grep -c "Backend &amp; Full-Stack Developer" dist/index.html` debe dar ≥ 1.

- [ ] **Step 6: Commit** `feat(home): show job title and AI-directed workflow, drop Python from core stack`

### Task 2: Alquileres como un proyecto con dos partes

**Files:**
- Modify: `src/data/projects.ts` (entrada `slug: 'app-apart'`)
- Modify: `src/data/projects.ts` (entrada `facturacion-electronica-cr`: añadir una métrica con PostgreSQL 18)

- [ ] **Step 1: Campos de `app-apart`**
  - `title`: `Sistema de gestión de alquileres`
  - `summary`: «Gestión de alquileres en dos partes: una app Android que funciona sin Internet (hecha, 171 pruebas automatizadas) y una versión web en Django y PostgreSQL, que es la siguiente fase.»
  - `technologies`: `['Kotlin', 'Jetpack Compose', 'Django', 'PostgreSQL', 'Cloudflare Workers']` (el ProjectCard muestra las 3 primeras; se dejan Kotlin, Jetpack Compose y Django).
  - `categories`: añadir `'web'`.
  - `solution`: se conserva el párrafo Android, precedido de «**Parte 1, app Android (hecha):**», y se añade «**Parte 2, versión web (en desarrollo):** Django y PostgreSQL, con una restricción de exclusión que impide contratos solapados desde la base de datos, roles que impiden borrar el historial y un chat de texto y voz para gestionar usuarios y recordatorios.»
  - `keyDecisions`: añadir «La versión web delega las reglas críticas en PostgreSQL (restricción de exclusión y roles) para que ningún error de la aplicación las pueda saltar.» y «Metodología de trabajo con agentes documentada en 6 fases.»
  - `verification.notTested`: añadir «Versión web: todavía no tiene pruebas automatizadas publicadas en este portafolio.» *(El usuario debe ajustar este texto si ya hay pruebas.)*
  - `statusAndNextSteps`: «App Android: funciones principales y asistente de voz terminados y verificados; falta la revisión final antes de instalar la versión firmada. Versión web (Django y PostgreSQL): en desarrollo, siguiendo la metodología de 6 fases.»
  - `metrics[0]` se queda en `PRUEBAS: 171 automatizadas`. Sustituir `CLAVES EN LA APP` por `{ label: 'PARTES', value: 'Android + web' }`.
- [ ] **Step 2: Facturación.** Sustituir la métrica `ENVÍO REAL` por `{ label: 'DATOS', value: 'PostgreSQL 18' }` y mover «Bloqueado (RUT)», que ya aparece en `statusAndNextSteps`. *(Opcional; si se prefiere, se mantienen las 4 métricas.)*
- [ ] **Step 3:** El SVG de `ProjectCard.astro` para `app-apart` se queda como está (teléfono + reloj); no hace falta tocarlo.
- [ ] **Step 4: Verificar la Review Focus 1**

```bash
pnpm build && grep -o "restricción de exclusión[^<]*" dist/proyectos/app-apart/index.html
```
Resultado esperado: cada aparición está dentro del bloque «Parte 2… (en desarrollo)» o de `keyDecisions`; nunca dentro de `verification.tested`.

- [ ] **Step 5: Commit** `feat(projects): present rentals as Android app + Django/PostgreSQL web phase`

### Task 3: Separar los proyectos con código de los que están en investigación

**Files:**
- Modify: `src/data/projects.ts`
- Create: `src/components/sections/ResearchList.astro`
- Modify: `src/components/sections/ProjectsGrid.astro`, `src/components/sections/Hero.astro`, `src/pages/index.astro`

**Interfaces:**
- Produces (en `projects.ts`):
  - `export const RESEARCH_STATUS: ProjectStatus = 'Documentado';`
  - `export const BUILT_PROJECTS: readonly Project[]`, que es `PROJECTS` sin el estado `RESEARCH_STATUS`.
  - `export const RESEARCH_PROJECTS: readonly Project[]`, que contiene solo ese estado.

- [ ] **Step 1:** Añadir las tres exportaciones. Renombrar la etiqueta visible del estado `'Documentado'` no es necesario: el filtro de `/proyectos` sigue igual.
- [ ] **Step 2: `ProjectsGrid.astro`**: iterar `BUILT_PROJECTS`. Rótulo `Registro activo // 01–04` → `` `Proyectos con código // 01–${String(BUILT_PROJECTS.length).padStart(2,'0')}` ``. Enlace `Ver archivo completo` → `Ver todos los proyectos`.
- [ ] **Step 3: `ResearchList.astro`**: sección compacta (sin SVG ni tarjeta grande) con el rótulo `En investigación` y el título `Proyectos en fase de investigación`. Cada elemento muestra `title`, `summary` y `metrics[0]` (`DATOS REALES: 3 625 procedimientos`), y enlaza a `/proyectos/{slug}` con el texto `Ver investigación`. Si `RESEARCH_PROJECTS` está vacío, no se muestra nada. Insertarla en `index.astro` justo después de `<ProjectsGrid />`. En el `projectCount` del Hero usar `BUILT_PROJECTS.length`.
- [ ] **Step 4: Verificar las Review Focus 2 y 4**

```bash
pnpm astro check && pnpm build
grep -c "Proyectos con código // 01–03" dist/index.html      # 1
grep -c "03 con código" dist/index.html                       # 1
grep -c 'href="[^"]*/proyectos/sicop-it"' dist/index.html     # 1 (solo en ResearchList)
ls dist/proyectos/sicop-it/index.html                         # existe
```
Abrir `/proyectos/app-scan` y comprobar que «siguiente proyecto» lleva a `sicop-it` sin error 404.

- [ ] **Step 5: Commit** `feat(home): move research-only projects out of featured grid`

### Task 4: tobipets, lo más fuerte primero

**Files:**
- Modify: `src/components/sections/ExperienceHighlight.astro`
- Modify: `src/pages/sobre-mi.astro` (`timeline[0].summary`)

- [ ] **Step 1: `highlights`** (en este orden, texto exacto):
  1. «Primer encargo: investigué herramientas de desarrollo con agentes de IA (Cursor, Antigravity, Claude Code) y diseñé el stack y la metodología del departamento de TI; con eso empezó el uso de agentes en el equipo.»
  2. «Sistema que vincula cada mascota con su hogar en la cuenta del cliente, para decidir con datos de cada usuario y sus mascotas.»
  3. «Rediseño del mapa de Google Maps para gestionar los pedidos sobre la dirección de entrega.»
  4. «Migración de WooCommerce a Medusa: reglas de negocio extraídas por ingeniería inversa y documentadas como casos de uso.»
- [ ] **Step 2:** Rótulo `Experiencia en producción // Dic 2025 – Presente` → `Experiencia // Dic 2025 – Presente`. `stack`: se mantiene y se añade `React`.
- [ ] **Step 3: `sobre-mi.astro` `timeline[0].summary`**: «Primer encargo: investigar herramientas de desarrollo con agentes de IA y diseñar el stack y la metodología del departamento de TI, con lo que empezó el uso de agentes en el equipo. Desarrollo con Node.js, TypeScript, React, Next.js, MySQL y Redis usando agentes de IA y reviso cada cambio antes de integrarlo: sistema mascota–hogar, mapa de pedidos en Google Maps y migración de WooCommerce a Medusa.» (Se quita «Arquitecté», que el CV no respalda.)
- [ ] **Step 4:** `pnpm build && grep -c "Primer encargo" dist/index.html dist/sobre-mi/index.html` → `1` en cada uno.
- [ ] **Step 5: Commit** `feat(experience): lead with AI-agent methodology assignment at tobipets`

### Task 5: «Sobre mí» alineado con el CV

**Files:**
- Modify: `src/pages/sobre-mi.astro`

- [ ] **Step 1:** Párrafo de introducción (línea ~110): «Backend & Full-Stack Developer (Node.js, TypeScript) en tobipets.com. Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado. Estudiante de Ingeniería Informática (UNED).»
- [ ] **Step 2: `stackGroups`**, reescrito con los mismos tres bloques del CV, más uno de análisis:
  - `Tecnologías de trabajo`: Node.js, TypeScript, React, Next.js, MySQL, Redis, Google Maps API, Medusa.js, WooCommerce, Git / Docker
  - `Desarrollo con agentes de IA`: Claude Code, Cursor, Antigravity, Agentes de investigación, Agentes de revisión, Agentes de verificación, Agent skills
  - `Proyectos dirigidos con IA`: Python / Django, PostgreSQL, Kotlin / Android, OpenCV, Tesseract OCR, XML / XSD, XAdES-EPES, Stryker, dependency-cruiser
  - `Análisis`: Elicitación de requisitos, Ingeniería inversa de reglas, Casos de uso
- [ ] **Step 3: `principles`**: añadir al principio «Desarrollo dirigido con agentes de IA y verificación independiente».
- [ ] **Step 4: Jerga:** `Dossier personal // …` → `Sobre mí // Brandon Cárdenas Estrada`; `Explorar expedientes` → `Ver proyectos`; cabecera de impresión `Archivo Técnico · Dossier Personal / Hoja de Vida` → `Hoja de vida`; `description` sin «Dossier».
- [ ] **Step 5:** `pnpm build && grep -c "Dossier" dist/sobre-mi/index.html` → `0`.
- [ ] **Step 6: Commit** `feat(about): mirror CV skills structure and AI-directed role`

### Task 6: Textos temáticos → lenguaje claro y texto ≥ 12 px

**Files:**
- Modify: `src/components/ui/ProjectCard.astro`, `src/components/layout/Header.astro`, `src/components/layout/Footer.astro`, `src/pages/proyectos/index.astro`, `src/pages/proyectos/[slug].astro`, `src/pages/404.astro`, `src/components/projects/ArchitectureDiagram.astro`, y todos los archivos con `text-[10px]` o `text-[11px]`.

- [ ] **Step 1: Textos**
  - ProjectCard: `Abrir expediente` → `Ver proyecto`; `Pruebas` → `Ver pruebas`; `{orderLabel} // {project.code}` → `{orderLabel}` (el campo `code` se conserva en los datos y se deja de mostrar).
  - Header: `Expediente // {dossierCode}` → `Proyecto {dossierCode}`. En `[slug].astro`, pasar `dossierCode` como el número de orden (`01`…), no `INV-00x`. Buscar en `[slug].astro` cualquier otro `project.code` visible y aplicar la misma regla.
  - `proyectos/index.astro`: `Archivo de Expedientes` → `Proyectos` (en el `title` y en el `h1`).
  - Footer: el valor por defecto `Explorar expedientes` → `Ver proyectos`.
  - 404: `Expediente no encontrado` → `Página no encontrada`; botón `Ver proyectos`.
- [ ] **Step 2: Tamaño de letra.** Sustituir cada `text-[10px]` y `text-[11px]` (incluidos `!text-[11px]` y `sm:text-[11px]`) por `text-xs` (y `!text-xs`). Si después del cambio una fila densa se parte (por ejemplo, la tabla de About), reducir el `tracking` antes que el tamaño.
- [ ] **Step 3: Verificar**

```bash
grep -rnE "text-\[(9|10|11)px\]" src            # sin salida
grep -rniE "expediente|INV-0" src --include=*.astro | grep -v "^\s*<!--"   # sin salida en texto visible
pnpm astro check && pnpm build
```
- [ ] **Step 4: Commit** `style: plain-language labels and 12px minimum text size`

### Task 7: CV en PDF descargable

**Files:**
- Create: `public/cv-brandon-cardenas-estrada.pdf` (lo lee `src/lib/cv.ts`; los botones ya existen en el Hero y en «Sobre mí»)

- [ ] **Step 1 — BLOQUEADO hasta tener el PDF nuevo.** `doc/CV (2).pdf` es la versión anterior: tiene Python y Django en «Backend», no menciona el desarrollo con agentes de IA, presenta la parte Django de alquileres como hecha y no incluye GitHub. **No copiarlo.** El usuario exporta el CV corregido (ver «Cambios en el CV» más abajo) y lo guarda como `doc/CV.pdf`.
- [ ] **Step 2:** Abrir el PDF nuevo y comprobar 3 puntos: aparece «agentes de IA» en el perfil, aparece `github.com/brandonC-developer` y la línea de alquileres dice «Android + web».
- [ ] **Step 3:** `cp "doc/CV.pdf" public/cv-brandon-cardenas-estrada.pdf && pnpm build && ls dist/cv-brandon-cardenas-estrada.pdf`, y luego `grep -c "Descargar CV" dist/index.html dist/sobre-mi/index.html` → `1` en cada uno.
- [ ] **Step 4: Commit** `feat: publish downloadable CV`

### Task 8: Verificación final en el navegador

- [ ] **Step 1:** `pnpm build && pnpm preview`.
- [ ] **Step 2:** En una ventana de incógnito, abrir `/`. El encabezado debe mostrar `AUDIO: OFF` y al pasar el ratón no debe sonar nada. Esto confirma que lo que vio el revisor era su propio `localStorage`.
- [ ] **Step 3:** En la consola, contar los textos de menos de 12 px:

```js
[...document.querySelectorAll('body *')].filter(e => e.childElementCount === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12).length
```
Resultado esperado: `0` en `/`, `/proyectos`, `/proyectos/app-apart` y `/sobre-mi` (antes eran 71).
- [ ] **Step 4:** En `/sobre-mi`, vista previa de impresión (Ctrl+P): sin cortes a mitad de bloque y con el stack nuevo legible.
- [ ] **Step 5:** Ancho de 375 px: el `h1` del Hero no se desborda y la sección «En investigación» se lee bien.

---

## Cambios en el CV (fuera del repo, los hace el usuario antes de la Task 7)

1. **Contacto:** añadir `github.com/brandonC-developer` y, cuando se publique, la URL del portafolio.
2. **Alquileres:** cambiar el encabezado a `Sistema de gestión de alquileres · en desarrollo · Kotlin, Android, Django, PostgreSQL` y poner dos viñetas:
   - «App Android sin conexión (hecha): cobros, recordatorios automáticos y asistente de voz; **171 pruebas automatizadas** (106 unitarias y 65 en el dispositivo).»
   - «Versión web (en desarrollo): Django y PostgreSQL, con una restricción de exclusión contra contratos solapados y roles que protegen el historial. Metodología con agentes documentada en 6 fases.»
   - Si la restricción de exclusión y los roles ya están implementados y probados, se puede volver a escribir «impide» en presente; si no, se deja «diseñada» o «en desarrollo».
3. **Facturación:** `Node.js 24, TypeScript, PostgreSQL 18`.
4. **Habilidades → Tecnologías en proyectos dirigidos con IA:** añadir `Jetpack Compose` para que coincida con el portafolio.
