import { getCity } from "@/content/cities";
import { href, t, tx } from "@/lib/i18n";
import type { Locale } from "@/content/types";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/home/CtaBand";


// No city pages are published yet: only cities with real, differentiated copy get a route.

export function meta(locale: Locale, city: string): PageMeta | null {
  const c = getCity(city);
  if (!c?.content) return null;
  return buildMetadata({ locale, path: `/locations/${c.slug}`, title: tx(c.content.title, locale), description: tx(c.content.intro, locale) });
}

export default function CityPage({ locale, city }: { locale: Locale; city: string }) {
  const c = getCity(city);
  if (!c?.content) return null;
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
