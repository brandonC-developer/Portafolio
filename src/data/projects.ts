import type { ImageMetadata } from 'astro';
import facturacionModulos from '../assets/projects/facturacion-electronica-cr/modulos.svg';
import sicopEstados from '../assets/projects/sicop-it/estados.svg';
import apartSemana from '../assets/projects/app-apart/semana.png';
import apartCalendario from '../assets/projects/app-apart/calendario.png';
import portafolioPortada from '../assets/projects/portafolio-3d/portada.jpg';
import scanAntes from '../assets/projects/app-scan/antes.jpg';
import scanDespues from '../assets/projects/app-scan/despues.png';
import scanPoster from '../assets/projects/app-scan/poster.jpg';
import type { Lang } from '../i18n/lang';
import { PROJECTS_EN } from './projects.en';

export type ProjectStatus =
  | 'En desarrollo'
  | 'Diseño aprobado'
  | 'Prototipo'
  | 'En investigación';

export type ProjectStatusTone = 'cyan' | 'brass' | 'muted';

export interface ProjectVerification {
  tested: readonly string[];
  notTested: readonly string[];
  notes?: readonly string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLinks {
  /** Public source repository. */
  repo?: string;
  /** Live demo, video or store listing. */
  demo?: string;
}

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** Render inside a phone frame (portrait screenshots). */
  device?: 'phone';
}

export interface ProjectClip {
  /** Public path of the WebM file (served from public/). */
  webm: string;
  poster: ImageMetadata;
  caption: string;
  durationSeconds: number;
}

export interface MethodologyStep {
  name: string;
  detail: string;
}

export interface MethodologyAgent {
  name: string;
  kind: 'agente' | 'skill' | 'regla';
  role: string;
}

/** How the AI agents that wrote the code were guided. Every item must come from the project's own repo. */
export interface ProjectMethodology {
  /** Overrides the default transparency line (e.g. research-only projects with no code). */
  transparency?: string;
  /** One or two sentences: the approach and its recognizable name. */
  approach: string;
  /** What Brandon did (decide, approve, verify). */
  myRole: string;
  steps: readonly MethodologyStep[];
  agents: readonly MethodologyAgent[];
  guardrails: readonly string[];
  evidence: readonly string[];
}

export interface Project {
  code: string;
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  categories: readonly string[];
  technologies: readonly string[];
  problem: string;
  solution: string;
  keyDecisions: readonly string[];
  verification: ProjectVerification;
  statusAndNextSteps: string;
  disclaimer?: string;
  metrics: readonly ProjectMetric[];
  methodology: ProjectMethodology;
  /** Card image (16:10). Without it the card keeps its schematic SVG. */
  cover?: ProjectImage;
  /** Optional second image shown beside the cover as a before/after pair. */
  coverAfter?: ProjectImage;
  gallery?: readonly ProjectImage[];
  clip?: ProjectClip;
  links?: ProjectLinks;
}

export type ProjectSlug = 'facturacion-electronica-cr' | 'app-apart' | 'app-scan' | 'portafolio-3d' | 'sicop-it';

interface ImageText { alt: string; caption?: string }

/** Every translatable text of a project. Images, slugs, status and links stay shared. */
export interface ProjectText {
  title: string;
  summary: string;
  categories: readonly string[];
  technologies: readonly string[];
  problem: string;
  solution: string;
  keyDecisions: readonly string[];
  verification: ProjectVerification;
  statusAndNextSteps: string;
  disclaimer?: string;
  metrics: readonly ProjectMetric[];
  methodology: ProjectMethodology;
  cover?: ImageText;
  coverAfter?: ImageText;
  gallery?: readonly ImageText[];
  clipCaption?: string;
}

export const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'En desarrollo',
  'Diseño aprobado',
  'Prototipo',
  'En investigación',
] as const;

