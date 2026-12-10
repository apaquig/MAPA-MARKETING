import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCaseStudy, hasFullStory, publicCaseStudies } from "@/content/cases";
import { locales } from "@/content/types";
import { href, t, tx } from "@/lib/i18n";
import { getLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/home/CtaBand";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
// Detail pages exist ONLY for authorised cases that have a real story + verified results.
export const generateStaticParams = () =>
  locales.flatMap((locale) => publicCaseStudies().filter(hasFullStory).map((c) => ({ locale, slug: c.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale(params);
  const c = getCaseStudy(slug);
  if (!c || !hasFullStory(c)) return {};
  return buildMetadata({ locale, path: `/case-studies/${c.slug}`, title: c.client, description: tx(c.summary, locale) });
}

export default async function CaseDetail({ params }: P) {
  const { slug } = await params;
  const locale = await getLocale(params);
  const c = getCaseStudy(slug);
  if (!c || !hasFullStory(c)) notFound();

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.caseStudies"), path: href(locale, "/case-studies") }, { name: c.client, path: href(locale, `/case-studies/${c.slug}`) }]} eyebrow={tx(c.industry, locale)} title={c.client} sub={tx(c.summary, locale)} />
      <Section>
        <div className="relative mb-12 aspect-[3/2] overflow-hidden rounded-3xl bg-ink">
          <Image src={c.image} alt={c.client} fill sizes="100vw" className="object-cover object-top" priority />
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
