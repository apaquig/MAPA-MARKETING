import type { Metadata } from "next";
import { termsSections } from "@/content/legal";
import { t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/terms-of-service", title: t(locale, "footer.terms"), description: t(locale, "legal.draft"), noindex: true });
}
export default async function Page({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return <LegalPage locale={locale} title={t(locale, "footer.terms")} path="/terms-of-service" sections={termsSections} />;
}
