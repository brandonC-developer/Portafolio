export type ProjectStatus =
  | 'En desarrollo'
  | 'Diseño aprobado'
  | 'Prototipo'
  | 'Documentado';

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
  links?: ProjectLinks;
}

export const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'En desarrollo',
  'Diseño aprobado',
  'Prototipo',
  'Documentado',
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
      'Cada decisión queda en un registro de decisión de arquitectura (ADR); hay más de veinte.',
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
      { label: 'DECISIONES', value: '20+ ADRs documentados' },
      { label: 'DATOS', value: 'PostgreSQL 18' },
    ],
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
        'Correcciones del 9 nov 2026: se mejoró la detección de la rotación de la página (una foto problemática bajó de 85 % a 4,4 % de error), se eliminó un ajuste que recortaba texto en las esquinas y la cobertura de pruebas subió de 13 % a 62 %.',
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
  },
  {
    code: 'INV-004',
    slug: 'sicop-it',
    title: 'SICOP IT',
    status: 'Documentado',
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
  },
] as const;

/** Status of projects that are still research only (no code yet). */
export const RESEARCH_STATUS: ProjectStatus = 'Documentado';

/** Projects with working code, featured on the home page. */
export const BUILT_PROJECTS: readonly Project[] = PROJECTS.filter((project) => project.status !== RESEARCH_STATUS);

/** Research-only projects, listed separately so they don't dilute the featured ones. */
export const RESEARCH_PROJECTS: readonly Project[] = PROJECTS.filter((project) => project.status === RESEARCH_STATUS);

/** Two-digit display number ("01", "02"…) by position in PROJECTS; replaces internal codes in the UI. */
export function projectNumber(project: Project): string {
  return String(PROJECTS.indexOf(project) + 1).padStart(2, '0');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % PROJECTS.length;
  return PROJECTS[nextIndex];
}

export function getProjectCounts(): {
  total: number;
  byStatus: Record<ProjectStatus, number>;
} {
  const byStatus: Record<ProjectStatus, number> = {
    'En desarrollo': 0,
    'Diseño aprobado': 0,
    Prototipo: 0,
    Documentado: 0,
  };

  for (const project of PROJECTS) {
    byStatus[project.status] += 1;
  }

  return {
    total: PROJECTS.length,
    byStatus,
  };
}
