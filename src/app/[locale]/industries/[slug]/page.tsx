import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";
import { locales } from "@/content/types";
import { href, t, tx } from "@/lib/i18n";
import { getLocale } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => industries.map((i) => ({ locale, slug: i.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale(params);
  const i = getIndustry(slug);
  if (!i) return {};
  return buildMetadata({
    locale, path: `/industries/${i.slug}`,
    title: locale === "en" ? `Digital Marketing for ${i.name.en}` : `Marketing digital para ${i.name.es}`,
    description: tx(i.tagline, locale),
  });
}

export default async function IndustryPage({ params }: P) {
  const { slug } = await params;
  const locale = await getLocale(params);
  const ind = getIndustry(slug);
  if (!ind) notFound();

  return (
    <>
      <JsonLd data={faqSchema(ind.faqs, locale)} />
      <PageHero
        locale={locale}
        crumbs={[{ name: t(locale, "nav.industries"), path: href(locale, "/industries") }, { name: tx(ind.name, locale), path: href(locale, `/industries/${ind.slug}`) }]}
        eyebrow={t(locale, "ind.eyebrow")}
        title={tx(ind.name, locale)}
        sub={tx(ind.tagline, locale)}
      >
        <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "ind.cta")}</ButtonLink>
      </PageHero>

      <Section labelledBy="ans">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal"><p className="eyebrow mb-4">{t(locale, "service.answer")}</p><h2 id="ans" className="text-3xl font-bold sm:text-4xl">{tx(ind.name, locale)}</h2></div>
          <p className="reveal text-xl leading-9">{tx(ind.answer, locale)}</p>
        </div>
      </Section>

      <Section tone="mist" labelledBy="prob">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="reveal">
            <h2 id="prob" className="mb-6 text-2xl font-bold sm:text-3xl">{t(locale, "ind.problems")}</h2>
            <ul className="grid gap-4">
              {ind.problems.map((p, i) => <li key={i} className="flex gap-3 text-[17px] leading-7 text-slate"><Icon name="X" size={20} strokeWidth={2.5} className="mt-1 shrink-0 text-red" />{tx(p, locale)}</li>)}
            </ul>
          </div>
          <div className="reveal rounded-3xl bg-ink p-8 text-white on-dark">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{t(locale, "ind.solutions")}</h2>
            <ul className="grid gap-4">
              {ind.solutions.map((p, i) => <li key={i} className="flex gap-3 leading-7 text-white/85"><Icon name="Check" size={20} strokeWidth={2.5} className="mt-1 shrink-0 text-red-soft" />{tx(p, locale)}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="lead">
        <SectionHead id="lead" title={t(locale, "ind.leadgen")} />
        <ol className="grid gap-8 md:grid-cols-3">
          {ind.leadStrategies.map((s, i) => (
            <li key={i} className="reveal border-t-2 border-ink pt-5">
              <span className="font-display text-sm font-bold text-red">0{i + 1}</span>
              <h3 className="mt-1 text-xl font-bold">{tx(s.title, locale)}</h3>
              <p className="mt-2 leading-7 text-slate">{tx(s.desc, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark" labelledBy="auto">
        <SectionHead id="auto" title={t(locale, "ind.automations")} dark />
        <ul className="grid gap-4 md:grid-cols-2">
          {ind.automations.map((a, i) => (
            <li key={i} className="reveal card-dark grid gap-3 p-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-steel">{t(locale, "ind.when")}</p><p className="font-medium">{tx(a.trigger, locale)}</p></div>
              <Icon name="ArrowRight" size={20} className="hidden text-red sm:block" />
              <div><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-soft">{t(locale, "ind.then")}</p><p className="font-medium">{tx(a.action, locale)}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="rec">
        <SectionHead id="rec" title={t(locale, "ind.services")} />
        <ul className="grid gap-4 md:grid-cols-3">
          {ind.services.map((slug) => {
            const s = getService(slug)!;
            return (
              <li key={slug}>
                <Link href={href(locale, `/services/${s.slug}`)} className="group flex h-full flex-col rounded-2xl border border-line p-6 transition hover:border-ink hover:shadow-lg">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-ink text-red-soft"><Icon name={s.icon} size={22} /></span>
                  <h3 className="text-lg font-bold">{tx(s.name, locale)}</h3>
                  <p className="mt-2 flex-1 text-slate">{tx(s.summary, locale)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-deep">{t(locale, "learnMore")} <Icon name="ArrowRight" size={15} strokeWidth={2.25} /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="ifaq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead id="ifaq" title={t(locale, "ind.faq")} />
          <FaqList faqs={ind.faqs} locale={locale} />
        </div>
      </Section>

      <IndustriesGrid locale={locale} exclude={ind.slug} />
      <CtaBand locale={locale} title={t(locale, "ind.cta")} />
    </>
  );
}
