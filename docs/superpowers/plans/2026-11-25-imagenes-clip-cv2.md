# Pruebas visuales reales, clip de App Scan y proyecto CV2 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sustituir los iconos decorativos de las tarjetas por pruebas reales de cada proyecto, añadir a la ficha de App Scan un clip corto grabado en el emulador de Android y añadir CV2 como un proyecto más.

**Architecture:**
- Cada `Project` gana tres campos opcionales: `cover` (imagen de la tarjeta, 16:10), `gallery` (imágenes con pie en la ficha) y `clip` (video WebM con póster). Las tarjetas sin `cover` siguen mostrando el icono, así que cada tarea se puede integrar por separado.
- Las imágenes viven en `src/assets/projects/<slug>/` y se sirven con `<Image>` de `astro:assets`, que genera WebP con `width` y `height` fijos. El clip va en `public/media/` porque Astro no procesa video.
- Todo el material se genera desde los repositorios reales, el emulador y Blender, sin descargar herramientas nuevas.

**Tech Stack:** Astro 5 (`astro:assets`), Android Emulator (AVD `Medium_Phone`, API 37, x86_64, cámara trasera `virtualscene`), `adb`, Blender 5.2 en modo sin interfaz (render de la foto simulada y conversión MP4 → WebM; no hay ffmpeg en el equipo), dependency-cruiser del repositorio de facturación, Chrome (capturas).

**Spec:** el pedido del usuario del 2026-11-25 y la recomendación que pegó: imagen real en lugar del icono, `<Image>` con `alt`, 16:10 arriba y sin huecos en la cuadrícula. El usuario además decidió:
1. Hacer el clip de App Scan **en un emulador, simulando todo, pero que se vea real y lo más fiel posible**.
2. Añadir CV2 como **un proyecto más**.

También aplican mis matices, que el usuario aceptó al pedir el plan:
- Grafo agrupado por módulo.
- Datos ficticios en las capturas.
- Documento propio en lugar de la página del libro.
- Clip solo en la ficha, sin sonido, con póster y respetando el movimiento reducido.

## Global Constraints

- **Transparencia (no negociable):** todo material simulado lleva un pie visible. El clip y las capturas de emulador dicen: «Grabado en el emulador de Android con una foto simulada (render 3D) de un documento ficticio». Las capturas de la app de alquileres dicen: «Emulador de Android, con datos ficticios». Las métricas de «Probado» siguen siendo las del teléfono real y el clip no las sustituye.
- **Sin datos personales:** nombres, teléfonos, montos y direcciones son inventados. Los teléfonos siguen el formato `8xxx-xxxx`, pero empiezan por `0000` o `8000-000x`. Antes de publicar cada captura, se revisa a ojo en la Task 8.
- **Sin material de terceros:** el documento del clip es un texto escrito para este plan. No se usa la página del libro ni fotos de las mediciones reales.
- **Pesos máximos:** cada imagen generada ≤ 200 KB tras la optimización de Astro; el clip ≤ 3 MB, ≤ 15 s y 720 px de ancho, en WebM VP9 sin pista de audio.
- **Accesibilidad:** `alt` descriptivo en cada imagen real, sin `aria-hidden`. El video lleva `muted`, `playsinline`, `loop` y `controls`, y se reproduce solo si **no** está activo `prefers-reduced-motion`. Mínimo 12 px.
- **No se modifica ningún otro repositorio.** Las salidas se escriben en `$CLAUDE_JOB_DIR/tmp/media/` y de ahí se copian a este repositorio. En CV2 no se hacen commits ni ramas: su `AGENTS.md` lo prohíbe, y aquí solo se lee.
- **Orden de `PROJECTS`:** los proyectos de investigación van al final, porque `projectNumber` depende del orden. CV2 va antes de SICOP.

## Review Focus

