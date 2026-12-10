import type { Locale } from "@/content/types";
import { publicCaseStudies } from "@/content/cases";
import { t } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { CaseCard } from "./CaseCard";

export function CasesPreview({ locale, tone = "mist" }: { locale: Locale; tone?: "light" | "mist" }) {
  const list = publicCaseStudies();
  if (list.length === 0) return null; // nothing authorised → section hidden
  return (
    <Section tone={tone} labelledBy="cases-title">
      <SectionHead id="cases-title" eyebrow={t(locale, "cases.eyebrow")} title={t(locale, "cases.title")} sub={t(locale, "cases.sub")} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CaseCard key={c.slug} c={c} locale={locale} />)}</div>
    </Section>
  );
}
