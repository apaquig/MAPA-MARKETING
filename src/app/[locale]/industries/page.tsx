import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/content/industries";
import { href, t, tx } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/industries", title: locale === "en" ? "Marketing & Automation by Industry" : "Marketing y automatización por industria", description: t(locale, "ind.sub") });
}

export default async function IndustriesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.industries"), path: href(locale, "/industries") }]} eyebrow={t(locale, "ind.eyebrow")} title={t(locale, "ind.title")} sub={t(locale, "ind.sub")} />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {industries.map((i) => (
            <li key={i.slug} className="reveal">
              <Link href={href(locale, `/industries/${i.slug}`)} className="group flex h-full gap-5 rounded-3xl border border-line p-7 transition hover:border-ink hover:shadow-xl">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-red-soft transition group-hover:bg-red group-hover:text-white"><Icon name={i.icon} size={26} /></span>
                <span>
                  <h2 className="text-xl font-bold">{tx(i.name, locale)}</h2>
                  <p className="mt-2 text-slate">{tx(i.tagline, locale)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-deep">{t(locale, "learnMore")} <Icon name="ArrowRight" size={15} strokeWidth={2.25} /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
