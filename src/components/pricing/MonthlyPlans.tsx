"use client";

import { useState } from "react";
import type { Locale } from "@/content/types";
import { CRM_LICENSE_PRICE, fmtUSD, monthlyPlans } from "@/content/packages";
import { href, t, tx } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { track } from "@/lib/track";

export function MonthlyPlans({ locale }: { locale: Locale }) {
  const [crm, setCrm] = useState(false);

  return (
    <div>
      <div className="mb-10 flex justify-center">
        <label className="inline-flex cursor-pointer items-center gap-4 rounded-full border border-line bg-white px-5 py-3 shadow-sm">
          <span className="text-sm font-medium sm:text-[15px]">{t(locale, "monthly.crmOptional")}</span>
          <span className="relative">
            <input
              type="checkbox"
              role="switch"
              checked={crm}
              onChange={(e) => { setCrm(e.target.checked); track("customize_plan", { option: "crm_license", enabled: e.target.checked }); }}
              className="peer sr-only"
              aria-label={t(locale, "monthly.includeCrm")}
            />
            <span aria-hidden="true" className="block h-7 w-12 rounded-full bg-ink/20 transition peer-checked:bg-red peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-red" />
            <span aria-hidden="true" className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
          </span>
        </label>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-7">
        {monthlyPlans.map((p) => {
          const total = p.price + (crm ? CRM_LICENSE_PRICE : 0);
          return (
            <article key={p.id} className={`reveal relative flex flex-col rounded-[28px] p-7 sm:p-8 ${p.popular ? "bg-ink text-white shadow-[0_30px_80px_-24px_rgba(10,10,11,.7)] ring-2 ring-red lg:-my-4" : "border border-line bg-white"}`}>
              {p.popular && <span className="absolute -top-3.5 left-8 rounded-full bg-red px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">{t(locale, "monthly.mostPopular")}</span>}
              <h3 className="text-2xl font-bold">{tx(p.name, locale)}</h3>
              <p className={`mt-2 text-[15px] leading-6 ${p.popular ? "text-steel" : "text-slate"}`}>{tx(p.short, locale)}</p>

              <div className="mt-6 flex items-end gap-2" aria-live="polite">
                <span className="font-display text-5xl font-bold tracking-tight">{fmtUSD(total)}</span>
                <span className={`pb-1.5 text-sm ${p.popular ? "text-steel" : "text-slate"}`}>{t(locale, "perMonth")}</span>
              </div>
              <p className={`mt-1 text-sm ${p.popular ? "text-steel" : "text-slate"}`}>
                {crm
                  ? `${t(locale, "monthly.totalWithCrm")} (${fmtUSD(p.price)} + ${fmtUSD(CRM_LICENSE_PRICE)})`
                  : `CRM: +${fmtUSD(CRM_LICENSE_PRICE)}${t(locale, "perMonth")} · ${t(locale, "monthly.totalWithCrm")}: ${fmtUSD(p.price + CRM_LICENSE_PRICE)}`}
              </p>

              <dl className={`mt-6 grid grid-cols-3 gap-2 rounded-2xl p-3 text-center ${p.popular ? "bg-white/5" : "bg-mist"}`}>
                {([["monthly.posts", p.content.posts], ["monthly.reels", p.content.reels], ["monthly.stories", p.content.stories]] as const).map(([k, n]) => (
                  <div key={k}>
                    <dd className="font-display text-2xl font-bold">{n}</dd>
                    <dt className={`text-[11px] leading-tight ${p.popular ? "text-steel" : "text-slate"}`}>{t(locale, k)}</dt>
                  </div>
                ))}
              </dl>

              <TrackedLink
                event="select_package"
                params={{ package_id: p.id, package_type: "monthly", value: total, currency: "USD", crm: crm }}
                href={`${href(locale, "/contact")}?plan=${p.id}${crm ? "&crm=1" : ""}`}
                className={`btn mt-6 w-full ${p.popular ? "btn-primary" : "btn-dark"}`}
              >
                {t(locale, "getStarted")} <Icon name="ArrowRight" size={17} strokeWidth={2.25} />
              </TrackedLink>

              <ul className="mt-7 grid gap-2.5">
                {p.includes.map((x, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-6">
                    <Icon name="Check" size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-red" />
                    <span>{tx(x, locale)}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-6 text-slate">{t(locale, "monthly.piecesNote")}</p>
    </div>
  );
}
