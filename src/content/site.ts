import { l } from "./types";

/**
 * Central business data. Anything not confirmed yet is read from env and is
 * EMPTY by default — the UI hides what is empty. See PENDING.md.
 */
const env = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export const site = {
  name: "MAPA MARKETING",
  legalName: "MAPA Marketing", // PENDING: confirm legal entity name
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
  tagline: l("Your Business. Your Growth. Our Strategy.", "Tu negocio. Tu crecimiento. Nuestra estrategia."),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phoneDisplay: env(process.env.NEXT_PUBLIC_PHONE_DISPLAY),
  phoneE164: env(process.env.NEXT_PUBLIC_PHONE_E164),
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_E164),
  gbpUrl: env(process.env.NEXT_PUBLIC_GBP_URL),
  bookingUrl: env(process.env.NEXT_PUBLIC_BOOKING_URL),
  /** Service area only — NO physical office is claimed. */
  region: { country: "US", states: ["New Jersey", "New York", "Pennsylvania"], primaryState: "NJ" },
  social: {
    facebook: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    instagram: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    tiktok: env(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK),
    linkedin: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    youtube: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
  },
  analytics: {
    gtm: env(process.env.NEXT_PUBLIC_GTM_ID),
    ga4: env(process.env.NEXT_PUBLIC_GA4_ID),
    metaPixel: env(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    googleAds: env(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
    gscVerification: env(process.env.NEXT_PUBLIC_GSC_VERIFICATION),
  },
  /** Content last reviewed — update when editing prices/terms (used in schema + AI-readable pages). */
  contentUpdated: "2026-12-10",
} as const;

export const pillars = [
  { id: "marketing", letter: "M", name: l("Marketing", "Marketing"), desc: l("Strategy, content and paid media that put your offer in front of the right people.", "Estrategia, contenido y publicidad que ponen tu oferta frente a las personas correctas.") },
  { id: "automation", letter: "A", name: l("Automation", "Automatización"), desc: l("CRM and workflows that follow up, assign and organise every lead.", "CRM y flujos que dan seguimiento, asignan y organizan cada prospecto.") },
  { id: "positioning", letter: "P", name: l("Positioning", "Posicionamiento"), desc: l("Local SEO, Google Business Profile and AI-search readiness so customers can find you.", "SEO local, Google Business Profile y preparación para búsqueda con IA para que te encuentren.") },
  { id: "acquisition", letter: "A", name: l("Acquisition", "Adquisición"), desc: l("Lead capture and booking systems that turn attention into conversations.", "Sistemas de captación y citas que convierten atención en conversaciones.") },
] as const;

export const navLinks = [
  { id: "services", href: "/services" },
  { id: "pricing", href: "/pricing" },
  { id: "industries", href: "/industries" },
  { id: "caseStudies", href: "/case-studies" },
  { id: "blog", href: "/blog" },
  { id: "about", href: "/about" },
] as const;