1. **Material simulado que se presenta como real:** cada imagen o clip de emulador o de Blender tiene su pie de transparencia. Se comprueba con grep en la Task 8.
2. **Datos personales en capturas:** el estado de la app, las notificaciones y los nombres de la barra de estado pueden mostrar datos reales del emulador (cuenta de Google, hora). Se usa el modo demo de la interfaz del sistema y se revisa cada captura.
3. **Rendimiento:** el video no carga en las tarjetas ni en el inicio, solo en la ficha de App Scan, con `preload="none"` y póster.
4. **Afirmaciones de CV2:** cada dato (versión de Astro, 11 ADR, 9 puertas, reglas de agentes) se lee de `E:/Proyectos/Portafolio/CV2/` antes de escribirlo. El enlace al repositorio solo se publica si el usuario confirma que es público.
5. **Fallback del icono:** una tarjeta sin `cover` sigue mostrando su SVG sin romper la cuadrícula.

---

### Task 1: Modelo de datos y espacio para la imagen en tarjeta y ficha

**Files:**
- Modify: `src/data/projects.ts`
- Modify: `src/components/ui/ProjectCard.astro`
- Create: `src/components/projects/ProjectMedia.astro`
- Modify: `src/pages/proyectos/[slug].astro`, `src/styles/global.css` (solo si `summary-clamp` vive ahí)

**Interfaces:**
- Produces:

```ts
import type { ImageMetadata } from 'astro';
export interface ProjectImage { src: ImageMetadata; alt: string; caption?: string; device?: 'phone' }
export interface ProjectClip { webm: string; poster: ImageMetadata; caption: string; durationSeconds: number }
// en Project:
cover?: ProjectImage;
gallery?: readonly ProjectImage[];
clip?: ProjectClip;
```

- [ ] **Step 1: ProjectCard.** Si existe `project.cover`, la tarjeta pasa a una sola columna. Arriba va `<Image src={cover.src} alt={cover.alt} widths={[400, 640, 800]} sizes="(min-width: 768px) 50vw, 100vw" class="aspect-[16/10] w-full object-cover">` dentro del marco actual (esquinas cian y cuadrícula). Debajo va el texto. Sin `cover`, se mantiene el diseño actual con el SVG.
- [ ] **Step 2:** Quitar el corte del resumen en las tarjetas con imagen: `summary-clamp` pasa a 4 líneas, o se elimina si el resumen cabe.
- [ ] **Step 3: `ProjectMedia.astro`.** Recibe `gallery` y `clip`:
  - La galería es una cuadrícula de `<figure>` con `<Image>` y `<figcaption>` en `text-xs`.
  - El clip es `<video preload="none" muted playsinline loop controls poster={posterUrl} width="720">`, con `<source type="video/webm">` y `<figcaption>`.
  - Un script en línea hace `video.play()` solo si `matchMedia('(prefers-reduced-motion: reduce)').matches === false` y el video es visible (`IntersectionObserver`).
- [ ] **Step 4:** En `[slug].astro`, añadir `{ id: 'evidencia-visual', label: '…' }` solo si hay `gallery` o `clip`, entre «Solución» y «Cómo guié a los agentes», y renumerar el índice. Para que los números no queden fijos en el código, generar las etiquetas `01 /` a `0N /` desde el array de secciones que se muestran.
- [ ] **Step 5: Verificar.** `npx --no-install astro check` da 0 errores. `astro build` funciona. Sin ningún `cover` todavía, el HTML de las tarjetas es igual al anterior: comparar `dist/index.html` antes y después con `diff` y comprobar que solo cambian los atributos de clase.
- [ ] **Step 6: Commit** `feat(projects): image cover, gallery and clip slots`

### Task 2: Facturación: grafo de módulos y reporte de mutación

**Files:**
- Create: `scripts/media/depgraph-to-svg.mjs`
- Create: `src/assets/projects/facturacion-electronica-cr/modulos.svg`, `mutacion.png`
- Modify: `src/data/projects.ts` (`cover` y `gallery` de facturación)

