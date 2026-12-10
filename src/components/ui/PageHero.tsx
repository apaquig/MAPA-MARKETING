import type { ReactNode } from "react";
import type { Locale } from "@/content/types";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({
  locale, crumbs, eyebrow, title, sub, children, aside,
}: {
  locale: Locale; crumbs: { name: string; path: string }[]; eyebrow?: string; title: string; sub?: string; children?: ReactNode; aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-8 text-white on-dark sm:pb-24">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_0%,black,transparent_65%)]" />
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-red/20 blur-[120px]" />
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
