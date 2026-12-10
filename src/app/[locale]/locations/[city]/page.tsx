import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCity, publishedCities } from "@/content/cities";
import { locales } from "@/content/types";
import { href, t, tx } from "@/lib/i18n";
import { getLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/home/CtaBand";

type P = { params: Promise<{ locale: string; city: string }> };
export const dynamicParams = false;
// No city pages are published yet: only cities with real, differentiated copy are generated.
export const generateStaticParams = () => locales.flatMap((locale) => publishedCities().map((c) => ({ locale, city: c.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { city } = await params;
  const locale = await getLocale(params);
  const c = getCity(city);
  if (!c?.content) return {};
  return buildMetadata({ locale, path: `/locations/${c.slug}`, title: tx(c.content.title, locale), description: tx(c.content.intro, locale) });
}

export default async function CityPage({ params }: P) {
  const { city } = await params;
  const locale = await getLocale(params);
  const c = getCity(city);
  if (!c?.content) notFound();
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: c.name, path: href(locale, `/locations/${c.slug}`) }]} title={tx(c.content.title, locale)} sub={tx(c.content.intro, locale)} />
      <Section>
        <ul className="prose-mapa mx-auto max-w-3xl">{c.content.localInsights.map((x, i) => <li key={i}>{tx(x, locale)}</li>)}</ul>
      </Section>
      <CtaBand locale={locale} title={t(locale, "band.title")} />
    </>
  );
}