- [ ] **Step 1: Generar el grafo actual** sin tocar el repositorio de facturación:

```bash
cd "E:/Proyectos/Portafolio/Hacienda-Facturacion"
npx --no-install depcruise --config .dependency-cruiser.cjs --collapse "^src/[^/]+" --output-type json src > "$CLAUDE_JOB_DIR/tmp/media/deps.json"
```
Resultado esperado: un JSON con módulos `src/<carpeta>` y sus dependencias. Si `npx --no-install` falla por el `node_modules` de ese repositorio, se usa su binario directamente: `node node_modules/dependency-cruiser/bin/dependency-cruise.mjs`.
- [ ] **Step 2: `depgraph-to-svg.mjs <deps.json> <out.svg>`.** Dibuja un grafo por capas de unas 8 cajas:
  - Las capas se ordenan por la profundidad de las dependencias: entradas, aplicación, dominio e infraestructura.
  - Fondo `#0b0f10`, cajas con borde cian, flechas dorado tenue y texto JetBrains Mono de 14 px como mínimo. `viewBox` en 16:10 (1600×1000).
  - Sin dependencias externas: el SVG se escribe como texto.
  - La estructura de entrada es la de dependency-cruiser (`modules[].source` y `modules[].dependencies[].resolved`).
  `alt`: «Grafo de dependencias entre los módulos del sistema de facturación, generado con dependency-cruiser».
- [ ] **Step 3: Reporte de Stryker.**
  - Servir `Hacienda-Facturacion/reports/mutation/` con un servidor estático temporal: `npx --no-install http-server` si existe; si no, un script de Node con `node:http` en `$CLAUDE_JOB_DIR/tmp`.
  - Abrirlo en Chrome a 1600×1000 y capturar con `save_to_disk` la vista que muestra el puntaje global y el del módulo XML.
  - Antes de guardar, comprobar que el número coincide con lo publicado (97,8 % en `xml`). Si no coincide, se ajusta el texto, no la imagen.
- [ ] **Step 4:** `cover` es el grafo y `gallery` lleva el grafo y el reporte de mutación, con pie «Generado del código actual el 2026-11-25».
- [ ] **Step 5:** Build. `grep -c "Grafo de dependencias" dist/index.html dist/proyectos/facturacion-electronica-cr/index.html` da ≥ 1 en cada archivo.
- [ ] **Step 6: Commit** `feat(projects): real module graph and mutation report for invoicing`

### Task 3: SICOP: gráfico con los datos documentados

**Files:**
- Create: `src/assets/projects/sicop-it/estados.svg`
- Modify: `src/data/projects.ts`

- [ ] **Step 1:** Cargar la skill `dataviz` antes de dibujar.
- [ ] **Step 2:** El origen de los datos es `SICOP IT/DOC/investigacion/04-analisis-observatorio.md:48`:
  - En evaluación: 1 266
  - En recepción de ofertas: 807
  - Contrato: 710
  - Otros 9 estados: 842, que es 3 625 − 2 783
  Barras horizontales en 16:10, con título «Procedimientos de octubre de 2026 por estado (3 625)» y fuente al pie: «Observatorio de Compra Pública; análisis propio». No se inventa el desglose de los otros 9 estados porque el documento no lo da.
- [ ] **Step 3:** `cover` con el `alt` «Gráfico de barras: 3 625 procedimientos de SICOP de octubre de 2026 por estado; los tres más frecuentes son En evaluación (1 266), En recepción de ofertas (807) y Contrato (710)».
- [ ] **Step 4:** Build y `grep -c "3 625 procedimientos de SICOP" dist/index.html`. Resultado: 1, en la sección «En investigación». Hay que hacer que `ResearchList` muestre `cover` si existe.
- [ ] **Step 5: Commit** `feat(projects): SICOP status chart from documented data`

### Task 4: Preparar el emulador

