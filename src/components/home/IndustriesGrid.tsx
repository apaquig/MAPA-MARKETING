import Link from "@/components/ui/Link";
import type { Locale } from "@/content/types";
import { industries } from "@/content/industries";
import { href, t, tx } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

export function IndustriesGrid({ locale, exclude, tone = "light" }: { locale: Locale; exclude?: string; tone?: "light" | "mist" }) {
  const list = industries.filter((i) => i.slug !== exclude);
  return (
    <Section tone={tone} labelledBy="industries-title">
      <SectionHead id="industries-title" eyebrow={t(locale, "ind.eyebrow")} title={exclude ? t(locale, "ind.otherIndustries") : t(locale, "ind.title")} sub={exclude ? undefined : t(locale, "ind.sub")} />
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {list.map((i) => (
          <li key={i.slug} className="reveal bg-white">
            <Link href={href(locale, `/industries/${i.slug}`)} className="group flex h-full flex-col gap-4 p-6 transition hover:bg-ink hover:text-white sm:p-7">
              <Icon name={i.icon} size={28} className="text-red" />
              <h3 className="text-lg font-bold leading-snug">{tx(i.name, locale)}</h3>
              <p className="text-sm leading-6 text-slate transition group-hover:text-steel">{tx(i.tagline, locale)}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-red-deep transition group-hover:text-red-soft">{t(locale, "learnMore")} <Icon name="ArrowRight" size={15} strokeWidth={2.25} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
