import { l, type L } from "./types";

/**
 * SINGLE SOURCE OF TRUTH for prices and package contents.
 * Pricing tables, the calculator, the API and JSON-LD all read from here.
 * Change a number here and it changes everywhere.
 */

export const CRM_LICENSE_PRICE = 75;

export type OneTimeId = "crm" | "marketing" | "transformation";
export type MonthlyId = "presence" | "growth" | "premium";

export interface OneTimePackage {
  id: OneTimeId;
  price: number;
  /** Monthly CRM licence required to operate this package (billed separately). */
  crmLicense?: number;
  /** Value if the included services were bought individually. */
  anchorValue?: number;
  savings?: number;
  featured?: boolean;
  name: L;
  short: L;
  includes: L[];
  notIncluded: L[];
  /** Package ids whose full scope is included in this one. */
  contains?: OneTimeId[];
  cta: L;
}

export const oneTimePackages: OneTimePackage[] = [
  {
    id: "crm",
    price: 800,
    crmLicense: CRM_LICENSE_PRICE,
    name: l("CRM & Business Automation", "CRM y Automatización Empresarial"),
    short: l("Your sales system, set up professionally in GoHighLevel.", "Tu sistema de ventas, configurado profesionalmente en GoHighLevel."),
    includes: [
      l("Professional GoHighLevel setup", "Configuración profesional de GoHighLevel"),
      l("Up to 5 sales pipelines", "Hasta 5 pipelines de ventas"),
      l("Stages and opportunities configuration", "Configuración de etapas y oportunidades"),
      l("Basic follow-up automation", "Automatización básica de seguimiento"),
      l("Facebook and Instagram integration", "Integración de Facebook e Instagram"),
      l("WhatsApp integration (subject to approval)", "Integración de WhatsApp (sujeta a aprobación)"),
      l("Calendar setup", "Configuración de calendarios"),
      l("Lead-capture forms", "Formularios de captación"),
      l("Custom fields", "Campos personalizados"),
      l("Tags and segmentation", "Etiquetas y segmentación"),
      l("Internal notifications", "Notificaciones internas"),
      l("Lead assignment", "Asignación de prospectos"),
      l("Users and permissions", "Usuarios y permisos"),
      l("Team training", "Capacitación del equipo"),
      l("3 months of implementation support", "Tres meses de soporte de implementación"),
    ],
    notIncluded: [
      l("CRM licence ($75/month, billed separately)", "Licencia del CRM ($75/mes, se factura aparte)"),
      l("Advertising budget", "Inversión publicitaria"),
    ],
    cta: l("Get Started", "Comenzar"),
  },
  {
    id: "marketing",
    price: 1000,
    name: l("Social Media & Marketing Automation", "Redes Sociales y Automatización de Marketing"),
    short: l("A clean, trackable lead-generation foundation on Meta.", "Una base limpia y medible para captar prospectos en Meta."),
    includes: [
      l("Digital presence audit", "Auditoría de presencia digital"),
      l("Facebook, Instagram and TikTok optimisation", "Optimización de Facebook, Instagram y TikTok"),
      l("Profile and bio optimisation", "Optimización de perfiles y biografías"),
      l("Meta Business Portfolio setup", "Configuración de Meta Business Portfolio"),
      l("Ad account setup", "Configuración de cuenta publicitaria"),
      l("Meta Pixel and Conversions API where applicable", "Meta Pixel y Conversion API cuando corresponda"),
      l("Form integration with the CRM", "Integración de formularios con el CRM"),
      l("Initial Meta Ads campaign setup", "Configuración inicial de una campaña en Meta Ads"),
      l("Lead-capture automation", "Automatización de captación de prospectos"),
      l("Automatic replies", "Respuestas automáticas"),
      l("Initial graphic templates", "Plantillas gráficas iniciales"),
      l("Conversion tracking", "Seguimiento de conversiones"),
      l("Initial content and advertising strategy", "Estrategia inicial de contenido y publicidad"),
    ],
    notIncluded: [
      l("Monthly management", "Gestión mensual"),
      l("CRM licence ($75/month, billed separately)", "Licencia del CRM ($75/mes, se factura aparte)"),
      l("Advertising budget", "Inversión publicitaria"),
    ],
    cta: l("Get Started", "Comenzar"),
  },
  {
    id: "transformation",
    price: 4000,
    anchorValue: 4700,
    savings: 700,
    featured: true,
    contains: ["crm", "marketing"],
    name: l("Digital Business Transformation", "Transformación Digital Integral"),
    short: l("The complete foundation: CRM, marketing, website and local visibility.", "La base completa: CRM, marketing, página web y visibilidad local."),
    includes: [
      l("Everything in CRM & Business Automation", "Todo lo del paquete CRM y Automatización Empresarial"),
      l("Everything in Social Media & Marketing Automation", "Todo lo del paquete Redes Sociales y Automatización de Marketing"),
      l("Professional website of up to 8 pages", "Página web profesional de hasta 8 páginas"),
      l("Responsive design", "Diseño responsive"),
      l("Website–CRM integration", "Integración web con CRM"),
      l("Smart forms", "Formularios inteligentes"),
      l("Technical SEO", "SEO técnico"),
      l("Initial local SEO", "SEO local inicial"),
      l("Google Analytics", "Google Analytics"),
      l("Google Search Console", "Google Search Console"),
      l("Google Business Profile optimisation", "Optimización de Google Business Profile"),
      l("Categories and services optimisation", "Optimización de categorías y servicios"),
      l("Schema.org structured data", "Datos estructurados Schema.org"),
      l("AI-search optimisation", "Optimización para búsquedas con IA"),
      l("Review-request automation", "Automatización de solicitudes de reseñas"),
      l("Conversion tracking", "Seguimiento de conversiones"),
      l("Custom digital strategy", "Estrategia digital personalizada"),
      l("Training and support for 3 months", "Capacitación y soporte durante tres meses"),
    ],
    notIncluded: [
      l("CRM licence ($75/month, billed separately)", "Licencia del CRM ($75/mes, se factura aparte)"),
      l("Monthly management plans", "Planes mensuales de gestión"),
      l("Advertising budget", "Inversión publicitaria"),
    ],
    cta: l("Transform My Business", "Transformar mi negocio"),
  },
];

