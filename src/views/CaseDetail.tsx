import { getCaseStudy, hasFullStory } from "@/content/cases";
import { href, t, tx } from "@/lib/i18n";
import type { Locale } from "@/content/types";
import { buildMetadata, type PageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/home/CtaBand";


// Detail pages exist ONLY for authorised cases that have a real story + verified results (see getStaticPaths in pages/[locale]/case-studies/[slug].astro).

export function meta(locale: Locale, slug: string): PageMeta | null {
  const c = getCaseStudy(slug);
  if (!c || !hasFullStory(c)) return null;
  return buildMetadata({ locale, path: `/case-studies/${c.slug}`, title: c.client, description: tx(c.summary, locale) });
}

export default function CaseDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const c = getCaseStudy(slug);
  if (!c || !hasFullStory(c)) return null;

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.caseStudies"), path: href(locale, "/case-studies") }, { name: c.client, path: href(locale, `/case-studies/${c.slug}`) }]} eyebrow={tx(c.industry, locale)} title={c.client} sub={tx(c.summary, locale)} />
      <Section>
        <div className="relative mb-12 aspect-[3/2] overflow-hidden rounded-3xl bg-ink">
          <img src={c.image} alt={c.client} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
        </div>
        <div className="prose-mapa mx-auto max-w-3xl">
          <h2>Problem</h2><p>{tx(c.problem!, locale)}</p>
          <h2>Strategy</h2><p>{tx(c.strategy!, locale)}</p>
          <h2>Verified results</h2>
          <ul>{c.results!.map((r, i) => <li key={i}><strong>{tx(r.metric, locale)}: {r.value}</strong> — {tx(r.period, locale)} ({tx(r.source, locale)})</li>)}</ul>
          {c.testimonial?.authorized && <blockquote>“{tx(c.testimonial.quote, locale)}” — {c.testimonial.author}</blockquote>}
        </div>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
