// Fuente única de textos, enlaces y configuración de marca para StackSF.

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetric {
  readonly value: string;
  readonly label: string;
}

export interface LiveDeployment {
  readonly name: string;
  readonly domain: string;
  readonly url: string;
  readonly category: string;
}

export interface ServiceItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface CaseStudyItem {
  readonly id: string;
  readonly index: string;
  readonly clientName: string;
  readonly clientSector: string;
  readonly domain: string;
  readonly liveUrl: string;
  readonly title: string;
  readonly problem: string;
  readonly solution: string;
  readonly impact: string;
  readonly keyMetric: string;
  readonly stack: readonly string[];
}

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly output: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly siteUrl: string;
  readonly email: string;
  readonly location: string;
  readonly responseSla: string;
  readonly logo: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
  readonly mark: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: "StackSF",
  siteUrl: "https://stacksf.com",
  email: "stacksf64@gmail.com",
  location: "Colombia · Ingeniería remota para Latinoamérica",
  responseSla: "Respuesta técnica en menos de 24 horas hábiles.",
  logo: {
    src: "/brand/stacksf-logo.png",
    width: 736,
    height: 266,
    alt: "StackSF — Desarrollo de software a la medida",
  },
  mark: {
    src: "/brand/stacksf-mark.png",
    width: 225,
    height: 264,
    alt: "Isotipo cubo de 3 capas StackSF",
  },
  seo: {
    title: "StackSF — Desarrollo de Software a la Medida para Empresas",
    description:
      "Diseñamos y construimos plataformas web, sistemas de reservas, pasarelas de pago y software interno a la medida con arquitectura limpia y despliegues verificables en producción.",
  },
};

export const navigationContent = {
  links: [
    { label: "Servicios", href: "#servicios" },
    { label: "Casos de Éxito", href: "#casos-de-exito" },
    { label: "Proceso", href: "#proceso" },
  ] satisfies readonly NavItem[],
  cta: {
    label: "Hablemos",
    href: "#contacto",
  },
} as const;

export const heroContent = {
  eyebrow: "Ingeniería de software a la medida · B2B",
  headlineLeading: "Diseñamos y construimos el software que ",
  headlineAccent: "hace operar tu negocio.",
  subheadline:
    "Ingeniería full-stack, arquitectura backend sólida e interfaces pensadas para conversión real. Construimos plataformas web, sistemas operativos y flujos transaccionales listos para producción, sin deuda técnica oculta.",
  primaryCta: {
    label: "Agendar diagnóstico",
    href: "#contacto",
  },
  secondaryCta: {
    label: "Ver proyectos en vivo",
    href: "#casos-de-exito",
  },
  deploymentsCard: {
    label: "En producción",
    title: "Sistemas reales operando con clientes",
    stackSummary: "Next.js · TypeScript · Spring Boot · PostgreSQL",
    items: [
      {
        name: "Bee Max Apicultura",
        domain: "beemaxapicultura.com",
        url: "https://beemaxapicultura.com/",
        category: "E-commerce, pagos Bold y trazabilidad",
      },
      {
        name: "RQ Peluquería",
        domain: "rqpeluqueria.com",
        url: "https://rqpeluqueria.com",
        category: "Reservas sin cruces y panel admin",
      },
    ] satisfies readonly LiveDeployment[],
  },
  proofPoints: [
    {
      value: "2 semanas",
      label: "Ciclos iterativos con entregables verificables en entornos reales",
    },
    {
      value: "100% tuyo",
      label: "Código fuente, infraestructura y documentación desde el día uno",
    },
    {
      value: "Trato directo",
      label: "Hablas directamente con quienes diseñan, programan y despliegan",
    },
  ] satisfies readonly HeroMetric[],
} as const;

export const capabilitiesTicker = [
  "Next.js & React",
  "TypeScript Estricto",
  "Spring Boot & Java",
  "PostgreSQL & Prisma",
  "Pasarelas de Pago",
  "Webhooks HMAC-SHA256",
  "Google OAuth & 2FA",
  "Sistemas Multiárea",
  "APIs & Automatización",
  "Arquitectura Cloud",
] as const;

