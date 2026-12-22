import type { ImageMetadata } from "astro";

import contabilidad from "../assets/projects/contabilidad-api.jpg";
import crm from "../assets/projects/crm-ventas.jpg";
import facturador from "../assets/projects/facturador-sri.jpg";
import inventario from "../assets/projects/inventario-multibodega.jpg";
import nlp from "../assets/projects/nlp-tickets-es.jpg";
import nomina from "../assets/projects/nomina-ec.jpg";
import peuc from "../assets/projects/peuc.jpg";
import textrack from "../assets/projects/textrack.jpg";
import vision from "../assets/projects/vision-defectos-tela.jpg";
import vuln from "../assets/projects/vuln-manager.jpg";

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Localized = Record<Lang, string>;

export const GITHUB = "https://github.com/DiegoFranciscoG";
export const LINKEDIN = "https://www.linkedin.com/in/diego-francisco-g-61b793254/";
export const INSTAGRAM = "https://www.instagram.com/diego.granda.z/";
export const ALDABA = "https://aldaba-software.netlify.app/";

export interface Project {
  slug: string;
  name: string;
  image: ImageMetadata;
  imageAlt: Localized;
  tagline: Localized;
  description: Localized;
  stack: string[];
  repo: string;
  demo?: string;
}

export interface Experience {
  role: Localized;
  organization: string;
  organizationDetail?: Localized;
  period: Localized;
  points: Record<Lang, string[]>;
  link?: string;
}

export interface SkillGroup {
  name: Localized;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  url?: string;
}

export interface CertificationGroup {
  name: Localized;
  items: Certification[];
}

export interface OtherProject {
  name: string;
  description: Localized;
  stack: string;
  repo: string;
  demo?: string;
}

export interface ProjectGroup {
  area: Localized;
  items: OtherProject[];
}

const repo = (name: string) => `${GITHUB}/${name}`;

export const person = {
  name: "Diego Francisco Granda Zhingre",
  shortName: "Diego Granda",
  role: {
    es: "Desarrollador de Software · Backend y Full-Stack",
    en: "Software Developer · Backend & Full-Stack",
  },
  location: { es: "Cuenca, Ecuador", en: "Cuenca, Ecuador" },
  lead: {
    es: "Construyo software empresarial para Ecuador a partir de la norma oficial —SRI, IESS, Supercias y LOPDP— con pruebas automatizadas, integración continua y seguridad desde el primer commit.",
    en: "I build business software for Ecuador grounded in official regulations —tax authority, social security, companies regulator and data protection law— with automated tests, continuous integration and security from the first commit.",
  },
  availability: {
    es: "Disponibilidad inmediata · remoto, o presencial e híbrido en Cuenca",
    en: "Available now · remote, or on-site and hybrid in Cuenca",
  },
  languages: { es: "Español nativo · inglés técnico", en: "Spanish (native) · technical English" },
  photoAlt: { es: "Foto de Diego Francisco Granda Zhingre", en: "Photo of Diego Francisco Granda Zhingre" },
} as const;

