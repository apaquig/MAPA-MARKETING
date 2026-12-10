import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { fmtUSD, getMonthly, getOneTime } from "@/content/packages";
import { locales } from "@/content/types";
import { href, t, tx } from "@/lib/i18n";
import { getLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";
import { TrackOnView } from "@/components/analytics/TrackedLink";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale(params);
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ locale, path: `/services/${s.slug}`, title: tx(s.name, locale), description: tx(s.tagline, locale) + " " + tx(s.summary, locale) });
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const locale = await getLocale(params);
  const s = getService(slug);
  if (!s) notFound();

  const pkgs = [
    ...(s.related.oneTime ?? []).map((id) => getOneTime(id)).map((p) => ({ key: `o-${p.id}`, name: tx(p.name, locale), price: fmtUSD(p.price), suffix: t(locale, "oneTime") })),
    ...(s.related.monthly ?? []).map((id) => getMonthly(id)).map((p) => ({ key: `m-${p.id}`, name: tx(p.name, locale), price: fmtUSD(p.price), suffix: t(locale, "perMonth") })),
  ];

  return (
    <>
      <JsonLd data={[serviceSchema(s, locale), faqSchema(s.faqs, locale)]} />
      <TrackOnView event="view_service" params={{ service: s.slug }} />
      <PageHero
        locale={locale}
        crumbs={[{ name: t(locale, "nav.services"), path: href(locale, "/services") }, { name: tx(s.short, locale), path: href(locale, `/services/${s.slug}`) }]}
        eyebrow={t(locale, "nav.services")}
        title={tx(s.name, locale)}
        sub={tx(s.tagline, locale)}
        aside={<ServiceVisual kind={s.visual} locale={locale} />}
      >
        <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
        <ButtonLink href={href(locale, "/pricing")} variant="outline-light" arrow={false}>{t(locale, "cta.seePricing")}</ButtonLink>
      </PageHero>

      <Section labelledBy="answer-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <p className="eyebrow mb-4">{t(locale, "service.answer")}</p>
            <h2 id="answer-title" className="text-3xl font-bold sm:text-4xl">{tx(s.name, locale)}</h2>
          </div>
          <div className="reveal">
            <p className="text-xl leading-9 text-ink">{tx(s.answer, locale)}</p>
            <h3 className="mb-4 mt-10 font-display text-lg font-bold">{t(locale, "service.who")}</h3>
            <ul className="grid gap-3">
              {s.who.map((w, i) => <li key={i} className="flex gap-3 text-slate"><Icon name="Check" size={20} strokeWidth={2.5} className="mt-0.5 shrink-0 text-red" />{tx(w, locale)}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark" labelledBy="deliver-title">
        <SectionHead id="deliver-title" eyebrow={tx(s.short, locale)} title={t(locale, "service.deliverables")} dark />
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d, i) => (
            <div key={i} className="reveal border-t border-white/15 pt-5">
              <dt className="flex items-center gap-3 font-display text-lg font-bold"><span className="text-sm text-red-soft">{String(i + 1).padStart(2, "0")}</span>{tx(d.title, locale)}</dt>
              <dd className="mt-2 leading-7 text-steel">{tx(d.desc, locale)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="mist" labelledBy="process-title">
        <SectionHead id="process-title" title={t(locale, "service.process")} />
        <ol className="grid gap-6 md:grid-cols-4">
          {s.process.map((p, i) => (
            <li key={i} className="reveal relative">
              <span className="font-display text-5xl font-bold text-red/90">{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{tx(p.title, locale)}</h3>
              <p className="mt-2 text-slate">{tx(p.desc, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {pkgs.length > 0 && (
        <Section labelledBy="pkg-title">
          <SectionHead id="pkg-title" title={t(locale, "service.related")} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pkgs.map((p) => (
              <li key={p.key}>
                <Link href={`${href(locale, "/pricing")}#packages`} className="flex h-full flex-col rounded-2xl border border-line p-6 transition hover:border-ink hover:shadow-lg">
                  <span className="font-semibold">{p.name}</span>
                  <span className="mt-3 font-display text-3xl font-bold">{p.price}</span>
                  <span className="text-sm text-slate">{p.suffix}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="mist" labelledBy="sfaq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead id="sfaq-title" title={t(locale, "service.faq")} />
          <FaqList faqs={s.faqs} locale={locale} />
        </div>
      </Section>

      <Section labelledBy="other-title">
        <SectionHead id="other-title" title={t(locale, "service.otherServices")} />
        <ul className="flex flex-wrap gap-3">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><Link className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold transition hover:border-ink hover:bg-ink hover:text-white" href={href(locale, `/services/${x.slug}`)}><Icon name={x.icon} size={16} />{tx(x.short, locale)}</Link></li>
          ))}
        </ul>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
