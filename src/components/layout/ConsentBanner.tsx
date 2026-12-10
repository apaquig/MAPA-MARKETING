"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import { href, t } from "@/lib/i18n";
import type { Locale } from "@/content/types";

const OPEN_EVENT = "mapa:consent-open";

export function ConsentReopen({ label }: { label: string }) {
  return (
    <button type="button" className="hover:text-white hover:underline" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}

/** Non-blocking consent bar. Accept and Decline have equal visual weight. */
export function ConsentBanner({ locale, hasTrackers }: { locale: Locale; hasTrackers: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasTrackers) return;
    setVisible(getConsent() === "unset");
    const open = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [hasTrackers]);

  if (!visible) return null;
  const choose = (v: "granted" | "denied") => { setConsent(v); setVisible(false); };

  return (
    <div role="region" aria-label={t(locale, "consent.title")} className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-ink p-4 text-white shadow-2xl sm:p-5 on-dark">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-6 text-white/85">
          <strong className="font-semibold text-white">{t(locale, "consent.title")}. </strong>
          {t(locale, "consent.text")}{" "}
          <Link href={href(locale, "/privacy-policy")} className="underline underline-offset-2">{t(locale, "footer.privacy")}</Link>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose("denied")} className="btn btn-outline-light btn-sm flex-1 sm:flex-none">{t(locale, "consent.decline")}</button>
          <button type="button" onClick={() => choose("granted")} className="btn btn-outline-light btn-sm flex-1 sm:flex-none">{t(locale, "consent.accept")}</button>
        </div>
      </div>
    </div>
  );
}