**Files:** ninguno del repositorio. Script en `$CLAUDE_JOB_DIR/tmp/emu/`.

- [ ] **Step 1:** Arrancar el emulador en segundo plano: `"$ANDROID_HOME/emulator/emulator.exe" -avd Medium_Phone -camera-back virtualscene -no-snapshot-save`. Esperar hasta que `adb shell getprop sys.boot_completed` devuelva `1`.
- [ ] **Step 2:** Configurar el modo demo de la barra de estado para que se vea limpia y sin datos de la cuenta:

```bash
adb shell settings put global sysui_demo_allowed 1
adb shell am broadcast -a com.android.systemui.demo -e command enter
adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0930
adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false
adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
```
- [ ] **Step 3:** Poner el idioma del sistema en español (`adb shell cmd locale set-system-locales es-CR`, o la vía de ajustes si ese comando no existe en API 37), para que los diálogos del sistema salgan en español.

### Task 5: Alquileres: capturas con datos ficticios y sin Internet

**Files:**
- Create: `src/assets/projects/app-apart/cobros.png`, `calendario.png`
- Modify: `src/data/projects.ts`

- [ ] **Step 1:** Instalar `Apartment/Mobile/app/build/outputs/apk/debug/app-debug.apk` con `adb install -r`.
- [ ] **Step 2:** Leer `domain/BackupCodec.kt` y `data/BackupMapping.kt` para conocer el formato del respaldo JSON (versión y campos). Escribir `$CLAUDE_JOB_DIR/tmp/emu/respaldo-ficticio.json` con:
  - 3 propiedades («Apartamento 1», «Apartamento 2», «Local comercial»);
  - 3 inquilinos ficticios con teléfono `8000-000x`;
  - cobros del mes actual: uno pagado, uno que vence en 2 días y uno vencido.
  Si el codec valida una suma de comprobación, se calcula igual que en el código.
- [ ] **Step 3:** Copiar el respaldo al emulador con `adb push … /sdcard/Download/` y restaurarlo desde la app usando el selector de archivos del sistema. Los toques se guían con `adb shell uiautomator dump` y `adb shell input tap`.
- [ ] **Step 4:** Activar el modo avión (`adb shell cmd connectivity airplane-mode enable`) para que el icono se vea en la barra de estado. Capturar 2 pantallas con `adb exec-out screencap -p`: la lista de cobros del mes y el calendario o resumen semanal.
- [ ] **Step 5:** Revisar las dos capturas a ojo (Read de la imagen): sin datos reales y con el texto en español.
- [ ] **Step 6:** El `cover` es la captura de cobros, mostrada dentro de un marco de teléfono hecho en CSS (`ProjectCard` aplica un marco redondeado si `cover.device === 'phone'`; para eso se añade `device?: 'phone'` a `ProjectImage`). En la imagen 16:10, el teléfono va centrado sobre la cuadrícula. La `gallery` lleva las dos capturas con el pie «Emulador de Android, con datos ficticios y en modo avión».
- [ ] **Step 7: Commit** `feat(projects): rental app screenshots with synthetic data, offline`

### Task 6: App Scan: foto simulada, clip y antes y después

**Files:**
- Create: `$CLAUDE_JOB_DIR/tmp/media/documento.blend` y su render `documento.jpg` (4000×3000)
- Create: `public/media/app-scan-demo.webm`
- Create: `src/assets/projects/app-scan/poster.png`, `antes.jpg`, `despues.png`
- Modify: `src/data/projects.ts`

