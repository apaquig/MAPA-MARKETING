import Link from "next/link";
import type { Locale } from "@/content/types";
import { services } from "@/content/services";
import { href, t, tx } from "@/lib/i18n";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

// Spans on a 4-col grid: 16 cells = 4 full rows.
const layout = [
  "lg:col-span-2 lg:row-span-2 bg-ink text-white border-ink",
  "lg:col-span-2 bg-white border-line",
  "lg:col-span-1 bg-white border-line",
  "lg:col-span-1 bg-white border-line",
  "lg:col-span-1 bg-white border-line",
  "lg:col-span-1 bg-white border-line",
  "lg:col-span-2 bg-red text-white border-red",
  "lg:col-span-4 bg-ink text-white border-ink",
];

export function ServicesBento({ locale }: { locale: Locale }) {
  return (
    <Section id="services" tone="mist" labelledBy="services-title">
      <SectionHead id="services-title" eyebrow={t(locale, "services.eyebrow")} title={t(locale, "services.title")} sub={t(locale, "services.sub")} />
      <ul className="grid auto-rows-[minmax(200px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const cls = layout[i];
          const dark = cls.includes("text-white");
          const big = i === 0;
          const wide = i === 7;
          return (
            <li key={s.slug} className={`reveal group relative overflow-hidden rounded-3xl border ${cls} ${i === 6 ? "sm:col-span-2" : ""}`}>
              <Link href={href(locale, `/services/${s.slug}`)} className={`flex h-full flex-col p-7 outline-offset-[-4px] ${wide ? "md:flex-row md:items-center md:gap-10" : ""} ${big ? "justify-between" : ""}`}>
                <div className={wide ? "md:flex-1" : ""}>
                  <span className={`mb-6 grid h-12 w-12 place-items-center rounded-2xl ${dark ? (i === 6 ? "bg-white/20 text-white" : "bg-red text-white") : "bg-ink text-red-soft"}`}>
                    <Icon name={s.icon} size={22} />
                  </span>
                  <h3 className={`font-bold leading-tight ${big ? "text-3xl sm:text-4xl" : "text-xl"}`}>{tx(s.name, locale)}</h3>
                  <p className={`mt-3 leading-7 ${dark ? (i === 6 ? "text-white/90" : "text-white/70") : "text-slate"} ${big ? "max-w-md text-lg" : "text-[15px]"}`}>{tx(s.summary, locale)}</p>
                </div>
                {big && (
                  <div aria-hidden="true" className="mt-8 grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((c) => (
                      <div key={c} className="space-y-2 rounded-xl bg-white/[.05] p-2.5">
                        {Array.from({ length: 3 - c }).map((_, k) => (
                          <div key={k} className={`rounded-lg p-2.5 ${c === 2 && k === 0 ? "bg-red/30" : "bg-white/10"}`}><div className="mb-1.5 h-1.5 w-3/4 rounded-full bg-white/30" /><div className="h-1.5 w-1/2 rounded-full bg-white/20" /></div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
                <span className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${wide ? "md:mt-0 md:shrink-0" : ""} ${dark ? "text-white" : "text-red-deep"}`}>
                  {t(locale, "learnMore")}
                  <Icon name="ArrowRight" size={16} strokeWidth={2.25} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
