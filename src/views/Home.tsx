import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { HomeServices } from "@/components/home/HomeServices";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CasesPreview } from "@/components/home/CasesPreview";
import { CtaBand } from "@/components/home/CtaBand";

export function meta(locale: Locale): PageMeta {
  return buildMetadata({
    locale,
    path: "/",
    title: locale === "en" ? `Digital Marketing, Automation & AI Agency in New Jersey | ${site.name}` : `Agencia de marketing digital, automatización e IA en New Jersey | ${site.name}`,
    description: t(locale, "hero.desc"),
  });
}

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <HomeServices locale={locale} />
      <HowItWorks locale={locale} />
      <CasesPreview locale={locale} tone="light" />
      <CtaBand locale={locale} />
    </>
  );
}
