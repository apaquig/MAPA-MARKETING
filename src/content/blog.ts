import { l, type L } from "./types";

export interface BlogPost {
  slug: string;
  published: string; // ISO date
  updated: string;
  title: L;
  excerpt: L;
  readMinutes: number;
  /** Organisation byline until named authors are provided (see PENDING.md). */
  author: { name: string; type: "Organization" | "Person" };
  sections: { h: L; p: L[] }[];
  related: { service: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-a-crm-for-a-small-business",
    published: "2026-12-10",
    updated: "2026-12-10",
    readMinutes: 4,
    author: { name: "MAPA MARKETING", type: "Organization" },
    related: { service: "crm-automation" },
    title: l("What Is a CRM for a Small Business, and When Do You Actually Need One?", "¿Qué es un CRM para un negocio pequeño y cuándo realmente lo necesitas?"),
    excerpt: l("A plain-language guide to CRM: what it does, the signs you have outgrown notebooks and chats, and what to set up first.", "Una guía en lenguaje claro sobre el CRM: qué hace, las señales de que ya superaste las libretas y los chats, y qué configurar primero."),
    sections: [
      {
        h: l("The short answer", "La respuesta corta"),
        p: [
          l("A CRM (customer relationship management system) is a single place where every lead and customer conversation is recorded, assigned and followed up. Instead of remembering who wrote on Instagram, who called last Tuesday and who asked for a quote, your team sees one list with clear next steps.", "Un CRM (sistema de gestión de relaciones con clientes) es un solo lugar donde cada conversación con prospectos y clientes se registra, se asigna y recibe seguimiento. En vez de recordar quién escribió por Instagram, quién llamó el martes y quién pidió una cotización, tu equipo ve una lista con próximos pasos claros."),
        ],
      },
      {
        h: l("Signs you need one", "Señales de que lo necesitas"),
        p: [
          l("You probably need a CRM if leads arrive from more than one place (phone, WhatsApp, Facebook, your website), if quotes are sent and then forgotten, if more than one person talks to customers, or if you cannot say how many enquiries you received last month.", "Probablemente necesitas un CRM si los prospectos llegan desde más de un lugar (teléfono, WhatsApp, Facebook, tu web), si las cotizaciones se envían y se olvidan, si más de una persona habla con los clientes o si no puedes decir cuántas consultas recibiste el mes pasado."),
          l("If you handle a handful of customers a month and remember every one, a spreadsheet may be enough for now. A CRM is a tool for managing growth, not a requirement for being a business.", "Si atiendes pocos clientes al mes y recuerdas a todos, una hoja de cálculo puede bastar por ahora. Un CRM es una herramienta para gestionar crecimiento, no un requisito para ser un negocio."),
        ],
      },
      {
        h: l("What to set up first", "Qué configurar primero"),
        p: [
          l("Start small: one pipeline that mirrors how you really sell (new lead, contacted, quote sent, won, lost), one form on your website, and one automatic first reply. Add reminders for quotes that have had no response, then a review request after each completed job. Complexity can come later.", "Empieza pequeño: un pipeline que refleje cómo vendes realmente (nuevo prospecto, contactado, cotización enviada, ganado, perdido), un formulario en tu web y una primera respuesta automática. Agrega recordatorios para cotizaciones sin respuesta y luego una solicitud de reseña tras cada trabajo terminado. La complejidad puede venir después."),
        ],
      },
      {
        h: l("Costs to plan for", "Costos a considerar"),
        p: [
          l("There are two costs: the one-time setup and the monthly licence. At MAPA MARKETING the CRM implementation is $800 one-time and the GoHighLevel licence is $75 per month, billed separately. Messaging usage (SMS, WhatsApp) may add third-party fees.", "Hay dos costos: la configuración única y la licencia mensual. En MAPA MARKETING la implementación del CRM cuesta $800 de pago único y la licencia de GoHighLevel $75 al mes, facturada aparte. El uso de mensajería (SMS, WhatsApp) puede sumar cargos de terceros."),
        ],
      },
    ],
  },
  {
    slug: "get-your-business-ready-for-ai-search",
    published: "2026-12-10",
    updated: "2026-12-10",
    readMinutes: 5,
    author: { name: "MAPA MARKETING", type: "Organization" },
    related: { service: "ai-search-optimization" },
    title: l("How to Get Your Local Business Ready for AI Search (Without the Hype)", "Cómo preparar tu negocio local para la búsqueda con IA (sin exageraciones)"),
    excerpt: l("AI assistants summarise what they can read and trust. Here are practical steps to make your business clear, consistent and easy to cite.", "Los asistentes de IA resumen lo que pueden leer y en lo que pueden confiar. Estos son pasos prácticos para que tu negocio sea claro, consistente y fácil de citar."),
    sections: [
      {
        h: l("What is actually changing", "Qué está cambiando realmente"),
        p: [
          l("More people ask assistants and AI summaries for recommendations before they ever open a website. These tools draw on information published online, so a business whose details are unclear or contradictory is harder to describe accurately. No one can guarantee that a specific tool will mention your business.", "Cada vez más personas piden recomendaciones a asistentes y resúmenes de IA antes de abrir una página web. Estas herramientas toman información publicada en línea, por lo que un negocio con datos poco claros o contradictorios es más difícil de describir con exactitud. Nadie puede garantizar que una herramienta específica mencione tu negocio."),
        ],
      },
      {
        h: l("Five practical steps", "Cinco pasos prácticos"),
        p: [
          l("1) Keep your business name, services, service area and contact details identical on your website, Google Business Profile and social profiles. 2) Give each service its own page with a plain description, who it is for, what is included and the price or how pricing works. 3) Answer the real questions customers ask, in the words they use, near the top of the page. 4) Add valid structured data (Organization, Service, FAQ) so machines can read your information reliably. 5) Show who wrote and when it was last updated.", "1) Mantén tu nombre, servicios, zona de servicio y datos de contacto idénticos en tu web, Google Business Profile y redes sociales. 2) Dale a cada servicio su propia página con una descripción clara, para quién es, qué incluye y el precio o cómo se calcula. 3) Responde las preguntas reales de los clientes, con sus palabras, cerca del inicio de la página. 4) Agrega datos estructurados válidos (Organization, Service, FAQ) para que las máquinas lean tu información de forma fiable. 5) Muestra quién lo escribió y cuándo se actualizó por última vez."),
        ],
      },
      {
        h: l("Don't rely only on JavaScript", "No dependas solo de JavaScript"),
        p: [
          l("Important information such as services and prices should be present in the page's HTML, not hidden behind interactions that crawlers may not run. Fast, well-structured pages also help human visitors.", "La información importante, como servicios y precios, debe estar en el HTML de la página y no escondida tras interacciones que los rastreadores pueden no ejecutar. Las páginas rápidas y bien estructuradas también ayudan a las personas."),
        ],
      },
      {
        h: l("About llms.txt", "Sobre llms.txt"),
        p: [
          l("An llms.txt file is an experimental, optional way to describe your site to language models. It is not an official ranking requirement of any search engine. Treat it as a small extra, not a strategy.", "Un archivo llms.txt es una forma experimental y opcional de describir tu sitio a los modelos de lenguaje. No es un requisito oficial de posicionamiento de ningún buscador. Trátalo como un pequeño extra, no como una estrategia."),
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
