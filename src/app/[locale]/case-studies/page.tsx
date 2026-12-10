import type { Metadata } from "next";
import { publicCaseStudies } from "@/content/cases";
import { href, t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CaseCard } from "@/components/home/CaseCard";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/case-studies", title: locale === "en" ? "Case Studies & Portfolio" : "Casos de éxito y portafolio", description: t(locale, "cases.sub") });
}

export default async function CasesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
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