export const projects: Project[] = [
  {
    slug: "textrack",
    name: "textrack",
    image: textrack,
    imageAlt: {
      es: "Tablero en vivo de textrack con OEE por módulo de costura y destajo por operario",
      en: "textrack live dashboard with OEE per sewing module and piece-rate pay per operator",
    },
    tagline: { es: "MES para plantas de confección", en: "Manufacturing execution system for garment plants" },
    description: {
      es: "Sigue cada prenda desde la orden de producción hasta el bulto con tickets QR firmados (HMAC), una app Android que escanea sin conexión, pago a destajo según el Código del Trabajo y OEE en vivo según ISO 22400-2.",
      en: "Tracks every garment from production order to bundle with HMAC-signed QR tickets, an offline-first Android scanner, piece-rate pay that follows Ecuador's Labor Code and live OEE per ISO 22400-2.",
    },
    stack: ["Java 25", "Spring Boot 4", "Angular 22", "Kotlin", "Jetpack Compose", "PostgreSQL"],
    repo: repo("textrack"),
  },
  {
    slug: "facturador-sri",
    name: "facturador-sri",
    image: facturador,
    imageAlt: {
      es: "Flujo de facturación electrónica: venta, XML, firma XAdES-BES, autorización del SRI y RIDE",
      en: "E-invoicing flow: sale, XML, XAdES-BES signature, SRI authorization and RIDE",
    },
    tagline: { es: "Punto de venta con facturación electrónica del SRI", en: "Point of sale with Ecuadorian e-invoicing" },
    description: {
      es: "Emite facturas y notas de crédito según el esquema offline del SRI: clave de acceso de 49 dígitos con módulo 11, XML validado con XSD, firma XAdES-BES, recepción, autorización y RIDE en PDF. 94 tests con el SRI simulado en WireMock.",
      en: "Issues invoices and credit notes under the SRI offline scheme: 49-digit access key with a mod-11 check digit, XSD-validated XML, XAdES-BES signature, submission, authorization and a PDF RIDE. 94 tests against a WireMock-simulated SRI.",
    },
    stack: ["Java", "Spring Boot 4", "Angular 22", "PostgreSQL", "WireMock", "Testcontainers"],
    repo: repo("facturador-sri"),
  },
  {
    slug: "vuln-manager",
    name: "vuln-manager",
    image: vuln,
    imageAlt: {
      es: "Tablero de vuln-manager con hallazgos priorizados por KEV, EPSS y plazos",
      en: "vuln-manager dashboard with findings prioritized by KEV, EPSS and deadlines",
    },
    tagline: { es: "Priorización de vulnerabilidades desde SBOM", en: "SBOM-driven vulnerability prioritization" },
    description: {
      es: "Ingesta SBOM CycloneDX, cruza cada componente con OSV.dev y lo enriquece con CISA KEV, SSVC, EPSS y NVD. Prioriza con una tabla de decisión explicable, calcula plazos según la BOD 26-04 y registra VEX con justificación.",
      en: "Ingests CycloneDX SBOMs, matches each component against OSV.dev and enriches it with CISA KEV, SSVC, EPSS and NVD. Prioritizes with an explainable decision table, computes BOD 26-04 deadlines and records justified VEX statements.",
    },
    stack: ["C#", ".NET 10", "Blazor", "EF Core", "PostgreSQL"],
    repo: repo("vuln-manager"),
  },
  {
    slug: "vision-defectos-tela",
    name: "vision-defectos-tela",
    image: vision,
    imageAlt: {
      es: "Inspección de tela con mapa de calor del defecto detectado",
      en: "Fabric inspection with a heat map of the detected defect",
    },
    tagline: { es: "Visión por computador para calidad textil", en: "Computer vision for textile quality control" },
    description: {
      es: "Detecta y localiza defectos en tela con PatchCore y los traduce a la decisión que usa la industria: 4 puntos ASTM D5430 por rollo y AQL ISO 2859-1 por lote. Entrenamiento reproducible, API con ONNX Runtime, MLflow y monitoreo de drift.",
      en: "Detects and localizes fabric defects with PatchCore and turns them into the decisions the industry uses: the ASTM D5430 four-point system per roll and ISO 2859-1 AQL per lot. Reproducible training, an ONNX Runtime API, MLflow and drift monitoring.",
    },
    stack: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Streamlit", "MLflow"],
    repo: repo("vision-defectos-tela"),
  },
  {
    slug: "peuc",
    name: "PEUC",
    image: peuc,
    imageAlt: {
      es: "Pantallas de la app P.E.U.C.: inicio, pregunta resuelta y simulacro",
      en: "P.E.U.C. app screens: home, solved question and mock exam",
    },
    tagline: {
      es: "App para el examen de admisión de la Universidad de Cuenca",
      en: "Admission exam prep app for the University of Cuenca",
    },
    description: {
      es: "Las 2737 preguntas del banco oficial 2026 con respuestas verificadas, justificaciones y simulacros con la calificación real del examen. Funciona sin conexión en Android, iPhone y web.",
      en: "All 2,737 questions from the official 2026 bank with verified answers, explanations and mock exams scored like the real test. Works offline on Android, iPhone and the web.",
    },
    stack: ["Flutter", "Dart", "SQLite", "Python"],
    repo: repo("PEUC"),
    demo: "https://diegofranciscog.github.io/PEUC/",
  },
  {
    slug: "nlp-tickets-es",
    name: "nlp-tickets-es",
    image: nlp,
    imageAlt: {
      es: "Demo que clasifica un ticket en español y lo enruta al equipo de fraude",
      en: "Demo classifying a Spanish ticket and routing it to the fraud team",
    },
    tagline: { es: "Clasificación de tickets de soporte en español", en: "Spanish support ticket classification" },
    description: {
      es: "Predice intención, categoría, urgencia y sentimiento, sugiere el equipo destino y pide revisión humana cuando el modelo duda. Anonimiza cédulas, RUC, teléfonos y nombres antes de guardar (LOPDP) y busca casos parecidos con pgvector.",
      en: "Predicts intent, category, urgency and sentiment, suggests the target team and asks for human review when the model is unsure. Masks national IDs, tax IDs, phone numbers and names before storage and finds similar cases with pgvector.",
    },
    stack: ["Python", "FastAPI", "ONNX Runtime", "PostgreSQL", "pgvector", "Streamlit"],
    repo: repo("nlp-tickets-es"),
  },
  {
    slug: "crm-ventas",
    name: "crm-ventas",
    image: crm,
    imageAlt: {
      es: "Pipeline kanban del CRM con oportunidades por etapa",
      en: "CRM kanban pipeline with opportunities by stage",
    },
    tagline: { es: "CRM B2B con cumplimiento de la LOPDP", en: "B2B CRM built for data protection compliance" },
    description: {
      es: "Pipeline kanban, cotizaciones en PDF con IVA del SRI y forecast de ventas, con registro de consentimientos, derechos del titular y un log inmutable de accesos a datos personales.",
      en: "Kanban pipeline, PDF quotes with Ecuadorian VAT and sales forecasting, plus consent records, data-subject rights and an immutable access log for personal data.",
    },
    stack: ["Java 25", "Spring Boot 4", "Angular 22", "PostgreSQL"],
    repo: repo("crm-ventas"),
  },
  {
    slug: "contabilidad-api",
    name: "contabilidad-api",
    image: contabilidad,
    imageAlt: {
      es: "Estado de situación financiera generado por contabilidad-api",
      en: "Balance sheet generated by contabilidad-api",
    },
    tagline: { es: "Motor de contabilidad por partida doble", en: "Double-entry accounting engine" },
    description: {
      es: "Plan de cuentas de la Supercias, asientos que no se guardan si no cuadran, periodos que se cierran de verdad y estados financieros NIIF para las PYMES en Excel y PDF. Tests por propiedades con jqwik.",
      en: "Chart of accounts from Ecuador's companies regulator, journal entries rejected unless they balance, real period closing and IFRS for SMEs financial statements in Excel and PDF. Property-based tests with jqwik.",
    },
    stack: ["Java 25", "Spring Boot 4", "PostgreSQL", "jqwik", "Testcontainers"],
    repo: repo("contabilidad-api"),
  },
  {
    slug: "nomina-ec",
    name: "nomina-ec",
    image: nomina,
    imageAlt: {
      es: "Panel de nómina con costo del empleador y parámetros legales vigentes",
      en: "Payroll dashboard with employer cost and current legal parameters",
    },
    tagline: { es: "Rol de pagos ecuatoriano 2026", en: "Ecuadorian payroll 2026" },
    description: {
      es: "IESS, décimos, fondos de reserva, vacaciones e impuesto a la renta con parámetros legales versionados por fecha: si cambia el SBU se registra una vigencia nueva sin recompilar, con auditoría de cada cambio.",
      en: "Social security, 13th and 14th salaries, reserve funds, vacations and income tax with date-versioned legal parameters: a new minimum wage is a new record, not a redeploy, and every change is audited.",
    },
    stack: ["Java 21", "Spring Boot", "Angular 22", "PostgreSQL"],
    repo: repo("nomina-ec"),
  },
  {
    slug: "inventario-multibodega",
    name: "inventario-multibodega",
    image: inventario,
    imageAlt: {
      es: "Kárdex valorizado con costo promedio y transferencia entre bodegas",
      en: "Valued stock ledger with average cost and a transfer between warehouses",
    },
    tagline: { es: "WMS multibodega con kárdex valorizado", en: "Multi-warehouse WMS with a valued stock ledger" },
    description: {
      es: "Kárdex con costo promedio ponderado (NIC 2), lotes con despacho FEFO, transferencias atómicas entre bodegas, conteo cíclico aprobado por otra persona y lectura de códigos GS1 y QR. 89 tests con 85 % de cobertura.",
      en: "Weighted-average costing (IAS 2), FEFO lot picking, atomic transfers between warehouses, cycle counts approved by a different person and GS1/QR scanning. 89 tests with 85% coverage.",
    },
    stack: ["Java 25", "Spring Boot 4", "PostgreSQL", "Testcontainers"],
    repo: repo("inventario-multibodega"),
  },
];

