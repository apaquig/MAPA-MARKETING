import type { Metadata } from "next";
import { aboutValues } from "@/content/home";
import { pillars, site } from "@/content/site";
import { href, t, tx } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/about", title: locale === "en" ? "About MAPA MARKETING" : "Sobre MAPA MARKETING", description: t(locale, "about.sub") });
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.about"), path: href(locale, "/about") }]} eyebrow={t(locale, "nav.about")} title={t(locale, "about.title")} sub={t(locale, "about.sub")}>
        <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
      </PageHero>

      <Section labelledBy="pillars-title">
        <SectionHead id="pillars-title" eyebrow="MAPA" title={t(locale, "pillars.title")} sub={t(locale, "pillars.sub")} />
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.id} className="reveal bg-white p-8">
              <span className="font-display text-6xl font-bold text-red">{p.letter}</span>
              <h3 className="mt-4 text-xl font-bold">{tx(p.name, locale)}</h3>
              <p className="mt-2 leading-7 text-slate">{tx(p.desc, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark" labelledBy="values-title">
        <SectionHead id="values-title" title={t(locale, "about.values")} dark />
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {aboutValues.map((v, i) => (
            <li key={i} className="reveal flex gap-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red text-white"><Icon name={v.icon} size={22} /></span>
              <div><h3 className="text-xl font-bold">{tx(v.title, locale)}</h3><p className="mt-2 leading-7 text-steel">{tx(v.desc, locale)}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="area-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead id="area-title" title={t(locale, "about.area")} />
          <div className="reveal space-y-5 text-lg leading-8 text-slate">
            <p>{t(locale, "contact.serving")}</p>
            <ul className="flex flex-wrap gap-2">
              {[...site.region.states, locale === "en" ? "United States (remote)" : "Estados Unidos (remoto)"].map((s) => <li key={s} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink">{s}</li>)}
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