export const servicesContent = {
  eyebrow: "Servicios",
  title: "Capacidades técnicas orientadas a resolver cuellos de botella reales",
  description:
    "No vendemos plantillas recicladas ni promesas genéricas. Diseñamos e implementamos software de punta a punta con criterios estrictos de seguridad, rendimiento y mantenimiento.",
  items: [
    {
      id: "fullstack",
      index: "01",
      title: "Desarrollo Web Full-Stack",
      description:
        "Plataformas web, portales de clientes y comercios digitales hechos a la medida, enfocados en velocidad, SEO técnico y claridad de uso.",
      deliverables: [
        "Frontend en Next.js / React con TypeScript estricto",
        "Backend tipado (Spring Boot o Node.js) y base de datos PostgreSQL",
        "Autenticación segura (OAuth, JWT, 2FA) y control de roles",
      ],
    },
    {
      id: "internal-systems",
      index: "02",
      title: "Sistemas Internos y Automatización",
      description:
        "Reemplazamos agendas manuales, hojas de cálculo frágiles y procesos dispersos por herramientas operativas adaptadas a tus reglas reales.",
      deliverables: [
        "Paneles administrativos, agendas multiárea y gestión de catálogo",
        "Integración con WhatsApp, Google Calendar y correo transaccional",
        "Reglas de negocio validadas desde base de datos sin solapamientos",
      ],
    },
    {
      id: "cloud-apis",
      index: "03",
      title: "Arquitectura Cloud, Pagos y APIs",
      description:
        "Construimos integraciones críticas con pasarelas de pago, webhooks firmados y servicios observables listos para operar sin fricción.",
      deliverables: [
        "Integración de pasarelas de pago con firmas criptográficas y webhooks",
        "APIs REST documentadas, rate limiting y protección anti-bots",
        "Despliegue automatizado, migraciones seguras y monitoreo",
      ],
    },
    {
      id: "product-mvp",
      index: "04",
      title: "Diseño de Producto y MVP",
      description:
        "Definimos arquitectura, flujos críticos y alcance exacto antes de programar de más, para salir al mercado rápido con base sólida.",
      deliverables: [
        "Discovery técnico, priorización y definición de reglas de negocio",
        "Diseño UI/UX enfocado en conversión y baja fricción móvil",
        "Primera versión en producción lista para evolucionar sin reescrituras",
      ],
    },
  ] satisfies readonly ServiceItem[],
} as const;

