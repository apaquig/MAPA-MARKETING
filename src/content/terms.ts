import { l, type L } from "./types";

/**
 * COMMERCIAL TERMS — DRAFT, configurable, pending legal review before publishing.
 * Shown on /pricing as a summary. Set `published: false` in site settings to hide
 * (not required now). Edit here only.
 */
export const termsDraftNotice: L = l(
  "Draft commercial terms, subject to legal review. Final terms are set in your written agreement.",
  "Condiciones comerciales en borrador, sujetas a revisión legal. Los términos finales se establecen en tu contrato por escrito."
);

export const commercialTerms: { id: string; icon: string; text: L }[] = [
  { id: "implementation-payment", icon: "CreditCard", text: l("Implementations: 50% upfront and 50% before delivery.", "Implementaciones: 50% inicial y 50% antes de la entrega.") },
  { id: "monthly-advance", icon: "CalendarClock", text: l("Monthly plans are paid in advance.", "Las mensualidades se pagan por adelantado.") },
  { id: "minimum-term", icon: "Repeat", text: l("Initial 3-month term for management services.", "Permanencia inicial de tres meses para servicios de gestión.") },
  { id: "ad-budget", icon: "Megaphone", text: l("Advertising budget is separate and paid directly to the platforms.", "El presupuesto publicitario es independiente y se paga directamente a las plataformas.") },
  { id: "third-party", icon: "Plug", text: l("Third-party licences and usage fees are not included.", "Licencias y consumos de terceros no están incluidos.") },
  { id: "revisions", icon: "PenLine", text: l("Two revision rounds per content piece.", "Dos rondas de revisión por pieza de contenido.") },
  { id: "filming", icon: "Video", text: l("On-site filming is quoted separately.", "Las grabaciones presenciales se cotizan por separado.") },
  { id: "cancellation", icon: "CalendarX", text: l("Cancellation with 30 days' prior notice.", "Cancelación con aviso previo de 30 días.") },
  { id: "support", icon: "LifeBuoy", text: l("3 months of support for errors in the original implementation.", "Tres meses de soporte para errores de la implementación original.") },
  { id: "new-features", icon: "Wrench", text: l("New features and development are quoted separately.", "Nuevas funcionalidades y desarrollos se cotizan por separado.") },
  { id: "ad-management-fee", icon: "Gauge", text: l("Ad management uses a base fee for ad spend up to $3,000 per month.", "La gestión publicitaria usa una tarifa base para inversiones de hasta $3,000 mensuales.") },
];
