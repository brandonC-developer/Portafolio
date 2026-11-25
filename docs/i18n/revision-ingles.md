# Revisión del inglés — tabla ES ↔ EN

Generado con `node scripts/i18n/review-table.mjs`. Marca en la columna «Cambio» lo que quieras corregir (o escribe la versión buena); después se aplica, se reconstruye el sitio y se regenera el CV en inglés.

Textos que también hay que leer en el sitio (están en componentes, no en esta tabla): `src/components/sections/HowIWork.astro`, `ExperienceHighlight.astro`, `About.astro`, `src/components/pages/AboutPage.astro` (trayectoria, principios, tecnologías) y `src/components/projects/ArchitectureDiagram.astro` (diagramas). CV en inglés: `doc/CV-Brandon-Cardenas-Estrada-EN.pdf`.

## 1. Interfaz (diccionario)

| Clave | Español | English | Cambio |
|---|---|---|---|
| `lang.name` | Español | English | |
| `meta.defaultDescription` | Portafolio de arquitectura de software, sistemas offline-first y aplicaciones estáticas de alto rendimiento. | Software architecture portfolio: offline-first systems and fast static applications. | |
| `meta.ogImageAlt` | Brandon Cárdenas Estrada — Backend & Full-Stack | Brandon Cárdenas Estrada — Backend & Full-Stack | |
| `a11y.skip` | Saltar al contenido principal | Skip to main content | |
| `nav.home` | Inicio | Home | |
| `nav.projects` | Proyectos | Projects | |
| `nav.about` | Sobre mí | About | |
| `nav.main` | Principal | Main | |
| `nav.allProjects` | Todos los proyectos | All projects | |
| `header.project` | Proyecto {n} | Project {n} | |
| `cta.downloadCv` | Descargar CV | Download CV | |
| `cta.downloadCvPdf` | Descargar CV (PDF) | Download CV (PDF) | |
| `cta.contact` | Contactar | Contact | |
| `cta.viewProjects` | Ver proyectos | View projects | |
| `lang.switchAria` | Read in English | Leer en español | |
| `footer.external` | Enlaces externos | External links | |
| `footer.email` | Email | Email | |
| `footer.cv` | CV (PDF) | CV (PDF) | |
| `footer.available` | Disponible: {availability} | Available: {availability} | |
| `footer.portfolio` | Portafolio | Portfolio | |
| `footer.soundAria` | Alternar sonidos de la interfaz | Toggle interface sounds | |
| `footer.sound` | Sonido: | Sound: | |
| `hero.intro.before` | Desarrollador full-stack en | Full-stack developer at | |
| `hero.intro.with` | , con | , working with | |
| `hero.intro.stack` | Node.js, TypeScript, React y Next.js | Node.js, TypeScript, React and Next.js | |
| `hero.intro.after` | . Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado. | . I lead development with AI agents: I design the method and the research, review and verification agents, and I check every result. | |
| `cta.about` | Sobre mí | About me | |
| `hero.copied` | Email copiado | Email copied | |
| `hero.proofsTitle` | Pruebas verificables | Verifiable proof | |
| `hero.available` | Disponible | Available | |
| `hero.seeProof` | Ver prueba → | See proof → | |
| `hero.proof.apart` | pruebas automatizadas en la app de alquileres | automated tests in the rental app | |
| `hero.proof.invoicing` | decisiones de arquitectura documentadas en facturación | architecture decisions documented in the invoicing system | |
| `hero.proof.portfolio` | pruebas unitarias en el portafolio 3D | unit tests in the 3D portfolio | |
| `grid.label` | Proyectos con código // {range} | Projects with code // {range} | |
| `grid.title` | Proyectos seleccionados | Selected projects | |
| `grid.all` | Ver todos los proyectos | See all projects | |
| `research.label` | En investigación | In research | |
| `research.title` | Proyectos en fase de investigación | Projects in the research phase | |
| `research.see` | Ver investigación | See research | |
| `common.of` |  de {title} |  for {title} | |
| `exp.label` | Experiencia // Dic 2025 – Presente | Experience // Dec 2025 – Present | |
| `exp.more` | Ver trayectoria y formación completa | See full background and education | |
| `how.label` | Cómo trabajo | How I work | |
| `how.title` | Dirijo el desarrollo con agentes de IA | I lead development with AI agents | |
| `how.closing` | En mis proyectos el código lo escriben agentes de IA; cada ficha explica cómo los guié y qué está verificado. | In my projects the code is written by AI agents; each project page explains how I guided them and what is verified. | |
| `about.label` | Cómo trabajo | How I work | |
| `about.title` | Sobre mí y capacidades | About me and capabilities | |
| `about.p1.a` | Dirijo el desarrollo con | I lead development with | |
| `about.p1.agents` | agentes de IA | AI agents | |
| `about.p1.b` | : diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado con pruebas reales. Cada proyecto separa con transparencia qué está | : I design the method and the research, review and verification agents, and I check every result with real tests. Each project states openly what is | |
| `about.p1.verified` | verificado | verified | |
| `about.p1.c` | y qué sigue pendiente. | and what is still pending. | |
| `about.more` | Ver trayectoria | See background | |
| `about.specCaption` | Especificación técnica | Technical specification | |
| `about.page.title` | Sobre mí | About | |
| `about.page.description` | Brandon Cárdenas Estrada, Backend & Full-Stack Developer: trayectoria, forma de trabajo con agentes de IA, tecnologías y hoja de vida imprimible. | Brandon Cárdenas Estrada, Backend & Full-Stack Developer: background, how I work with AI agents, technologies and a printable résumé. | |
| `about.page.back` | ← Volver al índice | ← Back to home | |
| `about.page.print` | Hoja de vida | Résumé | |
| `about.page.eyebrow` | Sobre mí // Brandon Cárdenas Estrada | About // Brandon Cárdenas Estrada | |
| `about.page.h1` | Sobre mí | About me | |
| `about.page.intro` | Backend & Full-Stack Developer (Node.js, TypeScript) en tobipets.com. Dirijo el desarrollo con agentes de IA: diseño la metodología y los agentes de investigación, revisión y verificación, y compruebo cada resultado. Estudiante de Ingeniería Informática (UNED). | Backend & Full-Stack Developer (Node.js, TypeScript) at tobipets.com. I lead development with AI agents: I design the method and the research, review and verification agents, and I check every result. Computer Engineering student (UNED). | |
| `about.page.printBtn` | Imprimir / Guardar PDF | Print / Save as PDF | |
| `about.page.metaAria` | Metadatos del perfil | Profile details | |
| `about.page.timeline` | Trayectoria | Background | |
| `about.page.principles` | Principios de trabajo | Working principles | |
| `about.page.tech` | Tecnologías | Technologies | |
| `home.title` | Inicio | Home | |
| `home.description` | Portafolio de Brandon Cárdenas Estrada, Backend & Full-Stack Developer (Node.js, TypeScript). Proyectos desarrollados con agentes de IA y verificados con pruebas. | Portfolio of Brandon Cárdenas Estrada, Backend & Full-Stack Developer (Node.js, TypeScript). Projects built with AI agents and verified with tests. | |
| `projects.title` | Proyectos | Projects | |
| `projects.description` | Todos los proyectos de Brandon Cárdenas Estrada: qué hace cada uno, con qué tecnologías y qué está verificado. | All projects by Brandon Cárdenas Estrada: what each one does, which technologies it uses and what is verified. | |
| `projects.back` | ← Volver al índice | ← Back to home | |
| `projects.eyebrow` | Todos los proyectos | All projects | |
| `projects.intro` | Todos mis proyectos: con código funcionando y en investigación. | All my projects: with working code and in research. | |
| `projects.countsAria` | Resumen de proyectos por estado | Projects by status | |
| `projects.total` | Total: | Total: | |
| `projects.filtersAria` | Filtros de proyectos | Project filters | |
| `projects.statusLabel` | Estado: | Status: | |
| `projects.all` | Todos | All | |
| `projects.stackLabel` | Stack: | Stack: | |
| `projects.clear` | Limpiar filtros | Clear filters | |
| `projects.count` | Mostrando {visible} de {total} proyectos. | Showing {visible} of {total} projects. | |
| `projects.countEmpty` | Ningún proyecto coincide con los filtros activos. | No project matches the active filters. | |
| `projects.caption` | Lista de proyectos | Project list | |
| `projects.col.n` | N.º | No. | |
| `projects.col.project` | Proyecto | Project | |
| `projects.col.summary` | Resumen técnico | Technical summary | |
| `projects.col.tech` | Tecnologías | Technologies | |
| `projects.col.status` | Estado | Status | |
| `projects.col.action` | Acción | Action | |
| `projects.view` | Ver proyecto | View project | |
| `projects.empty` | No hay proyectos que coincidan con la combinación de filtros seleccionada. | No projects match the selected combination of filters. | |
| `projects.reset` | Restablecer filtros | Reset filters | |
| `status.En desarrollo` | En desarrollo | In development | |
| `status.Diseño aprobado` | Diseño aprobado | Design approved | |
| `status.Prototipo` | Prototipo | Prototype | |
| `status.En investigación` | En investigación | In research | |
| `project.sec.problem` | Problema | Problem | |
| `project.sec.solution` | Solución | Solution | |
| `project.sec.method` | Cómo guié a los agentes | How I guided the agents | |
| `project.sec.decisions` | Decisiones clave | Key decisions | |
| `project.sec.tests` | Pruebas | Testing | |
| `project.sec.status` | Estado | Status | |
| `project.sec.statusLong` | Estado y próximos pasos | Status and next steps | |
| `project.next` | Siguiente proyecto → ({title}) | Next project → ({title}) | |
| `project.categories` | Categorías: | Categories: | |
| `project.technologies` | Tecnologías: | Technologies: | |
| `project.galleryAria` | Galería y evidencia visual del proyecto | Project gallery and visual evidence | |
| `project.testsSub` | Verificado y pendiente | Verified and pending | |
| `project.verified` | Verificado | Verified | |
| `project.pending` | Pendiente / No probado | Pending / Not tested | |
| `card.view` | Ver proyecto | View project | |
| `card.tests` | Ver pruebas | See tests | |
| `summary.results` | Resultados del proyecto | Project results | |
| `summary.role` | Mi rol | My role | |
| `method.process` | Proceso | Process | |
| `method.agents` | Agentes, skills y reglas | Agents, skills and rules | |
| `method.rules` | Reglas que limitan a los agentes | Rules that constrain the agents | |
| `method.evidence` | Evidencia | Evidence | |
| `method.kind.agente` | Agente | Agent | |
| `method.kind.skill` | Skill | Skill | |
| `method.kind.regla` | Regla | Rule | |
| `media.full` | Ver en grande ↗ | View full size ↗ | |
| `media.newTab` |  (se abre en una pestaña nueva) |  (opens in a new tab) | |

