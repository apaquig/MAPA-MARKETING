"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/content/types";
import { CRM_LICENSE_PRICE, addons, fmtUSD, monthlyPlans, oneTimePackages, type Addon, type MonthlyId, type OneTimeId } from "@/content/packages";
import { buildQuote, emptySelection, type Selection } from "@/lib/pricing";
import { href, t, tx } from "@/lib/i18n";
import { saveProposal, track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";

function Option({
  type, name, checked, disabled, onChange, title, price, note, badge,
}: {
  type: "checkbox" | "radio"; name: string; checked: boolean; disabled?: boolean; onChange: () => void;
  title: string; price?: string; note?: string; badge?: string;
}) {
  return (
    <label className={`relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red ${checked ? "border-red bg-red/[.04]" : "border-line bg-white hover:border-ink/40"} ${disabled ? "cursor-not-allowed opacity-80" : ""}`}>
      <input type={type} name={name} checked={checked} disabled={disabled} onChange={onChange} className="peer sr-only" />
      <span aria-hidden="true" className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center border-2 transition ${type === "radio" ? "rounded-full" : "rounded-md"} ${checked ? "border-red bg-red text-white" : "border-ink/30"}`}>
        {checked && <Icon name="Check" size={14} strokeWidth={3} />}
      </span>
      <span className="flex-1">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-semibold">{title}</span>
          {badge && <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-white">{badge}</span>}
        </span>
        {note && <span className="mt-0.5 block text-sm text-slate">{note}</span>}
      </span>
      {price && <span className="shrink-0 font-display font-bold">{price}</span>}
    </label>
  );
}

export function Calculator({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [sel, setSel] = useState<Selection>(emptySelection);
  const q = useMemo(() => buildQuote(sel), [sel]);
  const n = q.selection;

  const update = (next: Selection, option: string) => {
    setSel(next);
    track("customize_plan", { option });
  };

  const toggleOne = (id: OneTimeId) => {
    const has = sel.oneTime.includes(id);
    update({ ...sel, oneTime: has ? sel.oneTime.filter((x) => x !== id) : [...sel.oneTime, id] }, `one_time:${id}`);
  };
  const setMonthly = (id: MonthlyId | null) => update({ ...sel, monthly: id }, `monthly:${id ?? "none"}`);
  const toggleAddon = (id: Addon["id"]) => {
    const has = sel.addons.includes(id);
    update({ ...sel, addons: has ? sel.addons.filter((x) => x !== id) : [...sel.addons, id] }, `addon:${id}`);
  };

  const submit = () => {
    saveProposal(q.selection);
    track("customize_plan", { option: "request_proposal", value: q.firstMonth, currency: "USD" });
    router.push(`${href(locale, "/contact")}?source=calculator`);
  };

  const subTotalLabel = (v: number, suffix = "") => `${fmtUSD(v)}${suffix}`;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-12">
        <fieldset>
          <legend className="mb-4 font-display text-xl font-bold">{t(locale, "calc.step1")}</legend>
          <div className="grid gap-3">
            {oneTimePackages.map((p) => {
              const covered = q.disabledOneTime.includes(p.id);
              return (
                <Option key={p.id} type="checkbox" name="onetime" checked={n.oneTime.includes(p.id) || covered} disabled={covered}
                  onChange={() => toggleOne(p.id)} title={tx(p.name, locale)} price={fmtUSD(p.price)}
                  note={covered ? t(locale, "calc.includedIn") : p.crmLicense ? `+ ${t(locale, "crmLicense")} ${fmtUSD(p.crmLicense)}${t(locale, "perMonth")}` : undefined}
                  badge={p.featured ? t(locale, "bestValue") : undefined} />
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-display text-xl font-bold">{t(locale, "calc.step2")}</legend>
          <div className="grid gap-3">
            <Option type="radio" name="monthly" checked={n.monthly === null} onChange={() => setMonthly(null)} title={t(locale, "calc.none")} />
            {monthlyPlans.map((p) => (
              <Option key={p.id} type="radio" name="monthly" checked={n.monthly === p.id} onChange={() => setMonthly(p.id)} title={tx(p.name, locale)} price={`${fmtUSD(p.price)}${t(locale, "perMonth")}`} badge={p.popular ? t(locale, "monthly.mostPopular") : undefined} note={tx(p.short, locale)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-display text-xl font-bold">{t(locale, "calc.step3")}</legend>
          <div className="grid gap-3">
            <Option type="checkbox" name="crm-license" checked={n.crmLicense} disabled={q.crmLicenseForced}
              onChange={() => update({ ...sel, crmLicense: !sel.crmLicense }, "crm_license")}
              title={t(locale, "crmLicense")} price={`${fmtUSD(CRM_LICENSE_PRICE)}${t(locale, "perMonth")}`}
              note={q.crmLicenseForced ? t(locale, "calc.required") : undefined} />
            {addons.map((a) => {
              const covered = q.disabledAddons.includes(a.id);
              return (
                <Option key={a.id} type="checkbox" name="addon" checked={n.addons.includes(a.id) || covered} disabled={covered}
                  onChange={() => toggleAddon(a.id)} title={tx(a.name, locale)} price={`${fmtUSD(a.price)}${t(locale, "perMonth")}`}
                  note={covered ? t(locale, "calc.includedIn") : a.note ? tx(a.note, locale) : undefined} />
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside aria-label={t(locale, "calc.summary")} className="rounded-[28px] bg-ink p-7 text-white on-dark lg:sticky lg:top-24">
        <h3 className="font-display text-2xl font-bold">{t(locale, "calc.summary")}</h3>

        <div aria-live="polite" className="mt-6">
          {q.isEmpty ? (
            <p className="rounded-2xl border border-dashed border-white/20 p-5 text-center text-steel">{t(locale, "calc.empty")}</p>
          ) : (
            <>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-steel">{t(locale, "calc.selected")}</h4>
              <ul className="grid gap-2.5">
                {q.lines.map((x) => (
                  <li key={x.key} className="flex justify-between gap-4 text-[15px]">
                    <span>{tx(x.label, locale)}</span>
                    <span className="shrink-0 font-semibold">{subTotalLabel(x.amount, x.kind === "monthly" ? t(locale, "perMonth") : "")}</span>
                  </li>
                ))}
              </ul>
              {q.included.length > 0 && (
                <div className="mt-5 rounded-2xl bg-white/5 p-4">
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-steel">{t(locale, "calc.included")}</h4>
                  <ul className="grid gap-1.5 text-sm text-white/80">
                    {q.included.map((x) => <li key={x.key} className="flex gap-2"><Icon name="Check" size={16} className="mt-0.5 shrink-0 text-red-soft" /><span>{tx(x.label, locale)} — {tx(x.reason, locale)}</span></li>)}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        <dl className="mt-6 space-y-3 border-t border-white/10 pt-6">
          <div className="flex items-baseline justify-between"><dt className="text-white/80">{t(locale, "calc.initial")}</dt><dd className="font-display text-2xl font-bold">{fmtUSD(q.initial)}</dd></div>
          <div className="flex items-baseline justify-between"><dt className="text-white/80">{t(locale, "calc.recurring")}</dt><dd className="font-display text-2xl font-bold">{fmtUSD(q.monthly)}<span className="text-sm font-normal text-steel">{t(locale, "perMonth")}</span></dd></div>
          <div className="flex items-baseline justify-between rounded-2xl bg-red p-4"><dt className="font-semibold">{t(locale, "calc.firstMonth")}</dt><dd className="font-display text-3xl font-bold">{fmtUSD(q.firstMonth)}</dd></div>
        </dl>

        <button type="button" onClick={submit} disabled={q.isEmpty} className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:translate-y-0">
          {t(locale, "cta.proposal")} <Icon name="ArrowRight" size={17} strokeWidth={2.25} />
        </button>
        {!q.isEmpty && <button type="button" onClick={() => setSel(emptySelection)} className="mt-3 w-full text-center text-sm text-steel underline-offset-2 hover:text-white hover:underline">{t(locale, "calc.reset")}</button>}

        <details className="mt-6 rounded-2xl border border-white/10 p-4 text-sm">
          <summary className="cursor-pointer font-semibold">{t(locale, "calc.notIncluded")}</summary>
          <ul className="mt-3 grid gap-2 text-steel">
            {q.notIncluded.map((x, i) => <li key={i} className="flex gap-2"><Icon name="X" size={15} className="mt-0.5 shrink-0" />{tx(x, locale)}</li>)}
          </ul>
        </details>
        <p className="mt-5 text-xs leading-5 text-steel">{t(locale, "calc.disclaimer")}</p>
      </aside>
    </div>
  );
}