export const PROJECTS: readonly Project[] = [
  {
    code: 'INV-001',
    slug: 'facturacion-electronica-cr',
    title: 'Facturación electrónica CR',
    status: 'En desarrollo',
    summary:
      'Sistema de facturación electrónica para Hacienda (v4.4): genera el XML, lo valida contra los esquemas oficiales, lo firma digitalmente (XAdES-EPES) y lo envía con reintentos seguros, sin duplicar ni saltarse consecutivos.',
    categories: ['facturación', 'backend', 'normativa', 'calidad'],
    technologies: [
      'Node 24',
      'TypeScript',
      'PostgreSQL 18',
      'Docker',
      'Vitest',
      'Stryker',
      'dependency-cruiser',
    ],
    problem:
      'Hacienda de Costa Rica exige comprobantes electrónicos con una estructura (v4.4), una firma y un protocolo de envío precisos. El proyecto construye un sistema propio de facturación para un solo emisor, como proyecto de portafolio.',
    solution:
      'Un monolito modular en Node y TypeScript que genera el XML de factura y de tiquete, lo firma con XAdES-EPES, lo envía con un cliente de Hacienda y lleva un consecutivo transaccional en PostgreSQL. Hay un archivo inmutable de documentos firmados y una cola con reintentos e idempotencia.',
    keyDecisions: [
      'Monolito modular, con fronteras entre módulos verificables por herramienta.',
      'Aritmética decimal para el dinero y consecutivo transaccional en la base de datos.',
      'Firma en un módulo aislado, y cola con idempotencia para los envíos.',
      'Cada decisión queda en un registro de decisión de arquitectura (ADR); hay 29.',
    ],
    verification: {
      tested: [
        'Probado: el XML generado cumple los XSD oficiales (revisiones 2024 y 2026), según un validador XSD.',
        'Probado en local: la firma la verifica un verificador independiente. Eso no es aceptación de Hacienda.',
        'Probado contra un simulador: el cliente se autentica, envía y consulta, pero el simulador lo escribimos nosotros y descansa en 14 supuestos documentados.',
      ],
      notTested: [
        'No probado: el proyecto nunca ha enviado un comprobante a Hacienda, ni al ambiente de pruebas ni a producción. Que Hacienda acepte la firma y los comprobantes no está demostrado.',
      ],
    },
    statusAndNextSteps:
      'En desarrollo. Hecho: dominio, XML de factura y tiquete, firma, cliente con simulador, consecutivo transaccional, archivo inmutable, cola y consulta del estado. El primer envío real está bloqueado: Hacienda entrega credenciales de pruebas solo con inscripción en el Registro Único Tributario (RUT), que aún no existe.',
    disclaimer: 'Nada de esto es asesoría legal o tributaria.',
    metrics: [
      { label: 'NORMATIVA', value: 'Hacienda v4.4' },
      { label: 'FIRMA', value: 'XAdES-EPES' },
      { label: 'DECISIONES', value: '29 ADR documentados' },
      { label: 'DATOS', value: 'PostgreSQL 18' },
    ],
    cover: {
      src: facturacionModulos,
      alt: 'Grafo de dependencias entre los nueve módulos del sistema de facturación, generado con dependency-cruiser: cola usa persistencia, hacienda, xml y dominio; archivo usa persistencia; entradas usa config; firma, hacienda, persistencia y xml dependen de dominio; cero violaciones de frontera.',
      caption: 'Generado del código actual con dependency-cruiser el 25 de noviembre de 2026.',
    },
    gallery: [
      {
        src: facturacionModulos,
        alt: 'Grafo de dependencias entre los nueve módulos del sistema de facturación, generado con dependency-cruiser: cola usa persistencia, hacienda, xml y dominio; archivo usa persistencia; entradas usa config; firma, hacienda, persistencia y xml dependen de dominio; cero violaciones de frontera.',
        caption: 'Generado del código actual con dependency-cruiser el 25 de noviembre de 2026.',
      },
    ],
    methodology: {
      approach:
        'Desarrollo guiado por especificación con revisión independiente: requisitos y ADR primero, un plan dividido en tareas pequeñas que ejecutan agentes con pruebas primero (TDD) y un revisor distinto que decide si cada tarea está terminada.',
      myRole:
        'Definí los requisitos y las reglas de los agentes, decidí cada ADR con la evidencia que me presentaron y solo acepté tareas con commit y CI en verde.',
      steps: [
        { name: 'Investigar con fuentes', detail: 'un agente investiga en cuatro niveles (normativa de Hacienda, documentación oficial, expertos y proyectos abiertos) y marca si leyó cada fuente.' },
        { name: 'Decidir', detail: 'cada decisión queda en un ADR (29 en total) que yo apruebo.' },
        { name: 'Planificar', detail: 'un plan de implementación por tareas, con archivos, interfaces y pruebas definidos.' },
        { name: 'Implementar', detail: 'los agentes ejecutan tarea por tarea, con la prueba escrita antes del código.' },
        { name: 'Verificar', detail: 'un agente revisor de solo lectura ejecuta la CI y da un veredicto (LISTA, CON OBSERVACIONES o NO LISTA) antes del commit.' },
      ],
      agents: [
        { name: 'investigador-con-fuentes', kind: 'agente', role: 'Investiga y entrega opciones con fuentes leídas; no puede editar archivos.' },
        { name: 'revisor-de-tarea', kind: 'agente', role: 'Revisa de forma independiente si una tarea está terminada; solo lectura.' },
        { name: 'gestor-roadmap', kind: 'agente', role: 'Actualiza el avance; una tarea pasa a «Hecha» solo con commit y CI.' },
        { name: 'recomendar-con-fuentes', kind: 'skill', role: 'Obliga a fundamentar cada recomendación y a decidir una por una conmigo.' },
      ],
      guardrails: [
        'Ningún agente da consejo legal ni tributario: señala qué consultar a Hacienda o a un contador.',
        'Prohibido inventar URLs, cifras o autores; se separa el hecho del supuesto.',
        'Solo datos sintéticos: la CI falla si aparece una cédula real.',
        'Un agente no puede contradecir un ADR: si choca con el plan, me lo señala.',
      ],
      evidence: [
        'CI que bloquea: tipos, lint, fronteras de módulos (dependency-cruiser), datos sintéticos y cobertura mínima del 90 % en el dominio.',
        'Pruebas de mutación (Stryker): 97,8 % en el módulo XML.',
        'Corpus dorado de XML validado contra los XSD oficiales.',
        '29 ADR con estado, fecha y quién decidió.',
      ],
    },
  },
  {
    code: 'INV-002',
    slug: 'app-apart',
    title: 'Sistema de gestión de alquileres',
    status: 'En desarrollo',
    summary:
      'Gestión de alquileres en dos partes: una app Android que funciona sin Internet (hecha, 171 pruebas automatizadas) y una versión web en Django y PostgreSQL, que es la siguiente fase.',
    categories: ['alquileres', 'móvil', 'android', 'sin conexión', 'web'],
    technologies: ['Kotlin', 'Jetpack Compose', 'Cloudflare Workers', 'Django', 'PostgreSQL'],
    problem:
      'Un arrendador necesita llevar el control de propiedades, inquilinos y cobros de alquiler con recordatorios puntuales sin depender de Internet ni exponer datos sensibles en la nube.',
    solution:
      'Parte 1, app Android (hecha): app nativa con una base de datos local (Room/SQLite) que calcula los cobros de cada mes y avisa 3, 2, 1 y 0 días antes de cada pago. Incluye resumen semanal, calendario, contacto directo por WhatsApp o llamada y respaldo en JSON. Un asistente de voz opcional en español permite hacer consultas hablando; cualquier cambio que proponga requiere confirmación en pantalla. Parte 2, versión web (en desarrollo): Django y PostgreSQL, con una restricción de exclusión que impide contratos solapados desde la base de datos, roles que impiden borrar el historial y un chat de texto y voz para gestionar usuarios y recordatorios.',
    keyDecisions: [
      'Android nativo en Kotlin (Android 13+), con Jetpack Compose y Material 3.',
      'Todos los datos viven solo en el teléfono: la copia automática de Android está desactivada y el respaldo es un archivo JSON versionado que controla el usuario.',
      'Recordatorios con alarmas exactas que se reprograman solas tras reiniciar el teléfono o cambiar permisos.',
      'El asistente de voz pasa por un proxy propio en Cloudflare Workers, así la clave de la API de IA nunca viaja dentro de la app.',
      'La versión web (en desarrollo) está diseñada para delegar las reglas críticas en PostgreSQL (restricción de exclusión y roles), para que ningún error de la aplicación las pueda saltar.',
      'Metodología de trabajo con agentes documentada en 6 fases.',
    ],
    verification: {
      tested: [
        'Probado en un teléfono real (Android 13): los recordatorios se reprograman solos tras reiniciar, en modo avión y con el ahorro de batería más agresivo del sistema; el respaldo en JSON funciona.',
        '171 pruebas automatizadas pasando (22 nov 2026): 106 unitarias y 65 ejecutadas en el teléfono, con 0 errores de análisis estático (Lint). Otras 4 se omiten a propósito; 2 de ellas requieren una clave de API.',
        'Proxy de voz verificado en producción: rechaza peticiones no autorizadas o demasiado grandes y responde a las válidas con Gemini 3.1 Flash-Lite. La versión firmada de la app se auditó: pide solo 5 permisos y no contiene ninguna clave.',
      ],
      notTested: [
        'Pendiente: la revisión final de calidad antes de instalar la versión firmada en el teléfono del dueño, y seis casos de prueba manuales del asistente de voz y de cambios recientes.',
        'Versión web: en desarrollo; todavía no tiene pruebas automatizadas publicadas en este portafolio.',
      ],
    },
    statusAndNextSteps:
      'App Android: funciones principales y asistente de voz terminados y verificados; falta la revisión final antes de instalar la versión firmada. Versión web (Django y PostgreSQL): en desarrollo, siguiendo la metodología de 6 fases.',
    metrics: [
      { label: 'PRUEBAS', value: '171 automatizadas' },
      { label: 'CONEXIÓN', value: 'Funciona sin Internet' },
      { label: 'AVISOS', value: '3, 2, 1 y 0 días antes' },
      { label: 'PARTES', value: 'Android + web' },
    ],
    cover: {
      src: apartSemana,
      alt: 'Pantalla Semana de la app Android en modo avión: cobros del 23 al 29 de noviembre, Apartamento 1 por 225 000 colones el miércoles 25, Apartamento 2 por 210 000 colones el viernes 27 y un total de 435 000 colones.',
      caption: 'Cobros de la semana, sin Internet (modo avión). Datos de ejemplo.',
      device: 'phone',
    },
    gallery: [
      {
        src: apartSemana,
        alt: 'Pantalla Semana de la app Android en modo avión: cobros del 23 al 29 de noviembre, Apartamento 1 por 225 000 colones el miércoles 25, Apartamento 2 por 210 000 colones el viernes 27 y un total de 435 000 colones.',
        caption: 'Cobros de la semana, sin Internet (modo avión). Datos de ejemplo.',
        device: 'phone',
      },
      {
        src: apartCalendario,
        alt: 'Pantalla Calendario de la app Android: noviembre de 2026 con los días de cobro 25, 27 y 30 marcados y el detalle del cobro del día seleccionado.',
        caption: 'Calendario con los días de cobro marcados. Datos de ejemplo.',
        device: 'phone',
      },
    ],
    methodology: {
      approach:
        'Metodología de seis fases basada en estándares (requisitos ISO/IEC/IEEE 29148, arquitectura 42010, pruebas 29119), aplicada como versiones revisables y no como cascada. Los agentes trabajan con una jerarquía de fuentes y no pueden aprobar nada.',
      myRole:
        'Diseñé las seis fases y comprobé con fuentes si la secuencia era correcta. Respondí los requisitos, autoricé cada entrega (en la web, solo E0 a E2 por ahora) y validé la app en un teléfono real.',
      steps: [
        { name: 'Requisitos (ERS v1.16)', detail: 'cada requisito lleva un ID (RF, RN, RNF, CA) y su origen: pregunta, respuesta y decisión.' },
        { name: 'Arquitectura (DAS v0.15) y diseño técnico', detail: 'con ADR y las reglas críticas llevadas a PostgreSQL.' },
        { name: 'Estrategia de pruebas', detail: 'a partir de los criterios de aceptación, antes de implementar.' },
        { name: 'Implementación por entregas autorizadas', detail: 'la app Android está terminada; la web, con las entregas E0 a E2, sigue en desarrollo.' },
        { name: 'Control de cambios', detail: 'cada actualización tiene su CAMBIOS.md con motivo, evidencia y aprobación (151 registradas).' },
      ],
      agents: [
        { name: 'AGENTS.md (app Android) y CLAUDE.md (web)', kind: 'regla', role: 'Las reglas para cualquier agente, con jerarquía de autoridad: instrucción del dueño, luego documentos aprobados, luego borradores.' },
        { name: 'recomendacion-buenas-practicas', kind: 'skill', role: 'Recomendaciones con fuentes validadas, haciendo las preguntas una por una.' },
        { name: 'tech-fit-assessment', kind: 'skill', role: 'Evalúa si una tecnología encaja (costo, licencia, peso, batería, pruebas) antes de adoptarla.' },
        { name: 'actualizar-roadmap', kind: 'skill', role: 'Mantiene el avance sincronizado con la evidencia.' },
      ],
      guardrails: [
        'Web: ningún documento se da por aprobado sin responsable, fecha y aceptación formal.',
        'Android: cada afirmación se etiqueta como hecho verificado, recomendación, decisión aprobada, decisión pendiente, supuesto o desconocido.',
        'Android: si una instrucción contradice un documento aprobado, el agente lo dice y propone un cambio formal (CHG o ADR).',
        'Web: no se edita una versión ya reemplazada; se crea una versión nueva.',
      ],
      evidence: [
        'App Android: 171 pruebas automatizadas y prueba en teléfono real tras reiniciar, en modo avión y con ahorro de batería.',
        'Proxy de voz y versión firmada auditados: 5 permisos y ninguna clave dentro de la app.',
        'Web: script verificar_coherencia que comprueba los IDs y enlaces entre documentos.',
      ],
    },
  },
  {
    code: 'INV-003',
    slug: 'app-scan',
    title: 'App Scan',
    status: 'Prototipo',
    summary:
      'Escáner de documentos para Android: recorte, corrección de perspectiva, OCR local y exportación a DOCX, PDF y Markdown.',
    categories: ['escáner', 'móvil', 'android', 'ocr'],
    technologies: ['Kotlin', 'Android', 'Tesseract'],
    problem:
      'Convertir la foto de un documento en un escaneo limpio y en un archivo editable (DOCX, PDF o Markdown), sin enviar el documento a ningún servidor.',
    solution:
      'Una app Android nativa que captura con la cámara, recorta y corrige la perspectiva con OpenCV, aplana la página con UVDoc y reconoce el texto en el propio teléfono con Tesseract. El APK de entrega pide solo el permiso de cámara y no pide Internet.',
    keyDecisions: [
      'Solo Android, en Kotlin nativo; OCR local y gratuito.',
      'Arquitectura por capas con puertos y adaptadores, para cambiar de motor OCR sin tocar el resto.',
      'DOCX y PDF generados con código propio, sin librerías externas, en el orden de prioridad que pidió el usuario (DOCX, PDF y Markdown opcional).',
      'Se propone que el usuario ajuste la región de texto, porque en las primeras pruebas (emulador, 5 fotos) el error de carácter fue de 11 a 26 % en páginas inclinadas.',
    ],
    verification: {
      tested: [
        'Medido en un único teléfono Android 13, en una sola ejecución, con 25 fotos de prueba y la región de texto detectada automáticamente: 6,4 s por página de media (máximo 9,1 s) y un error de carácter (CER) medio de 13,0 %; 13 de las 25 fotos quedaron en 5 % o menos.',
        'Fotos nuevas del 9 de noviembre de 2026 (tomadas con la cámara del sistema, de un solo libro, con textos de referencia transcritos por un agente de IA): error de 0,24 % a 1,62 % en 4 fotos de una página densa, y 5,27 % en una foto de un segundo lote.',
        'Correcciones del 9 nov 2026: se mejoró la detección de la rotación de la página (una foto problemática bajó de 85 % a 4,4 % de error), se eliminó un ajuste que recortaba texto en las esquinas y la cobertura medida desde el teléfono llegó al 62 % (era 13 % en pruebas locales).',
      ],
      notTested: [
        'No medido: el error con la región ajustada por el usuario en el flujo completo y el funcionamiento en modo avión. Tampoco se probó en otros dispositivos.',
      ],
      notes: ['La elección de tecnologías está documentada (ADR-0001) y pendiente de aprobación formal.'],
    },
    statusAndNextSteps:
      'Prototipo construido y probado en parte (las cuatro primeras etapas del plan). Siguen pendientes la validación con fotos nuevas tomadas con la app, el cierre de requisitos y la aprobación formal.',
    metrics: [
      { label: 'OCR', value: '100 % en el teléfono' },
      { label: 'PERMISOS', value: 'Solo cámara' },
      { label: 'VELOCIDAD', value: '6,4 s / página' },
      { label: 'EXPORTA', value: 'DOCX · PDF · MD' },
    ],
    cover: {
      src: scanAntes,
      alt: 'Foto de una hoja impresa, un acta de reunión de ejemplo, sobre un escritorio de madera: la hoja está inclinada, vista en perspectiva y con el papel algo curvado.',
      caption: 'Antes: la foto tal como llega a la app.',
    },
    coverAfter: {
      src: scanDespues,
      alt: 'La misma acta después de procesarla en la app: página recortada, enderezada y aplanada, con el título, los acuerdos y la tabla de seguimiento legibles.',
      caption: 'Después: página recortada, enderezada y aplanada en el teléfono.',
    },
    gallery: [
      {
        src: scanAntes,
        alt: 'Foto de una hoja impresa, un acta de reunión de ejemplo, sobre un escritorio de madera: la hoja está inclinada, vista en perspectiva y con el papel algo curvado.',
        caption: 'Antes: la foto tal como llega a la app.',
      },
      {
        src: scanDespues,
        alt: 'La misma acta después de procesarla en la app: página recortada, enderezada y aplanada, con el título, los acuerdos y la tabla de seguimiento legibles.',
        caption: 'Después: página recortada, enderezada y aplanada en el teléfono.',
      },
    ],
    clip: {
      webm: '/media/app-scan-demo.webm',
      poster: scanPoster,
      caption: 'De la foto al texto: elegir la foto, ajustar las esquinas, aplanar la página y reconocer el texto, todo en el teléfono y sin conexión.',
      durationSeconds: 14,
    },
    methodology: {
      approach:
        'Gobernanza ligera para agentes: requisitos y ADR que solo el dueño puede aprobar (hoy todos siguen propuestos), tecnologías evaluadas antes de construir y la regla de no afirmar que algo funciona sin mostrar la evidencia.',
      myRole:
        'Fijé las prioridades (DOCX, luego PDF y Markdown opcional), elegí Android nativo en Kotlin y descarté Flutter, y medí en mi teléfono el tiempo por página (unos 6 s). Las referencias del error de OCR las transcribió un agente y aún no las he revisado.',
      steps: [
        { name: 'Requisitos y ADR con estado', detail: 'solo cuenta como aprobado lo que figura en APROBACIONES.md, que edito solo yo; hoy todo sigue propuesto.' },
        { name: 'Evaluar tecnologías', detail: 'Tesseract frente a PaddleOCR se evaluó con tech-fit-assessment (precio, licencia, peso, batería y plan de pruebas); OpenCV y UVDoc se adoptaron midiendo el prototipo completo.' },
        { name: 'Construir por hitos', detail: 'de M1 a M4, con arquitectura de puertos y adaptadores.' },
        { name: 'Medir', detail: 'error de carácter (CER) y tiempo por página en un teléfono real, con resultados publicados aunque no sean buenos.' },
      ],
      agents: [
        { name: 'AGENTS.md', kind: 'regla', role: 'Jerarquía de fuentes; si dos fuentes chocan, el agente no elige y me pide resolver.' },
        { name: 'tech-fit-assessment', kind: 'skill', role: 'La ficha de decisión de cada tecnología.' },
      ],
      guardrails: [
        'Prohibido elegir una tecnología no aprobada o contradecir un ADR aprobado.',
        'Verificar antes de afirmar: compilar y pasar las pruebas, y mostrar la evidencia.',
        'Los cambios de documentación se presentan como diff revisable, nunca como aprobados.',
      ],
      evidence: [
        '25 fotos medidas en un teléfono: 6,4 s por página y CER medio del 13,0 %, con referencias transcritas por un agente y aún sin revisar.',
        'Cobertura de pruebas: 13 % al inicio del plan de calidad; 62 % medida desde el teléfono con 3 pruebas instrumentadas.',
        'El APK pide solo permiso de cámara.',
      ],
    },
  },
  {
    code: 'INV-005',
    slug: 'portafolio-3d',
    title: 'Portafolio bilingüe ilustrado en 3D',
    status: 'En desarrollo',
    summary:
      'Portafolio estático en español e inglés cuya portada es una estación de trabajo modelada en Blender, con objetos que llevan a cada sección. Hecho con Astro 7 y protegido por 9 puertas de calidad.',
    categories: ['web', '3d', 'bilingüe', 'calidad'],
    technologies: ['Astro 7', 'TypeScript', 'Blender', 'React', 'Three.js', 'Vitest', 'Playwright'],
    problem:
      'Un portafolio común no se distingue, y uno muy visual suele ser lento, poco accesible o difícil de mantener. Hacía falta una portada memorable que siguiera siendo rápida, accesible y bilingüe.',
    solution:
      'Un sitio estático en Astro 7 con rutas en español e inglés y contenido tipado. La portada es una estación modelada en Blender con objetos interactivos que llevan a cada sección. Un Service Worker guarda los recursos en caché, y la integración continua bloquea el despliegue si falla una de sus puertas de calidad (la de Lighthouse para la escena 3D se ejecuta en local).',
    keyDecisions: [
      'La URL es la fuente de verdad del estado de la página (ADR-0003).',
      'Contenido tipado con aprobación explícita: el despliegue falla si queda un texto sin aprobar (ADR-0005).',
      'Recursos 3D con presupuestos de peso estrictos y caché local (ADR-0006, con presupuestos de escritorio actualizados en ADR-0009).',
      'La estación solo se muestra desde 1024 px; por debajo, el contenido se presenta simple (ADR-0008).',
    ],
    verification: {
      tested: [
        'Ejecutado el 25 de noviembre de 2026: astro check sin errores ni avisos en 227 archivos.',
        'Ejecutado el 25 de noviembre de 2026: 538 pruebas unitarias en 49 archivos pasando, con 99,57 % de líneas cubiertas en la lógica (src/lib y src/i18n, el alcance que mide el proyecto).',
      ],
      notTested: [
        'No ejecutado para esta ficha: las pruebas de extremo a extremo con Playwright, la auditoría de accesibilidad con axe y Lighthouse.',
        'La escena 3D en tiempo real (etapa 2 del roadmap) está en desarrollo y falta medirla en dispositivos reales.',
        'El texto del sitio aún espera la aprobación final antes de la primera publicación.',
      ],
    },
    statusAndNextSteps:
      'Etapa 1 implementada (archivo estático bilingüe con portada interactiva, Service Worker e integración continua); falta su última tarea según el roadmap: la revisión final del texto y la primera publicación. La etapa 2 lleva la estación a 3D en tiempo real en el navegador.',
    metrics: [
      { label: 'PRUEBAS', value: '538 unitarias' },
      { label: 'COBERTURA', value: '99,57 % en la lógica' },
      { label: 'IDIOMAS', value: 'Español · inglés' },
      { label: 'PUERTAS', value: '9 de calidad' },
    ],
    cover: {
      src: portafolioPortada,
      alt: 'Portada del portafolio: una estación de trabajo modelada en Blender, con consola de válvulas y monitores, máquina de escribir, cofre, libro, brújula y proyector sobre el escritorio.',
      caption: 'Portada en el navegador, desde el build local.',
    },
    gallery: [
      {
        src: portafolioPortada,
        alt: 'Portada del portafolio: una estación de trabajo modelada en Blender, con consola de válvulas y monitores, máquina de escribir, cofre, libro, brújula y proyector sobre el escritorio.',
        caption: 'Portada en el navegador, desde el build local. Cada objeto del escritorio abre una sección.',
      },
    ],
    methodology: {
      approach:
        'Reglas estrictas para agentes en un único AGENTS.md: los agentes proponen y el dueño decide. Ningún agente hace commits, cada tarea termina en un punto de control del dueño y ningún dato técnico se usa sin una fuente verificada.',
      myRole:
        'Aprobé el diseño y cada objeto 3D uno por uno, apruebo cada texto antes de publicarlo y hago yo mismo los commits.',
      steps: [
        { name: 'Diseño aprobado', detail: 'una especificación con el contenido válido, la arquitectura y los presupuestos de peso.' },
        { name: 'Investigar con fuentes', detail: 'cada versión o API se registra con su URL y su nivel de validación (documentación oficial, comprobado en el equipo o fuente secundaria).' },
        { name: 'Implementar por tareas', detail: 'del roadmap, separadas en web, Blender y acciones del dueño, con pruebas primero (TDD) donde hay lógica.' },
        { name: 'Modelar en Blender', detail: 'los agentes trabajan en Blender por MCP y cada objeto se aprueba antes de usarse.' },
        { name: 'Verificar', detail: 'el comando verify ejecuta las puertas de calidad antes de cada punto de control.' },
      ],
      agents: [
        { name: 'AGENTS.md', kind: 'regla', role: 'La única fuente de reglas para cualquier agente; prevalece sobre cualquier skill o comportamiento por defecto.' },
        { name: 'approved: false', kind: 'regla', role: 'Todo texto nuevo entra sin aprobar; el despliegue falla si queda alguno.' },
        { name: 'verify', kind: 'regla', role: 'Ejecuta en orden las puertas de calidad locales antes de cada punto de control; si una falla, la tarea no se entrega.' },
      ],
      guardrails: [
        'Ningún agente hace commits ni crea ramas; push y PR solo con permiso del dueño en cada ocasión.',
        'No se inventan cifras, habilidades, fechas ni resultados.',
        'Nunca se afirma que algo funciona sin ejecutar el comando y ver la salida.',
        'Solo recursos 3D libres (CC0) o creados en el proyecto, registrados en CREDITS.md.',
      ],
      evidence: [
        '538 pruebas unitarias y 99,57 % de líneas cubiertas en src/lib y src/i18n (ejecutado el 25 de noviembre de 2026).',
        '9 puertas de calidad definidas en el repositorio, entre ellas accesibilidad con axe (WCAG 2.2 AA) y Lighthouse.',
        '11 ADR y 5 investigaciones con fuentes registradas.',
      ],
    },
  },
  {
    code: 'INV-004',
    slug: 'sicop-it',
    title: 'SICOP IT',
    status: 'En investigación',
    summary:
      'Plataforma web gratuita para descubrir licitaciones públicas de Costa Rica, con resúmenes hechos por IA. En investigación: fuente de datos verificada, sin código todavía.',
    categories: ['contratación pública', 'web', 'ia', 'documentación'],
    technologies: ['Web estática', 'IA (por definir)'],
    problem:
      'La información de las contrataciones públicas de Costa Rica en SICOP es extensa y técnica. A emprendedores, microempresas y profesionales independientes les cuesta encontrar contrataciones relevantes, entender qué compra una institución, sus requisitos y sus fechas.',
    solution:
      'Una plataforma web gratuita que usa datos públicos de contratación y resúmenes generados con IA para descubrir y comprender oportunidades, con enlace a la contratación original. No pretende sustituir a SICOP ni gestionar ofertas.',
    keyDecisions: [
      'La primera versión es un MVP: una aplicación web estática, sencilla y económica, con una ingesta periódica de datos.',
      'Quedan fuera de esa versión la autenticación, un panel administrativo complejo, los pagos, la presentación de ofertas, la gestión de proveedores y una app móvil nativa.',
      'Cada decisión técnica se documenta como ADR, con alternativas y fuentes, antes de implementarla. El primero (cómo orquestar la ingesta: GitHub Actions u otras opciones) está propuesto y sin decidir.',
    ],
    verification: {
      tested: [
        'Verificado: SICOP confirmó por escrito (2 de noviembre de 2026) que no ofrece API ni acceso externo a su base de datos. La vía viable son los archivos mensuales públicos del Observatorio de Compra Pública, que se descargan sin cuenta.',
        'Analizado con datos reales: el archivo de octubre de 2026 (25 CSV, 549 MB) describe 3 625 procedimientos con institución, fechas, estado (12 estados distintos) y monto estimado.',
        'Comparados: los precios y la privacidad de tres proveedores de IA, y siete proyectos de código abierto parecidos. Ninguno encaja completo con una arquitectura estática; se reutiliza su esquema de extracción.',
      ],
      notTested: [
        'No resuelto: la licencia y los términos de uso de los datos del Observatorio no están publicados; la consulta formal está redactada y pendiente de envío.',
        'No es posible hoy: un resumen a partir del cartel completo, porque esos documentos no están en los archivos públicos.',
        'No hay código todavía.',
      ],
    },
    statusAndNextSteps:
      'Fase de investigación. Siguen la consulta sobre la licencia de los datos, una prueba de calidad de los resúmenes en español con licitaciones reales, los requisitos y la arquitectura técnica.',
    metrics: [
      { label: 'DATOS REALES', value: '3 625 procedimientos' },
      { label: 'FUENTE', value: 'Datos abiertos verificados' },
      { label: 'VOLUMEN', value: '25 CSV / 549 MB' },
      { label: 'FASE', value: 'Investigación' },
    ],
    cover: {
      src: sicopEstados,
      alt: 'Gráfico de barras: 3 625 procedimientos de SICOP de octubre de 2026 por estado; los tres más frecuentes son En evaluación (1 266), En recepción de ofertas (807) y Contrato (710), y los otros 9 estados suman 842.',
      caption: 'Datos del archivo de octubre de 2026 del Observatorio de Compra Pública; análisis propio.',
    },
    gallery: [
      {
        src: sicopEstados,
        alt: 'Gráfico de barras: 3 625 procedimientos de SICOP de octubre de 2026 por estado; los tres más frecuentes son En evaluación (1 266), En recepción de ofertas (807) y Contrato (710), y los otros 9 estados suman 842.',
        caption: 'Datos del archivo de octubre de 2026 del Observatorio de Compra Pública; análisis propio.',
      },
    ],
    methodology: {
      transparency:
        'Aún no hay código: los agentes investigan y revisan documentos bajo mis reglas, y yo decido cada paso.',
      approach:
        'Investigación antes que código: ninguna suposición sobre fuentes externas sin una cita oficial, y cada decisión técnica documentada como ADR antes de implementarla.',
      myRole:
        'Planteé el problema y las preguntas, pedí la confirmación por escrito a SICOP y decido cada ADR.',
      steps: [
        { name: 'Verificar la fuente en origen', detail: 'SICOP confirmó por escrito que no ofrece API.' },
        { name: 'Analizar datos reales', detail: '25 CSV y 3 625 procedimientos.' },
        { name: 'Comparar opciones', detail: 'tres proveedores de IA y siete proyectos abiertos, antes de proponer una arquitectura.' },
      ],
      agents: [
        { name: 'investigador-fuentes', kind: 'agente', role: 'Investiga con documentación oficial y cita la URL.' },
        { name: 'revisor-de-docs', kind: 'agente', role: 'Busca contradicciones, afirmaciones sin fuente e información inventada; no edita.' },
        { name: 'sin-suposiciones', kind: 'regla', role: 'Prohíbe afirmar que existe una API o un permiso sin una fuente oficial.' },
      ],
      guardrails: [
        'No afirmar que existe una API, integración o permiso de scraping de SICOP sin una fuente oficial citada.',
        'Toda decisión técnica se documenta como ADR antes de implementarse.',
      ],
      evidence: [
        'Confirmación escrita de SICOP (2 de noviembre de 2026).',
        'Análisis del archivo de octubre de 2026 con datos reales.',
      ],
    },
  },
] as const;

