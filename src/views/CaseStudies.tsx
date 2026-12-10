import { publicCaseStudies } from "@/content/cases";
import { href, t } from "@/lib/i18n";
import type { Locale } from "@/content/types";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CaseCard } from "@/components/home/CaseCard";
import { CtaBand } from "@/components/home/CtaBand";

export function meta(locale: Locale): PageMeta {
  return buildMetadata({ locale, path: "/case-studies", title: locale === "en" ? "Case Studies & Portfolio" : "Casos de éxito y portafolio", description: t(locale, "cases.sub") });
}

export default function CasesPage({ locale }: { locale: Locale }) {
  const list = publicCaseStudies();
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.caseStudies"), path: href(locale, "/case-studies") }]} eyebrow={t(locale, "cases.eyebrow")} title={t(locale, "cases.title")} sub={t(locale, "cases.sub")} />
      <Section>
        {list.length === 0 ? (
          <p className="text-center text-lg text-slate">{t(locale, "cases.empty")}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CaseCard key={c.slug} c={c} locale={locale} />)}</div>
        )}
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
