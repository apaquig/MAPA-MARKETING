import type { Metadata } from "next";
import { faqs, homeFaqIds } from "@/content/faq";
import { site } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Problems } from "@/components/home/Problems";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Foundation } from "@/components/home/Foundation";
import { MonthlyPlans } from "@/components/pricing/MonthlyPlans";
import { GrowthMethod } from "@/components/home/GrowthMethod";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { CasesPreview } from "@/components/home/CasesPreview";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";
import { Section, SectionHead } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({
    locale,
    path: "/",
    title: locale === "en" ? `Digital Marketing, Automation & AI Agency in New Jersey | ${site.name}` : `Agencia de marketing digital, automatización e IA en New Jersey | ${site.name}`,
    description: t(locale, "hero.desc"),
  });
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const homeFaqs = faqs.filter((f) => homeFaqIds.includes(f.id));
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs, locale)} />
      <Hero locale={locale} />
      <Problems locale={locale} />
      <ServicesBento locale={locale} />
      <Foundation locale={locale} />
      <Section labelledBy="monthly-title">
        <SectionHead id="monthly-title" eyebrow={t(locale, "monthly.eyebrow")} title={t(locale, "monthly.title")} sub={t(locale, "monthly.sub")} align="center" />
        <MonthlyPlans locale={locale} />
      </Section>
      <Section tone="mist" labelledBy="calc-teaser">
        <div className="reveal grid items-center gap-8 rounded-[32px] bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-4">{t(locale, "calc.eyebrow")}</p>
            <h2 id="calc-teaser" className="text-3xl font-bold sm:text-4xl">{t(locale, "calc.title")}</h2>
            <p className="mt-4 max-w-xl text-lg text-slate">{t(locale, "calc.sub")}</p>
          </div>
          <div className="flex lg:justify-end"><ButtonLink href={`${href(locale, "/pricing")}#calculator`}>{t(locale, "cta.buildPlan")}</ButtonLink></div>
        </div>
      </Section>
      <GrowthMethod locale={locale} />
      <IndustriesGrid locale={locale} />
      <CasesPreview locale={locale} />
      <Section labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead id="faq-title" eyebrow={t(locale, "faq.eyebrow")} title={t(locale, "faq.title")} sub={t(locale, "faq.sub")} />
          <div>
            <FaqList faqs={homeFaqs} locale={locale} />
            <div className="mt-8"><ButtonLink href={`${href(locale, "/pricing")}#faq`} variant="outline">{t(locale, "faq.more")}</ButtonLink></div>
          </div>
        </div>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
