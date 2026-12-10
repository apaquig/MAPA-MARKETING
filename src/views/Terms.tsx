import { termsSections } from "@/content/legal";
import { t } from "@/lib/i18n";
import type { Locale } from "@/content/types";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";

export function meta(locale: Locale): PageMeta {
  return buildMetadata({ locale, path: "/terms-of-service", title: t(locale, "footer.terms"), description: t(locale, "legal.draft"), noindex: true });
}
export default function Page({ locale }: { locale: Locale }) {
  return <LegalPage locale={locale} title={t(locale, "footer.terms")} path="/terms-of-service" sections={termsSections} />;
}