export interface MonthlyPlan {
  id: MonthlyId;
  price: number;
  popular?: boolean;
  name: L;
  short: L;
  /** Original content pieces TOTAL per month (distributed across contracted platforms). */
  content: { posts: number; reels: number; stories: number };
  platforms: number;
  metaCampaigns: number;
  includesGbp: boolean;
  includesWebMaintenance: boolean;
  includes: L[];
}

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: "presence",
    price: 650,
    name: l("Digital Presence", "Presencia Digital"),
    short: l("Consistent, professional social media for your business.", "Redes sociales profesionales y constantes para tu negocio."),
    content: { posts: 8, reels: 4, stories: 8 },
    platforms: 2,
    metaCampaigns: 0,
    includesGbp: false,
    includesWebMaintenance: false,
    includes: [
      l("Facebook and Instagram management", "Gestión de Facebook e Instagram"),
      l("8 graphic posts per month", "8 publicaciones gráficas mensuales"),
      l("4 Reels per month", "4 Reels mensuales"),
      l("8 stories per month", "8 historias mensuales"),
      l("Professional graphic design", "Diseño gráfico profesional"),
      l("Copywriting", "Copywriting"),
      l("Content calendar", "Calendario de contenido"),
      l("Scheduling and publishing", "Programación y publicación"),
      l("Basic comment monitoring", "Monitoreo básico de comentarios"),
      l("Monthly report", "Reporte mensual"),
      l("1 strategy meeting per month", "Una reunión estratégica mensual"),
    ],
  },
  {
    id: "growth",
    price: 1200,
    popular: true,
    name: l("Business Growth", "Crecimiento Empresarial"),
    short: l("Content plus paid media and lead follow-up.", "Contenido más publicidad pagada y seguimiento de prospectos."),
    content: { posts: 12, reels: 8, stories: 12 },
    platforms: 3,
    metaCampaigns: 2,
    includesGbp: false,
    includesWebMaintenance: false,
    includes: [
      l("Facebook, Instagram and TikTok management", "Gestión de Facebook, Instagram y TikTok"),
      l("12 graphic posts per month", "12 publicaciones gráficas mensuales"),
      l("8 Reels per month", "8 Reels mensuales"),
      l("12 stories per month", "12 historias mensuales"),
      l("Strategic scripts", "Guiones estratégicos"),
      l("Professional video editing", "Edición profesional de videos"),
      l("Management of up to 2 active Meta Ads campaigns", "Gestión de hasta 2 campañas activas en Meta Ads"),
      l("Ad creatives", "Creativos publicitarios"),
      l("A/B testing", "Pruebas A/B"),
      l("Weekly optimisation", "Optimización semanal"),
      l("CRM automation monitoring", "Monitoreo de automatizaciones CRM"),
      l("Lead follow-up tracking", "Seguimiento de prospectos"),
      l("Cost-per-lead analysis", "Análisis del costo por lead"),
      l("2 strategy meetings per month", "Dos reuniones estratégicas mensuales"),
      l("Monthly report", "Reporte mensual"),
    ],
  },
  {
    id: "premium",
    price: 2000,
    name: l("Digital Growth Premium", "Crecimiento Digital Premium"),
    short: l("A full growth department: content, ads, reputation and local SEO.", "Un departamento de crecimiento completo: contenido, anuncios, reputación y SEO local."),
    content: { posts: 16, reels: 12, stories: 20 },
    platforms: 4,
    metaCampaigns: 4,
    includesGbp: true,
    includesWebMaintenance: true,
    includes: [
      l("Management of up to 4 social networks", "Gestión de hasta 4 redes sociales"),
      l("16 graphic posts per month", "16 publicaciones gráficas mensuales"),
      l("12 Reels per month", "12 Reels mensuales"),
      l("20 stories per month", "20 historias mensuales"),
      l("Advanced content strategy", "Estrategia avanzada de contenido"),
      l("Management of up to 4 active Meta Ads campaigns", "Gestión de hasta 4 campañas activas en Meta Ads"),
      l("Remarketing", "Remarketing"),
      l("AI-assisted creatives", "Creativos con inteligencia artificial"),
      l("Google Business Profile management", "Gestión de Google Business Profile"),
      l("4 Google Business Profile posts per month", "4 publicaciones mensuales en GBP"),
      l("Reputation management", "Gestión de reputación"),
      l("Review responses", "Respuestas a reseñas"),
      l("Ongoing local SEO", "SEO local continuo"),
      l("AI-search optimisation", "Optimización para búsquedas con IA"),
      l("Basic website maintenance", "Mantenimiento web básico"),
      l("Automation optimisation", "Optimización de automatizaciones"),
      l("Conversion analysis", "Análisis de conversiones"),
      l("Weekly strategy meetings", "Reuniones estratégicas semanales"),
      l("Results dashboard", "Dashboard de resultados"),
    ],
  },
];

