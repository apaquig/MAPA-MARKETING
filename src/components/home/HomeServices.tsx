import Link from "@/components/ui/Link";
import type { Locale } from "@/content/types";
import { services } from "@/content/services";
import { href, t, tx } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

/** Simple 4×2 grid: icon, name, one line. */
export function HomeServices({ locale }: { locale: Locale }) {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHead id="services-title" title={t(locale, "home.services.title")} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={href(locale, `/services/${s.slug}`)} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-ink hover:shadow-lg">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-ink text-red-soft"><Icon name={s.icon} size={20} /></span>
              <h3 className="text-lg font-bold leading-snug">{tx(s.short, locale)}</h3>
              <p className="mt-2 text-[15px] leading-6 text-slate">{tx(s.tagline, locale)}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-red-deep">
                {t(locale, "learnMore")} <Icon name="ArrowRight" size={15} strokeWidth={2.25} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
