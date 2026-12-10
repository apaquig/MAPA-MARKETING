import type { Metadata } from "next";
import { faqs } from "@/content/faq";
import { commercialTerms, termsDraftNotice } from "@/content/terms";
import { href, t, tx } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Foundation } from "@/components/home/Foundation";
import { MonthlyPlans } from "@/components/pricing/MonthlyPlans";
import { CompareTable } from "@/components/pricing/CompareTable";
import { Calculator } from "@/components/pricing/Calculator";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";
import { TrackOnView } from "@/components/analytics/TrackedLink";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({
    locale, path: "/pricing",
    title: locale === "en" ? "Pricing: Digital Marketing & CRM Packages" : "Precios: paquetes de marketing digital y CRM",
    description: t(locale, "pricing.answer"),
  });
}

export default async function PricingPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={faqSchema(faqs, locale)} />
      <TrackOnView event="view_pricing" />
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.pricing"), path: href(locale, "/pricing") }]} eyebrow={t(locale, "nav.pricing")} title={t(locale, "pricing.page.title")} sub={t(locale, "pricing.page.sub")}>
        <ButtonLink href="#calculator">{t(locale, "cta.buildPlan")}</ButtonLink>
        <ButtonLink href={href(locale, "/book-a-call")} variant="outline-light" arrow={false}>{t(locale, "cta.book")}</ButtonLink>
      </PageHero>

      <Section labelledBy="answer-title">
        <p id="answer-title" className="reveal mx-auto max-w-4xl text-center text-xl leading-9 sm:text-2xl sm:leading-10">{t(locale, "pricing.answer")}</p>
      </Section>

      <Foundation locale={locale} />

      <Section id="monthly" labelledBy="monthly-title">
        <SectionHead id="monthly-title" eyebrow={t(locale, "monthly.eyebrow")} title={t(locale, "monthly.title")} sub={t(locale, "monthly.sub")} align="center" />
        <MonthlyPlans locale={locale} />
        <CompareTable locale={locale} />
      </Section>

      <Section id="calculator" tone="mist" labelledBy="calc-title">
        <SectionHead id="calc-title" eyebrow={t(locale, "calc.eyebrow")} title={t(locale, "calc.title")} sub={t(locale, "calc.sub")} />
        <Calculator locale={locale} />
      </Section>

      <Section id="terms" labelledBy="terms-title">
        <SectionHead id="terms-title" eyebrow={t(locale, "terms.sub")} title={t(locale, "terms.title")} />
        <p className="mb-8 flex items-start gap-3 rounded-2xl bg-mist p-4 text-sm text-slate"><Icon name="Info" size={18} className="mt-0.5 shrink-0 text-red" />{tx(termsDraftNotice, locale)}</p>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {commercialTerms.map((c) => (
            <li key={c.id} className="flex items-start gap-4 bg-white p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-red-soft"><Icon name={c.icon} size={18} /></span>
              <span className="leading-6">{tx(c.text, locale)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" tone="mist" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead id="faq-title" eyebrow={t(locale, "faq.eyebrow")} title={t(locale, "faq.title")} sub={t(locale, "faq.sub")} />
          <FaqList faqs={faqs} locale={locale} />
        </div>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