- [ ] **Step 1: Documento ficticio.** Una hoja carta en español escrita para este plan, por ejemplo un «Acta de reunión – Comité de vecinos (documento de ejemplo)» con título, 3 párrafos, una lista y una tabla pequeña. Sin nombres reales. Se maqueta como imagen de 2550×3300 px con texto negro sobre blanco; si hace falta, se genera con Blender (objeto de texto) o como SVG rasterizado en Blender.
- [ ] **Step 2: Foto simulada en Blender**, con el MCP de Blender o con `blender -b -P script.py`:
  - la hoja sobre un escritorio de madera, girada unos 12° y con perspectiva de unos 25° (cámara inclinada);
  - curvatura suave del papel, para que UVDoc tenga algo que aplanar;
  - luz de ventana lateral con sombra suave, un poco de ruido de sensor y profundidad de campo leve;
  - render en Cycles a 4000×3000, JPEG de calidad 90.
  Resultado esperado: que parezca una foto de móvil. Se revisa con Read de la imagen.
- [ ] **Step 3: Instalar** `App scan/app/app/build/outputs/apk/debug/app-debug.apk`.
- [ ] **Step 4: Entrada por la cámara, intento principal, máximo 30 minutos.**
  - Reiniciar el emulador con `-camera-back virtualscene -virtualscene-poster table=<ruta a documento.jpg>`.
  - Abrir la cámara de la app y orientar la vista hacia la mesa: la escena virtual se mueve con las teclas del emulador (Alt + WASD) en la ventana o desde la consola del emulador si permite moverla.
  - Si no se consigue encuadrar la hoja en ese tiempo, se registra un `Ruling` y se pasa al plan B.
- [ ] **Step 4b: Plan B, entrada por la galería.** `adb push documento.jpg /sdcard/Pictures/` y luego `adb shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Pictures/documento.jpg`. En la app, importar con el selector (`ACTION_GET_CONTENT`).
- [ ] **Step 5: Grabar** con `adb shell screenrecord --bit-rate 8000000 --size 720x1600 /sdcard/appscan.mp4`, ejecutado en segundo plano. Flujo completo:
  1. abrir la app;
  2. capturar o importar;
  3. mostrar la región propuesta;
  4. ajustar una esquina con un arrastre (`adb shell input swipe`);
  5. procesar: recorte, perspectiva y aplanado;
  6. ver el texto reconocido;
  7. exportar a DOCX y mostrar la hoja para compartir.
  Detener con `adb shell pkill -INT screenrecord` y `adb pull`.
- [ ] **Step 6: Editar y convertir con Blender** (`blender -b -P to_webm.py`), usando el editor de secuencias:
  - acelerar 4× los tramos de espera del OCR y recortar los tiempos muertos;
  - duración final ≤ 15 s;
  - salida FFMPEG / WEBM / VP9 a 720 px de ancho, sin audio y con calidad suficiente para quedar ≤ 3 MB.
  - Exportar un fotograma del resultado como `poster.png`.
- [ ] **Step 7: Antes y después.** `antes.jpg` es el render reducido a 1600 px. `despues.png` es la página procesada que exporta la app (`adb pull` del archivo exportado, o una captura de la vista del resultado). El `cover` es una composición 16:10 hecha en CSS: dos `<Image>` lado a lado con una flecha.
- [ ] **Step 8: Datos.**
  - `clip`: `webm: '/media/app-scan-demo.webm'`, con su póster y el pie de transparencia de Global Constraints.
  - `gallery`: el antes y el después, con el pie «Foto simulada (render 3D) de un documento ficticio; resultado real de la app en el emulador».
- [ ] **Step 9: Verificar.**
  - `ls -l public/media/app-scan-demo.webm` da ≤ 3 145 728 bytes.
  - El build funciona y `grep -c "app-scan-demo.webm" dist/proyectos/app-scan/index.html` da 1.
  - `grep -c "app-scan-demo.webm" dist/index.html` da 0: el video no carga en el inicio.
- [ ] **Step 10: Commit** `feat(projects): App Scan emulator demo clip and before/after`

### Task 7: CV2 como proyecto

**Files:**
- Create: `src/assets/projects/portafolio-3d/portada.png`
- Modify: `src/data/projects.ts` (entrada nueva después de App Scan y antes de SICOP), `src/components/ui/ProjectCard.astro` (si hace falta un SVG de respaldo)
- Modify: `src/components/projects/ArchitectureDiagram.astro` (diagrama de CV2: contenido ES/EN, isla 3D en React y 9 puertas)

