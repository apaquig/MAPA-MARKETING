import type { Locale } from "@/content/types";
import { href, t } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Hero({ locale }: { locale: Locale }) {
  const facts = [
    { icon: "Phone", text: t(locale, "hero.f1") },
    { icon: "Languages", text: t(locale, "hero.f2") },
    { icon: "MapPin", text: t(locale, "hero.f3") },
    { icon: "BadgeDollarSign", text: t(locale, "hero.f4") },
  ];
  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      <div className="relative overflow-hidden bg-[linear-gradient(110deg,#0a0a0b_0%,#0a0a0b_50%,#3d0910_78%,#a3111d_100%)] text-white on-dark">
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 640C220 560 420 560 640 600s520 20 800-200V0h0v760H0z" fill="#fff" fillOpacity=".14" />
          <path d="M1440 120C1400 300 1250 420 1120 560c-60 70-180 100-300 80S560 560 380 580 120 660 0 690v70h1440z" fill="#fff" fillOpacity=".28" />
          <path d="M1440 230C1380 400 1300 480 1200 580s-220 110-360 90-300-80-480-60S100 700 0 720v40h1440z" fill="#fff" />
        </svg>
        <div className="container-x relative grid items-center gap-6 pb-44 pt-12 sm:pb-56 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:pb-64">
          <div>
            <p className="text-sm font-medium text-white/85">{t(locale, "hero.eyebrow")}</p>
            <h1 id="hero-title" className="mt-3 text-[2.5rem] font-bold leading-[1.08] sm:text-5xl xl:text-[3.4rem]">
              {t(locale, "hero.title1")} {t(locale, "hero.title2")}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-white/90">{t(locale, "hero.desc")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
              <ButtonLink href={href(locale, "/pricing")} variant="outline-light" arrow={false}>{t(locale, "cta.seePricing")}</ButtonLink>
            </div>
          </div>
          <img src="/images/hero-illustration.svg" alt="" width="600" height="520" className="mx-auto w-full max-w-lg lg:max-w-none" />
        </div>
      </div>
      <div className="container-x relative -mt-28 pb-4 sm:-mt-36">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.text} className="flex flex-col items-center gap-3 rounded-xl bg-[#fde8ea] px-5 py-6 text-center">
              <Icon name={f.icon} size={26} className="text-red" />
              <span className="font-display text-[15px] font-semibold text-ink">{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
