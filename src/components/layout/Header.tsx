import Link from "@/components/ui/Link";
import type { ReactNode } from "react";
import type { Locale } from "@/content/types";
import { services } from "@/content/services";
import { navLinks } from "@/content/site";
import { href, t, tx } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { LangSwitch } from "./LangSwitch";
import type { UiKey } from "@/content/dictionary";

const key = (id: string) => `nav.${id}` as UiKey;

export function navData(locale: Locale) {
  const items = navLinks.filter((n) => n.id !== "services").map((n) => ({ label: t(locale, key(n.id)), href: href(locale, n.href) }));
  const svc = services.map((s) => ({ label: tx(s.name, locale), href: href(locale, `/services/${s.slug}`) }));
  const cta = { label: t(locale, "nav.book"), href: href(locale, "/book-a-call") };
  return {
    items: [{ label: t(locale, "nav.start"), href: href(locale) }, ...items, { label: t(locale, "nav.contact"), href: href(locale, "/contact") }],
    services: svc,
    cta,
    labels: { open: t(locale, "nav.menu"), close: t(locale, "nav.close"), services: t(locale, "nav.services"), main: t(locale, "nav.main") },
  };
}

/** `children` receives the mobile-menu island (hydrated separately by Astro). */
export function Header({ locale, path, children }: { locale: Locale; path: string; children?: ReactNode }) {
  const items = navLinks.filter((n) => n.id !== "services").map((n) => ({ label: t(locale, key(n.id)), href: href(locale, n.href) }));
  const cta = { label: t(locale, "nav.book"), href: href(locale, "/book-a-call") };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-xl on-dark">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href={href(locale)} className="shrink-0"><Logo /></Link>

        <nav aria-label={t(locale, "nav.main")} className="hidden items-center gap-1 xl:flex">
          <Link href={href(locale)} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-[15px] xl:px-4 font-medium text-white/85 transition hover:text-white">{t(locale, "nav.start")}</Link>
          <div className="group relative">
            <Link href={href(locale, "/services")} className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[15px] xl:px-4 font-medium text-white/85 transition hover:text-white">
              {t(locale, "nav.services")} <Icon name="ChevronDown" size={15} className="transition group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-ink-2 p-3 shadow-2xl">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={href(locale, `/services/${s.slug}`)} className="flex items-center gap-3 rounded-xl p-3 text-sm text-white/90 transition hover:bg-white/5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red/15 text-red-soft"><Icon name={s.icon} size={18} /></span>
                      {tx(s.short, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {items.map((n) => (
            <Link key={n.href} href={n.href} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-[15px] xl:px-4 font-medium text-white/85 transition hover:text-white">{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} path={path} className="hidden sm:inline-flex" />
          <Link href={cta.href} className="btn btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex">{cta.label}</Link>
          {children}
        </div>
      </div>
    </header>
  );
}