export const recentProjects: ProjectGroup[] = [
  {
    area: { es: "IA, datos y búsqueda", en: "AI, data & search" },
    items: [
      {
        name: "cpc-mini",
        description: {
          es: "Clasificador propio de compras públicas: de una descripción libre al código CPC, entrenado con datos abiertos del SERCOP y ejecutable en CPU.",
          en: "Custom public procurement classifier: from a free-text description to its CPC code, trained on SERCOP open data and runnable on CPU.",
        },
        stack: "Python",
        repo: repo("cpc-mini"),
      },
      {
        name: "memoria",
        description: {
          es: "Memoria local para agentes de IA: recuerda entre conversaciones, tapa secretos y datos personales antes de guardarlos y se conecta por MCP.",
          en: "Local memory for AI agents: remembers across conversations, masks secrets and personal data before saving and connects over MCP.",
        },
        stack: "Python · SQLite · MCP",
        repo: repo("memoria"),
      },
      {
        name: "lupa",
        description: {
          es: "Observatorio de la contratación pública: 2,25 millones de procesos del SERCOP con precio comparado, señales y SQL en el navegador.",
          en: "Public procurement observatory: 2.25 million SERCOP processes with price comparison, red flags and SQL in the browser.",
        },
        stack: "Rust · DuckDB · TypeScript",
        repo: repo("lupa"),
      },
      {
        name: "lexec",
        description: {
          es: "Buscador de jurisprudencia de la Corte Constitucional: búsqueda híbrida por párrafo, red de precedentes y citas verificables, con anonimización.",
          en: "Case law search for Ecuador's Constitutional Court: hybrid paragraph search, a precedent network and verifiable citations, with anonymization.",
        },
        stack: "Elixir · Phoenix LiveView · Meilisearch · Bumblebee",
        repo: repo("lexec"),
      },
      {
        name: "skillscope",
        description: {
          es: "Descubre y puntúa de 0 a 100 skills y plugins para agentes de código publicados en GitHub, con riesgos y evidencia.",
          en: "Finds and scores from 0 to 100 the skills and plugins for coding agents published on GitHub, with risks and evidence.",
        },
        stack: "Python",
        repo: repo("skillscope"),
        demo: "https://diegofranciscog.github.io/skillscope/",
      },
    ],
  },
  {
    area: { es: "Seguridad y DevSecOps", en: "Security & DevSecOps" },
    items: [
      {
        name: "hardening-lab",
        description: {
          es: "Laboratorio reproducible de endurecimiento: Lynis, OpenSCAP (CIS), docker-bench y Trivy antes y después, Ansible y detección de deriva.",
          en: "Reproducible hardening lab: Lynis, OpenSCAP (CIS), docker-bench and Trivy before and after, Ansible and drift detection.",
        },
        stack: "Python · Ansible · Docker",
        repo: repo("hardening-lab"),
        demo: "https://diegofranciscog.github.io/hardening-lab/",
      },
      {
        name: "lente",
        description: {
          es: "Ingeniería inversa de formatos y binarios en Linux: describes un formato en Lua y lo lee campo a campo, solo lectura.",
          en: "Reverse engineering of file formats and binaries on Linux: describe a format in Lua and it reads it field by field, read-only.",
        },
        stack: "Zig · Lua · Capstone · SQLite",
        repo: repo("lente"),
      },
    ],
  },
  {
    area: { es: "Full-stack y producto", en: "Full-stack & product" },
    items: [
      {
        name: "gchat",
        description: {
          es: "Convierte la hoja de cálculo de una pyme en un catálogo que los asistentes de IA pueden consultar (UCP y MCP), con vitrina web y pedido por WhatsApp.",
          en: "Turns a small business spreadsheet into a catalog AI assistants can query (UCP and MCP), with a storefront and WhatsApp orders.",
        },
        stack: "TypeScript · Node · Cloudflare Workers · D1",
        repo: repo("gchat"),
        demo: "https://gchat.diegofranciscog.workers.dev",
      },
      {
        name: "norte",
        description: {
          es: "Empleos de tecnología cerca de ti o remotos, con tu encaje explicado y lo que te falta; se actualiza solo con GitHub Actions.",
          en: "Tech jobs near you or remote, with your fit explained and what you are missing; it updates itself with GitHub Actions.",
        },
        stack: "Angular 22 · Spring Boot 4 · TypeScript",
        repo: repo("norte"),
        demo: "https://diegofranciscog.github.io/norte/",
      },
      {
        name: "abaco",
        description: {
          es: "PWA gratuita para estudiar las carreras económicas y administrativas: 61 materias con fuentes oficiales, ejercicios y modo sin conexión.",
          en: "Free PWA for business and economics students: 61 courses with official sources, exercises and offline mode.",
        },
        stack: "TypeScript",
        repo: repo("abaco"),
        demo: "https://diegofranciscog.github.io/abaco/",
      },
      {
        name: "helpdesk-net",
        description: {
          es: "Mesa de ayuda con SLA sobre el calendario laboral de Ecuador, tiempo real y sugerencias de IA con revisión humana.",
          en: "Help desk with SLAs on Ecuador's working calendar, real-time updates and AI suggestions with human review.",
        },
        stack: "C# · .NET 10 · Blazor · SignalR",
        repo: repo("helpdesk-net"),
      },
      {
        name: "unisfera",
        description: {
          es: "ERP universitario: matrícula, notas, pagos y becas con cada regla aplicada en base de datos, dominio e interfaz.",
          en: "University ERP: enrollment, grades, payments and scholarships, with every rule enforced in the database, the domain and the UI.",
        },
        stack: "Spring Boot 4 · Angular 22 · PostgreSQL 18",
        repo: repo("unisfera"),
      },
      {
        name: "hilvana",
        description: {
          es: "Base local para atender clientes por WhatsApp, Instagram, Messenger y Shopify: conectores oficiales, claves en Vault y app Flutter.",
          en: "Local-first base for customer support over WhatsApp, Instagram, Messenger and Shopify: official connectors, keys in Vault and a Flutter app.",
        },
        stack: "TypeScript · Deno · Flutter",
        repo: repo("hilvana"),
      },
      {
        name: "estrella",
        description: {
          es: "12 programas web gratuitos de dibujo, CAD, BIM, 3D y análisis solar para estudiantes de arquitectura.",
          en: "12 free web tools for drawing, CAD, BIM, 3D and solar analysis for architecture students.",
        },
        stack: "TypeScript",
        repo: repo("estrella"),
        demo: "https://estrella-panel.netlify.app",
      },
      {
        name: "turno-de-noche-nodo",
        description: {
          es: "Videojuego 3D educativo para aprender a operar un centro de datos: nueve turnos con tareas reales de energía, redes y respaldos.",
          en: "Educational 3D game to learn how to run a data center: nine shifts with real power, networking and backup tasks.",
        },
        stack: "TypeScript · Three.js",
        repo: repo("turno-de-noche-nodo"),
      },
    ],
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "HuellitasInteligentes",
    description: {
      es: "Proyecto de titulación: plataforma IoT para el cuidado de mascotas con app móvil, web y dispositivos ESP32.",
      en: "Capstone project: IoT pet-care platform with a mobile app, a web app and ESP32 devices.",
    },
    stack: "Spring Boot · Angular · Flutter · ESP32 · PostgreSQL",
    repo: repo("HuellitasInteligentes"),
  },
  {
    name: "athletesos",
    description: {
      es: "App personal de aprendizaje: calistenia, artes marciales, ajedrez, vocabulario y trivia.",
      en: "Personal learning app: calisthenics, martial arts, chess, vocabulary and trivia.",
    },
    stack: "Flutter · Spring Boot · PostgreSQL",
    repo: repo("athletesos"),
  },
  {
    name: "sistema-matricula-backend",
    description: { es: "API REST de matrícula estudiantil.", en: "Student enrollment REST API." },
    stack: "Spring Boot · JPA · MySQL",
    repo: repo("sistema-matricula-backend"),
  },
  {
    name: "ProyectoNube",
    description: {
      es: "Gestor de tareas con API REST documentada en OpenAPI.",
      en: "Task manager with an OpenAPI-documented REST API.",
    },
    stack: "Spring Boot · MongoDB · React",
    repo: repo("ProyectoNube"),
  },
  {
    name: "ServicioWEBSoapTaxi",
    description: {
      es: "Publicación y consumo de servicios web SOAP con contrato WSDL.",
      en: "Publishing and consuming SOAP web services with a WSDL contract.",
    },
    stack: "Java · SOAP · WSDL",
    repo: repo("ServicioWEBSoapTaxi"),
  },
];

