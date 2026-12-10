import { l, type L } from "./types";
import type { Faq, ServiceSlug } from "./services";

export type IndustrySlug =
  | "construction"
  | "trucking"
  | "restaurants"
  | "cleaning"
  | "auto-repair"
  | "tax-accounting"
  | "insurance"
  | "professional-services";

export interface Industry {
  slug: IndustrySlug;
  icon: string;
  name: L;
  tagline: L;
  /** One-paragraph direct answer (AEO) */
  answer: L;
  problems: L[];
  solutions: L[];
  leadStrategies: { title: L; desc: L }[];
  automations: { trigger: L; action: L }[];
  services: ServiceSlug[];
  faqs: Faq[];
  tag: string;
}

export const industries: Industry[] = [
  {
    slug: "construction",
    icon: "HardHat",
    tag: "ind-construction",
    name: l("Construction & Remodeling", "Construcción y Remodelación"),
    tagline: l("Turn quote requests into signed jobs, not forgotten estimates.", "Convierte solicitudes de cotización en trabajos firmados, no en presupuestos olvidados."),
    answer: l(
      "Construction and remodeling companies win work when they respond fast, show proof of past projects and follow up on every estimate. We build the system around that: a project-focused website, Google Business Profile, Meta lead forms, and a CRM pipeline from first call to signed contract.",
      "Las empresas de construcción y remodelación ganan trabajos cuando responden rápido, muestran evidencia de proyectos anteriores y dan seguimiento a cada presupuesto. Construimos el sistema alrededor de eso: web enfocada en proyectos, Google Business Profile, formularios de Meta y un pipeline de CRM desde la primera llamada hasta el contrato firmado."
    ),
    problems: [
      l("Estimates are sent and never followed up.", "Se envían presupuestos y nunca se les da seguimiento."),
      l("Leads arrive by phone, text and DM with no single list.", "Los prospectos llegan por llamada, texto y mensaje directo sin una lista única."),
      l("Past projects exist only in the owner's phone gallery.", "Los proyectos anteriores solo existen en la galería del teléfono del dueño."),
      l("Seasonal gaps: work slows and nothing is in the pipeline.", "Huecos estacionales: baja el trabajo y no hay nada en el pipeline."),
    ],
    solutions: [
      l("Project-led website with before/after galleries and a quote form.", "Página web basada en proyectos con galerías antes/después y formulario de cotización."),
      l("Pipeline: new lead → site visit → estimate sent → follow-up → won/lost.", "Pipeline: nuevo prospecto → visita → presupuesto enviado → seguimiento → ganado/perdido."),
      l("Google Business Profile with service categories and project photos.", "Google Business Profile con categorías de servicio y fotos de proyectos."),
      l("Review requests sent automatically after each finished job.", "Solicitudes de reseñas enviadas automáticamente tras cada trabajo terminado."),
    ],
    leadStrategies: [
      { title: l("Meta lead forms by service", "Formularios de Meta por servicio"), desc: l("Separate offers for kitchens, roofing, flooring or additions, each with its own form.", "Ofertas separadas para cocinas, techos, pisos o ampliaciones, cada una con su formulario.") },
      { title: l("Local search for urgent jobs", "Búsqueda local para trabajos urgentes"), desc: l("Service pages and GBP aimed at 'near me' searches in your service area.", "Páginas de servicio y GBP dirigidas a búsquedas 'cerca de mí' en tu zona de servicio.") },
      { title: l("Project portfolio content", "Contenido de portafolio"), desc: l("Short Reels of finished work to build trust before the first call.", "Reels cortos de trabajos terminados para generar confianza antes de la primera llamada.") },
    ],
    automations: [
      { trigger: l("Quote form submitted", "Formulario de cotización enviado"), action: l("Instant text + task for the estimator to call", "Texto inmediato + tarea para que el estimador llame") },
      { trigger: l("Estimate sent, no reply in 3 days", "Presupuesto enviado, sin respuesta en 3 días"), action: l("Friendly follow-up message and reminder", "Mensaje de seguimiento amable y recordatorio") },
      { trigger: l("Job marked completed", "Trabajo marcado como terminado"), action: l("Review request via SMS/email", "Solicitud de reseña por SMS/correo") },
      { trigger: l("Past client, 12 months later", "Cliente anterior, 12 meses después"), action: l("Maintenance check-in message", "Mensaje de seguimiento de mantenimiento") },
    ],
    services: ["web-design-development", "local-seo", "crm-automation"],
    faqs: [
      { q: l("Can the website show my past projects?", "¿La web puede mostrar mis proyectos anteriores?"), a: l("Yes. We structure project galleries and descriptions. You provide photos and permission to show them.", "Sí. Estructuramos galerías y descripciones de proyectos. Tú aportas las fotos y el permiso para mostrarlas.") },
      { q: l("Do you work with subcontractor-heavy companies?", "¿Trabajan con empresas que dependen de subcontratistas?"), a: l("Yes. The CRM supports multiple users and permissions so leads route to the right person.", "Sí. El CRM admite varios usuarios y permisos para que los prospectos lleguen a la persona correcta.") },
      { q: l("Is my license information shown?", "¿Se muestra la información de mi licencia?"), a: l("We can display license and insurance details you give us. We never invent credentials.", "Podemos mostrar los datos de licencia y seguro que nos entregues. Nunca inventamos credenciales.") },
    ],
  },
  {
    slug: "trucking",
    icon: "Truck",
    tag: "ind-trucking",
    name: l("Trucking & Transportation", "Transporte y Camiones"),
    tagline: l("Attract carriers and shippers, and keep the paperwork conversation organised.", "Atrae transportistas y cargadores, y mantén organizada la conversación documental."),
    answer: l(
      "Transportation businesses sell trust and responsiveness: owner-operators and shippers want a quick, clear answer. We build lead capture for services such as dispatch, compliance or brokerage, bilingual where needed, with a CRM that tracks documents, renewals and follow-ups.",
      "Los negocios de transporte venden confianza y rapidez: transportistas independientes y cargadores quieren una respuesta clara y rápida. Construimos captación para servicios como despacho, cumplimiento o brokerage, bilingüe cuando se necesite, con un CRM que controla documentos, renovaciones y seguimientos."
    ),
    problems: [
      l("Prospects ask the same questions again and again by WhatsApp.", "Los prospectos hacen las mismas preguntas una y otra vez por WhatsApp."),
      l("Renewal dates are tracked in spreadsheets and missed.", "Las fechas de renovación se controlan en hojas de cálculo y se pasan."),
      l("Drivers search in Spanish and find only English-language competitors.", "Los conductores buscan en español y solo encuentran competidores en inglés."),
      l("Services are complex and hard to explain in one post.", "Los servicios son complejos y difíciles de explicar en una sola publicación."),
    ],
    solutions: [
      l("Bilingual service pages that explain each process step by step.", "Páginas de servicios bilingües que explican cada proceso paso a paso."),
      l("CRM pipeline by service type with document checklists as tasks.", "Pipeline de CRM por tipo de servicio con listas de documentos como tareas."),
      l("Automatic reminders before renewal dates.", "Recordatorios automáticos antes de las fechas de renovación."),
      l("WhatsApp-first conversation flow (subject to Meta approval).", "Flujo de conversación con WhatsApp como prioridad (sujeto a aprobación de Meta)."),
    ],
    leadStrategies: [
      { title: l("Educational short video", "Video corto educativo"), desc: l("Reels answering 'what do I need to start' to reach new owner-operators.", "Reels que responden 'qué necesito para empezar' para llegar a nuevos transportistas.") },
      { title: l("Meta ads to a qualification form", "Anuncios en Meta a un formulario de calificación"), desc: l("Ask truck type, state and service needed before the call.", "Preguntar tipo de camión, estado y servicio necesario antes de la llamada.") },
      { title: l("Search in both languages", "Búsqueda en ambos idiomas"), desc: l("Content built around the exact questions drivers ask.", "Contenido construido con las preguntas exactas de los conductores.") },
    ],
    automations: [
      { trigger: l("New enquiry", "Nueva consulta"), action: l("Reply with document checklist for the chosen service", "Respuesta con lista de documentos del servicio elegido") },
      { trigger: l("Documents pending 48 hours", "Documentos pendientes 48 horas"), action: l("Reminder message to the client", "Mensaje de recordatorio al cliente") },
      { trigger: l("Renewal date approaching", "Fecha de renovación cercana"), action: l("Automatic renewal outreach", "Contacto automático de renovación") },
      { trigger: l("Service completed", "Servicio completado"), action: l("Review request and referral ask", "Solicitud de reseña y de referidos") },
    ],
    services: ["crm-automation", "paid-advertising", "social-media-management"],
    faqs: [
      { q: l("Do you handle compliance work yourselves?", "¿Ustedes hacen los trámites de cumplimiento?"), a: l("No. We market and organise your business; we do not provide regulatory services.", "No. Hacemos marketing y organizamos tu negocio; no prestamos servicios regulatorios.") },
      { q: l("Can the site be fully bilingual?", "¿La web puede ser totalmente bilingüe?"), a: l("Yes. Every page can exist in English and Spanish with correct hreflang.", "Sí. Cada página puede existir en inglés y español con hreflang correcto.") },
      { q: l("Can you serve clients outside New Jersey?", "¿Pueden atender clientes fuera de New Jersey?"), a: l("Yes. We work remotely with businesses across the US.", "Sí. Trabajamos de forma remota con negocios en todo EE. UU.") },
    ],
  },
  {
    slug: "restaurants",
    icon: "UtensilsCrossed",
    tag: "ind-restaurants",
    name: l("Restaurants & Food Services", "Restaurantes y Servicios de Comida"),
    tagline: l("Fill tables, grow direct orders and be easy to find when people are hungry.", "Llena mesas, aumenta pedidos directos y sé fácil de encontrar cuando hay hambre."),
    answer: l(
      "Restaurants need to be visible at the moment someone decides where to eat. We focus on a strong Google Business Profile, appetizing short-form video, a clear menu and ordering path, and a customer list you own so you depend less on third-party apps.",
      "Los restaurantes necesitan ser visibles en el momento en que alguien decide dónde comer. Nos enfocamos en un Google Business Profile sólido, video corto apetitoso, un menú y un camino de pedido claros, y una lista de clientes propia para depender menos de apps de terceros."
    ),
    problems: [
      l("Delivery apps take a share of every order and own the customer.", "Las apps de entrega se llevan una parte de cada pedido y son dueñas del cliente."),
      l("Menus are posted as blurry photos.", "Los menús se publican como fotos borrosas."),
      l("Good reviews are not requested, bad ones are not answered.", "Las buenas reseñas no se piden y las malas no se responden."),
      l("Slow days are not promoted.", "Los días flojos no se promocionan."),
    ],
    solutions: [
      l("Google Business Profile with menu, hours, photos and posts kept fresh.", "Google Business Profile con menú, horarios, fotos y publicaciones actualizadas."),
      l("Menu page that loads fast on a phone with direct ordering links.", "Página de menú rápida en el celular con enlaces de pedido directo."),
      l("Reels featuring dishes, process and people behind the food.", "Reels con platos, proceso y las personas detrás de la comida."),
      l("SMS/WhatsApp list (with consent) for specials and catering.", "Lista de SMS/WhatsApp (con consentimiento) para especiales y catering."),
    ],
    leadStrategies: [
      { title: l("Catering enquiry funnel", "Embudo de consultas de catering"), desc: l("Dedicated page and form for events and corporate orders.", "Página y formulario dedicados a eventos y pedidos corporativos.") },
      { title: l("Local discovery", "Descubrimiento local"), desc: l("GBP posts and local content around neighbourhood searches.", "Publicaciones en GBP y contenido local sobre búsquedas del vecindario.") },
      { title: l("Offer-based Meta ads", "Anuncios de oferta en Meta"), desc: l("Promote a specific dish or slow-day special to nearby audiences.", "Promocionar un plato o especial de día flojo a audiencias cercanas.") },
    ],
    automations: [
      { trigger: l("Catering form submitted", "Formulario de catering enviado"), action: l("Reply with menu PDF and a call booking link", "Respuesta con menú en PDF y enlace para agendar llamada") },
      { trigger: l("Customer joins list (opt-in)", "Cliente se une a la lista (opt-in)"), action: l("Welcome message with their first offer", "Mensaje de bienvenida con su primera oferta") },
      { trigger: l("Order completed", "Pedido completado"), action: l("Review request after 24 hours", "Solicitud de reseña tras 24 horas") },
      { trigger: l("Birthday in CRM (opt-in)", "Cumpleaños en CRM (opt-in)"), action: l("Birthday offer message", "Mensaje con oferta de cumpleaños") },
    ],
    services: ["local-seo", "social-media-management", "web-design-development"],
    faqs: [
      { q: l("Can you replace delivery apps?", "¿Pueden reemplazar las apps de entrega?"), a: l("We help you grow direct orders alongside them. Which channels you keep is your decision.", "Te ayudamos a aumentar pedidos directos junto a ellas. Qué canales mantener es tu decisión.") },
      { q: l("Do you film in the restaurant?", "¿Graban en el restaurante?"), a: l("On-site filming is quoted separately. Many Reels can be built from footage you capture with guidance.", "Las grabaciones presenciales se cotizan por separado. Muchos Reels pueden hacerse con material que tú captures con nuestra guía.") },
      { q: l("Can the menu be bilingual?", "¿El menú puede ser bilingüe?"), a: l("Yes, in English and Spanish.", "Sí, en inglés y español.") },
    ],
  },
  {
    slug: "cleaning",
    icon: "SprayCan",
    tag: "ind-cleaning",
    name: l("Cleaning Services", "Servicios de Limpieza"),
    tagline: l("Fill your route with recurring clients and keep them.", "Llena tu ruta con clientes recurrentes y conserva a los que ya tienes."),
    answer: l(
      "Cleaning businesses grow on recurring clients and trust. We help you capture quote requests quickly, qualify by property type and frequency, follow up automatically and ask for reviews that build local credibility.",
      "Los negocios de limpieza crecen con clientes recurrentes y confianza. Te ayudamos a captar solicitudes de cotización rápido, calificar por tipo de propiedad y frecuencia, dar seguimiento automático y pedir reseñas que construyen credibilidad local."
    ),
    problems: [
      l("Quote requests wait hours for an answer and go to a competitor.", "Las cotizaciones esperan horas por una respuesta y se van con la competencia."),
      l("One-time cleans never convert into recurring contracts.", "Las limpiezas únicas nunca se convierten en contratos recurrentes."),
      l("Scheduling lives in chats and memory.", "La programación vive en chats y en la memoria."),
      l("Few online reviews for the number of homes cleaned.", "Pocas reseñas en línea para la cantidad de casas limpiadas."),
    ],
    solutions: [
      l("Quote form asking property size, type and frequency up front.", "Formulario de cotización que pregunta tamaño, tipo y frecuencia desde el inicio."),
      l("Instant auto-reply with next steps and a booking link.", "Respuesta automática inmediata con próximos pasos y enlace de agenda."),
      l("Pipeline separating residential, commercial and move-out cleaning.", "Pipeline que separa limpieza residencial, comercial y de mudanza."),
      l("Review automation after every visit.", "Automatización de reseñas después de cada visita."),
    ],
    leadStrategies: [
      { title: l("Neighbourhood-focused GBP", "GBP enfocado en el vecindario"), desc: l("Service-area profile and review growth for the zones you serve.", "Perfil por área de servicio y crecimiento de reseñas en las zonas que atiendes.") },
      { title: l("Recurring-plan offer ads", "Anuncios de plan recurrente"), desc: l("Meta ads promoting weekly/bi-weekly plans to qualified households.", "Anuncios en Meta de planes semanales/quincenales para hogares calificados.") },
      { title: l("Before/after content", "Contenido antes/después"), desc: l("Short videos that show the result clearly.", "Videos cortos que muestran el resultado con claridad.") },
    ],
    automations: [
      { trigger: l("Quote request", "Solicitud de cotización"), action: l("Reply in minutes with a price range and booking link", "Respuesta en minutos con rango de precio y enlace de agenda") },
      { trigger: l("First clean completed", "Primera limpieza completada"), action: l("Offer a recurring plan", "Ofrecer un plan recurrente") },
      { trigger: l("Appointment tomorrow", "Cita mañana"), action: l("Reminder message to client and team", "Recordatorio al cliente y al equipo") },
      { trigger: l("No booking in 45 days", "Sin reserva en 45 días"), action: l("Re-engagement message", "Mensaje de reactivación") },
    ],
    services: ["lead-generation", "local-seo", "crm-automation"],
    faqs: [
      { q: l("Can the form give instant quotes?", "¿El formulario puede dar cotizaciones instantáneas?"), a: l("It can show a range you define, with a final quote confirmed by your team.", "Puede mostrar un rango que tú defines, con la cotización final confirmada por tu equipo.") },
      { q: l("Do you help hire cleaners?", "¿Ayudan a contratar personal?"), a: l("Recruiting is outside our scope, but we can build an application form that feeds your CRM.", "El reclutamiento está fuera de nuestro alcance, pero podemos crear un formulario de solicitud que alimente tu CRM.") },
    ],
  },
  {
    slug: "auto-repair",
    icon: "Wrench",
    tag: "ind-auto",
    name: l("Auto Repair Shops", "Talleres Mecánicos"),
    tagline: l("Keep bays full with customers who trust you and come back.", "Mantén los puestos llenos con clientes que confían en ti y regresan."),
    answer: l(
      "Auto repair relies on trust and repeat visits. We help shops appear for nearby 'mechanic' searches, collect reviews, make booking simple, and remind customers when service is due, all from a CRM that keeps the customer's history.",
      "El taller mecánico depende de la confianza y las visitas repetidas. Ayudamos a los talleres a aparecer en búsquedas cercanas de 'mecánico', juntar reseñas, simplificar las citas y recordar a los clientes cuando toca su servicio, todo desde un CRM que guarda el historial del cliente."
    ),
    problems: [
      l("Customers choose the shop with the best reviews, not the best work.", "Los clientes eligen el taller con mejores reseñas, no con mejor trabajo."),
      l("Phone rings during repairs and calls are missed.", "El teléfono suena durante las reparaciones y se pierden llamadas."),
      l("No reminder system for oil changes, inspections or tires.", "No hay recordatorios para cambios de aceite, inspecciones o llantas."),
      l("Customers ask for quotes by message at all hours.", "Los clientes piden cotizaciones por mensaje a cualquier hora."),
    ],
    solutions: [
      l("Missed-call text-back so no lead is lost during a repair.", "Respuesta automática por texto a llamadas perdidas para no perder prospectos durante una reparación."),
      l("Service pages for the repairs customers actually search.", "Páginas de servicios para las reparaciones que los clientes realmente buscan."),
      l("Review requests sent when the vehicle is picked up.", "Solicitudes de reseña enviadas cuando recogen el vehículo."),
      l("Service-due reminders built from the CRM.", "Recordatorios de servicio pendientes construidos desde el CRM."),
    ],
    leadStrategies: [
      { title: l("Google Maps visibility", "Visibilidad en Google Maps"), desc: l("GBP categories, services, photos and review growth.", "Categorías, servicios, fotos y crecimiento de reseñas en GBP.") },
      { title: l("Seasonal promotions", "Promociones de temporada"), desc: l("Winter, A/C and inspection reminders by SMS and social.", "Recordatorios de invierno, A/C e inspección por SMS y redes.") },
      { title: l("Trust-building content", "Contenido que genera confianza"), desc: l("Short videos explaining common repairs in plain language.", "Videos cortos que explican reparaciones comunes en lenguaje sencillo.") },
    ],
    automations: [
      { trigger: l("Missed call", "Llamada perdida"), action: l("Text-back asking what the customer needs", "Texto automático preguntando qué necesita el cliente") },
      { trigger: l("Vehicle picked up", "Vehículo recogido"), action: l("Thank-you + review request", "Agradecimiento + solicitud de reseña") },
      { trigger: l("6 months since last service", "6 meses desde el último servicio"), action: l("Service reminder with booking link", "Recordatorio de servicio con enlace de cita") },
      { trigger: l("Quote not approved after 2 days", "Cotización sin aprobar tras 2 días"), action: l("Follow-up message", "Mensaje de seguimiento") },
    ],
    services: ["local-seo", "crm-automation", "social-media-management"],
    faqs: [
      { q: l("Can you connect to my shop software?", "¿Pueden conectarse al software de mi taller?"), a: l("Possible integrations depend on the software. We assess this during your strategy call.", "Las integraciones posibles dependen del software. Lo evaluamos durante tu llamada estratégica.") },
      { q: l("Does missed-call text-back require special setup?", "¿La respuesta a llamadas perdidas requiere configuración especial?"), a: l("It requires a CRM phone number and carrier registration for messaging, which we guide you through.", "Requiere un número en el CRM y registro del operador para mensajería, en lo cual te guiamos.") },
    ],
  },
  {
    slug: "tax-accounting",
    icon: "Calculator",
    tag: "ind-tax",
    name: l("Tax & Accounting Services", "Servicios de Impuestos y Contabilidad"),
    tagline: l("Smooth out the tax-season rush and build year-round client relationships.", "Suaviza la presión de la temporada de impuestos y construye relaciones durante todo el año."),
    answer: l(
      "Tax and accounting offices are overloaded for a few months and quiet for the rest. We help you capture consultations early, collect documents with less back-and-forth, stay in touch all year, and build local credibility with reviews and educational content, with careful wording that avoids unsupported promises.",
      "Las oficinas de impuestos y contabilidad se saturan unos meses y quedan tranquilas el resto del año. Te ayudamos a captar consultas temprano, recibir documentos con menos idas y vueltas, mantener contacto todo el año y construir credibilidad local con reseñas y contenido educativo, con redacción cuidadosa que evita promesas sin sustento."
    ),
    problems: [
      l("Client documents arrive by photo, email and WhatsApp.", "Los documentos de los clientes llegan por foto, correo y WhatsApp."),
      l("Appointments cluster in a few weeks and many are no-shows.", "Las citas se concentran en pocas semanas y muchas no se presentan."),
      l("Clients disappear after filing and are not contacted until next year.", "Los clientes desaparecen tras presentar y no se les contacta hasta el próximo año."),
      l("Many clients search in Spanish, but the office is only found in English.", "Muchos clientes buscan en español, pero la oficina solo se encuentra en inglés."),
    ],
    solutions: [
      l("Appointment booking with automatic reminders to reduce no-shows.", "Agenda de citas con recordatorios automáticos para reducir ausencias."),
      l("Document checklist sent automatically for each service type.", "Lista de documentos enviada automáticamente para cada tipo de servicio."),
      l("Pipeline: enquiry → booked → documents → filed → year-round contact.", "Pipeline: consulta → cita → documentos → presentado → contacto todo el año."),
      l("Bilingual website and Google Business Profile.", "Página web y Google Business Profile bilingües."),
    ],
    leadStrategies: [
      { title: l("Educational content", "Contenido educativo"), desc: l("Short explainers on deadlines and documents, with accuracy reviewed by your team.", "Explicaciones cortas sobre fechas y documentos, con la exactitud revisada por tu equipo.") },
      { title: l("Pre-season campaigns", "Campañas previas a temporada"), desc: l("Reach prior clients and new households before the rush starts.", "Llega a clientes anteriores y nuevos hogares antes de que empiece la presión.") },
      { title: l("Local trust signals", "Señales de confianza local"), desc: l("Reviews and a clear services page by tax and accounting need.", "Reseñas y una página de servicios clara por necesidad fiscal y contable.") },
    ],
    automations: [
      { trigger: l("Consultation booked", "Consulta agendada"), action: l("Confirmation + document checklist", "Confirmación + lista de documentos") },
      { trigger: l("Appointment tomorrow", "Cita mañana"), action: l("Reminder with confirm/reschedule link", "Recordatorio con enlace para confirmar/reprogramar") },
      { trigger: l("Return filed", "Declaración presentada"), action: l("Thank-you + review request", "Agradecimiento + solicitud de reseña") },
      { trigger: l("Key deadline approaching", "Fecha límite cercana"), action: l("Reminder to relevant segment (opt-in)", "Recordatorio al segmento correspondiente (opt-in)") },
    ],
    services: ["crm-automation", "local-seo", "web-design-development"],
    faqs: [
      { q: l("Is client data safe in the CRM?", "¿Los datos de los clientes están seguros en el CRM?"), a: l("We configure users and permissions, and advise not to send sensitive identifiers through marketing channels. Your compliance obligations remain yours.", "Configuramos usuarios y permisos, y recomendamos no enviar identificadores sensibles por canales de marketing. Tus obligaciones de cumplimiento siguen siendo tuyas.") },
      { q: l("Can you write tax content?", "¿Pueden redactar contenido fiscal?"), a: l("We draft general educational content that your professionals review before publishing.", "Redactamos contenido educativo general que tus profesionales revisan antes de publicar.") },
    ],
  },
  {
    slug: "insurance",
    icon: "ShieldCheck",
    tag: "ind-insurance",
    name: l("Insurance Agencies", "Agencias de Seguros"),
    tagline: l("Build a steady pipeline of quote conversations and renewals.", "Construye un pipeline constante de conversaciones de cotización y renovaciones."),
    answer: l(
      "Insurance agencies grow through quote requests, referrals and renewals. We help capture quote enquiries by line of business, route them to the right agent, automate follow-up and renewals reminders, and build local credibility, always respecting advertising rules that apply to insurance in your state.",
      "Las agencias de seguros crecen con solicitudes de cotización, referidos y renovaciones. Ayudamos a captar consultas por línea de negocio, dirigirlas al agente correcto, automatizar el seguimiento y los recordatorios de renovación, y construir credibilidad local, respetando siempre las reglas publicitarias de seguros aplicables en tu estado."
    ),
    problems: [
      l("Quote requests arrive for many products and reach the wrong person.", "Las solicitudes llegan para muchos productos y no llegan a la persona correcta."),
      l("Renewals depend on someone remembering.", "Las renovaciones dependen de que alguien se acuerde."),
      l("Referrals are the only growth channel.", "Los referidos son el único canal de crecimiento."),
      l("Ad copy needs care to stay compliant.", "El texto publicitario requiere cuidado para cumplir las normas."),
    ],
    solutions: [
      l("Quote forms by line: auto, home, life, commercial, health.", "Formularios por línea: auto, hogar, vida, comercial, salud."),
      l("Rule-based assignment to the licensed agent for that product.", "Asignación por reglas al agente con licencia para ese producto."),
      l("Renewal pipeline with reminders 60/30/15 days before.", "Pipeline de renovaciones con recordatorios a 60/30/15 días antes."),
      l("Referral request automation after policy issuance.", "Automatización de solicitud de referidos tras emitir la póliza."),
    ],
    leadStrategies: [
      { title: l("Line-of-business landing pages", "Páginas por línea de negocio"), desc: l("One clear page per product, with a short quote form.", "Una página clara por producto, con un formulario de cotización corto.") },
      { title: l("Cross-sell campaigns", "Campañas de venta cruzada"), desc: l("Segmented messages to existing clients for additional coverage.", "Mensajes segmentados a clientes actuales para coberturas adicionales.") },
      { title: l("Community presence", "Presencia comunitaria"), desc: l("Local content and reviews that make the agency familiar before the first call.", "Contenido local y reseñas que hacen familiar a la agencia antes de la primera llamada.") },
    ],
    automations: [
      { trigger: l("Quote request by line", "Solicitud de cotización por línea"), action: l("Assign to licensed agent + notify", "Asignar al agente con licencia + notificar") },
      { trigger: l("Quote sent, no reply 3 days", "Cotización enviada, sin respuesta 3 días"), action: l("Follow-up message", "Mensaje de seguimiento") },
      { trigger: l("Policy renewal in 60 days", "Renovación de póliza en 60 días"), action: l("Renewal outreach sequence", "Secuencia de contacto de renovación") },
      { trigger: l("Policy issued", "Póliza emitida"), action: l("Welcome + review + referral request", "Bienvenida + reseña + solicitud de referidos") },
    ],
    services: ["crm-automation", "lead-generation", "local-seo"],
    faqs: [
      { q: l("Do you verify ad compliance?", "¿Verifican el cumplimiento publicitario?"), a: l("We follow platform policies and advise on wording, but your agency is responsible for compliance with state regulations.", "Seguimos las políticas de las plataformas y asesoramos sobre la redacción, pero tu agencia es responsable del cumplimiento de las normas estatales.") },
      { q: l("Can you integrate with my agency management system?", "¿Pueden integrarse con mi sistema de gestión?"), a: l("It depends on the system's API or export options. We assess it on the strategy call.", "Depende de la API u opciones de exportación del sistema. Lo evaluamos en la llamada estratégica.") },
    ],
  },
  {
    slug: "professional-services",
    icon: "Briefcase",
    tag: "ind-professional",
    name: l("Professional Services", "Servicios Profesionales"),
    tagline: l("Position your expertise so the right clients choose you with confidence.", "Posiciona tu experiencia para que los clientes correctos te elijan con confianza."),
    answer: l(
      "Consultants, notaries, translators, lawyers' offices, coaches and other independent professionals sell expertise. We build a clear, credible online presence: a site that explains what you do and for whom, a booking flow, and content that demonstrates knowledge without overpromising.",
      "Consultores, notarios, traductores, oficinas legales, coaches y otros profesionales independientes venden experiencia. Construimos una presencia en línea clara y creíble: una web que explica qué haces y para quién, un flujo de citas y contenido que demuestra conocimiento sin prometer de más."
    ),
    problems: [
      l("The service is valuable but hard to explain in one sentence.", "El servicio es valioso pero difícil de explicar en una frase."),
      l("Clients arrive only by referral, so income is uneven.", "Los clientes llegan solo por referidos, por lo que el ingreso es irregular."),
      l("Time is spent answering the same pre-sales questions.", "Se pierde tiempo respondiendo las mismas preguntas previas a la venta."),
      l("The online image does not match the quality of the work.", "La imagen en línea no coincide con la calidad del trabajo."),
    ],
    solutions: [
      l("Positioning and messaging work before design starts.", "Trabajo de posicionamiento y mensajes antes de empezar el diseño."),
      l("Service pages with FAQs that answer pre-sales questions in advance.", "Páginas de servicios con preguntas frecuentes que responden las dudas previas."),
      l("Online booking with intake questions.", "Agenda en línea con preguntas de admisión."),
      l("Authority content: guides, short videos, structured Q&A.", "Contenido de autoridad: guías, videos cortos, preguntas y respuestas estructuradas."),
    ],
    leadStrategies: [
      { title: l("Expert-led content", "Contenido liderado por expertos"), desc: l("Educational posts and Reels from your real experience.", "Publicaciones y Reels educativos desde tu experiencia real.") },
      { title: l("Search + AI answer readiness", "Búsqueda + preparación para respuestas de IA"), desc: l("Clear, structured answers to the questions your clients ask.", "Respuestas claras y estructuradas a las preguntas de tus clientes.") },
      { title: l("Partnerships & referrals system", "Sistema de alianzas y referidos"), desc: l("Track referral sources and thank partners systematically.", "Registrar fuentes de referidos y agradecer a aliados de forma sistemática.") },
    ],
    automations: [
      { trigger: l("Enquiry received", "Consulta recibida"), action: l("Auto-reply with intake questions and booking link", "Respuesta automática con preguntas de admisión y enlace de cita") },
      { trigger: l("Consultation completed", "Consulta realizada"), action: l("Summary email and next-step reminder", "Correo de resumen y recordatorio del siguiente paso") },
      { trigger: l("Proposal sent", "Propuesta enviada"), action: l("Follow-up in 3 and 7 days", "Seguimiento a los 3 y 7 días") },
      { trigger: l("Engagement ended", "Servicio finalizado"), action: l("Review and referral request", "Solicitud de reseña y referidos") },
    ],
    services: ["marketing-strategy", "web-design-development", "ai-search-optimization"],
    faqs: [
      { q: l("I work alone. Is this too much?", "Trabajo solo. ¿Es demasiado?"), a: l("The CRM and website can be scaled to a one-person practice; start with the foundation you need.", "El CRM y la web pueden ajustarse a una práctica unipersonal; comienza con la base que necesitas.") },
      { q: l("Can you handle regulated professions?", "¿Pueden trabajar con profesiones reguladas?"), a: l("Yes, with wording reviewed by you to respect advertising rules for your profession.", "Sí, con textos revisados por ti para respetar las reglas publicitarias de tu profesión.") },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
