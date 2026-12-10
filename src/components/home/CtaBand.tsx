import type { Locale } from "@/content/types";
import { href, t } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";

export function CtaBand({ locale, title, sub }: { locale: Locale; title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white on-dark sm:py-24" aria-label={t(locale, "band.title")}>
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-red/30 blur-[110px]" />
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.1] sm:text-5xl">{title ?? t(locale, "band.title")}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{sub ?? t(locale, "band.sub")}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={href(locale, "/book-a-call")}>{t(locale, "cta.book")}</ButtonLink>
          <ButtonLink href={href(locale, "/contact")} variant="outline-light" arrow={false}>{t(locale, "cta.contact")}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