/** Status of projects that are still research only (no code yet). */
export const RESEARCH_STATUS: ProjectStatus = 'En investigación';

/** Projects with working code, featured on the home page. */
export const BUILT_PROJECTS: readonly Project[] = PROJECTS.filter((project) => project.status !== RESEARCH_STATUS);

/** Research-only projects, listed separately so they don't dilute the featured ones. */
export const RESEARCH_PROJECTS: readonly Project[] = PROJECTS.filter((project) => project.status === RESEARCH_STATUS);

/** Two-digit display number ("01", "02"…) by position in PROJECTS; replaces internal codes in the UI. */
export function projectNumber(project: Project): string {
  return String(PROJECTS.findIndex((p) => p.slug === project.slug) + 1).padStart(2, '0');
}

/** English project: shared images, slugs, status and links + translated texts. */
function toEnglish(project: Project): Project {
  const tx = PROJECTS_EN[project.slug as ProjectSlug];
  const img = (base: ProjectImage | undefined, text: { alt: string; caption?: string } | undefined) =>
    base && text ? { ...base, alt: text.alt, caption: text.caption } : base;
  return {
    ...project,
    title: tx.title, summary: tx.summary, categories: tx.categories, technologies: tx.technologies,
    problem: tx.problem, solution: tx.solution, keyDecisions: tx.keyDecisions, verification: tx.verification,
    statusAndNextSteps: tx.statusAndNextSteps, disclaimer: tx.disclaimer, metrics: tx.metrics, methodology: tx.methodology,
    cover: img(project.cover, tx.cover),
    coverAfter: img(project.coverAfter, tx.coverAfter),
    gallery: project.gallery?.map((g, i) => img(g, tx.gallery?.[i]) as ProjectImage),
    clip: project.clip && tx.clipCaption ? { ...project.clip, caption: tx.clipCaption } : project.clip,
  };
}

