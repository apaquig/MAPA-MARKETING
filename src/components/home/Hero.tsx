import type { Locale } from "@/content/types";
import { href, t, tx } from "@/lib/i18n";
import { pillars } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Ecosystem } from "@/components/visuals/Ecosystem";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink text-white on-dark">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div aria-hidden="true" className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-red/10 blur-[120px]" />
      <div className="container-x relative grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-white/80 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden="true" />
            {t(locale, "hero.eyebrow")}
          </p>
          <h1 id="hero-title" className="text-[2.6rem] font-bold leading-[1.02] sm:text-6xl xl:text-7xl">
            {t(locale, "hero.title1")} <span className="text-red">{t(locale, "hero.title2")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">{t(locale, "hero.desc")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
            <ButtonLink href="#services" variant="outline-light" arrow={false}>{t(locale, "cta.explore")}</ButtonLink>
          </div>
          <p className="mt-5 text-sm text-steel">{t(locale, "hero.note")}</p>
        </div>
        <Ecosystem locale={locale} />
      </div>

      <div className="relative border-t border-white/10">
        <ul className="container-x grid divide-white/10 py-2 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.id} className="flex items-start gap-4 py-5 sm:px-6 first:sm:pl-0">
              <span className="font-display text-3xl font-bold text-red">{p.letter}</span>
              <div>
                <p className="font-semibold">{tx(p.name, locale)}</p>
                <p className="mt-1 text-sm leading-6 text-steel">{tx(p.desc, locale)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
