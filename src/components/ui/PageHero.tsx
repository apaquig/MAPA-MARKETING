import type { ReactNode } from "react";
import type { Locale } from "@/content/types";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({
  locale, crumbs, eyebrow, title, sub, children, aside,
}: {
  locale: Locale; crumbs: { name: string; path: string }[]; eyebrow?: string; title: string; sub?: string; children?: ReactNode; aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#0a0a0b_0%,#0a0a0b_50%,#3d0910_78%,#a3111d_100%)] pb-24 pt-8 text-white on-dark sm:pb-36">
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60C260 10 520 20 760 60s480 30 680-30v90H0z" fill="#fff" fillOpacity=".25" />
        <path d="M0 90C260 50 520 60 760 90s480 20 680-20v50H0z" fill="#fff" />
      </svg>
      {!aside && <img src="/images/hero-art.svg" alt="" width="480" height="420" className="pointer-events-none absolute right-8 top-1/2 hidden w-[28rem] -translate-y-1/2 xl:block" />}
      <div className="container-x relative">
        <Breadcrumbs locale={locale} items={crumbs} dark />
        <div className={`mt-10 grid gap-12 ${aside ? "lg:grid-cols-[1.1fr_1fr] lg:items-center" : ""}`}>
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h1 className="text-4xl font-bold leading-[1.04] sm:text-6xl">{title}</h1>
            {sub && <p className="mt-6 text-lg leading-8 text-white/75 sm:text-xl">{sub}</p>}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
