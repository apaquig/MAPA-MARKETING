"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { LangSwitch } from "./LangSwitch";
import type { Locale } from "@/content/types";

export interface NavItem { label: string; href: string }

export function MobileNav({ locale, items, services, labels, cta }: {
  locale: Locale;
  items: NavItem[];
  services: NavItem[];
  labels: { open: string; close: string; services: string; main: string };
  cta: NavItem;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
      >
        <Icon name={open ? "X" : "Menu"} size={22} />
      </button>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={labels.main} className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto bg-ink px-5 pb-10 pt-6 on-dark">
          <nav aria-label={labels.main} className="flex flex-col">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-steel">{labels.services}</p>
            <ul className="mb-6 grid gap-1">
              {services.map((s) => (
                <li key={s.href}><Link href={s.href} className="block rounded-xl px-3 py-3 text-lg text-white hover:bg-white/5">{s.label}</Link></li>
              ))}
            </ul>
            <ul className="grid gap-1 border-t border-white/10 pt-4">
              {items.map((s) => (
                <li key={s.href}><Link href={s.href} className="block rounded-xl px-3 py-3 font-display text-2xl font-semibold text-white hover:bg-white/5">{s.label}</Link></li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-3">
              <Link href={cta.href} className="btn btn-primary flex-1">{cta.label}</Link>
              <LangSwitch locale={locale} />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
