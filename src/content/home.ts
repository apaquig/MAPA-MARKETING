import { l, type L } from "./types";

export const problems: { icon: string; problem: L; fix: L }[] = [
  {
    icon: "MessageCircleWarning",
    problem: l("You get messages, but you lose leads.", "Recibes mensajes, pero pierdes prospectos."),
    fix: l("One CRM inbox, instant replies and follow-up reminders so no one waits.", "Una sola bandeja en el CRM, respuestas inmediatas y recordatorios para que nadie espere."),
  },
  {
    icon: "CalendarX2",
    problem: l("You post content without a strategy.", "Publicas contenido sin una estrategia."),
    fix: l("A content plan tied to your offers, with a calendar and a monthly review.", "Un plan de contenido ligado a tus ofertas, con calendario y revisión mensual."),
  },
  {
    icon: "SearchX",
    problem: l("You don't show up in local searches.", "No apareces en búsquedas locales."),
    fix: l("Google Business Profile and local SEO built around how nearby customers search.", "Google Business Profile y SEO local construidos según cómo buscan los clientes cercanos."),
  },
  {
    icon: "BadgeDollarSign",
    problem: l("You spend on ads without measuring results.", "Inviertes en publicidad sin medir resultados."),
    fix: l("Conversion tracking and cost-per-lead reporting connected to your CRM.", "Medición de conversiones y reporte de costo por lead conectado a tu CRM."),
  },
  {
    icon: "ClipboardList",
    problem: l("You manage customers manually.", "Gestionas a tus clientes manualmente."),
    fix: l("Pipelines, tags and automations that organise customers for you.", "Pipelines, etiquetas y automatizaciones que organizan a tus clientes por ti."),
  },
  {
    icon: "MonitorX",
    problem: l("Your website doesn't generate opportunities.", "Tu página web no genera oportunidades."),
    fix: l("A fast, clear website with smart forms that feed your CRM.", "Una web rápida y clara con formularios inteligentes que alimentan tu CRM."),
  },
  {
    icon: "UsersRound",
    problem: l("You depend only on referrals.", "Dependes únicamente de recomendaciones."),
    fix: l("A second source of customers: search, social and ads, working together.", "Una segunda fuente de clientes: búsqueda, redes y anuncios trabajando juntos."),
  },
];

export const method: { n: string; icon: string; name: L; desc: L; detail: L }[] = [
  {
    n: "01",
    icon: "Telescope",
    name: l("Discover", "Descubrir"),
    desc: l("We analyze your business, market, competition and goals.", "Analizamos tu negocio, mercado, competencia y objetivos."),
    detail: l("A strategy call plus a review of your current profiles, website and customer path. You leave with clear priorities.", "Una llamada estratégica y una revisión de tus perfiles, web y recorrido del cliente. Sales con prioridades claras."),
  },
  {
    n: "02",
    icon: "Hammer",
    name: l("Build", "Construir"),
    desc: l("We implement your digital infrastructure, CRM, website and tools.", "Implementamos tu infraestructura digital, CRM, página web y herramientas."),
    detail: l("CRM pipelines, ad accounts, tracking, forms and website, configured and tested before launch.", "Pipelines de CRM, cuentas publicitarias, medición, formularios y web, configurados y probados antes del lanzamiento."),
  },
  {
    n: "03",
    icon: "Magnet",
    name: l("Attract", "Atraer"),
    desc: l("We develop content, positioning and advertising strategies.", "Desarrollamos estrategias de contenido, posicionamiento y publicidad."),
    detail: l("Social content, Google Business Profile, local SEO and paid campaigns put your offer in front of the right people.", "Contenido social, Google Business Profile, SEO local y campañas pagadas ponen tu oferta frente a las personas correctas."),
  },
  {
    n: "04",
    icon: "Workflow",
    name: l("Automate", "Automatizar"),
    desc: l("We automate lead capture, follow-up and sales management.", "Automatizamos la captación, el seguimiento y la gestión comercial."),
    detail: l("Instant replies, reminders, assignments and review requests run in the background while your team serves customers.", "Respuestas inmediatas, recordatorios, asignaciones y solicitudes de reseñas funcionan en segundo plano mientras tu equipo atiende clientes."),
  },
  {
    n: "05",
    icon: "ChartNoAxesCombined",
    name: l("Optimize", "Optimizar"),
    desc: l("We measure results, find opportunities and keep improving.", "Medimos resultados, identificamos oportunidades y optimizamos continuamente."),
    detail: l("Monthly reporting and strategy meetings show what works, what doesn't and what we change next.", "Los reportes y reuniones estratégicas mensuales muestran qué funciona, qué no y qué cambiamos después."),
  },
];

export const aboutValues: { icon: string; title: L; desc: L }[] = [
  { icon: "Eye", title: l("Honest by default", "Honestidad ante todo"), desc: l("We don't promise sales, rankings or AI mentions. We build systems, measure them and report what we see.", "No prometemos ventas, posiciones ni menciones en IA. Construimos sistemas, los medimos y reportamos lo que vemos.") },
  { icon: "Layers", title: l("Systems over tactics", "Sistemas sobre tácticas"), desc: l("A post, an ad or a website is only useful if it connects to how you capture and follow up leads.", "Una publicación, un anuncio o una web solo sirven si se conectan con cómo captas y das seguimiento a prospectos.") },
  { icon: "Languages", title: l("Bilingual by design", "Bilingüe por diseño"), desc: l("We work in English and Spanish and understand the communities many local businesses serve.", "Trabajamos en inglés y español y entendemos las comunidades que atienden muchos negocios locales.") },
  { icon: "KeyRound", title: l("Transparent pricing", "Precios transparentes"), desc: l("Public packages, clear exclusions and no surprise charges. Ad budget is always yours.", "Paquetes públicos, exclusiones claras y sin cargos sorpresa. El presupuesto publicitario siempre es tuyo.") },
];