- [ ] **Step 1: Leer antes de escribir** (Review Focus 4):
  - `CV2/README.md`, `AGENTS.md`, `docs/roadmap.md`, `docs/quality-gates.md` y `docs/architecture.md`;
  - `ls docs/decisions` y `docs/research`;
  - `package.json`, para las versiones exactas de Astro y React.
  Anotar las cifras con su archivo y su línea.
- [ ] **Step 2: Entrada `slug: 'portafolio-3d'`**, con título «Portafolio bilingüe con escena 3D» y estado `En desarrollo`:
  - `summary`, `problem`, `solution`, `keyDecisions`, `verification` (qué puertas pasan hoy, según la ejecución de `corepack pnpm verify` del paso 3) y `metrics` (por ejemplo, «PUERTAS: 9 de calidad», «IDIOMAS: ES / EN», «ADR: 11», «3D: Blender 5.2»).
  - `methodology`, desde `AGENTS.md`:
    - ningún agente hace commits ni crea ramas;
    - cada tarea termina en un punto de control del dueño;
    - nada sin fuente, con los niveles L1, L2 y L3;
    - versiones exactas;
    - Blender por MCP.
- [ ] **Step 3: Evidencia.** En `CV2/`, ejecutar `corepack pnpm check && corepack pnpm test` (solo lectura: no escribe en el repositorio salvo en `coverage/`, que ya está ignorado). Publicar en «Probado» solo lo que pase. Si `corepack` no está disponible, se registra y se usa lo documentado en el roadmap, marcado como «según el roadmap».
- [ ] **Step 4: Portada.** Servir `CV2/dist/` con un servidor estático temporal y capturar el inicio en Chrome a 1600×1000, con `save_to_disk`. `alt`: «Página de inicio del portafolio bilingüe con su escena 3D».
- [ ] **Step 5: Enlace al repositorio.** Solo si el usuario confirma que `github.com/brandonC-developer/CV2` es público: `links: { repo }`. Hasta entonces, sin enlace.
- [ ] **Step 6: Verificar.**
  - Build y `astro check` con 0 errores.
  - `Proyectos con código // 01–04` y `04 con código` aparecen en el inicio.
  - `dist/proyectos/portafolio-3d/index.html` existe y la cadena «siguiente proyecto» sigue cerrada: App Scan → CV2 → SICOP → facturación.
- [ ] **Step 7: Commit** `feat(projects): add bilingual 3D portfolio (CV2) as a project`

### Task 8: Verificación final

- [ ] **Step 1: Transparencia** (Review Focus 1):
  - `grep -c "emulador" dist/proyectos/app-scan/index.html dist/proyectos/app-apart/index.html` da ≥ 1 en cada archivo.
  - `grep -c "foto simulada" dist/proyectos/app-scan/index.html` da ≥ 1.
- [ ] **Step 2: Pesos.** `find dist/_astro -name "*.webp" -size +200k` no devuelve nada, y el WebM pesa ≤ 3 MB.
- [ ] **Step 3: En el navegador, a 1280 y a 375 px:**
  - la cuadrícula de 4 tarjetas queda en 2×2, sin huecos;
  - ningún resumen está cortado;
  - todas las imágenes tienen `alt` no vacío;
  - el conteo de textos de menos de 12 px da 0;
  - el video no arranca con `prefers-reduced-motion` emulado (`matchMedia` sobrescrito desde la consola de Chrome) y sí arranca sin él;
  - el inicio no hace ninguna petición a `.webm` (`read_network_requests`).
- [ ] **Step 4:** Revisar a ojo, una por una, todas las imágenes publicadas: sin datos personales y con el pie correcto.
- [ ] **Step 5:** Cerrar el emulador (`adb emu kill`) y los servidores temporales.
