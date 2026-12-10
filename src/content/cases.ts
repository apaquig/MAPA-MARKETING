import { l, type L } from "./types";
import type { ServiceSlug } from "./services";

/**
 * Case-study / portfolio system.
 * - `authorized` must be true for an entry to render anywhere in production.
 * - Detailed case-study pages (/case-studies/[slug]) render ONLY when the entry
 *   has real `problem`, `strategy` and at least one verified `result`.
 *   Entries without them appear as portfolio cards linking to the live site.
 * - Never add invented metrics or testimonials. `results` must be verifiable,
 *   with `period` filled in. Testimonials need `testimonial.authorized: true`.
 *
 * Seed entries below come from the previous version of the site (real live
 * websites). Written client authorisation to show them must be confirmed —
 * see PENDING.md.
 */
export interface CaseStudy {
  slug: string;
  client: string;
  industry: L;
  authorized: boolean;
  liveUrl?: string;
  image: string; // /images/…
  summary: L;
  servicesImplemented: ServiceSlug[];
  problem?: L;
  strategy?: L;
  results?: { metric: L; value: string; period: L; source: L }[];
  testimonial?: { quote: L; author: string; role?: L; authorized: boolean };
}

const web: ServiceSlug[] = ["web-design-development"];

export const caseStudies: CaseStudy[] = [
  {
    slug: "audicont-consulting",
    client: "Audicont Consulting",
    industry: l("Accounting & Tax Services", "Contabilidad e Impuestos"),
    authorized: true,
    liveUrl: "https://audicontconsulting.com/",
    image: "/images/audicont-consulting.webp",
    summary: l("A bilingual website for a Newark accounting firm offering tax preparation, bookkeeping, payroll, business formation, notary and ITIN services.", "Página web bilingüe para una firma contable de Newark que ofrece preparación de impuestos, contabilidad, nómina, formación de empresas, notaría e ITIN."),
    servicesImplemented: [...web, "local-seo"],
  },
  {
    slug: "marilyn-mapa-business",
    client: "MAPA Business & Financial Services",
    industry: l("Professional & Financial Services", "Servicios Profesionales y Financieros"),
    authorized: true,
    liveUrl: "https://marilynmapabusiness.com/",
    image: "/images/marilyn-mapa-business.webp",
    summary: l("A bilingual website for a Newark, New Jersey business offering notary, ITIN, tax, translation and administrative services to its local community.", "Página web bilingüe para un negocio de Newark, New Jersey que ofrece notaría, ITIN, impuestos, traducción y servicios administrativos a su comunidad."),
    servicesImplemented: [...web, "local-seo"],
  },
  {
    slug: "enterprises-capital",
    client: "Enterprises Capital LLC",
    industry: l("Financial & Professional Services", "Servicios Financieros y Profesionales"),
    authorized: true,
    liveUrl: "https://enterprisescapitalservices.com/",
    image: "/images/enterprises-capital.avif",
    summary: l("A multilingual website for a New Jersey firm providing financial guidance, insurance, notary services, immigration document support and retirement planning.", "Página web multilingüe para una firma de New Jersey que ofrece orientación financiera, seguros, notaría, apoyo documental migratorio y planificación de retiro."),
    servicesImplemented: [...web, "local-seo"],
  },
  {
    slug: "easy-truck-solutions",
    client: "Easy Truck Solutions",
    industry: l("Transportation Compliance", "Cumplimiento para Transporte"),
    authorized: true,
    liveUrl: "https://easytruck.llc/",
    image: "/images/easy-truck-solutions.avif",
    summary: l("A bilingual lead-generation website for a New Jersey transportation compliance firm presenting USDOT, MC Authority, IFTA, Form 2290, registration and permit services for truckers across the US.", "Página bilingüe de generación de prospectos para una firma de cumplimiento de transporte de New Jersey que presenta servicios de USDOT, MC Authority, IFTA, Formulario 2290, registro y permisos para camioneros en todo EE. UU."),
    servicesImplemented: [...web, "lead-generation"],
  },
  {
    slug: "floritas-delicias-latinas",
    client: "Florita's Delicias Latinas",
    industry: l("Restaurant & Food Service", "Restaurantes y Comida"),
    authorized: true,
    liveUrl: "https://floritasdeliciaslatinas.com/",
    image: "/images/floritas-delicias-latinas.avif",
    summary: l("A bilingual website for an Ecuadorian restaurant and food truck with online ordering, delivery areas, catering, menus and location-specific journeys.", "Página bilingüe para un restaurante y food truck ecuatoriano con pedidos en línea, zonas de entrega, catering, menús y recorridos por ubicación."),
    servicesImplemented: [...web, "local-seo"],
  },
  {
    slug: "el-trigal-bakery",
    client: "El Trigal Bakery",
    industry: l("Bakery & Catering", "Panadería y Catering"),
    authorized: true,
    liveUrl: "https://eltrigalbakery.com/",
    image: "/images/el-trigal-bakery.avif",
    summary: l("A bilingual website for an Ecuadorian bakery in Orange, New Jersey with its product catalog, custom cakes, catering and direct ordering through delivery platforms and WhatsApp.", "Página bilingüe para una panadería ecuatoriana en Orange, New Jersey, con catálogo de productos, tortas personalizadas, catering y pedidos directos por plataformas de entrega y WhatsApp."),
    servicesImplemented: web,
  },
  {
    slug: "alby-tree-service",
    client: "ALBY Tree Service LLC",
    industry: l("Tree Services", "Servicios de Árboles"),
    authorized: true,
    liveUrl: "https://albytreeservicellc.com/",
    image: "/images/alby-tree-service.avif",
    summary: l("A service-focused website for a West Georgia tree care company presenting tree removal, trimming, stump grinding, service areas and 24/7 emergency response.", "Página enfocada en servicios para una empresa de cuidado de árboles en el oeste de Georgia: remoción, poda, trituración de tocones, zonas de servicio y respuesta de emergencia 24/7."),
    servicesImplemented: [...web, "local-seo"],
  },
  {
    slug: "sumak-kawsay",
    client: "Suma Kawsay",
    industry: l("Artisan E-Commerce", "E-commerce Artesanal"),
    authorized: true,
    liveUrl: "https://sumakawsay.store/",
    image: "/images/sumak-kawsay.webp",
    summary: l("A bilingual product experience for handmade Saraguro beadwork with a browsable catalog, regional pricing, favorites, product stories and an AR try-on feature.", "Experiencia bilingüe de producto para mullos artesanales de Saraguro con catálogo, precios regionales, favoritos, historias de producto y función de prueba en AR."),
    servicesImplemented: web,
  },
  {
    slug: "sasha-store",
    client: "Sasha Store",
    industry: l("Affiliate E-Commerce", "E-commerce de Afiliados"),
    authorized: true,
    liveUrl: "https://sashasteele.shop/",
    image: "/images/sasha-store.avif",
    summary: l("A bilingual product recommendation storefront for U.S. shoppers with curated Amazon finds across beauty, fitness, home, health and office categories.", "Tienda bilingüe de recomendaciones para compradores de EE. UU. con selección de productos de Amazon en belleza, fitness, hogar, salud y oficina."),
    servicesImplemented: web,
  },
];

export const publicCaseStudies = () => caseStudies.filter((c) => c.authorized);
export const getCaseStudy = (slug: string) => publicCaseStudies().find((c) => c.slug === slug);
export const hasFullStory = (c: CaseStudy) =>
  Boolean(c.problem && c.strategy && c.results && c.results.length > 0);
