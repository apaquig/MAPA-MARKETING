import { l } from "./types";
import type { Faq } from "./services";

/**
 * Global FAQ. Where the business has not defined a policy yet (delivery times,
 * asset ownership) the answer says it is confirmed in the written proposal —
 * it does NOT invent one. Search PENDING.md.
 */
export const faqs: (Faq & { id: string })[] = [
  {
    id: "cost",
    q: l("How much does it cost to hire MAPA MARKETING?", "¿Cuánto cuesta contratar MAPA MARKETING?"),
    a: l(
      "Implementation packages are one-time payments: $800 (CRM & Business Automation), $1,000 (Social Media & Marketing Automation) and $4,000 (Digital Business Transformation). Monthly management plans are $650, $1,200 or $2,000 per month. The CRM licence is $75/month and ad budget is always separate. Use the calculator to build your own estimate.",
      "Los paquetes de implementación son pagos únicos: $800 (CRM y Automatización Empresarial), $1,000 (Redes Sociales y Automatización de Marketing) y $4,000 (Transformación Digital Integral). Los planes mensuales son de $650, $1,200 o $2,000 al mes. La licencia del CRM cuesta $75/mes y la inversión publicitaria siempre es aparte. Usa la calculadora para armar tu estimado."
    ),
  },
  {
    id: "implementation-vs-monthly",
    q: l("What is the difference between implementation and monthly management?", "¿Cuál es la diferencia entre implementación y gestión mensual?"),
    a: l(
      "Implementation is a one-time project where we build your systems: CRM, ad accounts, tracking, website. Monthly management is ongoing work: creating content, running campaigns, optimising and reporting. Many clients start with an implementation and then add a monthly plan.",
      "La implementación es un proyecto único donde construimos tus sistemas: CRM, cuentas publicitarias, medición, página web. La gestión mensual es el trabajo continuo: crear contenido, gestionar campañas, optimizar y reportar. Muchos clientes comienzan con una implementación y luego agregan un plan mensual."
    ),
  },
  {
    id: "crm-includes",
    q: l("What does the CRM include?", "¿Qué incluye el CRM?"),
    a: l(
      "We configure GoHighLevel: up to 5 pipelines, stages, follow-up automations, Facebook/Instagram integration, WhatsApp (subject to approval), calendars, forms, custom fields, tags, internal notifications, lead assignment, users and permissions, and team training. The licence itself is $75/month, billed separately.",
      "Configuramos GoHighLevel: hasta 5 pipelines, etapas, automatizaciones de seguimiento, integración con Facebook/Instagram, WhatsApp (sujeto a aprobación), calendarios, formularios, campos personalizados, etiquetas, notificaciones internas, asignación de prospectos, usuarios y permisos, y capacitación. La licencia cuesta $75/mes y se factura aparte."
    ),
  },
  {
    id: "need-ads",
    q: l("Do I need to run ads?", "¿Necesito contratar publicidad?"),
    a: l(
      "No. Ads are one channel among several. Depending on your business, organic content, local search and automation may be the right place to start. We recommend what fits your goals on the strategy call.",
      "No. La publicidad es un canal entre varios. Según tu negocio, el contenido orgánico, la búsqueda local y la automatización pueden ser el mejor punto de partida. Te recomendamos lo que se ajusta a tus objetivos en la llamada estratégica."
    ),
  },
  {
    id: "ad-budget",
    q: l("Is the advertising budget included?", "¿El presupuesto publicitario está incluido?"),
    a: l(
      "No. Ad spend is paid directly to Meta, Google or other platforms and is separate from our fees. Our ad management uses a base fee for ad spend up to $3,000 per month.",
      "No. La inversión publicitaria se paga directamente a Meta, Google u otras plataformas y es independiente de nuestras tarifas. Nuestra gestión publicitaria usa una tarifa base para inversiones de hasta $3,000 al mes."
    ),
  },
  {
    id: "website-only",
    q: l("Can I hire only a website?", "¿Puedo contratar únicamente una página web?"),
    a: l(
      "Yes. A website is included in the Digital Business Transformation package, and we can quote a website-only project. Request a custom proposal and we will confirm scope and price.",
      "Sí. La página web está incluida en el paquete de Transformación Digital Integral y podemos cotizar un proyecto solo de web. Solicita una propuesta personalizada y confirmaremos alcance y precio."
    ),
  },
  {
    id: "automation-only",
    q: l("Can I hire only automations?", "¿Puedo contratar solo automatizaciones?"),
    a: l(
      "Yes. The CRM & Business Automation package ($800 one-time + $75/month licence) is designed exactly for that.",
      "Sí. El paquete CRM y Automatización Empresarial ($800 de pago único + licencia de $75/mes) está diseñado justo para eso."
    ),
  },
  {
    id: "spanish",
    q: l("Do you work with Spanish-speaking businesses?", "¿Trabajan con empresas que hablan español?"),
    a: l(
      "Yes. We work in English and Spanish, and can create bilingual websites, content and customer communications.",
      "Sí. Trabajamos en español e inglés, y podemos crear páginas web, contenido y comunicaciones bilingües."
    ),
  },
  {
    id: "outside-nj",
    q: l("Do you serve businesses outside New Jersey?", "¿Atienden negocios fuera de New Jersey?"),
    a: l(
      "Yes. Our main focus is New Jersey, New York and Pennsylvania, but our services are delivered remotely and we can work with businesses across the United States.",
      "Sí. Nuestro enfoque principal es New Jersey, New York y Pennsylvania, pero entregamos nuestros servicios de forma remota y podemos trabajar con negocios en todo Estados Unidos."
    ),
  },
  {
    id: "timeline",
    q: l("How long does an implementation take?", "¿Cuánto tiempo tarda una implementación?"),
    a: l(
      "It depends on the package, how quickly you provide access, content and approvals, and the integrations needed. We confirm a written timeline in your proposal before any work starts.",
      "Depende del paquete, de qué tan rápido nos entregues accesos, contenido y aprobaciones, y de las integraciones necesarias. Confirmamos un cronograma por escrito en tu propuesta antes de comenzar."
    ),
  },
  {
    id: "measure",
    q: l("How are results measured?", "¿Cómo se miden los resultados?"),
    a: l(
      "We set up conversion tracking and connect leads to your CRM, so reports can show enquiries, cost per lead, sources and bookings. Monthly plans include a monthly report and strategy meetings.",
      "Configuramos medición de conversiones y conectamos los prospectos a tu CRM, de modo que los reportes muestren consultas, costo por lead, fuentes y citas. Los planes mensuales incluyen reporte mensual y reuniones estratégicas."
    ),
  },
  {
    id: "cancel",
    q: l("What happens if I cancel my monthly plan?", "¿Qué sucede si cancelo mi mensualidad?"),
    a: l(
      "Management services have an initial 3-month term and can be cancelled with 30 days' written notice. Monthly fees are paid in advance. These terms are a draft pending legal review and will be confirmed in your agreement.",
      "Los servicios de gestión tienen una permanencia inicial de tres meses y se cancelan con 30 días de aviso previo por escrito. Las mensualidades se pagan por adelantado. Estas condiciones son un borrador sujeto a revisión legal y se confirmarán en tu contrato."
    ),
  },
  {
    id: "guarantee",
    q: l("Do you guarantee sales or Google rankings?", "¿Garantizan ventas o posicionamiento en Google?"),
    a: l(
      "No. Nobody can honestly guarantee sales, rankings or appearing in AI answers. We build and optimise the systems that influence those outcomes, track them transparently and report what we see.",
      "No. Nadie puede garantizar con honestidad ventas, posiciones o aparecer en respuestas de IA. Construimos y optimizamos los sistemas que influyen en esos resultados, los medimos con transparencia y reportamos lo que vemos."
    ),
  },
  {
    id: "ownership",
    q: l("Who owns the ad accounts and digital assets?", "¿Quién es propietario de las cuentas publicitarias y los activos digitales?"),
    a: l(
      "Ownership of accounts and deliverables is defined in your written agreement. Our intent is for you to be the business owner of your ad accounts, but the exact terms are confirmed in the contract, not on this page.",
      "La propiedad de las cuentas y los entregables se define en tu contrato por escrito. Nuestra intención es que tú seas el propietario de tus cuentas publicitarias, pero los términos exactos se confirman en el contrato, no en esta página."
    ),
  },
];

/** The 6 shown on the home page. */
export const homeFaqIds = ["cost", "implementation-vs-monthly", "ad-budget", "spanish", "guarantee", "ownership"];
