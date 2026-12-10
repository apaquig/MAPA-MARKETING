import type { Locale } from "@/content/types";
import { problems } from "@/content/home";
import { t, tx } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

export function Problems({ locale }: { locale: Locale }) {
  return (
    <Section labelledBy="problems-title">
      <SectionHead id="problems-title" eyebrow={t(locale, "problems.eyebrow")} title={t(locale, "problems.title")} sub={t(locale, "problems.sub")} />
      <ul className="divide-y divide-line border-y border-line">
        {problems.map((p, i) => (
          <li key={i} className="reveal grid items-center gap-4 py-6 md:grid-cols-[1fr_1.1fr] md:gap-12">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-red-soft"><Icon name={p.icon} size={22} /></span>
              <h3 className="text-xl font-semibold leading-snug sm:text-2xl">{tx(p.problem, locale)}</h3>
            </div>
            <p className="flex gap-3 text-[17px] leading-7 text-slate">
              <Icon name="ArrowRight" size={20} className="mt-1 shrink-0 text-red" />
              <span><span className="sr-only">{t(locale, "problems.fix")}: </span>{tx(p.fix, locale)}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
