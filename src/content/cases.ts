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
    slug: "sasha-store",
    client: "Sasha Store",
    industry: l("Affiliate E-Commerce", "E-commerce de Afiliados"),
    authorized: true,
    liveUrl: "https://sashasteele.shop/",
    image: "/images/sasha-store.avif",
    summary: l("A bilingual product recommendation storefront for U.S. shoppers with curated Amazon finds across beauty, fitness, home, health and office categories.", "Tienda bilingüe de recomendaciones para compradores de EE. UU. con selección de productos de Amazon en belleza, fitness, hogar, salud y oficina."),
    servicesImplemented: web,
  },
  {
    slug: "aj-auto-and-tire-repair",
    client: "A&J Auto and Tire Repair LLC",
    industry: l("Auto Repair & Tires", "Mecánica y Llantas"),
    authorized: true,
    liveUrl: "https://ajautoandtirenj.com/",
    image: "/images/aj-auto-and-tire.jpg",
    summary: l("A bilingual website for an independent auto repair shop in Orange, NJ, organized around engine, transmission, brake, tire and diagnostic services, with click-to-call, directions and a 24/7 towing page.", "Página web bilingüe para un taller mecánico independiente en Orange, NJ, organizada por servicios de motor, transmisión, frenos, llantas y diagnóstico, con llamada directa, cómo llegar y una página de grúa 24/7."),
    servicesImplemented: web,
  },
  {
    slug: "remodeling-quality-corp",
    client: "Remodeling & Quality Corp",
    industry: l("Siding, Roofing & Remodeling", "Siding, Techos y Remodelación"),
    authorized: true,
    liveUrl: "https://remodelingqualitycorp.com/",
    image: "/images/remodeling-quality-corp.jpg",
    summary: l("A service-focused website for a New Jersey exterior contractor presenting siding, roofing, gutters, remodeling, home additions and stone veneer, with a quick-quote form, a project portfolio and service-area pages.", "Página enfocada en servicios para un contratista de exteriores de New Jersey: siding, techos, canaletas, remodelación, ampliaciones y piedra decorativa, con formulario de cotización rápida, portafolio de proyectos y páginas por zona de servicio."),
    servicesImplemented: [...web, "local-seo"],
  },
];

export const publicCaseStudies = () => caseStudies.filter((c) => c.authorized);
export const getCaseStudy = (slug: string) => publicCaseStudies().find((c) => c.slug === slug);
export const hasFullStory = (c: CaseStudy) =>
  Boolean(c.problem && c.strategy && c.results && c.results.length > 0);
