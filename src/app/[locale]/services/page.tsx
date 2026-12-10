import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { href, t, tx } from "@/lib/i18n";
import { getLocale, type LocaleParams } from "@/lib/page";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/services", title: locale === "en" ? "Digital Marketing & Automation Services" : "Servicios de marketing digital y automatización", description: t(locale, "services.page.sub") });
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t(locale, "nav.services"), path: href(locale, "/services") }]} eyebrow={t(locale, "services.eyebrow")} title={t(locale, "services.page.title")} sub={t(locale, "services.page.sub")}>
        <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
        <ButtonLink href={href(locale, "/pricing")} variant="outline-light" arrow={false}>{t(locale, "cta.seePricing")}</ButtonLink>
      </PageHero>
      <Section>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((s) => (
            <li key={s.slug} className="reveal">
              <Link href={href(locale, `/services/${s.slug}`)} className="group grid items-center gap-4 py-8 md:grid-cols-[auto_1fr_1.2fr_auto] md:gap-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-red-soft transition group-hover:bg-red group-hover:text-white"><Icon name={s.icon} size={24} /></span>
                <h2 className="text-2xl font-bold">{tx(s.name, locale)}</h2>
                <p className="text-slate">{tx(s.summary, locale)}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-deep">{t(locale, "learnMore")} <Icon name="ArrowRight" size={16} strokeWidth={2.25} className="transition group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand locale={locale} />
    </>
  );
}
