# Metodología con agentes de IA en cada proyecto — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que cada proyecto diga con claridad que el código lo escribieron agentes de IA y explique la metodología con la que Brandon los guió (especificación, investigación con fuentes, implementación por tareas y verificación independiente), con evidencia comprobable y en el lenguaje que hoy buscan las empresas.

**Architecture:** Se añade un campo `methodology` a cada `Project` en `src/data/projects.ts` y se crea un componente nuevo, `ProjectMethodology.astro`, que la ficha de cada proyecto muestra como sección «Cómo guié a los agentes». En el inicio, la sección «Cómo trabajo» (`About.astro`) resume el método común en 4 pasos. Todo el contenido sale de los repositorios reales de cada proyecto, citados abajo.

**Tech Stack:** Astro 5, TypeScript, Tailwind 4. Verificación con `npx --no-install astro check`, `npx --no-install astro build` y `grep` sobre `dist/` (pnpm no está en el PATH de bash).

**Spec:** la petición del usuario del 2026-11-25: «colocar en la descripción de los proyectos las metodologías que se utilizaron para guiar a los agentes en cada proyecto, ya que fueron programados con IA y yo solo los guié», con fundamento en el mercado (global y Costa Rica), estudios universitarios y expertos. La investigación está en la sección «Fundamento» de este plan.

---

## Fundamento: qué piden el mercado y los estudios