export const experience: Experience[] = [
  {
    role: { es: "Desarrollador de software", en: "Software developer" },
    organization: "Aldaba Software",
    period: { es: "jun. 2026 – actualidad", en: "Jun 2026 – present" },
    points: {
      es: [
        "Equipo de desarrollo que creamos en Cuenca: páginas web, bots de WhatsApp, sistemas a medida y facturación electrónica del SRI para negocios.",
        "Bot de WhatsApp en Cloudflare con la API de Meta para atender clientes.",
      ],
      en: [
        "Development team we started in Cuenca: websites, WhatsApp bots, custom systems and e-invoicing for local businesses.",
        "WhatsApp bot on Cloudflare with Meta's API for customer support.",
      ],
    },
    link: ALDABA,
  },
  {
    role: { es: "Practicante de desarrollo de software", en: "Software development intern" },
    organization: "RENAFIPSE",
    organizationDetail: {
      es: "Red Nacional de Finanzas Populares y Solidarias del Ecuador",
      en: "Ecuador's National Network of Popular and Solidarity Finance",
    },
    period: { es: "dic. 2025 – feb. 2026", en: "Dec 2025 – Feb 2026" },
    points: {
      es: ["Prácticas preprofesionales en bases de datos.", "Desarrollo de aplicaciones en Java con NetBeans."],
      en: ["Pre-professional internship in databases.", "Java application development with NetBeans."],
    },
  },
  {
    role: { es: "Proyecto de titulación · Huellitas Inteligentes", en: "Capstone project · Huellitas Inteligentes" },
    organization: "Instituto Superior Tecnológico del Azuay",
    period: { es: "2026", en: "2026" },
    points: {
      es: [
        "Plataforma IoT para el cuidado de mascotas: backend Spring Boot, web Angular, app Flutter y firmware ESP32.",
        "Desplegada en producción con la app Android distribuida desde el propio servidor.",
      ],
      en: [
        "IoT pet-care platform: Spring Boot backend, Angular web app, Flutter mobile app and ESP32 firmware.",
        "Deployed to production, with the Android app distributed from the project's own server.",
      ],
    },
    link: repo("HuellitasInteligentes"),
  },
];