const PROJECTS_BY_LANG: Record<Lang, readonly Project[]> = { es: PROJECTS, en: PROJECTS.map(toEnglish) };

export const getProjects = (lang: Lang): readonly Project[] => PROJECTS_BY_LANG[lang];
export const getBuiltProjects = (lang: Lang) => getProjects(lang).filter((p) => p.status !== RESEARCH_STATUS);
export const getResearchProjects = (lang: Lang) => getProjects(lang).filter((p) => p.status === RESEARCH_STATUS);

/** Shown once per project page, in the "Mi rol" block. */
export const DEFAULT_TRANSPARENCY: Record<Lang, string> = {
  es: 'El código lo escribieron agentes de IA. Mi trabajo fue diseñar el método, definir y restringir a los agentes, decidir y verificar los resultados.',
  en: 'The code was written by AI agents. My work was to design the method, define and constrain the agents, make the decisions and verify the results.',
};

export function transparencyText(project: Project, lang: Lang = 'es'): string {
  return project.methodology.transparency ?? DEFAULT_TRANSPARENCY[lang];
}

export function getProjectBySlug(slug: string, lang: Lang = 'es'): Project | undefined {
  return getProjects(lang).find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string, lang: Lang = 'es'): Project {
  const list = getProjects(lang);
  const index = list.findIndex((project) => project.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % list.length;
  return list[nextIndex];
}

export function getProjectCounts(): {
  total: number;
  byStatus: Record<ProjectStatus, number>;
} {
  const byStatus: Record<ProjectStatus, number> = {
    'En desarrollo': 0,
    'Diseño aprobado': 0,
    Prototipo: 0,
    'En investigación': 0,
  };

  for (const project of PROJECTS) {
    byStatus[project.status] += 1;
  }

  return {
    total: PROJECTS.length,
    byStatus,
  };
}