export const caseStudiesContent = {
  eyebrow: "Casos de Éxito",
  title: "Proyectos reales desplegados y operando en producción",
  description:
    "Cada plataforma nació para resolver reglas operativas concretas. Puedes abrir ambos dominios en vivo y verificar el nivel de ingeniería y diseño.",
  items: [
    {
      id: "beemax-apicultura",
      index: "01",
      clientName: "Bee Max Apicultura",
      clientSector: "Agrotech · Apicultura Sostenible y Ecoturismo",
      domain: "beemaxapicultura.com",
      liveUrl: "https://beemaxapicultura.com/",
      title:
        "Plataforma de adopción de colmenas, recaudo con Bold y trazabilidad en vivo",
      problem:
        "Necesitaban unificar en un solo canal la adopción y compra de colmenas, la cotización de visitas guiadas con tarifas dinámicas según días festivos en Colombia, el cobro en línea seguro y el seguimiento transparente para cada cliente.",
      solution:
        "Desarrollamos una arquitectura desacoplada con Next.js 16 y Spring Boot 3 (Java 17) sobre PostgreSQL: pasarela de pagos Bold con firma SHA-256 y verificación criptográfica de webhooks HMAC-SHA256, algoritmo propio de calendario de festivos colombianos, registro con Google OAuth, 2FA, rate limiting, certificados digitales HD y bitácora fotográfica por colmena.",
      impact:
        "Operación comercial y administrativa centralizada: activación automática únicamente tras confirmación criptográfica del pago, portal de autogestión para clientes ('Mi Cuenta') y panel operativo completo para visitas, colmenas y catálogo.",
      keyMetric: "Pagos SHA-256 · Bitácora en vivo",
      stack: [
        "Next.js 16",
        "TypeScript",
        "Spring Boot 3",
        "Java 17",
        "PostgreSQL",
        "Bold Payments",
      ],
    },
    {
      id: "rq-peluqueria",
      index: "02",
      clientName: "RQ Peluquería",
      clientSector: "Servicios y Bienestar · Operación Multiárea",
      domain: "rqpeluqueria.com",
      liveUrl: "https://rqpeluqueria.com",
      title:
        "Sistema de reservas sin cruces de horario, autogestión y panel administrativo",
      problem:
        "Coordinar citas manualmente entre dos áreas independientes (peluquería/barbería y uñas/maquillaje) con horarios límite distintos por tipo de servicio generaba riesgo de solapamientos, carga operativa por mensajes y catálogo desactualizado.",
      solution:
        "Construimos una aplicación full-stack en Next.js 15, TypeScript, Prisma y PostgreSQL con restricción btree_gist en base de datos para impedir cruces dentro de cada área, confirmación en un clic vía WhatsApp, links mágicos firmados con HMAC-SHA256 para reprogramar o cancelar, sincronización automática con Google Calendar y panel admin con gestión de horarios y productos.",
      impact:
        "Agendamiento en línea 24/7 con cero cruces de horario, sincronización en tiempo real con el calendario del salón, flujo de baja fricción sin registro obligatorio para el cliente y control centralizado de precios, servicios e inventario.",
      keyMetric: "Cero cruces · Sync Google Calendar",
      stack: [
        "Next.js 15",
        "TypeScript",
        "PostgreSQL",
        "Prisma ORM",
        "Auth.js",
        "Google Calendar API",
      ],
    },
  ] satisfies readonly CaseStudyItem[],
} as const;

export const processContent = {
  eyebrow: "Cómo Trabajamos",
  title: "Un proceso predecible para reducir riesgo e incertidumbre",
  description:
    "Claridad técnica desde el primer día. Sabes exactamente qué se construye en cada iteración, qué decisiones se toman y cuándo sale a producción.",
  steps: [
    {
      number: "01",
      title: "Diagnóstico",
      description:
        "Analizamos tu operación, reglas de negocio y cuellos de botella para definir exactamente qué conviene construir y con qué prioridad.",
      output: "Entregable: Diagnóstico técnico y alcance",
    },
    {
      number: "02",
      title: "Arquitectura y Diseño",
      description:
        "Modelamos base de datos, integraciones, flujos de interfaz y criterios de seguridad con una hoja de ruta clara antes de escribir código de más.",
      output: "Entregable: Arquitectura y prototipo clave",
    },
    {
      number: "03",
      title: "Desarrollo Iterativo",
      description:
        "Entregamos incrementos funcionales cada dos semanas con tipado estricto, pruebas automatizadas y despliegues verificables en ambientes reales.",
      output: "Entregable: Avances desplegados cada 14 días",
    },
    {
      number: "04",
      title: "Despliegue y Evolución",
      description:
        "Publicamos en producción con dominio propio, seguridad verificada, documentación clara y acompañamiento continuo o transferencia a tu equipo.",
      output: "Entregable: Sistema en producción y handover",
    },
  ] satisfies readonly ProcessStep[],
} as const;