export const education = {
  degree: { es: "Tecnólogo Superior en Desarrollo de Software", en: "Higher Technologist in Software Development" },
  school: "Instituto Superior Tecnológico del Azuay",
  detail: {
    es: "Cuenca · carrera culminada en 2026 · en homologación en la Universidad Católica de Cuenca",
    en: "Cuenca · completed in 2026 · continuing toward an engineering degree at Universidad Católica de Cuenca",
  },
} as const;

export const skills: SkillGroup[] = [
  { name: { es: "Backend", en: "Backend" }, items: ["Java", "Spring Boot", "C#", ".NET", "Python", "FastAPI", "REST", "SOAP"] },
  {
    name: { es: "Frontend y móvil", en: "Frontend & mobile" },
    items: ["Angular", "TypeScript", "Blazor", "Astro", "Flutter", "Kotlin", "Jetpack Compose"],
  },
  {
    name: { es: "Datos e IA", en: "Data & AI" },
    items: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "PyTorch", "ONNX Runtime", "Power BI"],
  },
  {
    name: { es: "Calidad y DevOps", en: "Quality & DevOps" },
    items: ["JUnit 5", "Testcontainers", "pytest", "Vitest", "Docker", "GitHub Actions"],
  },
  {
    name: { es: "Seguridad y nube", en: "Security & cloud" },
    items: ["OWASP Top 10", "gitleaks", "SBOM", "AWS", "Google Cloud"],
  },
  {
    name: { es: "Otros lenguajes en proyectos", en: "Other languages in projects" },
    items: ["Rust", "Elixir", "Zig", "Deno"],
  },
];

