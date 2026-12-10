import { l, type L } from "./types";

/** DRAFT legal copy. Must be reviewed by qualified counsel before publication (see PENDING.md). */
export interface LegalSection { h: L; p: L[] }

export const privacySections: LegalSection[] = [
  {
    h: l("Who we are", "Quiénes somos"),
    p: [l("This website is operated by MAPA MARKETING (“we”, “us”). Contact: use the details on our Contact page. [Legal entity name and mailing address to be confirmed before publication.]", "Este sitio web es operado por MAPA MARKETING (“nosotros”). Contacto: usa los datos de nuestra página de Contacto. [El nombre legal y la dirección postal se confirmarán antes de publicar.]")],
  },
  {
    h: l("Information we collect", "Información que recopilamos"),
    p: [
      l("Information you give us in forms: name, business name, email, phone, industry, city and state, website, service of interest, budget range, message, preferred language, and your communication consent choices.", "Información que nos das en los formularios: nombre, nombre de la empresa, correo, teléfono, industria, ciudad y estado, sitio web, servicio de interés, rango de presupuesto, mensaje, idioma preferido y tus opciones de consentimiento de comunicación."),
      l("Marketing attribution: UTM parameters, landing page and referrer. If you accept analytics cookies, also advertising click identifiers (such as gclid or fbclid) and browser identifiers used by analytics and advertising tools.", "Atribución de marketing: parámetros UTM, página de entrada y referente. Si aceptas las cookies de analítica, también identificadores de clics publicitarios (como gclid o fbclid) e identificadores del navegador usados por herramientas de analítica y publicidad."),
    ],
  },
  {
    h: l("How we use it", "Cómo la usamos"),
    p: [l("To respond to your enquiry, prepare proposals, schedule calls, manage our customer relationship, improve our website, and measure our marketing. We do not sell your personal information.", "Para responder tu consulta, preparar propuestas, agendar llamadas, gestionar la relación con clientes, mejorar nuestro sitio y medir nuestro marketing. No vendemos tu información personal.")],
  },
  {
    h: l("Cookies and analytics", "Cookies y analítica"),
    p: [l("Analytics and advertising tags (such as Google Analytics, Google Tag Manager and Meta Pixel) load only after you accept them in the privacy banner. You can change your choice at any time with “Privacy choices” in the footer. Essential features work without them.", "Las etiquetas de analítica y publicidad (como Google Analytics, Google Tag Manager y Meta Pixel) se cargan solo después de que las aceptes en el aviso de privacidad. Puedes cambiar tu elección en cualquier momento con “Opciones de privacidad” en el pie de página. Las funciones esenciales funcionan sin ellas.")],
  },
  {
    h: l("Text and WhatsApp messages", "Mensajes de texto y WhatsApp"),
    p: [l("We send commercial text (SMS) or WhatsApp messages only if you separately and expressly opt in on our forms. Consent is never pre-selected and is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out of SMS at any time.", "Enviamos mensajes de texto (SMS) o de WhatsApp comerciales solo si aceptas de forma separada y expresa en nuestros formularios. El consentimiento nunca está preseleccionado y no es condición de compra. Pueden aplicar tarifas de mensajes y datos. Responde STOP para cancelar los SMS en cualquier momento.")],
  },
  {
    h: l("Service providers", "Proveedores de servicios"),
    p: [l("We use trusted providers to operate our business, including our CRM (GoHighLevel), analytics and advertising platforms (Google, Meta), and hosting providers. They process data only as needed to provide their services.", "Usamos proveedores de confianza para operar nuestro negocio, incluido nuestro CRM (GoHighLevel), plataformas de analítica y publicidad (Google, Meta) y proveedores de alojamiento. Procesan datos solo según sea necesario para prestar sus servicios.")],
  },
  {
    h: l("Retention, security and your rights", "Retención, seguridad y tus derechos"),
    p: [
      l("We keep information only as long as needed for the purposes above. [Retention periods to be confirmed.] We use reasonable technical and organisational measures to protect it. Depending on where you live, you may have rights to access, correct or delete your information, or to opt out of certain uses. Contact us to exercise them.", "Conservamos la información solo el tiempo necesario para los fines indicados. [Los plazos de retención se confirmarán.] Usamos medidas técnicas y organizativas razonables para protegerla. Según donde vivas, puedes tener derecho a acceder, corregir o eliminar tu información, o a oponerte a ciertos usos. Contáctanos para ejercerlos."),
    ],
  },
  {
    h: l("Changes", "Cambios"),
    p: [l("We may update this policy. The date at the top of the page shows the latest review.", "Podemos actualizar esta política. La fecha en la parte superior de la página indica la última revisión.")],
  },
];

export const termsSections: LegalSection[] = [
  {
    h: l("Using this website", "Uso de este sitio web"),
    p: [l("This website provides general information about MAPA MARKETING and its services. Using it does not create a client relationship. Content is provided as-is and may change.", "Este sitio web ofrece información general sobre MAPA MARKETING y sus servicios. Usarlo no crea una relación de cliente. El contenido se ofrece tal cual y puede cambiar.")],
  },
  {
    h: l("Prices and proposals", "Precios y propuestas"),
    p: [l("Prices shown are published rates in US dollars and may change. The calculator provides a planning estimate only; it is not an offer, contract or payment. The scope, price and timeline of any engagement are set in a written proposal or agreement that you accept.", "Los precios mostrados son tarifas publicadas en dólares estadounidenses y pueden cambiar. La calculadora ofrece solo un estimado de planeación; no es una oferta, contrato ni pago. El alcance, precio y cronograma de cualquier trabajo se establecen en una propuesta o contrato por escrito que tú aceptes.")],
  },
  {
    h: l("No guarantees", "Sin garantías"),
    p: [l("We do not guarantee sales, revenue, search rankings, social reach or appearance in AI-generated answers. Results depend on many factors outside our control.", "No garantizamos ventas, ingresos, posicionamiento en buscadores, alcance en redes sociales ni aparecer en respuestas generadas por IA. Los resultados dependen de muchos factores fuera de nuestro control.")],
  },
  {
    h: l("Third-party platforms", "Plataformas de terceros"),
    p: [l("Our services rely on third-party platforms (such as Meta, Google, TikTok, WhatsApp and GoHighLevel). Their policies, approvals, fees and availability are outside our control. Advertising budgets and platform fees are paid by the client directly.", "Nuestros servicios dependen de plataformas de terceros (como Meta, Google, TikTok, WhatsApp y GoHighLevel). Sus políticas, aprobaciones, tarifas y disponibilidad están fuera de nuestro control. Los presupuestos publicitarios y las tarifas de plataformas los paga el cliente directamente.")],
  },
  {
    h: l("Intellectual property", "Propiedad intelectual"),
    p: [l("The content, design and code of this website belong to MAPA MARKETING or its licensors. Ownership of client deliverables and accounts is defined in the written agreement for each engagement.", "El contenido, diseño y código de este sitio pertenecen a MAPA MARKETING o a sus licenciantes. La propiedad de los entregables y cuentas de los clientes se define en el contrato por escrito de cada trabajo.")],
  },
  {
    h: l("Limitation of liability and governing law", "Limitación de responsabilidad y ley aplicable"),
    p: [l("To the extent permitted by law, we are not liable for indirect or consequential damages arising from use of this website. [Governing law and venue to be confirmed by counsel.]", "En la medida permitida por la ley, no somos responsables de daños indirectos o consecuentes derivados del uso de este sitio. [La ley aplicable y la jurisdicción serán confirmadas por un abogado.]")],
  },
];
