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
      'Motor de facturación electrónica (Hacienda v4.4) en monolito modular: generación XML validada por XSD, firma XAdES-EPES, cola idempotente y consecutivo transaccional en PostgreSQL.',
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
      'Cada decisión queda en un ADR; hay más de veinte.',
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
      'En desarrollo. Hecho: dominio, XML de factura y tiquete, firma, cliente con simulador, consecutivo transaccional, archivo inmutable, cola y consulta del estado. El primer envío real está bloqueado: Hacienda entrega credenciales de pruebas solo con inscripción en el RUT, que aún no existe.',
    disclaimer: 'Nada de esto es asesoría legal o tributaria.',
    metrics: [
      { label: 'NORMATIVA', value: 'Hacienda v4.4' },
      { label: 'FIRMA', value: 'XAdES-EPES' },
      { label: 'ADRs', value: '20+ documentados' },
      { label: 'ENVÍO REAL', value: 'Bloqueado (RUT)' },
    ],
  },
  {
    code: 'INV-002',
    slug: 'app-apart',
    title: 'App de cobros de alquiler',
    status: 'En desarrollo',
    summary:
      'App Android para gestionar propiedades, inquilinos y cobros de alquiler sin conexión, con recordatorios locales y asistente de voz opcional en español vía proxy.',
    categories: ['alquileres', 'móvil', 'android', 'sin conexión'],
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Cloudflare Workers'],
    problem:
      'Un arrendador necesita llevar el control de propiedades, inquilinos y cobros de alquiler con recordatorios puntuales sin depender de Internet ni exponer datos sensibles en la nube.',
    solution:
      'App Android nativa con Room (SQLite) que calcula cobros mensuales, dispara alarmas exactas (3, 2, 1 y 0 días), ofrece resumen semanal, calendario, contacto por WhatsApp/llamada y respaldo JSON versionado. Incorpora además un asistente de voz opcional en español (CHG-005) mediante proxy en Cloudflare Workers (K2-CF) y confirmación visual obligatoria.',
    keyDecisions: [
      'Android nativo en Kotlin (Android 13+), Jetpack Compose y Material 3.',
      'Room (SQLite) como única fuente de verdad local, con respaldo JSON versionado y backup de Android bloqueado.',
      'Recordatorios con alarmas exactas reconstruidas tras reinicio, cambios y permisos.',
      'Asistente de voz opcional aislado tras proxy Cloudflare Workers (K2-CF) y Tink/Keystore/DataStore, sin exponer la API key en el APK.',
    ],
    verification: {
      tested: [
        'H0–H6 y CHG-003 verificados en moto g72 (Android 13): reinicio reconstruye alarmas tras el primer desbloqueo, modo avión, deep idle y respaldo JSON.',
        'Suite automatizada (22 nov 2026): 106 pruebas unitarias JVM pasando (2 spike online omitidas sin clave), 0 errores de Lint y 65/65 pruebas instrumentadas en moto g72 (2 omitidas por diseño).',
        'Worker K2-CF en vivo verificado (403, 413 y 200 con gemini-3.1-flash-lite) y app-release.apk firmado auditado (5 permisos exactos, 0 fugas de clave).',
      ],
      notTested: [
        'Pendiente: veredicto final de Gate G5 QA, instalación del nuevo app-release.apk firmado en el teléfono del dueño y pruebas interactivas de voz/CHG-003 (TC-025, TC-035, TC-036–TC-038, TC-043).',
      ],
    },
    statusAndNextSteps:
      'Hitos H0–H6 y asistente de voz v1 (CHG-005) implementados y verificados en compilación debug. En Gate G5 QA previo a instalar el APK release firmado; en paralelo avanza el plan CHG-006 (chat de texto) y la documentación del sistema web en Django/PostgreSQL (borradores Fases 1–5).',
    metrics: [
      { label: 'PLATAFORMA', value: 'Android 13+' },
      { label: 'PRUEBAS', value: '106 JVM · 65 disp.' },
      { label: 'ALERTAS', value: '3, 2, 1 y 0 días' },
      { label: 'VOZ (CHG-005)', value: 'K2-CF + Flash-Lite' },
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
      'DOCX y PDF generados a mano, sin librerías, según el orden de prioridad del dueño (DOCX, PDF, Markdown opcional).',
      'Se propone que el usuario ajuste la región de texto, porque en las primeras pruebas (emulador, 5 fotos) el error de carácter fue de 11 a 26 % en páginas inclinadas.',
    ],
    verification: {
      tested: [
        'Medido en un único teléfono Android 13 y en una sola ejecución, con 25 fotos ya vistas y región propuesta automáticamente: 6,4 s por página de media (máximo 9,1 s, 0 de 25 por encima de 10 s) y error de carácter (CER) medio de 13,0 %, con 13 de 25 fotos en 5 % o menos.',
        'Fotos nuevas del 9 de noviembre de 2026, con la cámara del sistema y no la de la app, de un solo libro, con referencias escritas por el agente y región propuesta: CER de 0,24 % a 1,62 % en 4 fotos de una página densa, y 5,27 % en otra foto de un segundo lote, que tenía una sola referencia.',
        'Correcciones del 9 nov 2026: RotationPolicy.score restringido a líneas horizontales (foto problemática pasó de CER 85 % a 4,4 %); retirado el umbral de Otsu en esquinas que cortaba texto; plan de calidad OI-045 elevó cobertura de 13 % a 62 %.',
      ],
      notTested: [
        'No medido: el error con la región ajustada por el usuario en el flujo completo y el funcionamiento en modo avión. Tampoco se probó en otros dispositivos.',
      ],
      notes: ['La elección de la pila (ADR-0001) sigue en estado «Propuesto».'],
    },
    statusAndNextSteps:
      'Prototipo construido y probado en parte (hitos M1 a M4). Siguen pendientes la validación con fotos nuevas tomadas con la app, el cierre de requisitos y la aprobación formal.',
    metrics: [
      { label: 'VELOCIDAD', value: '6,4 s / página' },
      { label: 'CER MEDIO', value: '13,0 % (25 fotos)' },
      { label: 'LOTE NUEVO', value: '0,24 %–1,62 %' },
      { label: 'PERMISO', value: 'Solo cámara' },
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
      'Fase 0 (investigación). Siguen la consulta sobre la licencia de los datos, una prueba de calidad de los resúmenes en español con licitaciones reales, los requisitos y la arquitectura técnica.',
    metrics: [
      { label: 'FASE', value: 'Fase 0 (Inv.)' },
      { label: 'DATOS OCT 2026', value: '25 CSV / 549 MB' },
      { label: 'PROCEDIMIENTOS', value: '3 625 analizados' },
      { label: 'CÓDIGO', value: 'Sin código aún' },
    ],
  },
] as const;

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