export const contactContent = {
  eyebrow: "Contacto",
  title: "Cuéntanos qué necesitas construir.",
  description:
    "Compártenos el contexto básico de tu proyecto. Te respondemos en menos de 24 horas hábiles para coordinar una conversación técnica directa, sin presentaciones comerciales innecesarias.",
  expectations: [
    "Revisión directa de tu caso por ingeniería, no un guion de ventas.",
    "Evaluación honesta de arquitectura, tiempos estimados y enfoque recomendado.",
    "Confidencialidad total sobre la información y reglas de tu negocio.",
  ] as readonly string[],
  form: {
    nameLabel: "Nombre completo",
    namePlaceholder: "Ej. Camila Herrera",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "camila@empresa.com",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "+57 300 000 0000",
    companyLabel: "Empresa",
    companyPlaceholder: "Ej. Grupo Comercial del Pacífico",
    briefLabel: "¿Qué necesitas construir?",
    briefPlaceholder:
      "Cuéntanos brevemente el problema operativo, la plataforma o sistema que necesitan desarrollar y si tienen una fecha objetivo.",
    submitLabel: "Solicitar diagnóstico",
    submittingLabel: "Enviando solicitud...",
    successTitle: "Recibimos tu solicitud de diagnóstico.",
    successMessage:
      "Revisaremos el contexto y te escribiremos en menos de 24 horas hábiles por correo o WhatsApp.",
    resetLabel: "Enviar otra consulta",
  },
} as const;

export const footerContent = {
  statement:
    "Desarrollo de software a la medida para empresas que necesitan sistemas confiables, bien diseñados y listos para operar en producción.",
  linksTitle: "Navegación",
  projectsTitle: "En producción",
  contactTitle: "Contacto directo",
  links: [
    { label: "Servicios", href: "#servicios" },
    { label: "Casos de Éxito", href: "#casos-de-exito" },
    { label: "Cómo Trabajamos", href: "#proceso" },
    { label: "Contacto", href: "#contacto" },
  ] satisfies readonly NavItem[],
} as const;

export interface CookieInventoryItem {
  readonly name: string;
  readonly provider: string;
  readonly category: string;
  readonly purpose: string;
  readonly duration: string;
}

export const cookieContent = {
  eyebrow: "Cookies",
  title: "Respetamos tu privacidad.",
  description:
    "Usamos una cookie técnica esencial para recordar tu preferencia y, solo si lo aceptas, habilitaremos cookies de analítica opcional para mejorar el sitio.",
  acceptLabel: "Aceptar todas",
  essentialLabel: "Solo esenciales",
  policyLabel: "Política de cookies",
  settingsLabel: "Configurar cookies",
  closeLabel: "Cerrar aviso de cookies",
  statusLabel: {
    all: "Preferencia actual: Todas aceptadas",
    essential: "Preferencia actual: Solo esenciales",
  },
  policyPage: {
    eyebrow: "Transparencia técnica",
    title: "Política de Cookies",
    updatedAt: "Última actualización: diciembre de 2026",
    intro:
      "En StackSF explicamos con claridad qué cookies utiliza este sitio, para qué sirven y cómo puedes cambiar o eliminar tu preferencia en cualquier momento.",
    backLabel: "Volver al inicio",
    whatAreTitle: "Qué son las cookies",
    whatAreBody:
      "Las cookies son pequeños archivos de texto que el navegador almacena al visitar un sitio web. Sirven para recordar configuraciones técnicas básicas y, cuando el usuario lo autoriza, medir el rendimiento de las páginas.",
    inventoryTitle: "Cookies activas en este sitio",
    inventoryNote:
      "Hoy no cargamos rastreadores publicitarios ni cookies de terceros. Si en el futuro activamos herramientas de analítica opcional, únicamente se cargarán cuando selecciones «Aceptar todas».",
    inventory: [
      {
        name: "stacksf_cookie_consent",
        provider: "StackSF (propia)",
        category: "Esencial / Técnica",
        purpose:
          "Guarda tu elección de consentimiento (essential o all) para no volver a mostrarte el aviso en cada visita.",
        duration: "180 días",
      },
    ] satisfies readonly CookieInventoryItem[],
    manageTitle: "Cómo gestionar o revocar tu decisión",
    manageBody:
      "Puedes actualizar tu preferencia en cualquier momento desde el siguiente botón o desde el enlace «Configurar cookies» en el pie de página. También puedes bloquear o borrar cookies directamente desde la configuración de tu navegador (Chrome, Firefox, Safari o Edge).",
    contactTitle: "Consultas sobre privacidad",
    contactBody:
      "Si tienes dudas sobre el uso de cookies o el tratamiento de datos en el formulario de contacto, escríbenos directamente a",
  },
} as const;