| Hallazgo | Fuente | Qué implica para el portafolio |
|---|---|---|
| El uso de IA en el trabajo es casi universal (~90 %). La IA **amplifica** a los equipos que ya tienen buena arquitectura y ciclos de retroalimentación rápidos; sin ellos, aumenta la inestabilidad. | [DORA 2025, Google](https://dora.dev/dora-report-2025/) · [resumen en InfoQ](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025) | Mostrar las **barreras** (fronteras de módulos, CI, pruebas), no solo «usé IA». |
| La confianza en la exactitud de la IA cae: solo el 29–33 % confía, según la fuente. El 87 % se preocupa por la exactitud de los agentes. | [Stack Overflow 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here) · [The Decoder](https://the-decoder.com/developers-rely-on-ai-tools-more-than-ever-but-trust-is-slipping/) | La habilidad escasa es **verificar**. Hay que destacar el revisor independiente y la evidencia. |
| En un ensayo controlado aleatorio con desarrolladores expertos, la IA los hizo un 19 % más lentos, y ellos creían haber ido un 20 % más rápido. | [METR, 2025 (arXiv 2507.09089)](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) | Sin método, la IA no rinde. Conviene medir con pruebas y no con impresiones. |
| El empleo de personas de 22 a 25 años cae en las ocupaciones más expuestas a la IA, entre ellas desarrollo de software, sobre todo porque se contrata a menos jóvenes. | [Stanford Digital Economy Lab, «Canaries in the Coal Mine»](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine/) | Un perfil junior tiene que diferenciarse demostrando **criterio**, no velocidad de escritura de código. |
| El «desarrollo guiado por especificación» (spec-driven development) es una técnica emergente, en el anillo «Assess». Rinde más con ingenieros que tienen buena práctica de arquitectura. Riesgos: especificaciones difíciles de revisar y exceso de instrucciones; algunos equipos pasan las guías repetibles a *skills*. | [Thoughtworks Radar: SDD](https://www.thoughtworks.com/radar/techniques/spec-driven-development) · [GitHub Spec Kit](https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit) | Usar el término con prudencia: «guiado por especificación», sin venderlo como estándar. Los *skills* propios se alinean con lo que hacen los equipos. |
| En 2026, «agentes de IA» es el requisito que más crece en las ofertas de ingeniería de software (~9,7 % de 45 318 ofertas). La IA se suma a la ingeniería, no la sustituye. Algunas ofertas piden explícitamente convertir un problema en una especificación que un agente ejecute **y que tú puedas verificar**. | [InterviewStack (agregador)](https://interviewstack.io/blog/how-ai-is-changing-software-engineering-2026) · [oferta Siemens «AI Agentic Software Engineer»](https://jobfound.org/job/siemens-is-hiring-for-ai-agentic-software-engineer-united-states-remote-usa-21-november-2026) | La fórmula «especificar → el agente ejecuta → yo verifico» es exactamente la del portafolio. Las cifras de agregadores son solo orientativas. |
| Los gerentes de contratación preguntan si el candidato sabe trabajar **con eficacia** con herramientas de IA (el 76 % contrataría antes a alguien con esa experiencia), pero desconfían del uso de IA que no se declara. | [Clutch](https://clutch.co/resources/ai-reshaping-software-development) · [Resume Genius 2026](https://resumegenius.com/blog/ai-impact-on-hiring-2026) · [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/how-genai-changes-tech-hiring) | Declarar abiertamente que el código lo generó la IA es una **ventaja** si va acompañado del método. |
| **Costa Rica:** las multinacionales piden desarrollo de software, datos e IA. Además buscan comunicación, pensamiento crítico y personas capaces de «convertir lo que produce la IA en decisiones». Hay brecha de talento en ética y gobernanza de la IA. | [CINDE, «La IA redefine las habilidades»](https://www.cinde.org/es/noticias/la-ia-redefine-las-habilidades-que-demandan-las-multinacionales-con-servicios-globales-en-costa-rica) · [CINDE, carreras de mayor demanda 2026](https://delfino.cr/2026/05/cinde-revela-las-carreras-certificaciones-y-habilidades-que-el-mercado-multinacional-busca-en-costa-rica) · [PNUD/MICITT, AILA 2026](https://delfino.cr/2026/09/costa-rica-tiene-bases-para-adoptar-ia-pero-enfrenta-brechas-en-datos-talento-y-regulacion-segun-evaluacion-del-pnud) | Destacar las reglas de gobernanza: el dueño aprueba, se distingue un hecho de un supuesto, no se usan datos personales reales y las decisiones se registran en ADR. Hacerlo en español claro. |

**Conclusión que aplica el plan:** no basta con decir «uso IA». Cada ficha muestra **(1) qué decidió Brandon, (2) cómo restringió a los agentes, (3) quién verificó y (4) qué evidencia lo prueba.** El vocabulario reconocible se usa con su nombre común: desarrollo guiado por especificación, TDD, ADR, revisión independiente y humano en el circuito (human-in-the-loop).

## Global Constraints

- Frase de transparencia, obligatoria en cada ficha y con este texto exacto: «El código lo escribieron agentes de IA. Mi trabajo fue diseñar el método, definir y restringir a los agentes, decidir y verificar los resultados.»
- Cada afirmación sale de un archivo real del repositorio del proyecto (rutas en la Task 2). No se inventan agentes, fases ni cifras.
- Las cifras se copian tal como se verificaron el 2026-11-25:
  - Facturación: **29 ADR** (`Hacienda-Facturacion/DOCS/adr/`), mutación del módulo XML **97,8 %** y umbral de cobertura del dominio **90 %**.
  - Alquileres web: ERS **v1.16**, DAS **v0.15** y **151 actualizaciones** registradas con `CAMBIOS.md`.
  - Alquileres Android: **171 pruebas**.
- La parte web de alquileres sigue «en desarrollo». Sus entregas **E0 a E2** están autorizadas por el dueño; no se afirma que tenga pruebas publicadas.
- Español claro y el mismo vocabulario en las 4 fichas: «agente investigador», «agente revisor», «skill», «ADR», «dueño del proyecto».
- Letra de 12 px como mínimo (`text-xs`), sin `text-[10px]` ni `text-[11px]`.
- Tono: no usar «experto», «dominio», «revolucionario» ni porcentajes de productividad inventados.

## Review Focus

1. **Afirmaciones sin respaldo:** cada agente o skill nombrado existe en el repositorio indicado. Comprobarlo con el `ls` de la Task 2, paso 1, antes de dar el texto por cerrado.
2. **Sobreventa de la parte web de alquileres:** la metodología puede describir sus 6 fases, pero no puede decir que la parte web esté probada ni terminada.
3. **Ficha de SICOP sin código:** su metodología es de investigación. No debe sonar a desarrollo.
4. **Navegación de la ficha:** al insertar la sección nueva cambian los números «01 /…» del índice lateral y el scrollspy. Todos los enlaces `#id` deben seguir funcionando.
5. **Longitud:** la sección no debe tapar el resto de la ficha. Como máximo 5 pasos, 4 agentes o skills, 4 reglas y 4 evidencias por proyecto.

---

### Task 1: Modelo de datos y componente

**Files:**
- Modify: `src/data/projects.ts` (interfaz)
- Create: `src/components/projects/ProjectMethodology.astro`
- Modify: `src/pages/proyectos/[slug].astro`

**Interfaces:**
- Produces (en `projects.ts`):

```ts
export interface MethodologyStep { name: string; detail: string }
export interface MethodologyAgent { name: string; kind: 'agente' | 'skill' | 'regla'; role: string }
export interface ProjectMethodology {
  /** Una o dos frases: el enfoque y su nombre reconocible. */
  approach: string;
  /** Qué hizo Brandon (decidir, aprobar, verificar). */
  myRole: string;
  steps: readonly MethodologyStep[];        // 3–5
  agents: readonly MethodologyAgent[];      // 2–4
  guardrails: readonly string[];            // 2–4 reglas que restringen a los agentes
  evidence: readonly string[];              // 2–4 pruebas comprobables
}
// en Project:
methodology: ProjectMethodology;            // obligatorio, así astro check obliga a llenarlo en las 4 fichas
```

- [ ] **Step 1:** Añadir los tipos. Ejecutar `npx --no-install astro check`. Esperado: **falla** con 4 errores de «Property 'methodology' is missing» (RED).
- [ ] **Step 2:** Crear `ProjectMethodology.astro` con la prop `methodology: ProjectMethodology`. Estructura, de arriba abajo:
  1. Recuadro destacado con la frase de transparencia (Global Constraints), en `text-bone`.
  2. `approach` y, debajo, «Mi rol:» + `myRole`.
  3. Lista ordenada «Proceso» con `steps` (número, `name` en negrita y `detail`).
  4. Dos columnas en `md:`: «Agentes y skills» (`name`, etiqueta de `kind` y `role`) y «Reglas para los agentes» (`guardrails`).
  5. «Evidencia» (`evidence`), con el mismo estilo que la lista «Probado» de la sección de pruebas.
  Reutilizar las clases `hud-panel` y `bevel-card` que ya existen. Mínimo 12 px.
- [ ] **Step 3:** En `[slug].astro`, añadir `{ id: 'metodologia', label: '04 / Cómo guié a los agentes' }` a `sectionLinks` **entre «Decisiones clave» y «Pruebas»**, y renumerar: Pruebas pasa a `05` y Estado a `06`. Insertar `<section id="metodologia">` con el componente en esa misma posición del cuerpo.

### Task 2: Contenido de las 4 fichas

**Files:**
- Modify: `src/data/projects.ts` (campo `methodology` de las 4 entradas)

- [ ] **Step 1: Comprobar las fuentes antes de escribir** (Review Focus 1):

```bash
cd "E:/Proyectos/Portafolio"
ls Hacienda-Facturacion/.claude/agents Hacienda-Facturacion/.claude/skills
ls Apartment/Web/.claude/skills Apartment/Mobile/.claude/skills "App scan/.claude/skills"
ls "SICOP IT/.claude/agents" "SICOP IT/.claude/rules"
```
Esperado: aparecen `gestor-roadmap`, `investigador-con-fuentes`, `revisor-de-tarea`, `actualizar-roadmap`, `qa-documentacion`, `recomendar-con-fuentes`, `recomendacion-buenas-practicas`, `tech-fit-assessment`, `investigador-fuentes`, `revisor-de-docs` y `sin-suposiciones.md`. Si falta alguno, se quita del texto.

- [ ] **Step 2: Facturación** (`facturacion-electronica-cr`). Fuente: `Hacienda-Facturacion/.claude/`, `DOCS/plan/plan-implementacion.md` y `package.json` (script `ci`).
  - `approach`: «Desarrollo guiado por especificación con revisión independiente: requisitos y ADR primero, un plan dividido en tareas pequeñas que ejecutan agentes con pruebas primero (TDD) y un revisor distinto que decide si cada tarea está terminada.»
  - `myRole`: «Definí los requisitos y las reglas de los agentes, decidí cada ADR con la evidencia que me presentaron y solo acepté tareas con commit y CI en verde.»
  - `steps`:
    1. Investigar con fuentes: un agente investiga en 4 niveles (normativa de Hacienda, documentación oficial, expertos y proyectos abiertos) y marca si leyó cada fuente.
    2. Decidir: cada decisión queda en un ADR (29 en total) que yo apruebo.
    3. Planificar: un plan de implementación por tareas, con archivos, interfaces y pruebas definidos.
    4. Implementar: los agentes ejecutan tarea por tarea, con la prueba escrita antes del código.
    5. Verificar: un agente revisor de solo lectura ejecuta la CI y da un veredicto (LISTA o NO LISTA) antes del commit.
  - `agents`:
    - `investigador-con-fuentes` (agente): investiga y entrega opciones con fuentes leídas; no puede editar archivos.
    - `revisor-de-tarea` (agente): revisa de forma independiente si una tarea está terminada; solo lectura.
    - `gestor-roadmap` (agente): actualiza el avance; una tarea pasa a «Hecha» solo con commit y CI.
    - `recomendar-con-fuentes` (skill): obliga a fundamentar cada recomendación y a decidir una por una conmigo.
  - `guardrails`:
    - «Ningún agente da consejo legal ni tributario: señala qué consultar a Hacienda o a un contador.»
    - «Prohibido inventar URLs, cifras o autores; se separa el hecho del supuesto.»
    - «Solo datos sintéticos: la CI falla si aparece una cédula real.»
    - «Un agente no puede contradecir un ADR: si choca con el plan, me lo señala.»
  - `evidence`:
    - «CI que bloquea: tipos, lint, fronteras de módulos (dependency-cruiser), datos sintéticos y cobertura mínima del 90 % en el dominio.»
    - «Pruebas de mutación (Stryker): 97,8 % en el módulo XML.»
    - «Corpus dorado de XML validado contra los XSD oficiales.»
    - «29 ADR con estado, fecha y quién decidió.»
- [ ] **Step 3: Alquileres** (`app-apart`), en dos partes. Fuentes: `Apartment/Web/CLAUDE.md`, `Apartment/Web/DOC/metodologia/EVALUACION_METODOLOGIA_v1.md`, `Apartment/Mobile/AGENTS.md` y `Apartment/Mobile/docs/`.
  - `approach`: «Metodología de 6 fases basada en estándares (requisitos ISO/IEC/IEEE 29148, arquitectura 42010, pruebas 29119), aplicada como versiones revisables y no como cascada. Los agentes trabajan con una jerarquía de fuentes y no pueden aprobar nada.»
  - `myRole`: «Diseñé las 6 fases y comprobé con fuentes si la secuencia era correcta. Respondí los requisitos, autoricé cada entrega (en la web, solo E0 a E2 por ahora) y validé la app en un teléfono real.»
  - `steps`:
    1. Requisitos (ERS v1.16): cada requisito lleva un ID (RF, RN, RNF, CA) y su origen (pregunta, respuesta y decisión).
    2. Arquitectura (DAS v0.15) y diseño técnico, con ADR y reglas críticas llevadas a PostgreSQL.
    3. Estrategia de pruebas desde los criterios de aceptación, antes de implementar.
    4. Implementación por entregas autorizadas: app Android terminada; web con E0 a E2 en desarrollo.
    5. Control de cambios: cada actualización tiene su `CAMBIOS.md` con motivo, evidencia y aprobación (151 registradas).
  - `agents`:
    - `AGENTS.md` (regla): una sola fuente de reglas para cualquier agente, con jerarquía de autoridad (instrucción del dueño, luego documentos aprobados, luego borradores).
    - `recomendacion-buenas-practicas` (skill): recomendaciones con fuentes validadas, haciendo las preguntas una por una.
    - `tech-fit-assessment` (skill): evalúa si una tecnología encaja (costo, licencia, peso, batería, pruebas) antes de adoptarla.
    - `actualizar-roadmap` (skill): mantiene el avance sincronizado con la evidencia.
  - `guardrails`:
    - «Ningún documento se da por aprobado sin responsable, fecha y aceptación formal.»
    - «Cada afirmación se etiqueta: hecho verificado, recomendación, decisión aprobada, decisión pendiente, supuesto o desconocido.»
    - «Si una instrucción contradice un documento aprobado, el agente lo dice y propone un cambio formal (CHG o ADR).»
    - «No se edita una versión ya reemplazada: se crea una versión nueva.»
  - `evidence`:
    - «App Android: 171 pruebas automatizadas y una prueba en teléfono real tras reiniciar, en modo avión y con ahorro de batería.»
    - «Proxy de voz y versión firmada auditados: 5 permisos y ninguna clave dentro de la app.»
    - «Web: script `verificar_coherencia` para los IDs y enlaces entre documentos.»
- [ ] **Step 4: App Scan** (`app-scan`). Fuentes: `App scan/AGENTS.md`, `App scan/docs/GOBERNANZA.md`, `App scan/docs/APROBACIONES.md` y `.claude/skills/tech-fit-assessment/`.
  - `approach`: «Gobernanza ligera para agentes: requisitos y ADR aprobados por el dueño, decisiones de tecnología evaluadas con una skill propia antes de construir y la regla de no afirmar que algo funciona sin mostrar la evidencia.»
  - `myRole`: «Fijé las prioridades (DOCX, luego PDF y Markdown opcional), aprobé o rechacé las tecnologías y validé las mediciones de error del OCR con fotos reales.»
  - `steps`:
    1. Requisitos y ADR con estado. Solo cuenta como aprobado lo que figura en `APROBACIONES.md`, que edito solo yo.
    2. Evaluar cada tecnología (OpenCV, UVDoc, Tesseract) con `tech-fit-assessment`: precio, licencia, peso, batería y plan de pruebas.
    3. Construir por hitos (M1 a M4) con arquitectura de puertos y adaptadores.
    4. Medir: error de carácter (CER) y tiempo por página en un teléfono real, con resultados publicados aunque no sean buenos.
  - `agents`:
    - `AGENTS.md` (regla): jerarquía de fuentes; si dos fuentes chocan, el agente no elige y me pide resolver.
    - `tech-fit-assessment` (skill): la ficha de decisión de cada tecnología.
  - `guardrails`:
    - «Prohibido elegir una tecnología no aprobada o contradecir un ADR aprobado.»
    - «Verificar antes de afirmar: compilar y pasar las pruebas, y mostrar la evidencia.»
    - «Los cambios de documentación se presentan como diff revisable, nunca como aprobados.»
  - `evidence`:
    - «25 fotos medidas en un teléfono: 6,4 s por página y CER medio del 13,0 %.»
    - «El plan de calidad subió la cobertura de pruebas del 13 % al 62 %.»
    - «El APK pide solo permiso de cámara.»
- [ ] **Step 5: SICOP IT** (`sicop-it`). Fuentes: `SICOP IT/AGENTS.md`, `SICOP IT/CLAUDE.md`, `.claude/agents/` y `.claude/rules/`.
  - `approach`: «Investigación antes que código: ninguna suposición sobre fuentes externas sin una cita oficial, y cada decisión técnica documentada como ADR antes de implementarla.»
  - `myRole`: «Planteé el problema y las preguntas, pedí la confirmación por escrito a SICOP y decido cada ADR.»
  - `steps`:
    1. Verificar la fuente de datos en origen: SICOP confirmó por escrito que no ofrece API.
    2. Analizar datos reales: 25 CSV y 3 625 procedimientos.
    3. Comparar opciones (3 proveedores de IA y 7 proyectos abiertos) antes de proponer una arquitectura.
  - `agents`:
    - `investigador-fuentes` (agente): investiga con documentación oficial y cita la URL.
    - `revisor-de-docs` (agente): busca contradicciones, afirmaciones sin fuente e información inventada; no edita.
    - `sin-suposiciones` (regla): prohíbe afirmar que existe una API o un permiso sin una fuente oficial.
  - `guardrails`:
    - «No afirmar que existe una API, integración o permiso de scraping de SICOP sin una fuente oficial citada.»
    - «Toda decisión técnica se documenta como ADR antes de implementarse.»
  - `evidence`:
    - «Confirmación escrita de SICOP (2 de noviembre de 2026).»
    - «Análisis del archivo de octubre de 2026 con datos reales.»
- [ ] **Step 6: Verificar**

```bash
npx --no-install astro check     # 0 errores (GREEN de la Task 1)
npx --no-install astro build
for s in facturacion-electronica-cr app-apart app-scan sicop-it; do
  grep -c 'id="metodologia"' dist/proyectos/$s/index.html;          # 1 en cada una
  grep -c "El código lo escribieron agentes de IA" dist/proyectos/$s/index.html;  # 1
done
grep -o "web[^<]\{0,80\}prob[^<]*" dist/proyectos/app-apart/index.html   # ninguna frase que diga que la web está probada
```
- [ ] **Step 7: Commit** `feat(projects): show how AI agents were guided in each project`

### Task 3: Método común en el inicio

**Files:**
- Modify: `src/components/sections/About.astro`

- [ ] **Step 1:** Debajo del párrafo de «Cómo trabajo», añadir una lista ordenada «Mi método con agentes» (texto exacto):
  1. **Especificar antes de programar:** requisitos con ID, criterios de aceptación y decisiones en ADR.
  2. **Investigar con fuentes leídas:** un agente investigador propone opciones y yo decido.
  3. **Implementar por tareas con pruebas primero:** los agentes ejecutan un plan pequeño y comprobable.
  4. **Verificar de forma independiente:** un agente revisor de solo lectura, CI que bloquea y pruebas de mutación.
  Y la línea final: «En los 4 proyectos el código lo escribieron agentes de IA; cada ficha explica cómo los guié.»
- [ ] **Step 2:** `npx --no-install astro build && grep -c "Mi método con agentes" dist/index.html` → `1`.
- [ ] **Step 3: Commit** `feat(home): summarize the shared AI-agent method`

### Task 4: Verificación en el navegador

- [ ] **Step 1:** `npx --no-install astro build && npx --no-install astro preview`.
- [ ] **Step 2:** En cada una de las 4 fichas, a 1280 px y a 375 px: la sección se ve después de «Decisiones clave» y el índice lateral marca «04 / Cómo guié a los agentes» al pasar por ella. Hacer clic en cada enlace del índice y comprobar que lleva a su sección (Review Focus 4).
- [ ] **Step 3:** Ejecutar en la consola el conteo de textos de menos de 12 px del plan anterior. Esperado: `0`.
- [ ] **Step 4:** Leer la ficha de alquileres de principio a fin buscando cualquier frase que dé la web por terminada o probada (Review Focus 2).

---

## Fuera de este plan (opcional, para el CV)

En el CV, la línea «Desarrollados con agentes de IA. Mi rol…» puede llevar un ejemplo por proyecto tomado de la sección `evidence`. Por ejemplo, en facturación: «revisor independiente de solo lectura, CI que bloquea y mutación del 97,8 %». Así las dos piezas se respaldan entre sí.