/** Standalone services (calculator). `includedIn` drives de-duplication. */
export interface Addon {
  id: "hosting" | "maintenance" | "gbp" | "metaAds" | "googleAds" | "localSeo";
  price: number;
  name: L;
  note?: L;
  includedInMonthly?: MonthlyId[];
}

export const addons: Addon[] = [
  { id: "hosting", price: 35, name: l("Web hosting", "Hosting web") },
  { id: "maintenance", price: 125, name: l("Website maintenance", "Mantenimiento web"), includedInMonthly: ["premium"] },
  { id: "gbp", price: 350, name: l("Google Business Profile management", "Gestión de Google Business Profile"), includedInMonthly: ["premium"] },
  {
    id: "metaAds",
    price: 500,
    name: l("Standalone Meta Ads management", "Gestión independiente de Meta Ads"),
    note: l("Base fee for ad spend up to $3,000/month.", "Tarifa base para inversión publicitaria de hasta $3,000 al mes."),
    includedInMonthly: ["growth", "premium"],
  },
  {
    id: "googleAds",
    price: 600,
    name: l("Standalone Google Ads management", "Gestión independiente de Google Ads"),
    note: l("Base fee for ad spend up to $3,000/month.", "Tarifa base para inversión publicitaria de hasta $3,000 al mes."),
  },
  { id: "localSeo", price: 750, name: l("Advanced local SEO", "SEO local avanzado") },
];

export const getOneTime = (id: OneTimeId) => oneTimePackages.find((p) => p.id === id)!;
export const getMonthly = (id: MonthlyId) => monthlyPlans.find((p) => p.id === id)!;
export const getAddon = (id: Addon["id"]) => addons.find((a) => a.id === id)!;

export const fmtUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/** Always-excluded items shown near any price. */
export const alwaysExcluded: L[] = [
  l("Advertising budget (paid directly to Meta/Google)", "Inversión publicitaria (se paga directamente a Meta/Google)"),
  l("Third-party licences and usage fees (CRM licence, SMS/WhatsApp usage, stock assets, domains)", "Licencias y consumos de terceros (licencia CRM, SMS/WhatsApp, recursos de stock, dominios)"),
  l("On-site filming (quoted separately)", "Grabaciones presenciales (cotizadas por separado)"),
  l("New features and custom development (quoted separately)", "Nuevas funcionalidades y desarrollos (cotizados por separado)"),
];