## 2. Proyectos

### Facturación electrónica CR (`facturacion-electronica-cr`)

| Campo | Español | English | Cambio |
|---|---|---|---|
| title | Facturación electrónica CR | Costa Rica e-invoicing | |
| summary | Sistema de facturación electrónica para Hacienda (v4.4): genera el XML, lo valida contra los esquemas oficiales, lo firma digitalmente (XAdES-EPES) y lo envía con reintentos seguros, sin duplicar ni saltarse consecutivos. | Electronic invoicing system for Costa Rica's tax authority (Hacienda, v4.4): it builds the XML, validates it against the official schemas, signs it (XAdES-EPES) and sends it with safe retries, without duplicating or skipping sequence numbers. | |
| categories[1] | facturación | invoicing | |
| categories[2] | backend | backend | |
| categories[3] | normativa | compliance | |
| categories[4] | calidad | quality | |
| technologies[1] | Node 24 | Node 24 | |
| technologies[2] | TypeScript | TypeScript | |
| technologies[3] | PostgreSQL 18 | PostgreSQL 18 | |
| technologies[4] | Docker | Docker | |
| technologies[5] | Vitest | Vitest | |
| technologies[6] | Stryker | Stryker | |
| technologies[7] | dependency-cruiser | dependency-cruiser | |
| problem | Hacienda de Costa Rica exige comprobantes electrónicos con una estructura (v4.4), una firma y un protocolo de envío precisos. El proyecto construye un sistema propio de facturación para un solo emisor, como proyecto de portafolio. | Costa Rica's tax authority (Hacienda) requires electronic receipts with an exact structure (v4.4), signature and submission protocol. This project builds its own invoicing system for a single issuer, as a portfolio project. | |
| solution | Un monolito modular en Node y TypeScript que genera el XML de factura y de tiquete, lo firma con XAdES-EPES, lo envía con un cliente de Hacienda y lleva un consecutivo transaccional en PostgreSQL. Hay un archivo inmutable de documentos firmados y una cola con reintentos e idempotencia. | A modular monolith in Node and TypeScript that builds the invoice and receipt XML, signs it with XAdES-EPES, sends it through a Hacienda client and keeps a transactional sequence number in PostgreSQL. It has an immutable archive of signed documents and a queue with retries and idempotency. | |
| keyDecisions[1] | Monolito modular, con fronteras entre módulos verificables por herramienta. | Modular monolith, with module boundaries verifiable by a tool. | |
| keyDecisions[2] | Aritmética decimal para el dinero y consecutivo transaccional en la base de datos. | Decimal arithmetic for money and a transactional sequence number in the database. | |
| keyDecisions[3] | Firma en un módulo aislado, y cola con idempotencia para los envíos. | Signing in an isolated module, and an idempotent queue for submissions. | |
| keyDecisions[4] | Cada decisión queda en un registro de decisión de arquitectura (ADR); hay 29. | Every decision is recorded as an architecture decision record (ADR); there are 29. | |
| verification.tested[1] | Probado: el XML generado cumple los XSD oficiales (revisiones 2024 y 2026), según un validador XSD. | Tested: the generated XML conforms to the official XSD schemas (2024 and 2026 revisions), according to an XSD validator. | |
| verification.tested[2] | Probado en local: la firma la verifica un verificador independiente. Eso no es aceptación de Hacienda. | Tested locally: an independent verifier validates the signature. That is not acceptance by Hacienda. | |
| verification.tested[3] | Probado contra un simulador: el cliente se autentica, envía y consulta, pero el simulador lo escribimos nosotros y descansa en 14 supuestos documentados. | Tested against a simulator: the client authenticates, submits and queries, but we wrote the simulator ourselves and it rests on 14 documented assumptions. | |
| verification.notTested[1] | No probado: el proyecto nunca ha enviado un comprobante a Hacienda, ni al ambiente de pruebas ni a producción. Que Hacienda acepte la firma y los comprobantes no está demostrado. | Not tested: the project has never sent a receipt to Hacienda, neither to the test environment nor to production. Acceptance of the signature and receipts by Hacienda is not proven. | |
| statusAndNextSteps | En desarrollo. Hecho: dominio, XML de factura y tiquete, firma, cliente con simulador, consecutivo transaccional, archivo inmutable, cola y consulta del estado. El primer envío real está bloqueado: Hacienda entrega credenciales de pruebas solo con inscripción en el Registro Único Tributario (RUT), que aún no existe. | In development. Done: domain, invoice and receipt XML, signing, client with simulator, transactional sequence number, immutable archive, queue and status queries. The first real submission is blocked: Hacienda only issues test credentials after registration in the national taxpayer registry (RUT), which does not exist yet. | |
| disclaimer | Nada de esto es asesoría legal o tributaria. | None of this is legal or tax advice. | |
| metrics[1].label | NORMATIVA | STANDARD | |
| metrics[1].value | Hacienda v4.4 | Hacienda v4.4 | |
| metrics[2].label | FIRMA | SIGNATURE | |
| metrics[2].value | XAdES-EPES | XAdES-EPES | |
| metrics[3].label | DECISIONES | DECISIONS | |
| metrics[3].value | 29 ADR documentados | 29 ADRs documented | |
| metrics[4].label | DATOS | DATA | |
| metrics[4].value | PostgreSQL 18 | PostgreSQL 18 | |
| methodology.approach | Desarrollo guiado por especificación con revisión independiente: requisitos y ADR primero, un plan dividido en tareas pequeñas que ejecutan agentes con pruebas primero (TDD) y un revisor distinto que decide si cada tarea está terminada. | Spec-driven development with independent review: requirements and ADRs first, a plan split into small tasks that agents execute tests-first (TDD), and a separate reviewer that decides whether each task is done. | |
| methodology.myRole | Definí los requisitos y las reglas de los agentes, decidí cada ADR con la evidencia que me presentaron y solo acepté tareas con commit y CI en verde. | I defined the requirements and the agents' rules, decided every ADR based on the evidence they presented, and only accepted tasks with a commit and green CI. | |
| methodology.steps[1].name | Investigar con fuentes | Research with sources | |
| methodology.steps[1].detail | un agente investiga en cuatro niveles (normativa de Hacienda, documentación oficial, expertos y proyectos abiertos) y marca si leyó cada fuente. | an agent researches four levels of sources (Hacienda's regulations, official documentation, experts and open-source projects) and records whether it actually read each one. | |
| methodology.steps[2].name | Decidir | Decide | |
| methodology.steps[2].detail | cada decisión queda en un ADR (29 en total) que yo apruebo. | every decision becomes an ADR (29 in total) that I approve. | |
| methodology.steps[3].name | Planificar | Plan | |
| methodology.steps[3].detail | un plan de implementación por tareas, con archivos, interfaces y pruebas definidos. | an implementation plan split into tasks, with files, interfaces and tests defined. | |
| methodology.steps[4].name | Implementar | Build | |
| methodology.steps[4].detail | los agentes ejecutan tarea por tarea, con la prueba escrita antes del código. | the agents execute task by task, with the test written before the code. | |
| methodology.steps[5].name | Verificar | Verify | |
| methodology.steps[5].detail | un agente revisor de solo lectura ejecuta la CI y da un veredicto (LISTA, CON OBSERVACIONES o NO LISTA) antes del commit. | a read-only reviewer agent runs CI and gives a verdict (READY, READY WITH NOTES or NOT READY) before the commit. | |
| methodology.agents[1].name | investigador-con-fuentes | investigador-con-fuentes | |
| methodology.agents[1].role | Investiga y entrega opciones con fuentes leídas; no puede editar archivos. | Researches and returns options with sources it has read; it cannot edit files. | |
| methodology.agents[2].name | revisor-de-tarea | revisor-de-tarea | |
| methodology.agents[2].role | Revisa de forma independiente si una tarea está terminada; solo lectura. | Independently reviews whether a task is done; read-only. | |
| methodology.agents[3].name | gestor-roadmap | gestor-roadmap | |
| methodology.agents[3].role | Actualiza el avance; una tarea pasa a «Hecha» solo con commit y CI. | Updates progress; a task becomes "Done" only with a commit and CI. | |
| methodology.agents[4].name | recomendar-con-fuentes | recomendar-con-fuentes | |
| methodology.agents[4].role | Obliga a fundamentar cada recomendación y a decidir una por una conmigo. | Requires every recommendation to be backed by sources and decided with me one at a time. | |
| methodology.guardrails[1] | Ningún agente da consejo legal ni tributario: señala qué consultar a Hacienda o a un contador. | No agent gives legal or tax advice: it points out what to ask Hacienda or an accountant. | |
| methodology.guardrails[2] | Prohibido inventar URLs, cifras o autores; se separa el hecho del supuesto. | Inventing URLs, figures or authors is forbidden; facts are kept apart from assumptions. | |
| methodology.guardrails[3] | Solo datos sintéticos: la CI falla si aparece una cédula real. | Synthetic data only: CI fails if a real national ID number appears. | |
| methodology.guardrails[4] | Un agente no puede contradecir un ADR: si choca con el plan, me lo señala. | An agent cannot contradict an ADR: if it conflicts with the plan, it flags it to me. | |
| methodology.evidence[1] | CI que bloquea: tipos, lint, fronteras de módulos (dependency-cruiser), datos sintéticos y cobertura mínima del 90 % en el dominio. | Blocking CI: types, lint, module boundaries (dependency-cruiser), synthetic data and a 90% minimum coverage on the domain. | |
| methodology.evidence[2] | Pruebas de mutación (Stryker): 97,8 % en el módulo XML. | Mutation testing (Stryker): 97.8% on the XML module. | |
| methodology.evidence[3] | Corpus dorado de XML validado contra los XSD oficiales. | Golden XML corpus validated against the official XSD schemas. | |
| methodology.evidence[4] | 29 ADR con estado, fecha y quién decidió. | 29 ADRs, each with status, date and who decided. | |
| cover.alt | Grafo de dependencias entre los nueve módulos del sistema de facturación, generado con dependency-cruiser: cola usa persistencia, hacienda, xml y dominio; archivo usa persistencia; entradas usa config; firma, hacienda, persistencia y xml dependen de dominio; cero violaciones de frontera. | Dependency graph of the nine modules of the invoicing system, generated with dependency-cruiser: cola uses persistencia, hacienda, xml and dominio; archivo uses persistencia; entradas uses config; firma, hacienda, persistencia and xml depend on dominio; zero boundary violations. | |
| cover.caption | Generado del código actual con dependency-cruiser el 25 de noviembre de 2026. | Generated from the current code with dependency-cruiser on November 25, 2026. | |
| gallery[1].alt | Grafo de dependencias entre los nueve módulos del sistema de facturación, generado con dependency-cruiser: cola usa persistencia, hacienda, xml y dominio; archivo usa persistencia; entradas usa config; firma, hacienda, persistencia y xml dependen de dominio; cero violaciones de frontera. | Dependency graph of the nine modules of the invoicing system, generated with dependency-cruiser: cola uses persistencia, hacienda, xml and dominio; archivo uses persistencia; entradas uses config; firma, hacienda, persistencia and xml depend on dominio; zero boundary violations. | |
| gallery[1].caption | Generado del código actual con dependency-cruiser el 25 de noviembre de 2026. | Generated from the current code with dependency-cruiser on November 25, 2026. | |

### Sistema de gestión de alquileres (`app-apart`)

| Campo | Español | English | Cambio |
|---|---|---|---|
| title | Sistema de gestión de alquileres | Rental management system | |
| summary | Gestión de alquileres en dos partes: una app Android que funciona sin Internet (hecha, 171 pruebas automatizadas) y una versión web en Django y PostgreSQL, que es la siguiente fase. | Rental management in two parts: an Android app that works offline (done, 171 automated tests) and a web version in Django and PostgreSQL, which is the next phase. | |
| categories[1] | alquileres | rentals | |
| categories[2] | móvil | mobile | |
| categories[3] | android | android | |
| categories[4] | sin conexión | offline | |
| categories[5] | web | web | |
| technologies[1] | Kotlin | Kotlin | |
| technologies[2] | Jetpack Compose | Jetpack Compose | |
| technologies[3] | Cloudflare Workers | Cloudflare Workers | |
| technologies[4] | Django | Django | |
| technologies[5] | PostgreSQL | PostgreSQL | |
| problem | Un arrendador necesita llevar el control de propiedades, inquilinos y cobros de alquiler con recordatorios puntuales sin depender de Internet ni exponer datos sensibles en la nube. | A landlord needs to keep track of properties, tenants and rent collection with timely reminders, without depending on the Internet or exposing sensitive data in the cloud. | |
| solution | Parte 1, app Android (hecha): app nativa con una base de datos local (Room/SQLite) que calcula los cobros de cada mes y avisa 3, 2, 1 y 0 días antes de cada pago. Incluye resumen semanal, calendario, contacto directo por WhatsApp o llamada y respaldo en JSON. Un asistente de voz opcional en español permite hacer consultas hablando; cualquier cambio que proponga requiere confirmación en pantalla. Parte 2, versión web (en desarrollo): Django y PostgreSQL, con una restricción de exclusión que impide contratos solapados desde la base de datos, roles que impiden borrar el historial y un chat de texto y voz para gestionar usuarios y recordatorios. | Part 1, Android app (done): a native app with a local database (Room/SQLite) that calculates each month's payments and sends reminders 3, 2, 1 and 0 days before each one. It includes a weekly summary, a calendar, direct contact via WhatsApp or phone call, and a JSON backup. An optional Spanish voice assistant answers spoken questions; any change it proposes needs on-screen confirmation. Part 2, web version (in development): Django and PostgreSQL, with an exclusion constraint that prevents overlapping leases at the database level, roles that prevent deleting the history, and a text and voice chat to manage users and reminders. | |
| keyDecisions[1] | Android nativo en Kotlin (Android 13+), con Jetpack Compose y Material 3. | Native Android in Kotlin (Android 13+), with Jetpack Compose and Material 3. | |
| keyDecisions[2] | Todos los datos viven solo en el teléfono: la copia automática de Android está desactivada y el respaldo es un archivo JSON versionado que controla el usuario. | All data lives only on the phone: Android's automatic backup is disabled and the backup is a versioned JSON file controlled by the user. | |
| keyDecisions[3] | Recordatorios con alarmas exactas que se reprograman solas tras reiniciar el teléfono o cambiar permisos. | Reminders use exact alarms that reschedule themselves after a reboot or a permission change. | |
| keyDecisions[4] | El asistente de voz pasa por un proxy propio en Cloudflare Workers, así la clave de la API de IA nunca viaja dentro de la app. | The voice assistant goes through our own proxy on Cloudflare Workers, so the AI API key never ships inside the app. | |
| keyDecisions[5] | La versión web (en desarrollo) está diseñada para delegar las reglas críticas en PostgreSQL (restricción de exclusión y roles), para que ningún error de la aplicación las pueda saltar. | The web version (in development) is designed to delegate critical rules to PostgreSQL (exclusion constraint and roles), so no application bug can bypass them. | |
| keyDecisions[6] | Metodología de trabajo con agentes documentada en 6 fases. | Agent-driven working method documented in 6 phases. | |
| verification.tested[1] | Probado en un teléfono real (Android 13): los recordatorios se reprograman solos tras reiniciar, en modo avión y con el ahorro de batería más agresivo del sistema; el respaldo en JSON funciona. | Tested on a real phone (Android 13): reminders reschedule themselves after a reboot, in airplane mode and with the system's most aggressive battery saver; the JSON backup works. | |
| verification.tested[2] | 171 pruebas automatizadas pasando (22 nov 2026): 106 unitarias y 65 ejecutadas en el teléfono, con 0 errores de análisis estático (Lint). Otras 4 se omiten a propósito; 2 de ellas requieren una clave de API. | 171 automated tests passing (Nov 22, 2026): 106 unit tests and 65 run on the phone, with 0 static-analysis (Lint) errors. Another 4 are skipped on purpose; 2 of them need an API key. | |
| verification.tested[3] | Proxy de voz verificado en producción: rechaza peticiones no autorizadas o demasiado grandes y responde a las válidas con Gemini 3.1 Flash-Lite. La versión firmada de la app se auditó: pide solo 5 permisos y no contiene ninguna clave. | Voice proxy verified in production: it rejects unauthorized or oversized requests and answers valid ones with Gemini 3.1 Flash-Lite. The signed build was audited: it asks for only 5 permissions and contains no keys. | |
| verification.notTested[1] | Pendiente: la revisión final de calidad antes de instalar la versión firmada en el teléfono del dueño, y seis casos de prueba manuales del asistente de voz y de cambios recientes. | Pending: the final quality review before installing the signed build on the owner's phone, and six manual test cases for the voice assistant and recent changes. | |
| verification.notTested[2] | Versión web: en desarrollo; todavía no tiene pruebas automatizadas publicadas en este portafolio. | Web version: in development; it has no automated tests published in this portfolio yet. | |
| statusAndNextSteps | App Android: funciones principales y asistente de voz terminados y verificados; falta la revisión final antes de instalar la versión firmada. Versión web (Django y PostgreSQL): en desarrollo, siguiendo la metodología de 6 fases. | Android app: core features and voice assistant done and verified; the final review before installing the signed build is pending. Web version (Django and PostgreSQL): in development, following the 6-phase method. | |
| metrics[1].label | PRUEBAS | TESTS | |
| metrics[1].value | 171 automatizadas | 171 automated | |
| metrics[2].label | CONEXIÓN | CONNECTIVITY | |
| metrics[2].value | Funciona sin Internet | Works offline | |
| metrics[3].label | AVISOS | REMINDERS | |
| metrics[3].value | 3, 2, 1 y 0 días antes | 3, 2, 1 and 0 days before | |
| metrics[4].label | PARTES | PARTS | |
| metrics[4].value | Android + web | Android + web | |
| methodology.approach | Metodología de seis fases basada en estándares (requisitos ISO/IEC/IEEE 29148, arquitectura 42010, pruebas 29119), aplicada como versiones revisables y no como cascada. Los agentes trabajan con una jerarquía de fuentes y no pueden aprobar nada. | A six-phase, standards-based method (requirements ISO/IEC/IEEE 29148, architecture 42010, testing 29119), applied as reviewable versions rather than a waterfall. The agents work with a hierarchy of sources and cannot approve anything. | |
| methodology.myRole | Diseñé las seis fases y comprobé con fuentes si la secuencia era correcta. Respondí los requisitos, autoricé cada entrega (en la web, solo E0 a E2 por ahora) y validé la app en un teléfono real. | I designed the six phases and checked with sources whether the sequence was sound. I answered the requirements questions, authorized each delivery (on the web, only E0 to E2 so far) and validated the app on a real phone. | |
| methodology.steps[1].name | Requisitos (ERS v1.16) | Requirements (SRS v1.16) | |
| methodology.steps[1].detail | cada requisito lleva un ID (RF, RN, RNF, CA) y su origen: pregunta, respuesta y decisión. | each requirement has an ID (RF, RN, RNF, CA) and its origin: question, answer and decision. | |
| methodology.steps[2].name | Arquitectura (DAS v0.15) y diseño técnico | Architecture (SAD v0.15) and technical design | |
| methodology.steps[2].detail | con ADR y las reglas críticas llevadas a PostgreSQL. | with ADRs and the critical rules moved into PostgreSQL. | |
| methodology.steps[3].name | Estrategia de pruebas | Test strategy | |
| methodology.steps[3].detail | a partir de los criterios de aceptación, antes de implementar. | derived from the acceptance criteria, before implementation. | |
| methodology.steps[4].name | Implementación por entregas autorizadas | Implementation in authorized deliveries | |
| methodology.steps[4].detail | la app Android está terminada; la web, con las entregas E0 a E2, sigue en desarrollo. | the Android app is done; the web version, with deliveries E0 to E2, is still in development. | |
| methodology.steps[5].name | Control de cambios | Change control | |
| methodology.steps[5].detail | cada actualización tiene su CAMBIOS.md con motivo, evidencia y aprobación (151 registradas). | every update has its CAMBIOS.md with reason, evidence and approval (151 recorded). | |
| methodology.agents[1].name | AGENTS.md (app Android) y CLAUDE.md (web) | AGENTS.md (Android app) and CLAUDE.md (web) | |
| methodology.agents[1].role | Las reglas para cualquier agente, con jerarquía de autoridad: instrucción del dueño, luego documentos aprobados, luego borradores. | The rules for any agent, with a hierarchy of authority: the owner's instruction, then approved documents, then drafts. | |
| methodology.agents[2].name | recomendacion-buenas-practicas | recomendacion-buenas-practicas | |
| methodology.agents[2].role | Recomendaciones con fuentes validadas, haciendo las preguntas una por una. | Recommendations backed by validated sources, asking the questions one at a time. | |
| methodology.agents[3].name | tech-fit-assessment | tech-fit-assessment | |
| methodology.agents[3].role | Evalúa si una tecnología encaja (costo, licencia, peso, batería, pruebas) antes de adoptarla. | Assesses whether a technology fits (cost, license, size, battery, tests) before adopting it. | |
| methodology.agents[4].name | actualizar-roadmap | actualizar-roadmap | |
| methodology.agents[4].role | Mantiene el avance sincronizado con la evidencia. | Keeps progress in sync with the evidence. | |
| methodology.guardrails[1] | Web: ningún documento se da por aprobado sin responsable, fecha y aceptación formal. | Web: no document counts as approved without an owner, a date and formal acceptance. | |
| methodology.guardrails[2] | Android: cada afirmación se etiqueta como hecho verificado, recomendación, decisión aprobada, decisión pendiente, supuesto o desconocido. | Android: every statement is labeled as verified fact, recommendation, approved decision, pending decision, assumption or unknown. | |
| methodology.guardrails[3] | Android: si una instrucción contradice un documento aprobado, el agente lo dice y propone un cambio formal (CHG o ADR). | Android: if an instruction contradicts an approved document, the agent says so and proposes a formal change (CHG or ADR). | |
| methodology.guardrails[4] | Web: no se edita una versión ya reemplazada; se crea una versión nueva. | Web: a superseded version is never edited; a new version is created. | |
| methodology.evidence[1] | App Android: 171 pruebas automatizadas y prueba en teléfono real tras reiniciar, en modo avión y con ahorro de batería. | Android app: 171 automated tests and real-phone testing after a reboot, in airplane mode and with battery saver. | |
| methodology.evidence[2] | Proxy de voz y versión firmada auditados: 5 permisos y ninguna clave dentro de la app. | Voice proxy and signed build audited: 5 permissions and no keys inside the app. | |
| methodology.evidence[3] | Web: script verificar_coherencia que comprueba los IDs y enlaces entre documentos. | Web: a verificar_coherencia script checks IDs and links across documents. | |
| cover.alt | Pantalla Semana de la app Android en modo avión: cobros del 23 al 29 de noviembre, Apartamento 1 por 225 000 colones el miércoles 25, Apartamento 2 por 210 000 colones el viernes 27 y un total de 435 000 colones. | Week screen of the Android app in airplane mode: payments from November 23 to 29, Apartment 1 for 225,000 colones on Wednesday the 25th, Apartment 2 for 210,000 colones on Friday the 27th, and a total of 435,000 colones. | |
| cover.caption | Cobros de la semana, sin Internet (modo avión). Datos de ejemplo. | This week's payments, offline (airplane mode). Sample data. | |
| gallery[1].alt | Pantalla Semana de la app Android en modo avión: cobros del 23 al 29 de noviembre, Apartamento 1 por 225 000 colones el miércoles 25, Apartamento 2 por 210 000 colones el viernes 27 y un total de 435 000 colones. | Week screen of the Android app in airplane mode: payments from November 23 to 29, Apartment 1 for 225,000 colones on Wednesday the 25th, Apartment 2 for 210,000 colones on Friday the 27th, and a total of 435,000 colones. | |
| gallery[1].caption | Cobros de la semana, sin Internet (modo avión). Datos de ejemplo. | This week's payments, offline (airplane mode). Sample data. | |
| gallery[2].alt | Pantalla Calendario de la app Android: noviembre de 2026 con los días de cobro 25, 27 y 30 marcados y el detalle del cobro del día seleccionado. | Calendar screen of the Android app: November 2026 with payment days 25, 27 and 30 highlighted and the details of the selected day's payment. | |
| gallery[2].caption | Calendario con los días de cobro marcados. Datos de ejemplo. | Calendar with payment days highlighted. Sample data. | |

### App Scan (`app-scan`)

| Campo | Español | English | Cambio |
|---|---|---|---|
| title | App Scan | App Scan | |
| summary | Escáner de documentos para Android: recorte, corrección de perspectiva, OCR local y exportación a DOCX, PDF y Markdown. | Document scanner for Android: cropping, perspective correction, on-device OCR and export to DOCX, PDF and Markdown. | |
| categories[1] | escáner | scanner | |
| categories[2] | móvil | mobile | |
| categories[3] | android | android | |
| categories[4] | ocr | ocr | |
| technologies[1] | Kotlin | Kotlin | |
| technologies[2] | Android | Android | |
| technologies[3] | Tesseract | Tesseract | |
| problem | Convertir la foto de un documento en un escaneo limpio y en un archivo editable (DOCX, PDF o Markdown), sin enviar el documento a ningún servidor. | Turn a photo of a document into a clean scan and an editable file (DOCX, PDF or Markdown), without sending the document to any server. | |
| solution | Una app Android nativa que captura con la cámara, recorta y corrige la perspectiva con OpenCV, aplana la página con UVDoc y reconoce el texto en el propio teléfono con Tesseract. El APK de entrega pide solo el permiso de cámara y no pide Internet. | A native Android app that captures with the camera, crops and corrects perspective with OpenCV, flattens the page with UVDoc and recognizes the text on the phone itself with Tesseract. The release APK only asks for the camera permission and does not request Internet access. | |
| keyDecisions[1] | Solo Android, en Kotlin nativo; OCR local y gratuito. | Android only, in native Kotlin; free, on-device OCR. | |
| keyDecisions[2] | Arquitectura por capas con puertos y adaptadores, para cambiar de motor OCR sin tocar el resto. | Layered architecture with ports and adapters, so the OCR engine can be swapped without touching the rest. | |
| keyDecisions[3] | DOCX y PDF generados con código propio, sin librerías externas, en el orden de prioridad que pidió el usuario (DOCX, PDF y Markdown opcional). | DOCX and PDF produced by our own code, without external libraries, in the priority order the user asked for (DOCX, PDF and optional Markdown). | |
| keyDecisions[4] | Se propone que el usuario ajuste la región de texto, porque en las primeras pruebas (emulador, 5 fotos) el error de carácter fue de 11 a 26 % en páginas inclinadas. | Users are asked to adjust the text region, because in the first tests (emulator, 5 photos) the character error rate was 11% to 26% on tilted pages. | |
| verification.tested[1] | Medido en un único teléfono Android 13, en una sola ejecución, con 25 fotos de prueba y la región de texto detectada automáticamente: 6,4 s por página de media (máximo 9,1 s) y un error de carácter (CER) medio de 13,0 %; 13 de las 25 fotos quedaron en 5 % o menos. | Measured on a single Android 13 phone, in a single run, with 25 test photos and the text region detected automatically: 6.4 s per page on average (9.1 s at most) and a 13.0% mean character error rate (CER); 13 of the 25 photos came in at 5% or less. | |
| verification.tested[2] | Fotos nuevas del 9 de noviembre de 2026 (tomadas con la cámara del sistema, de un solo libro, con textos de referencia transcritos por un agente de IA): error de 0,24 % a 1,62 % en 4 fotos de una página densa, y 5,27 % en una foto de un segundo lote. | New photos from November 9, 2026 (taken with the system camera, from a single book, with reference texts transcribed by an AI agent): 0.24% to 1.62% error on 4 photos of a dense page, and 5.27% on one photo from a second batch. | |
| verification.tested[3] | Correcciones del 9 nov 2026: se mejoró la detección de la rotación de la página (una foto problemática bajó de 85 % a 4,4 % de error), se eliminó un ajuste que recortaba texto en las esquinas y la cobertura medida desde el teléfono llegó al 62 % (era 13 % en pruebas locales). | Fixes from Nov 9, 2026: page-rotation detection improved (one problem photo dropped from 85% to 4.4% error), a step that cut text at the corners was removed, and coverage measured on the phone reached 62% (it was 13% in local tests). | |
| verification.notTested[1] | No medido: el error con la región ajustada por el usuario en el flujo completo y el funcionamiento en modo avión. Tampoco se probó en otros dispositivos. | Not measured: the error rate with the user-adjusted region in the full flow, and behavior in airplane mode. It was not tested on other devices either. | |
| verification.notes[1] | La elección de tecnologías está documentada (ADR-0001) y pendiente de aprobación formal. | The technology choice is documented (ADR-0001) and awaits formal approval. | |
| statusAndNextSteps | Prototipo construido y probado en parte (las cuatro primeras etapas del plan). Siguen pendientes la validación con fotos nuevas tomadas con la app, el cierre de requisitos y la aprobación formal. | Prototype built and partly tested (the first four stages of the plan). Still pending: validation with new photos taken in the app, closing the requirements and formal approval. | |
| metrics[1].label | OCR | OCR | |
| metrics[1].value | 100 % en el teléfono | 100% on the phone | |
| metrics[2].label | PERMISOS | PERMISSIONS | |
| metrics[2].value | Solo cámara | Camera only | |
| metrics[3].label | VELOCIDAD | SPEED | |
| metrics[3].value | 6,4 s / página | 6.4 s / page | |
| metrics[4].label | EXPORTA | EXPORTS | |
| metrics[4].value | DOCX · PDF · MD | DOCX · PDF · MD | |
| methodology.approach | Gobernanza ligera para agentes: requisitos y ADR que solo el dueño puede aprobar (hoy todos siguen propuestos), tecnologías evaluadas antes de construir y la regla de no afirmar que algo funciona sin mostrar la evidencia. | Lightweight governance for agents: requirements and ADRs that only the owner can approve (all still proposed today), technologies assessed before building, and the rule of never claiming something works without showing the evidence. | |
| methodology.myRole | Fijé las prioridades (DOCX, luego PDF y Markdown opcional), elegí Android nativo en Kotlin y descarté Flutter, y medí en mi teléfono el tiempo por página (unos 6 s). Las referencias del error de OCR las transcribió un agente y aún no las he revisado. | I set the priorities (DOCX, then PDF and optional Markdown), chose native Android in Kotlin over Flutter, and measured the time per page on my phone (about 6 s). The OCR error references were transcribed by an agent and I have not reviewed them yet. | |
| methodology.steps[1].name | Requisitos y ADR con estado | Requirements and ADRs with status | |
| methodology.steps[1].detail | solo cuenta como aprobado lo que figura en APROBACIONES.md, que edito solo yo; hoy todo sigue propuesto. | only what appears in APROBACIONES.md counts as approved, and only I edit it; everything is still proposed today. | |
| methodology.steps[2].name | Evaluar tecnologías | Assess technologies | |
| methodology.steps[2].detail | Tesseract frente a PaddleOCR se evaluó con tech-fit-assessment (precio, licencia, peso, batería y plan de pruebas); OpenCV y UVDoc se adoptaron midiendo el prototipo completo. | Tesseract versus PaddleOCR was assessed with tech-fit-assessment (price, license, size, battery and test plan); OpenCV and UVDoc were adopted by measuring the full prototype. | |
| methodology.steps[3].name | Construir por hitos | Build by milestones | |
| methodology.steps[3].detail | de M1 a M4, con arquitectura de puertos y adaptadores. | from M1 to M4, with a ports-and-adapters architecture. | |
| methodology.steps[4].name | Medir | Measure | |
| methodology.steps[4].detail | error de carácter (CER) y tiempo por página en un teléfono real, con resultados publicados aunque no sean buenos. | character error rate (CER) and time per page on a real phone, with results published even when they are not good. | |
| methodology.agents[1].name | AGENTS.md | AGENTS.md | |
| methodology.agents[1].role | Jerarquía de fuentes; si dos fuentes chocan, el agente no elige y me pide resolver. | Hierarchy of sources; if two sources conflict, the agent does not choose and asks me to decide. | |
| methodology.agents[2].name | tech-fit-assessment | tech-fit-assessment | |
| methodology.agents[2].role | La ficha de decisión de cada tecnología. | The decision sheet for each technology. | |
| methodology.guardrails[1] | Prohibido elegir una tecnología no aprobada o contradecir un ADR aprobado. | Choosing an unapproved technology or contradicting an approved ADR is forbidden. | |
| methodology.guardrails[2] | Verificar antes de afirmar: compilar y pasar las pruebas, y mostrar la evidencia. | Verify before claiming: build, pass the tests and show the evidence. | |
| methodology.guardrails[3] | Los cambios de documentación se presentan como diff revisable, nunca como aprobados. | Documentation changes are presented as a reviewable diff, never as approved. | |
| methodology.evidence[1] | 25 fotos medidas en un teléfono: 6,4 s por página y CER medio del 13,0 %, con referencias transcritas por un agente y aún sin revisar. | 25 photos measured on a phone: 6.4 s per page and a 13.0% mean CER, with references transcribed by an agent and not yet reviewed. | |
| methodology.evidence[2] | Cobertura de pruebas: 13 % al inicio del plan de calidad; 62 % medida desde el teléfono con 3 pruebas instrumentadas. | Test coverage: 13% at the start of the quality plan; 62% measured on the phone with 3 instrumented tests. | |
| methodology.evidence[3] | El APK pide solo permiso de cámara. | The APK only asks for the camera permission. | |
| cover.alt | Foto de una hoja impresa, un acta de reunión de ejemplo, sobre un escritorio de madera: la hoja está inclinada, vista en perspectiva y con el papel algo curvado. | Photo of a printed sheet, a sample meeting minutes document, on a wooden desk: the sheet is tilted, seen in perspective and the paper is slightly curved. | |
| cover.caption | Antes: la foto tal como llega a la app. | Before: the photo as it reaches the app. | |
| coverAfter.alt | La misma acta después de procesarla en la app: página recortada, enderezada y aplanada, con el título, los acuerdos y la tabla de seguimiento legibles. | The same minutes after processing in the app: page cropped, straightened and flattened, with the title, the agreements and the follow-up table readable. | |
| coverAfter.caption | Después: página recortada, enderezada y aplanada en el teléfono. | After: page cropped, straightened and flattened on the phone. | |
| gallery[1].alt | Foto de una hoja impresa, un acta de reunión de ejemplo, sobre un escritorio de madera: la hoja está inclinada, vista en perspectiva y con el papel algo curvado. | Photo of a printed sheet, a sample meeting minutes document, on a wooden desk: the sheet is tilted, seen in perspective and the paper is slightly curved. | |
| gallery[1].caption | Antes: la foto tal como llega a la app. | Before: the photo as it reaches the app. | |
| gallery[2].alt | La misma acta después de procesarla en la app: página recortada, enderezada y aplanada, con el título, los acuerdos y la tabla de seguimiento legibles. | The same minutes after processing in the app: page cropped, straightened and flattened, with the title, the agreements and the follow-up table readable. | |
| gallery[2].caption | Después: página recortada, enderezada y aplanada en el teléfono. | After: page cropped, straightened and flattened on the phone. | |
| clipCaption | De la foto al texto: elegir la foto, ajustar las esquinas, aplanar la página y reconocer el texto, todo en el teléfono y sin conexión. | From photo to text: pick the photo, adjust the corners, flatten the page and recognize the text, all on the phone and offline. | |

### Portafolio bilingüe ilustrado en 3D (`portafolio-3d`)

| Campo | Español | English | Cambio |
|---|---|---|---|
| title | Portafolio bilingüe ilustrado en 3D | Bilingual portfolio illustrated in 3D | |
| summary | Portafolio estático en español e inglés cuya portada es una estación de trabajo modelada en Blender, con objetos que llevan a cada sección. Hecho con Astro 7 y protegido por 9 puertas de calidad. | A static portfolio in Spanish and English whose home page is a workstation modeled in Blender, with objects that lead to each section. Built with Astro 7 and protected by 9 quality gates. | |
| categories[1] | web | web | |
| categories[2] | 3d | 3d | |
| categories[3] | bilingüe | bilingual | |
| categories[4] | calidad | quality | |
| technologies[1] | Astro 7 | Astro 7 | |
| technologies[2] | TypeScript | TypeScript | |
| technologies[3] | Blender | Blender | |
| technologies[4] | React | React | |
| technologies[5] | Three.js | Three.js | |
| technologies[6] | Vitest | Vitest | |
| technologies[7] | Playwright | Playwright | |
| problem | Un portafolio común no se distingue, y uno muy visual suele ser lento, poco accesible o difícil de mantener. Hacía falta una portada memorable que siguiera siendo rápida, accesible y bilingüe. | An ordinary portfolio does not stand out, and a very visual one tends to be slow, hard to access or hard to maintain. It needed a memorable home page that stayed fast, accessible and bilingual. | |
| solution | Un sitio estático en Astro 7 con rutas en español e inglés y contenido tipado. La portada es una estación modelada en Blender con objetos interactivos que llevan a cada sección. Un Service Worker guarda los recursos en caché, y la integración continua bloquea el despliegue si falla una de sus puertas de calidad (la de Lighthouse para la escena 3D se ejecuta en local). | A static site in Astro 7 with Spanish and English routes and typed content. The home page is a workstation modeled in Blender with interactive objects that lead to each section. A Service Worker caches the assets, and continuous integration blocks deployment if one of its quality gates fails (the Lighthouse gate for the 3D scene runs locally). | |
| keyDecisions[1] | La URL es la fuente de verdad del estado de la página (ADR-0003). | The URL is the source of truth for page state (ADR-0003). | |
| keyDecisions[2] | Contenido tipado con aprobación explícita: el despliegue falla si queda un texto sin aprobar (ADR-0005). | Typed content with explicit approval: deployment fails if any text is left unapproved (ADR-0005). | |
| keyDecisions[3] | Recursos 3D con presupuestos de peso estrictos y caché local (ADR-0006, con presupuestos de escritorio actualizados en ADR-0009). | 3D assets with strict size budgets and local caching (ADR-0006, with desktop budgets updated in ADR-0009). | |
| keyDecisions[4] | La estación solo se muestra desde 1024 px; por debajo, el contenido se presenta simple (ADR-0008). | The workstation only shows from 1024 px up; below that, the content is presented simply (ADR-0008). | |
| verification.tested[1] | Ejecutado el 25 de noviembre de 2026: astro check sin errores ni avisos en 227 archivos. | Run on November 25, 2026: astro check with no errors or warnings across 227 files. | |
| verification.tested[2] | Ejecutado el 25 de noviembre de 2026: 538 pruebas unitarias en 49 archivos pasando, con 99,57 % de líneas cubiertas en la lógica (src/lib y src/i18n, el alcance que mide el proyecto). | Run on November 25, 2026: 538 unit tests in 49 files passing, with 99.57% line coverage on the logic (src/lib and src/i18n, the scope the project measures). | |
| verification.notTested[1] | No ejecutado para esta ficha: las pruebas de extremo a extremo con Playwright, la auditoría de accesibilidad con axe y Lighthouse. | Not run for this page: Playwright end-to-end tests, the axe accessibility audit and Lighthouse. | |
| verification.notTested[2] | La escena 3D en tiempo real (etapa 2 del roadmap) está en desarrollo y falta medirla en dispositivos reales. | The real-time 3D scene (stage 2 of the roadmap) is in development and still needs measuring on real devices. | |
| verification.notTested[3] | El texto del sitio aún espera la aprobación final antes de la primera publicación. | The site's text still awaits final approval before the first release. | |
| statusAndNextSteps | Etapa 1 implementada (archivo estático bilingüe con portada interactiva, Service Worker e integración continua); falta su última tarea según el roadmap: la revisión final del texto y la primera publicación. La etapa 2 lleva la estación a 3D en tiempo real en el navegador. | Stage 1 implemented (bilingual static archive with an interactive home page, Service Worker and continuous integration); its last roadmap task is still pending: the final text review and the first release. Stage 2 brings the workstation to real-time 3D in the browser. | |
| metrics[1].label | PRUEBAS | TESTS | |
| metrics[1].value | 538 unitarias | 538 unit | |
| metrics[2].label | COBERTURA | COVERAGE | |
| metrics[2].value | 99,57 % en la lógica | 99.57% on the logic | |
| metrics[3].label | IDIOMAS | LANGUAGES | |
| metrics[3].value | Español · inglés | Spanish · English | |
| metrics[4].label | PUERTAS | GATES | |
| metrics[4].value | 9 de calidad | 9 quality gates | |
| methodology.approach | Reglas estrictas para agentes en un único AGENTS.md: los agentes proponen y el dueño decide. Ningún agente hace commits, cada tarea termina en un punto de control del dueño y ningún dato técnico se usa sin una fuente verificada. | Strict agent rules in a single AGENTS.md: agents propose and the owner decides. No agent makes commits, every task ends at an owner checkpoint, and no technical fact is used without a verified source. | |
| methodology.myRole | Aprobé el diseño y cada objeto 3D uno por uno, apruebo cada texto antes de publicarlo y hago yo mismo los commits. | I approved the design and every 3D object one by one, I approve every text before it is published, and I make the commits myself. | |
| methodology.steps[1].name | Diseño aprobado | Approved design | |
| methodology.steps[1].detail | una especificación con el contenido válido, la arquitectura y los presupuestos de peso. | a specification with the valid content, the architecture and the size budgets. | |
| methodology.steps[2].name | Investigar con fuentes | Research with sources | |
| methodology.steps[2].detail | cada versión o API se registra con su URL y su nivel de validación (documentación oficial, comprobado en el equipo o fuente secundaria). | each version or API is recorded with its URL and validation level (official documentation, checked on the machine, or secondary source). | |
| methodology.steps[3].name | Implementar por tareas | Build task by task | |
| methodology.steps[3].detail | del roadmap, separadas en web, Blender y acciones del dueño, con pruebas primero (TDD) donde hay lógica. | from the roadmap, split into web, Blender and owner actions, tests-first (TDD) where there is logic. | |
| methodology.steps[4].name | Modelar en Blender | Model in Blender | |
| methodology.steps[4].detail | los agentes trabajan en Blender por MCP y cada objeto se aprueba antes de usarse. | the agents work in Blender through MCP and each object is approved before it is used. | |
| methodology.steps[5].name | Verificar | Verify | |
| methodology.steps[5].detail | el comando verify ejecuta las puertas de calidad antes de cada punto de control. | the verify command runs the quality gates before every checkpoint. | |
| methodology.agents[1].name | AGENTS.md | AGENTS.md | |
| methodology.agents[1].role | La única fuente de reglas para cualquier agente; prevalece sobre cualquier skill o comportamiento por defecto. | The single source of rules for any agent; it overrides any skill or default behavior. | |
| methodology.agents[2].name | approved: false | approved: false | |
| methodology.agents[2].role | Todo texto nuevo entra sin aprobar; el despliegue falla si queda alguno. | All new text starts unapproved; deployment fails if any remains. | |
| methodology.agents[3].name | verify | verify | |
| methodology.agents[3].role | Ejecuta en orden las puertas de calidad locales antes de cada punto de control; si una falla, la tarea no se entrega. | Runs the local quality gates in order before every checkpoint; if one fails, the task is not delivered. | |
| methodology.guardrails[1] | Ningún agente hace commits ni crea ramas; push y PR solo con permiso del dueño en cada ocasión. | No agent makes commits or creates branches; push and PRs only with the owner's permission each time. | |
| methodology.guardrails[2] | No se inventan cifras, habilidades, fechas ni resultados. | No invented figures, skills, dates or results. | |
| methodology.guardrails[3] | Nunca se afirma que algo funciona sin ejecutar el comando y ver la salida. | Never claim something works without running the command and seeing the output. | |
| methodology.guardrails[4] | Solo recursos 3D libres (CC0) o creados en el proyecto, registrados en CREDITS.md. | Only free (CC0) 3D assets or assets created in the project, recorded in CREDITS.md. | |
| methodology.evidence[1] | 538 pruebas unitarias y 99,57 % de líneas cubiertas en src/lib y src/i18n (ejecutado el 25 de noviembre de 2026). | 538 unit tests and 99.57% line coverage on src/lib and src/i18n (run on November 25, 2026). | |
| methodology.evidence[2] | 9 puertas de calidad definidas en el repositorio, entre ellas accesibilidad con axe (WCAG 2.2 AA) y Lighthouse. | 9 quality gates defined in the repository, including accessibility with axe (WCAG 2.2 AA) and Lighthouse. | |
| methodology.evidence[3] | 11 ADR y 5 investigaciones con fuentes registradas. | 11 ADRs and 5 research notes with recorded sources. | |
| cover.alt | Portada del portafolio: una estación de trabajo modelada en Blender, con consola de válvulas y monitores, máquina de escribir, cofre, libro, brújula y proyector sobre el escritorio. | Portfolio home page: a workstation modeled in Blender, with a valve console and monitors, a typewriter, a chest, a book, a compass and a projector on the desk. | |
| cover.caption | Portada en el navegador, desde el build local. | Home page in the browser, from the local build. | |
| gallery[1].alt | Portada del portafolio: una estación de trabajo modelada en Blender, con consola de válvulas y monitores, máquina de escribir, cofre, libro, brújula y proyector sobre el escritorio. | Portfolio home page: a workstation modeled in Blender, with a valve console and monitors, a typewriter, a chest, a book, a compass and a projector on the desk. | |
| gallery[1].caption | Portada en el navegador, desde el build local. Cada objeto del escritorio abre una sección. | Home page in the browser, from the local build. Each object on the desk opens a section. | |

### SICOP IT (`sicop-it`)

| Campo | Español | English | Cambio |
|---|---|---|---|
| title | SICOP IT | SICOP IT | |
| summary | Plataforma web gratuita para descubrir licitaciones públicas de Costa Rica, con resúmenes hechos por IA. En investigación: fuente de datos verificada, sin código todavía. | A free web platform to discover Costa Rican public tenders, with AI-generated summaries. In research: data source verified, no code yet. | |
| categories[1] | contratación pública | public procurement | |
| categories[2] | web | web | |
| categories[3] | ia | ai | |
| categories[4] | documentación | documentation | |
| technologies[1] | Web estática | Static web | |
| technologies[2] | IA (por definir) | AI (to be decided) | |
| problem | La información de las contrataciones públicas de Costa Rica en SICOP es extensa y técnica. A emprendedores, microempresas y profesionales independientes les cuesta encontrar contrataciones relevantes, entender qué compra una institución, sus requisitos y sus fechas. | Public procurement information in SICOP, Costa Rica's procurement system, is extensive and technical. Entrepreneurs, micro-businesses and freelancers struggle to find relevant tenders and to understand what an institution is buying, its requirements and its deadlines. | |
| solution | Una plataforma web gratuita que usa datos públicos de contratación y resúmenes generados con IA para descubrir y comprender oportunidades, con enlace a la contratación original. No pretende sustituir a SICOP ni gestionar ofertas. | A free web platform that uses public procurement data and AI-generated summaries to discover and understand opportunities, with a link to the original tender. It does not aim to replace SICOP or to manage bids. | |
| keyDecisions[1] | La primera versión es un MVP: una aplicación web estática, sencilla y económica, con una ingesta periódica de datos. | The first version is an MVP: a simple, low-cost static web application with periodic data ingestion. | |
| keyDecisions[2] | Quedan fuera de esa versión la autenticación, un panel administrativo complejo, los pagos, la presentación de ofertas, la gestión de proveedores y una app móvil nativa. | Left out of that version: authentication, a complex admin panel, payments, bid submission, supplier management and a native mobile app. | |
| keyDecisions[3] | Cada decisión técnica se documenta como ADR, con alternativas y fuentes, antes de implementarla. El primero (cómo orquestar la ingesta: GitHub Actions u otras opciones) está propuesto y sin decidir. | Every technical decision is documented as an ADR, with alternatives and sources, before it is implemented. The first one (how to orchestrate ingestion: GitHub Actions or other options) is proposed and undecided. | |
| verification.tested[1] | Verificado: SICOP confirmó por escrito (2 de noviembre de 2026) que no ofrece API ni acceso externo a su base de datos. La vía viable son los archivos mensuales públicos del Observatorio de Compra Pública, que se descargan sin cuenta. | Verified: SICOP confirmed in writing (November 2, 2026) that it offers no API or external access to its database. The viable route is the monthly public files of the Public Procurement Observatory, downloadable without an account. | |
| verification.tested[2] | Analizado con datos reales: el archivo de octubre de 2026 (25 CSV, 549 MB) describe 3 625 procedimientos con institución, fechas, estado (12 estados distintos) y monto estimado. | Analyzed with real data: the October 2026 file (25 CSV files, 549 MB) describes 3,625 procedures with institution, dates, status (12 different statuses) and estimated amount. | |
| verification.tested[3] | Comparados: los precios y la privacidad de tres proveedores de IA, y siete proyectos de código abierto parecidos. Ninguno encaja completo con una arquitectura estática; se reutiliza su esquema de extracción. | Compared: the pricing and privacy of three AI providers, and seven similar open-source projects. None fits a static architecture completely; their extraction schema is reused. | |
| verification.notTested[1] | No resuelto: la licencia y los términos de uso de los datos del Observatorio no están publicados; la consulta formal está redactada y pendiente de envío. | Unresolved: the license and terms of use of the Observatory's data are not published; the formal inquiry is drafted and not yet sent. | |
| verification.notTested[2] | No es posible hoy: un resumen a partir del cartel completo, porque esos documentos no están en los archivos públicos. | Not possible today: a summary based on the full tender notice, because those documents are not in the public files. | |
| verification.notTested[3] | No hay código todavía. | There is no code yet. | |
| statusAndNextSteps | Fase de investigación. Siguen la consulta sobre la licencia de los datos, una prueba de calidad de los resúmenes en español con licitaciones reales, los requisitos y la arquitectura técnica. | Research phase. Next: the inquiry about the data license, a quality test of Spanish summaries with real tenders, the requirements and the technical architecture. | |
| metrics[1].label | DATOS REALES | REAL DATA | |
| metrics[1].value | 3 625 procedimientos | 3,625 procedures | |
| metrics[2].label | FUENTE | SOURCE | |
| metrics[2].value | Datos abiertos verificados | Verified open data | |
| metrics[3].label | VOLUMEN | VOLUME | |
| metrics[3].value | 25 CSV / 549 MB | 25 CSV / 549 MB | |
| metrics[4].label | FASE | PHASE | |
| metrics[4].value | Investigación | Research | |
| methodology.transparency | Aún no hay código: los agentes investigan y revisan documentos bajo mis reglas, y yo decido cada paso. | There is no code yet: the agents research and review documents under my rules, and I make every decision. | |
| methodology.approach | Investigación antes que código: ninguna suposición sobre fuentes externas sin una cita oficial, y cada decisión técnica documentada como ADR antes de implementarla. | Research before code: no assumption about external sources without an official citation, and every technical decision documented as an ADR before it is implemented. | |
| methodology.myRole | Planteé el problema y las preguntas, pedí la confirmación por escrito a SICOP y decido cada ADR. | I framed the problem and the questions, asked SICOP for written confirmation, and I decide every ADR. | |
| methodology.steps[1].name | Verificar la fuente en origen | Verify the source at its origin | |
| methodology.steps[1].detail | SICOP confirmó por escrito que no ofrece API. | SICOP confirmed in writing that it offers no API. | |
| methodology.steps[2].name | Analizar datos reales | Analyze real data | |
| methodology.steps[2].detail | 25 CSV y 3 625 procedimientos. | 25 CSV files and 3,625 procedures. | |
| methodology.steps[3].name | Comparar opciones | Compare options | |
| methodology.steps[3].detail | tres proveedores de IA y siete proyectos abiertos, antes de proponer una arquitectura. | three AI providers and seven open-source projects, before proposing an architecture. | |
| methodology.agents[1].name | investigador-fuentes | investigador-fuentes | |
| methodology.agents[1].role | Investiga con documentación oficial y cita la URL. | Researches with official documentation and cites the URL. | |
| methodology.agents[2].name | revisor-de-docs | revisor-de-docs | |
| methodology.agents[2].role | Busca contradicciones, afirmaciones sin fuente e información inventada; no edita. | Looks for contradictions, unsourced claims and invented information; it does not edit. | |
| methodology.agents[3].name | sin-suposiciones | sin-suposiciones | |
| methodology.agents[3].role | Prohíbe afirmar que existe una API o un permiso sin una fuente oficial. | Forbids claiming that an API or a permission exists without an official source. | |
| methodology.guardrails[1] | No afirmar que existe una API, integración o permiso de scraping de SICOP sin una fuente oficial citada. | Do not claim that a SICOP API, integration or scraping permission exists without a cited official source. | |
| methodology.guardrails[2] | Toda decisión técnica se documenta como ADR antes de implementarse. | Every technical decision is documented as an ADR before it is implemented. | |
| methodology.evidence[1] | Confirmación escrita de SICOP (2 de noviembre de 2026). | Written confirmation from SICOP (November 2, 2026). | |
| methodology.evidence[2] | Análisis del archivo de octubre de 2026 con datos reales. | Analysis of the October 2026 file with real data. | |
| cover.alt | Gráfico de barras: 3 625 procedimientos de SICOP de octubre de 2026 por estado; los tres más frecuentes son En evaluación (1 266), En recepción de ofertas (807) y Contrato (710), y los otros 9 estados suman 842. | Bar chart: 3,625 SICOP procedures from October 2026 by status; the three most frequent are Under evaluation (1,266), Receiving bids (807) and Contract (710), and the other 9 statuses add up to 842. | |
| cover.caption | Datos del archivo de octubre de 2026 del Observatorio de Compra Pública; análisis propio. | Data from the Public Procurement Observatory's October 2026 file; my own analysis. | |
| gallery[1].alt | Gráfico de barras: 3 625 procedimientos de SICOP de octubre de 2026 por estado; los tres más frecuentes son En evaluación (1 266), En recepción de ofertas (807) y Contrato (710), y los otros 9 estados suman 842. | Bar chart: 3,625 SICOP procedures from October 2026 by status; the three most frequent are Under evaluation (1,266), Receiving bids (807) and Contract (710), and the other 9 statuses add up to 842. | |
| gallery[1].caption | Datos del archivo de octubre de 2026 del Observatorio de Compra Pública; análisis propio. | Data from the Public Procurement Observatory's October 2026 file; my own analysis. | |

