import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";

export function HowItWorks({ locale }: { locale: Locale }) {
  const steps = [1, 2, 3] as const;
  return (
    <Section tone="mist" labelledBy="how-title">
      <SectionHead id="how-title" title={t(locale, "home.how.title")} />
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((n) => (
          <li key={n} className="flex gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red font-display text-xl font-bold text-white">{n}</span>
            <div>
              <h3 className="text-xl font-bold">{t(locale, `home.how.${n}.t` as const)}</h3>
              <p className="mt-1.5 text-slate">{t(locale, `home.how.${n}.d` as const)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
