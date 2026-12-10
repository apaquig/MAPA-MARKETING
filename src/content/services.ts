import { l, type L } from "./types";
import type { MonthlyId, OneTimeId } from "./packages";

export type ServiceSlug =
  | "crm-automation"
  | "social-media-management"
  | "paid-advertising"
  | "web-design-development"
  | "local-seo"
  | "ai-search-optimization"
  | "lead-generation"
  | "marketing-strategy";

export interface Faq {
  q: L;
  a: L;
}

export interface Service {
  slug: ServiceSlug;
  icon: string; // lucide icon name, resolved in <Icon />
  name: L;
  /** Short label used in nav / chips */
  short: L;
  tagline: L;
  /** Bento description */
  summary: L;
  /** Direct answer block (AEO): "What is X / what do we do?" */
  answer: L;
  who: L[];
  deliverables: { title: L; desc: L }[];
  process: { title: L; desc: L }[];
  faqs: Faq[];
  related: { oneTime?: OneTimeId[]; monthly?: MonthlyId[] };
  visual: "pipeline" | "funnel" | "search" | "calendar" | "web" | "strategy";
  /** For GHL tagging */
  tag: string;
}

export const services: Service[] = [
  {
    slug: "crm-automation",
    icon: "Workflow",
    tag: "svc-crm",
    visual: "pipeline",
    name: l("CRM & Business Automation", "CRM y Automatización Empresarial"),
    short: l("CRM & Automation", "CRM y Automatización"),
    tagline: l("Stop losing leads in WhatsApp chats, DMs and notebooks.", "Deja de perder prospectos entre chats de WhatsApp, mensajes directos y libretas."),
    summary: l("GoHighLevel pipelines, follow-up automation and one inbox for every lead.", "Pipelines en GoHighLevel, seguimiento automático y una sola bandeja para cada prospecto."),
    answer: l(
      "We set up GoHighLevel as the operating system of your sales process: every lead from your website, Facebook, Instagram or WhatsApp lands in one pipeline, gets an automatic first response, is assigned to someone on your team, and is followed up until it books, buys or is closed. The implementation is a one-time $800 payment; the CRM licence is $75/month and billed separately.",
      "Configuramos GoHighLevel como el sistema operativo de tu proceso de ventas: cada prospecto de tu web, Facebook, Instagram o WhatsApp llega a un solo pipeline, recibe una primera respuesta automática, se asigna a alguien de tu equipo y recibe seguimiento hasta que agenda, compra o se cierra. La implementación es un pago único de $800; la licencia del CRM cuesta $75/mes y se factura aparte."
    ),
    who: [
      l("Businesses that answer leads from several apps and forget who is waiting.", "Negocios que atienden prospectos desde varias apps y olvidan quién está esperando."),
      l("Teams of 1–15 people that need clear ownership of each lead.", "Equipos de 1 a 15 personas que necesitan responsables claros por prospecto."),
      l("Owners who want to see their pipeline without asking staff for updates.", "Dueños que quieren ver su pipeline sin pedir reportes a su equipo."),
    ],
    deliverables: [
      { title: l("Pipelines & stages", "Pipelines y etapas"), desc: l("Up to 5 pipelines modelled on how you actually sell.", "Hasta 5 pipelines modelados según cómo vendes realmente.") },
      { title: l("Follow-up automation", "Automatización de seguimiento"), desc: l("Instant replies, reminders and nurture sequences you approve.", "Respuestas inmediatas, recordatorios y secuencias que tú apruebas.") },
      { title: l("Channel integrations", "Integración de canales"), desc: l("Facebook, Instagram and WhatsApp (subject to Meta approval).", "Facebook, Instagram y WhatsApp (sujeto a aprobación de Meta).") },
      { title: l("Calendars & forms", "Calendarios y formularios"), desc: l("Booking calendars and lead forms connected to the pipeline.", "Calendarios de citas y formularios conectados al pipeline.") },
      { title: l("Tags, fields & assignment", "Etiquetas, campos y asignación"), desc: l("Segmentation and round-robin or rule-based lead assignment.", "Segmentación y asignación de prospectos por reglas o rotación.") },
      { title: l("Training & support", "Capacitación y soporte"), desc: l("Your team learns the system; 3 months of implementation support.", "Tu equipo aprende el sistema; tres meses de soporte de implementación.") },
    ],
    process: [
      { title: l("Map your sales flow", "Mapear tu flujo de ventas"), desc: l("We document how leads arrive and what happens next.", "Documentamos cómo llegan los prospectos y qué ocurre después.") },
      { title: l("Build the pipeline", "Construir el pipeline"), desc: l("Stages, fields, tags, users and permissions.", "Etapas, campos, etiquetas, usuarios y permisos.") },
      { title: l("Automate follow-up", "Automatizar el seguimiento"), desc: l("Replies, reminders and notifications, tested end to end.", "Respuestas, recordatorios y notificaciones, probados de punta a punta.") },
      { title: l("Train your team", "Capacitar a tu equipo"), desc: l("Live walkthrough plus support during the first 3 months.", "Recorrido en vivo y soporte durante los primeros 3 meses.") },
    ],
    faqs: [
      { q: l("Do I have to use GoHighLevel?", "¿Tengo que usar GoHighLevel?"), a: l("Our implementation packages are built on GoHighLevel. If you already use another CRM, book a call and we will tell you honestly whether it makes sense to migrate.", "Nuestros paquetes de implementación se construyen sobre GoHighLevel. Si ya usas otro CRM, agenda una llamada y te diremos con honestidad si conviene migrar.") },
      { q: l("Is the CRM licence included?", "¿La licencia del CRM está incluida?"), a: l("No. The licence is $75/month and billed separately from the one-time implementation.", "No. La licencia cuesta $75/mes y se factura aparte de la implementación de pago único.") },
      { q: l("Can WhatsApp be connected?", "¿Se puede conectar WhatsApp?"), a: l("WhatsApp integration is included subject to Meta's approval process, which we do not control.", "La integración de WhatsApp está incluida sujeta al proceso de aprobación de Meta, que no controlamos.") },
    ],
    related: { oneTime: ["crm", "transformation"], monthly: ["growth"] },
  },
  {
    slug: "social-media-management",
    icon: "Share2",
    tag: "svc-social",
    visual: "calendar",
    name: l("Social Media Management", "Gestión de Redes Sociales"),
    short: l("Social Media", "Redes Sociales"),
    tagline: l("Content with a purpose: to be remembered and to bring conversations.", "Contenido con propósito: que te recuerden y que genere conversaciones."),
    summary: l("Strategy-led content, Reels and community management on Facebook, Instagram and TikTok.", "Contenido con estrategia, Reels y gestión de comunidad en Facebook, Instagram y TikTok."),
    answer: l(
      "We plan, design, write and publish your social media content, and report on it monthly. Plans start at $650/month for Facebook and Instagram. Content quantities are original pieces in total and can be distributed across the platforms you contract.",
      "Planificamos, diseñamos, redactamos y publicamos tu contenido en redes sociales, y lo reportamos cada mes. Los planes comienzan en $650/mes para Facebook e Instagram. Las cantidades de contenido son piezas originales en total y pueden distribuirse entre las plataformas contratadas."
    ),
    who: [
      l("Local businesses that post when they remember and see no pattern.", "Negocios locales que publican cuando se acuerdan y no ven un patrón."),
      l("Owners without time to create, edit and schedule content.", "Dueños sin tiempo para crear, editar y programar contenido."),
      l("Brands that want a consistent look across every post.", "Marcas que quieren una imagen consistente en cada publicación."),
    ],
    deliverables: [
      { title: l("Content calendar", "Calendario de contenido"), desc: l("A monthly plan tied to your offers and seasons.", "Un plan mensual ligado a tus ofertas y temporadas.") },
      { title: l("Graphics & Reels", "Gráficos y Reels"), desc: l("Designed posts, scripted and edited short video.", "Publicaciones diseñadas, videos cortos con guion y edición.") },
      { title: l("Copywriting", "Copywriting"), desc: l("Captions written in your voice, English and/or Spanish.", "Textos escritos con tu voz, en inglés y/o español.") },
      { title: l("Scheduling & publishing", "Programación y publicación"), desc: l("Everything scheduled and published for you.", "Todo programado y publicado por nosotros.") },
      { title: l("Community monitoring", "Monitoreo de comunidad"), desc: l("Comment monitoring and lead hand-off to your CRM.", "Monitoreo de comentarios y envío de prospectos a tu CRM.") },
      { title: l("Monthly report & meeting", "Reporte y reunión mensual"), desc: l("What was published, what moved, what we change next.", "Qué se publicó, qué se movió y qué cambiamos después.") },
    ],
    process: [
      { title: l("Audit", "Auditoría"), desc: l("Review of your profiles, content and competitors.", "Revisión de tus perfiles, contenido y competidores.") },
      { title: l("Plan", "Planificar"), desc: l("Content pillars, formats and a monthly calendar.", "Pilares de contenido, formatos y calendario mensual.") },
      { title: l("Produce & publish", "Producir y publicar"), desc: l("Design, copy and video, with two revision rounds per piece.", "Diseño, texto y video, con dos rondas de revisión por pieza.") },
      { title: l("Report & refine", "Reportar y mejorar"), desc: l("Monthly review of results and adjustments.", "Revisión mensual de resultados y ajustes.") },
    ],
    faqs: [
      { q: l("Can the 8 posts be split between Facebook and Instagram?", "¿Las 8 publicaciones pueden dividirse entre Facebook e Instagram?"), a: l("Yes. Quantities are total original pieces per month and can be distributed across the contracted platforms.", "Sí. Las cantidades son piezas originales totales por mes y pueden distribuirse entre las plataformas contratadas.") },
      { q: l("Is on-site filming included?", "¿Las grabaciones presenciales están incluidas?"), a: l("No. On-site filming is quoted separately.", "No. Las grabaciones presenciales se cotizan por separado.") },
      { q: l("How many revisions do I get?", "¿Cuántas revisiones tengo?"), a: l("Two revision rounds per content piece.", "Dos rondas de revisión por pieza de contenido.") },
    ],
    related: { oneTime: ["marketing"], monthly: ["presence", "growth", "premium"] },
  },
  {
    slug: "paid-advertising",
    icon: "Megaphone",
    tag: "svc-ads",
    visual: "funnel",
    name: l("Meta & Google Advertising", "Publicidad en Meta y Google"),
    short: l("Paid Advertising", "Publicidad Pagada"),
    tagline: l("Ads that are measured, so you know what you are paying for.", "Anuncios que se miden, para que sepas por qué estás pagando."),
    summary: l("Meta Ads and Google Ads built around tracking, creative testing and cost-per-lead.", "Meta Ads y Google Ads construidos sobre medición, pruebas de creativos y costo por lead."),
    answer: l(
      "We build and manage Meta (Facebook/Instagram) and Google advertising connected to your CRM, so you can see which campaigns produce conversations and at what cost per lead. Standalone management starts at $500/month (Meta) or $600/month (Google) as a base fee for ad spend up to $3,000/month. Your ad budget is paid directly to the platforms and is never included in our fees. We do not guarantee sales or specific results.",
      "Creamos y gestionamos publicidad en Meta (Facebook/Instagram) y Google conectada a tu CRM, para que veas qué campañas generan conversaciones y a qué costo por lead. La gestión independiente comienza en $500/mes (Meta) o $600/mes (Google) como tarifa base para inversiones de hasta $3,000 al mes. Tu presupuesto publicitario se paga directamente a las plataformas y nunca está incluido en nuestras tarifas. No garantizamos ventas ni resultados específicos."
    ),
    who: [
      l("Businesses already spending on ads without clear reporting.", "Negocios que ya invierten en anuncios sin reportes claros."),
      l("Companies that want leads to land directly in their CRM.", "Empresas que quieren que los prospectos lleguen directo a su CRM."),
      l("Owners who want a plan before increasing ad spend.", "Dueños que quieren un plan antes de aumentar la inversión."),
    ],
    deliverables: [
      { title: l("Tracking foundation", "Base de medición"), desc: l("Meta Pixel, Conversions API and event setup where applicable.", "Meta Pixel, Conversions API y eventos cuando corresponda.") },
      { title: l("Campaign structure", "Estructura de campañas"), desc: l("Objectives, audiences and budgets organised for learning.", "Objetivos, audiencias y presupuestos organizados para aprender.") },
      { title: l("Creative & A/B testing", "Creativos y pruebas A/B"), desc: l("New angles tested systematically instead of guessed.", "Nuevos ángulos probados con método, no por intuición.") },
      { title: l("Weekly optimisation", "Optimización semanal"), desc: l("Budget, audience and creative adjustments from real data.", "Ajustes de presupuesto, audiencia y creativos con datos reales.") },
      { title: l("Cost-per-lead analysis", "Análisis de costo por lead"), desc: l("Reporting tied to leads in your CRM, not only clicks.", "Reportes ligados a prospectos en tu CRM, no solo clics.") },
      { title: l("Remarketing", "Remarketing"), desc: l("Re-engage visitors and leads who have not booked yet.", "Reconecta con visitantes y prospectos que aún no agendan.") },
    ],
    process: [
      { title: l("Tracking first", "Primero la medición"), desc: l("We confirm events fire and leads reach the CRM.", "Confirmamos que los eventos funcionen y los prospectos lleguen al CRM.") },
      { title: l("Launch", "Lanzamiento"), desc: l("Campaigns and creatives approved by you go live.", "Salen al aire campañas y creativos aprobados por ti.") },
      { title: l("Test & optimise", "Probar y optimizar"), desc: l("Weekly reviews and A/B tests.", "Revisiones semanales y pruebas A/B.") },
      { title: l("Report", "Reportar"), desc: l("Monthly report with cost per lead and next steps.", "Reporte mensual con costo por lead y próximos pasos.") },
    ],
    faqs: [
      { q: l("Is the ad budget included?", "¿El presupuesto publicitario está incluido?"), a: l("No. Ad spend is paid separately, directly to Meta or Google.", "No. La inversión publicitaria se paga por separado, directamente a Meta o Google.") },
      { q: l("What if I spend more than $3,000 per month?", "¿Y si invierto más de $3,000 al mes?"), a: l("The base fee covers up to $3,000/month in ad spend. Above that, we quote a custom fee.", "La tarifa base cubre hasta $3,000/mes de inversión. Por encima de eso cotizamos una tarifa personalizada.") },
      { q: l("Do you guarantee sales?", "¿Garantizan ventas?"), a: l("No. Results depend on many factors including your offer, market and budget. We commit to transparent tracking and reporting.", "No. Los resultados dependen de muchos factores, como tu oferta, mercado y presupuesto. Nos comprometemos a medir y reportar con transparencia.") },
    ],
    related: { oneTime: ["marketing"], monthly: ["growth", "premium"] },
  },
  {
    slug: "web-design-development",
    icon: "LayoutTemplate",
    tag: "svc-web",
    visual: "web",
    name: l("Web Design & Development", "Diseño y Desarrollo Web"),
    short: l("Web Design", "Diseño Web"),
    tagline: l("A website built to bring appointments, not just to exist.", "Una página web hecha para traer citas, no solo para existir."),
    summary: l("Fast, responsive websites wired to your CRM, analytics and local SEO.", "Páginas rápidas y responsive conectadas a tu CRM, analítica y SEO local."),
    answer: l(
      "We design and build professional websites of up to 8 pages with responsive design, smart forms connected to your CRM, technical SEO, Google Analytics and Search Console. Websites are delivered as part of the Digital Business Transformation package ($4,000). Hosting ($35/month) and maintenance ($125/month) are optional recurring services.",
      "Diseñamos y construimos páginas web profesionales de hasta 8 páginas con diseño responsive, formularios inteligentes conectados a tu CRM, SEO técnico, Google Analytics y Search Console. Las páginas se entregan dentro del paquete de Transformación Digital Integral ($4,000). El hosting ($35/mes) y el mantenimiento ($125/mes) son servicios recurrentes opcionales."
    ),
    who: [
      l("Businesses with no website, or one that does not bring enquiries.", "Negocios sin página web, o con una que no genera consultas."),
      l("Companies that need Spanish and English versions.", "Empresas que necesitan versiones en español e inglés."),
      l("Owners who want the site connected to their CRM from day one.", "Dueños que quieren la web conectada a su CRM desde el primer día."),
    ],
    deliverables: [
      { title: l("Custom design", "Diseño a medida"), desc: l("Built for your brand, not a recycled template.", "Hecho para tu marca, no una plantilla reciclada.") },
      { title: l("Responsive build", "Desarrollo responsive"), desc: l("Designed mobile-first, tested on real screen sizes.", "Diseñado primero para móvil, probado en tamaños reales.") },
      { title: l("Smart forms + CRM", "Formularios inteligentes + CRM"), desc: l("Every enquiry becomes a contact and opportunity.", "Cada consulta se convierte en contacto y oportunidad.") },
      { title: l("Technical & local SEO", "SEO técnico y local"), desc: l("Clean structure, metadata, schema and sitemap.", "Estructura limpia, metadatos, schema y sitemap.") },
      { title: l("Analytics", "Analítica"), desc: l("Google Analytics and Search Console configured.", "Google Analytics y Search Console configurados.") },
      { title: l("Training", "Capacitación"), desc: l("Training and support for 3 months after delivery.", "Capacitación y soporte durante 3 meses tras la entrega.") },
    ],
    process: [
      { title: l("Structure & copy", "Estructura y textos"), desc: l("Page map and messaging before any design.", "Mapa de páginas y mensajes antes de diseñar.") },
      { title: l("Design", "Diseño"), desc: l("Visual direction and key pages for your approval.", "Dirección visual y páginas clave para tu aprobación.") },
      { title: l("Build & connect", "Desarrollo y conexión"), desc: l("Development, CRM integration, tracking and SEO.", "Desarrollo, integración con CRM, medición y SEO.") },
      { title: l("Launch & support", "Lanzamiento y soporte"), desc: l("Go-live checklist and 3 months of support for errors in the original build.", "Lista de lanzamiento y 3 meses de soporte para errores de la implementación original.") },
    ],
    faqs: [
      { q: l("Can I hire only a website?", "¿Puedo contratar solo una página web?"), a: l("Yes, ask us for a custom proposal. The website is also part of the Digital Business Transformation package.", "Sí, pídenos una propuesta personalizada. La página web también forma parte del paquete de Transformación Digital Integral.") },
      { q: l("What if I need more than 8 pages?", "¿Y si necesito más de 8 páginas?"), a: l("Additional pages and new features are quoted separately.", "Las páginas adicionales y nuevas funcionalidades se cotizan por separado.") },
      { q: l("Is hosting included?", "¿El hosting está incluido?"), a: l("Hosting is an optional $35/month service.", "El hosting es un servicio opcional de $35/mes.") },
    ],
    related: { oneTime: ["transformation"], monthly: ["premium"] },
  },
  {
    slug: "local-seo",
    icon: "MapPin",
    tag: "svc-seo",
    visual: "search",
    name: l("Local SEO & Google Business Profile", "SEO Local y Google Business Profile"),
    short: l("Local SEO & GBP", "SEO Local y GBP"),
    tagline: l("Be the business people find when they search nearby.", "Sé el negocio que la gente encuentra cuando busca cerca."),
    summary: l("Google Business Profile, local SEO and review systems for nearby customers.", "Google Business Profile, SEO local y sistemas de reseñas para clientes cercanos."),
    answer: l(
      "Local SEO is the work that helps your business appear in Google Search and Maps when people look for your service near them. We optimise your Google Business Profile (categories, services, posts, reviews), your website structure and your local signals. Google Business Profile management is $350/month; advanced local SEO is $750/month; Google Business Profile management is already included in Digital Growth Premium. No one can guarantee rankings, and we do not.",
      "El SEO local es el trabajo que ayuda a que tu negocio aparezca en Google Search y Maps cuando alguien busca tu servicio cerca. Optimizamos tu Google Business Profile (categorías, servicios, publicaciones, reseñas), la estructura de tu web y tus señales locales. La gestión de Google Business Profile cuesta $350/mes; el SEO local avanzado, $750/mes; y la gestión de Google Business Profile ya está incluida en Crecimiento Digital Premium. Nadie puede garantizar posiciones, y nosotros tampoco."
    ),
    who: [
      l("Service businesses that depend on customers nearby.", "Negocios de servicios que dependen de clientes cercanos."),
      l("Companies with few or no Google reviews.", "Empresas con pocas o ninguna reseña en Google."),
      l("Owners whose competitors appear in the map pack before them.", "Dueños cuyos competidores aparecen antes en el mapa."),
    ],
    deliverables: [
      { title: l("GBP optimisation", "Optimización de GBP"), desc: l("Categories, services, description, photos and attributes.", "Categorías, servicios, descripción, fotos y atributos.") },
      { title: l("On-page local SEO", "SEO local on-page"), desc: l("Service and location content structured for search.", "Contenido de servicios y ubicación estructurado para búsqueda.") },
      { title: l("Structured data", "Datos estructurados"), desc: l("Valid Schema.org markup for your business and services.", "Marcado Schema.org válido para tu negocio y servicios.") },
      { title: l("Review system", "Sistema de reseñas"), desc: l("Automated review requests and response management.", "Solicitudes automáticas de reseñas y gestión de respuestas.") },
      { title: l("Citations & consistency", "Citas y consistencia"), desc: l("Name, service and contact data consistent across the web.", "Nombre, servicios y contacto consistentes en la web.") },
      { title: l("Tracking", "Seguimiento"), desc: l("Search Console and call/click tracking.", "Search Console y seguimiento de llamadas y clics.") },
    ],
    process: [
      { title: l("Audit", "Auditoría"), desc: l("Profile, website and local competitors review.", "Revisión de perfil, web y competidores locales.") },
      { title: l("Optimise", "Optimizar"), desc: l("Profile, pages, schema and consistency fixes.", "Perfil, páginas, schema y correcciones de consistencia.") },
      { title: l("Earn reviews", "Obtener reseñas"), desc: l("Review requests automated through your CRM.", "Solicitudes de reseñas automatizadas desde tu CRM.") },
      { title: l("Maintain", "Mantener"), desc: l("Posts, responses and monthly reporting.", "Publicaciones, respuestas y reportes mensuales.") },
    ],
    faqs: [
      { q: l("Do you have a physical office in each city?", "¿Tienen una oficina física en cada ciudad?"), a: l("No. We serve businesses across New Jersey, New York, Pennsylvania and the US remotely, and we never create fake addresses.", "No. Atendemos negocios en New Jersey, New York, Pennsylvania y todo EE. UU. de forma remota, y nunca creamos direcciones falsas.") },
      { q: l("Can you guarantee a #1 ranking?", "¿Pueden garantizar el puesto #1?"), a: l("No. Search rankings depend on factors outside anyone's control. We improve the signals we can control and report transparently.", "No. Las posiciones dependen de factores fuera del control de cualquiera. Mejoramos las señales que sí controlamos y reportamos con transparencia.") },
    ],
    related: { oneTime: ["transformation"], monthly: ["premium"] },
  },
  {
    slug: "ai-search-optimization",
    icon: "Sparkles",
    tag: "svc-ai",
    visual: "search",
    name: l("AI Search Optimization", "Optimización para Búsqueda con IA"),
    short: l("AI Search", "Búsqueda con IA"),
    tagline: l("Make your business easy to understand for people and for AI assistants.", "Haz que tu negocio sea fácil de entender para personas y asistentes de IA."),
    summary: l("Structured, answer-ready content for Google AI Overviews, ChatGPT, Gemini and Perplexity.", "Contenido estructurado y listo para responder en Google AI Overviews, ChatGPT, Gemini y Perplexity."),
    answer: l(
      "AI-assisted search tools summarise information they can read and trust. We make your business easier to understand: consistent business identity, complete service pages, direct answers to customer questions, valid structured data and verifiable authorship. This improves clarity for both traditional search and AI search. No one can promise to appear in AI answers, and we do not.",
      "Las herramientas de búsqueda asistida por IA resumen información que pueden leer y en la que pueden confiar. Hacemos que tu negocio sea más fácil de entender: identidad empresarial consistente, páginas de servicios completas, respuestas directas a preguntas de clientes, datos estructurados válidos y autoría verificable. Esto mejora la claridad tanto en búsqueda tradicional como en búsqueda con IA. Nadie puede prometer aparecer en respuestas de IA, y nosotros tampoco."
    ),
    who: [
      l("Businesses whose customers now ask ChatGPT or Google for recommendations.", "Negocios cuyos clientes ya preguntan a ChatGPT o Google por recomendaciones."),
      l("Companies that want their prices and services clearly stated online.", "Empresas que quieren sus precios y servicios claramente publicados."),
      l("Brands investing in content that should keep working over time.", "Marcas que invierten en contenido que debe seguir funcionando con el tiempo."),
    ],
    deliverables: [
      { title: l("Entity consistency", "Consistencia de identidad"), desc: l("The same name, services and details everywhere.", "El mismo nombre, servicios y datos en todas partes.") },
      { title: l("Answer-ready pages", "Páginas listas para responder"), desc: l("Direct answers to the questions customers ask.", "Respuestas directas a las preguntas de tus clientes.") },
      { title: l("Valid structured data", "Datos estructurados válidos"), desc: l("Organization, Service, FAQ and Article schema.", "Schema de Organization, Service, FAQ y Article.") },
      { title: l("Readable without JavaScript", "Legible sin JavaScript"), desc: l("Key information available in the HTML.", "Información clave disponible en el HTML.") },
      { title: l("Authorship & freshness", "Autoría y actualización"), desc: l("Named authors and updated dates on content.", "Autores identificados y fechas de actualización.") },
      { title: l("Experimental llms.txt", "llms.txt experimental"), desc: l("Optional complement; not an official ranking requirement.", "Complemento opcional; no es un requisito oficial de posicionamiento.") },
    ],
    process: [
      { title: l("Question research", "Investigar preguntas"), desc: l("What customers actually ask before buying.", "Qué preguntan realmente los clientes antes de comprar.") },
      { title: l("Structure content", "Estructurar contenido"), desc: l("Clear sections, direct answers, internal links.", "Secciones claras, respuestas directas, enlaces internos.") },
      { title: l("Add structured data", "Agregar datos estructurados"), desc: l("Valid schema and consistent identity.", "Schema válido e identidad consistente.") },
      { title: l("Review & update", "Revisar y actualizar"), desc: l("Keep information accurate and fresh.", "Mantener la información exacta y actualizada.") },
    ],
    faqs: [
      { q: l("Will I appear in ChatGPT answers?", "¿Voy a aparecer en las respuestas de ChatGPT?"), a: l("We cannot promise that. We improve how clearly and consistently your business is described online.", "No podemos prometerlo. Mejoramos qué tan clara y consistente es la descripción de tu negocio en línea.") },
      { q: l("Is this different from SEO?", "¿Es diferente al SEO?"), a: l("It builds on SEO. The extra focus is direct answers, structured data and consistent identity.", "Se apoya en el SEO. El enfoque adicional son respuestas directas, datos estructurados e identidad consistente.") },
    ],
    related: { oneTime: ["transformation"], monthly: ["premium"] },
  },
  {
    slug: "lead-generation",
    icon: "Target",
    tag: "svc-leadgen",
    visual: "funnel",
    name: l("Lead Generation", "Generación de Prospectos"),
    short: l("Lead Generation", "Generación de Prospectos"),
    tagline: l("A system that brings qualified conversations, month after month.", "Un sistema que trae conversaciones calificadas, mes tras mes."),
    summary: l("Offers, funnels, forms and follow-up designed to book qualified conversations.", "Ofertas, embudos, formularios y seguimiento pensados para agendar conversaciones calificadas."),
    answer: l(
      "Lead generation at MAPA MARKETING means connecting an offer, a traffic source, a capture form and an automatic follow-up so that interested people become booked conversations. We combine paid ads, social content, local search and CRM automation, depending on your business.",
      "La generación de prospectos en MAPA MARKETING significa conectar una oferta, una fuente de tráfico, un formulario de captación y un seguimiento automático para que las personas interesadas se conviertan en conversaciones agendadas. Combinamos publicidad pagada, contenido social, búsqueda local y automatización de CRM, según tu negocio."
    ),
    who: [
      l("Businesses that depend on referrals and want a second source of customers.", "Negocios que dependen de recomendaciones y quieren una segunda fuente de clientes."),
      l("Teams that can serve more customers but lack consistent enquiries.", "Equipos que pueden atender más clientes pero no reciben consultas constantes."),
      l("Owners who want to know the cost of each lead.", "Dueños que quieren saber cuánto cuesta cada prospecto."),
    ],
    deliverables: [
      { title: l("Offer definition", "Definición de oferta"), desc: l("A clear reason to contact you now.", "Una razón clara para contactarte ahora.") },
      { title: l("Capture assets", "Activos de captación"), desc: l("Forms, landing pages and Meta lead forms.", "Formularios, landing pages y formularios de Meta.") },
      { title: l("Instant response", "Respuesta inmediata"), desc: l("Automatic first reply and notification to your team.", "Primera respuesta automática y notificación a tu equipo.") },
      { title: l("Qualification", "Calificación"), desc: l("Questions and tags that separate serious leads.", "Preguntas y etiquetas que separan prospectos serios.") },
      { title: l("Booking flow", "Flujo de citas"), desc: l("Calendar integrated into the follow-up.", "Calendario integrado al seguimiento.") },
      { title: l("Attribution", "Atribución"), desc: l("UTMs and source tracking stored in the CRM.", "UTMs y fuente de origen guardados en el CRM.") },
    ],
    process: [
      { title: l("Define the offer", "Definir la oferta"), desc: l("Who, what and why now.", "Quién, qué y por qué ahora.") },
      { title: l("Build capture", "Construir la captación"), desc: l("Forms, pages and tracking.", "Formularios, páginas y medición.") },
      { title: l("Drive attention", "Atraer atención"), desc: l("Ads, social and local search.", "Anuncios, redes y búsqueda local.") },
      { title: l("Follow up & measure", "Seguir y medir"), desc: l("Automations and reporting by source.", "Automatizaciones y reportes por fuente.") },
    ],
    faqs: [
      { q: l("How many leads will I get?", "¿Cuántos prospectos voy a recibir?"), a: l("We do not promise lead volumes. We build the system, measure it and optimise it.", "No prometemos volúmenes de prospectos. Construimos el sistema, lo medimos y lo optimizamos.") },
      { q: l("Do I need the CRM?", "¿Necesito el CRM?"), a: l("It is strongly recommended: without it, leads cannot be tracked or followed up reliably.", "Es muy recomendable: sin él, los prospectos no pueden rastrearse ni recibir seguimiento confiable.") },
    ],
    related: { oneTime: ["crm", "marketing"], monthly: ["growth"] },
  },
  {
    slug: "marketing-strategy",
    icon: "Compass",
    tag: "svc-strategy",
    visual: "strategy",
    name: l("Marketing Strategy", "Estrategia de Marketing"),
    short: l("Strategy", "Estrategia"),
    tagline: l("A clear plan before you spend on tactics.", "Un plan claro antes de invertir en tácticas."),
    summary: l("A custom digital roadmap: priorities, channels, budget and metrics.", "Una hoja de ruta digital a medida: prioridades, canales, presupuesto y métricas."),
    answer: l(
      "Marketing strategy is deciding what to do first, what to ignore and how to measure it. We review your business, customers and competitors, then give you a prioritised roadmap of channels, budget and metrics. Strategy is built into every package; a first conversation is a free strategy call.",
      "La estrategia de marketing consiste en decidir qué hacer primero, qué ignorar y cómo medirlo. Revisamos tu negocio, clientes y competidores, y te entregamos una hoja de ruta priorizada de canales, presupuesto y métricas. La estrategia está integrada en cada paquete; la primera conversación es una llamada estratégica gratuita."
    ),
    who: [
      l("Owners overwhelmed by everything they 'should' be doing online.", "Dueños abrumados por todo lo que 'deberían' hacer en línea."),
      l("Businesses entering a new market or launching a new service.", "Negocios que entran a un nuevo mercado o lanzan un nuevo servicio."),
      l("Teams that want a second opinion before hiring an agency.", "Equipos que quieren una segunda opinión antes de contratar una agencia."),
    ],
    deliverables: [
      { title: l("Business & market review", "Revisión de negocio y mercado"), desc: l("Offer, customers, competitors and current assets.", "Oferta, clientes, competidores y activos actuales.") },
      { title: l("Channel priorities", "Prioridad de canales"), desc: l("Where to start and where not to spend yet.", "Dónde empezar y dónde aún no invertir.") },
      { title: l("Budget framework", "Marco de presupuesto"), desc: l("What to invest, in which order.", "Cuánto invertir y en qué orden.") },
      { title: l("Metrics", "Métricas"), desc: l("A few numbers that actually matter for your business.", "Pocos números que realmente importan para tu negocio.") },
      { title: l("Roadmap", "Hoja de ruta"), desc: l("90-day plan with owners and next actions.", "Plan de 90 días con responsables y próximas acciones.") },
    ],
    process: [
      { title: l("Discover", "Descubrir"), desc: l("Strategy call and business review.", "Llamada estratégica y revisión del negocio.") },
      { title: l("Diagnose", "Diagnosticar"), desc: l("Gaps and opportunities in your digital presence.", "Brechas y oportunidades en tu presencia digital.") },
      { title: l("Prioritise", "Priorizar"), desc: l("Recommended packages and sequence.", "Paquetes recomendados y secuencia.") },
      { title: l("Execute", "Ejecutar"), desc: l("Implement with us or with your own team.", "Implementar con nosotros o con tu propio equipo.") },
    ],
    faqs: [
      { q: l("Is the first call free?", "¿La primera llamada es gratuita?"), a: l("Yes, the strategy call is free and has no obligation.", "Sí, la llamada estratégica es gratuita y sin compromiso.") },
      { q: l("Can I use the strategy with another provider?", "¿Puedo usar la estrategia con otro proveedor?"), a: l("Scope and ownership of deliverables are confirmed in your proposal.", "El alcance y la propiedad de los entregables se confirman en tu propuesta.") },
    ],
    related: { oneTime: ["transformation"], monthly: ["growth"] },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