export const certifications: CertificationGroup[] = [
  {
    name: { es: "Nube e infraestructura", en: "Cloud & infrastructure" },
    items: [
      { name: "AWS Technical Essentials", issuer: "AWS", year: 2026 },
      { name: "Google Cloud Fundamentals: Core Infrastructure", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8126586" },
      { name: "Getting Started with Google Kubernetes Engine", issuer: "Google Cloud", year: 2024, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8335301" },
      { name: "Essential Google Cloud Infrastructure: Core Services", issuer: "Google Cloud", year: 2024, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8289377" },
      { name: "Essential Google Cloud Infrastructure: Foundation", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8190482" },
      { name: "Elastic Google Cloud Infrastructure: Scaling and Automation", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8323829" },
      { name: "Preparing for Your Associate Cloud Engineer Journey", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8334221" },
      { name: "Perform Foundational Infrastructure Tasks in Google Cloud", issuer: "Google Cloud", year: 2024, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/6942617" },
      { name: "Google Cloud Computing Foundations: Networking", issuer: "Google Cloud", year: 2023, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/6729527" },
      { name: "Google Cloud Computing Foundations: Infrastructure", issuer: "Google Cloud", year: 2023, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/6684924" },
      { name: "Google Cloud Computing Foundations: Cloud Computing Fundamentals", issuer: "Google Cloud", year: 2023, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/6604631" },
      { name: "Cloud Computing", issuer: "Google", year: 2023, url: "https://skillshop.exceedlms.com/student/award/8p8NWQ8m8qcptrZ25odujvMg" },
    ],
  },
  {
    name: { es: "Desarrollo de software y web", en: "Software & web development" },
    items: [
      { name: "Python Essentials 1", issuer: "Cisco", year: 2026, url: "https://www.credly.com/badges/707e941b-df50-477e-8e17-4ab937f76b21" },
      { name: "Aprende SQL desde cero", issuer: "midudev", year: 2026, url: "https://certificados.midudev.com/b500678e-f12c-4baa-b7f7-1880198e8a92.pdf" },
      { name: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", year: 2024, url: "https://freecodecamp.org/certification/woasous/javascript-algorithms-and-data-structures-v8" },
      { name: "Responsive Web Design", issuer: "freeCodeCamp", year: 2024, url: "https://freecodecamp.org/espanol/certification/woasous/responsive-web-design" },
      { name: "Java Fundamentals Course For Beginners", issuer: "Udemy", year: 2024, url: "https://www.udemy.com/certificate/UC-1baf6d53-8698-4557-a049-8031f9486556/" },
      { name: "Bootstrap & React Bootcamp with Hands-On Projects", issuer: "Udemy", year: 2024, url: "https://www.udemy.com/certificate/UC-585a9d40-28fa-4064-8f83-2118b43853c7/" },
      { name: "Python Demonstrations For Practice Course", issuer: "Udemy", year: 2024, url: "https://www.udemy.com/certificate/UC-7e472bf9-60f3-41e5-8f57-18fa44e1b52e/" },
      { name: "JavaScript", issuer: "Sololearn", year: 2025, url: "https://www.sololearn.com/certificates/CC-ZPM9DJ77" },
      { name: "CSS Avanzado", issuer: "Desafío Latam", year: 2024, url: "https://cursos.desafiolatam.com/certificates/p1br09o0fl" },
      { name: "Front End Development: HTML", issuer: "Great Learning", year: 2024, url: "https://www.mygreatlearning.com/certificate/KLXXUIGU" },
      { name: "Front End Development: CSS", issuer: "Great Learning", year: 2024, url: "https://www.mygreatlearning.com/certificate/NDSXKLTT" },
      { name: "Bases de Git y GitHub", issuer: "Desafío Latam", year: 2024, url: "https://cursos.desafiolatam.com/certificates/geovpuzfqx" },
      { name: "Introducción a las habilidades profesionales en el desarrollo de software", issuer: "LinkedIn Learning", year: 2023, url: "https://www.linkedin.com/learning/certificates/e58869164078c2d4f3cabd480691aea55c9543666259ea76615db55fa90714c5" },
      { name: "Fundamentos esenciales de la programación", issuer: "LinkedIn Learning", year: 2023, url: "https://www.linkedin.com/learning/certificates/039a47f82ef9805ee181b724df77d5c75bac6db0f7eb7ce37f9aebbde2a0fa61" },
      { name: "Fundamentos de la programación: más allá de lo básico", issuer: "LinkedIn Learning", year: 2023, url: "https://www.linkedin.com/learning/certificates/0aeb58980b70329f4c414e1ad70267848bb92fe917e0becb7d8f613c297dfb21" },
      { name: "Introducción al Desarrollo Web: HTML y CSS", issuer: "Google", year: 2022 },
    ],
  },
  {
    name: { es: "IA, datos y BI", en: "AI, data & BI" },
    items: [
      { name: "Introduction to AI and Machine Learning on Google Cloud", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/12655940" },
      { name: "Google Cloud Computing Foundations: Data, ML, and AI", issuer: "Google Cloud", year: 2024, url: "https://www.skills.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/8335259" },
      { name: "Introduction to Generative AI", issuer: "Google Cloud", year: 2023, url: "https://www.cloudskillsboost.google/public_profiles/04c17f59-c775-4c12-b411-5f681170dfa7/badges/5986729" },
      { name: "Ciencia y Análisis de Datos", issuer: "HP LIFE", year: 2026, url: "https://api.life-global.org/learning/api/certificates/0bff202b-7c11-47b2-968e-bddf03a8e724" },
      { name: "Scientific Computing with Python", issuer: "freeCodeCamp", year: 2025, url: "https://freecodecamp.org/certification/woasous/scientific-computing-with-python-v7" },
      { name: "Data Visualization with Power BI", issuer: "Great Learning", year: 2024, url: "https://www.mygreatlearning.com/certificate/HUUEZLFP" },
      { name: "Get data with Power BI Desktop", issuer: "Microsoft Learn", year: 2024, url: "https://learn.microsoft.com/en-us/users/diegofranciscograndazhingre-5198/achievements/45qn8ack" },
      { name: "Use Excel Spreadsheets with Python", issuer: "Udemy", year: 2024, url: "https://www.udemy.com/certificate/UC-ca0cacd7-6974-421f-9b88-ebfe99aa06a1/" },
      { name: "Introduction to Data Analytics", issuer: "Simplilearn", year: 2024, url: "https://simpli-web.app.link/e/f92o5YNRQIb" },
      { name: "Taller Mujer y el poder de los datos en los negocios (WiDS Cuenca)", issuer: "EDEC EP", year: 2026 },
    ],
  },
  {
    name: { es: "Ciberseguridad e IoT", en: "Cybersecurity & IoT" },
    items: [
      { name: "Introduction to Cybersecurity", issuer: "Cisco", year: 2026, url: "https://www.credly.com/badges/8164aae8-5265-46de-98b3-9a6ef0eb8749" },
      { name: "Ciberseguridad en la era digital: protección de datos y desafíos emergentes", issuer: "Desafío Latam", year: 2024, url: "https://cursos.desafiolatam.com/certificates/7ddvxsb4d5" },
      { name: "Introducción a IoT", issuer: "Cisco", year: 2023 },
    ],
  },
  {
    name: { es: "Complementarias", en: "Additional" },
    items: [
      { name: "English for Developers & IT Professionals", issuer: "Desafío Latam", year: 2024, url: "https://cursos.desafiolatam.com/certificates/boad1qvy6b" },
      { name: "La planificación estratégica en la era de la IA", issuer: "HP LIFE", year: 2026, url: "https://api.life-global.org/learning/api/certificates/1b332521-86be-479e-aa52-31bfca2c2219" },
      { name: "Excel para principiantes enfocado a los negocios", issuer: "Udemy", year: 2024, url: "https://www.udemy.com/certificate/UC-38026699-50e8-4cb1-91b8-f17bf8254a52/" },
      { name: "Advanced Microsoft Word With Job Success", issuer: "Udemy", year: 2025, url: "https://www.udemy.com/certificate/UC-58c6a306-3544-4f0e-8788-8692bcfcaa80/" },
      { name: "Fundamentos de Marketing Digital", issuer: "Google", year: 2022 },
    ],
  },
];

export const certificationCount = certifications.reduce((total, group) => total + group.items.length, 0);
