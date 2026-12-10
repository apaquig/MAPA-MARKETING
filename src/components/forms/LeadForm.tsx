"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Locale } from "@/content/types";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { fmtUSD } from "@/content/packages";
import { buildQuote, emptySelection, sanitizeSelection, type Selection } from "@/lib/pricing";
import { budgetOptions, validateLead, type FieldError } from "@/lib/lead-schema";
import { href, t, tx } from "@/lib/i18n";
import { clearProposal, newEventId, readAttribution, readProposal, track } from "@/lib/track";
import { getConsent } from "@/lib/consent";
import { Icon } from "@/components/ui/Icon";
import type { UiKey } from "@/content/dictionary";

type Status = "idle" | "sending" | "error" | "rate";

const cookie = (name: string) => document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.split("=")[1];


function Field({ locale, name, label, type = "text", autoComplete, required = true, error, children }: {
  locale: Locale; name: string; label: UiKey; type?: string; autoComplete?: string; required?: boolean; error?: string; children?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-semibold">
        {t(locale, label)}{!required && <span className="ml-1 font-normal text-slate">({t(locale, "form.optional")})</span>}
      </label>
      {children ?? (
        <input
          id={`f-${name}`} name={name} type={type} autoComplete={autoComplete} aria-required={required} aria-invalid={!!error}
          aria-describedby={error ? `e-${name}` : undefined} className={`field ${error ? "field-error" : ""}`}
          inputMode={type === "tel" ? "tel" : type === "email" ? "email" : undefined}
        />
      )}
      {error && <p id={`e-${name}`} className="mt-1.5 text-sm font-medium text-red-deep">{error}</p>}
    </div>
  );
}

export function LeadForm({ locale }: { locale: Locale }) {
  const router = useRouter();
  const params = useSearchParams();
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<string, FieldError>>>({});
  const [selection, setSelection] = useState<Selection | null>(null);
  const [service, setService] = useState("");

  // Hand-off: calculator (sessionStorage) or ?package= / ?plan= buttons from pricing cards.
  useEffect(() => {
    const pkg = params.get("package");
    const plan = params.get("plan");
    if (params.get("source") === "calculator") {
      const stored = readProposal<Selection>();
      if (stored) setSelection(sanitizeSelection(stored));
    } else if (pkg || plan) {
      const s: Selection = { ...emptySelection, crmLicense: params.get("crm") === "1" };
      if (pkg) s.oneTime = [pkg as never];
      if (plan) s.monthly = plan as never;
      setSelection(sanitizeSelection(s));
    }
    const svc = params.get("service");
    if (svc && services.some((x) => x.slug === svc)) setService(svc);
  }, [params]);

  const quote = useMemo(() => (selection ? buildQuote(selection) : null), [selection]);
  useEffect(() => { if (quote && !quote.isEmpty && !service) {
    const first = quote.selection.oneTime[0];
    setService(first === "crm" ? "crm-automation" : first === "marketing" ? "paid-advertising" : first === "transformation" ? "marketing-strategy" : quote.selection.monthly ? "social-media-management" : "");
  } }, [quote, service]);

  const onFirstFocus = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form: "lead" });
  };

  const err = (k: string) => {
    const e = errors[k];
    if (!e) return undefined;
    return e === "email" ? t(locale, "form.invalidEmail") : e === "phone" ? t(locale, "form.invalidPhone") : t(locale, "form.required");
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const g = (k: string) => String(fd.get(k) ?? "");
    const consent = getConsent() === "granted";
    const attribution = { ...readAttribution(), ...(consent ? { fbp: cookie("_fbp"), fbc: cookie("_fbc") } : {}) };
    const eventId = newEventId();

    const payload = {
      firstName: g("firstName"), lastName: g("lastName"), company: g("company"), email: g("email"), phone: g("phone"),
      industry: g("industry"), cityState: g("cityState"), website: g("website"), service: g("service"), budget: g("budget"),
      message: g("message"), language: g("language") === "es" ? "es" : "en",
      consentSms: fd.get("consentSms") === "on", consentWhatsapp: fd.get("consentWhatsapp") === "on",
      analyticsConsent: consent, selection: quote && !quote.isEmpty ? quote.selection : undefined,
      attribution, eventId, pageUrl: window.location.origin + window.location.pathname,
      hp: g("hp"), ts: startedAt.current,
    };

    const found = validateLead(payload);
    setErrors(found);
    if (Object.keys(found).length) {
      track("form_submit", { form: "lead", success: false });
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.status === 429) { setStatus("rate"); return; }
      if (!res.ok) { setStatus("error"); return; }
      track("form_submit", { form: "lead", success: true }, newEventId());
      track("generate_lead", { service: payload.service || "general", value: quote?.firstMonth ?? 0, currency: "USD" }, eventId);
      clearProposal();
      router.push(href(locale, "/thank-you"));
    } catch {
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={onFirstFocus} noValidate className="space-y-6" aria-describedby="form-status">
      {quote && !quote.isEmpty && (
        <div className="rounded-2xl border border-red/30 bg-red/[.04] p-5">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-lg font-bold">{t(locale, "form.yourSelection")}</h2>
            <button type="button" onClick={() => { setSelection(null); clearProposal(); }} className="text-sm font-medium text-slate underline underline-offset-2 hover:text-ink">{t(locale, "form.removeSelection")}</button>
          </div>
          <ul className="mt-3 grid gap-1.5 text-[15px]">
            {quote.lines.map((x) => (
              <li key={x.key} className="flex justify-between gap-4"><span>{tx(x.label, locale)}</span><span className="font-semibold">{fmtUSD(x.amount)}{x.kind === "monthly" ? t(locale, "perMonth") : ""}</span></li>
            ))}
          </ul>
          <p className="mt-3 border-t border-red/20 pt-3 text-sm text-slate">
            {t(locale, "calc.initial")}: <strong className="text-ink">{fmtUSD(quote.initial)}</strong> · {t(locale, "calc.recurring")}: <strong className="text-ink">{fmtUSD(quote.monthly)}{t(locale, "perMonth")}</strong>
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field locale={locale} error={err("firstName")} name="firstName" label="form.firstName" autoComplete="given-name" />
        <Field locale={locale} error={err("lastName")} name="lastName" label="form.lastName" autoComplete="family-name" />
        <Field locale={locale} error={err("company")} name="company" label="form.company" autoComplete="organization" />
        <Field locale={locale} error={err("email")} name="email" label="form.email" type="email" autoComplete="email" />
        <Field locale={locale} error={err("phone")} name="phone" label="form.phone" type="tel" autoComplete="tel" />
        <Field locale={locale} error={err("cityState")} name="cityState" label="form.cityState" autoComplete="address-level2" required={false} />
        <Field locale={locale} error={err("industry")} name="industry" label="form.industry" required={false}>
          <select id="f-industry" name="industry" defaultValue="" className="field">
            <option value="">{t(locale, "form.select")}</option>
            {industries.map((i) => <option key={i.slug} value={i.slug}>{tx(i.name, locale)}</option>)}
            <option value="other">{t(locale, "industry.other")}</option>
          </select>
        </Field>
        <Field locale={locale} error={err("website")} name="website" label="form.website" type="url" autoComplete="url" required={false} />
        <Field locale={locale} error={err("service")} name="service" label="form.service" required={false}>
          <select id="f-service" name="service" value={service} onChange={(e) => setService(e.target.value)} className="field">
            <option value="">{t(locale, "form.select")}</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{tx(s.name, locale)}</option>)}
            <option value="other">{t(locale, "service.other")}</option>
          </select>
        </Field>
        <Field locale={locale} error={err("budget")} name="budget" label="form.budget" required={false}>
          <select id="f-budget" name="budget" defaultValue="" className="field">
            <option value="">{t(locale, "form.select")}</option>
            {budgetOptions.map((b) => <option key={b} value={b}>{t(locale, `budget.${b}` as UiKey)}</option>)}
          </select>
        </Field>
      </div>

      <Field locale={locale} error={err("message")} name="message" label="form.message" required={false}>
        <textarea id="f-message" name="message" rows={4} maxLength={2000} className="field resize-y" />
      </Field>

      <Field locale={locale} error={err("language")} name="language" label="form.language" required={false}>
        <select id="f-language" name="language" defaultValue={locale} className="field">
          <option value="en">English</option>
          <option value="es">Español</option>
        </select>
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave empty<input type="text" name="hp" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <fieldset className="space-y-3 rounded-2xl bg-mist p-5">
        <legend className="px-1 text-sm font-semibold">{t(locale, "form.consentAnalytics")}</legend>
        {/* Deliberately NOT pre-checked and NOT required. */}
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate">
          <input type="checkbox" name="consentSms" className="mt-1 h-5 w-5 shrink-0 accent-[#E11D2E]" />
          <span>{t(locale, "form.consentSms")}</span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate">
          <input type="checkbox" name="consentWhatsapp" className="mt-1 h-5 w-5 shrink-0 accent-[#E11D2E]" />
          <span>{t(locale, "form.consentWhatsapp")}</span>
        </label>
      </fieldset>

      <div id="form-status" role="alert" aria-live="assertive">
        {status === "error" && <p className="rounded-xl bg-red/10 p-4 text-sm font-medium text-red-deep">{t(locale, "form.error")}</p>}
        {status === "rate" && <p className="rounded-xl bg-red/10 p-4 text-sm font-medium text-red-deep">{t(locale, "form.rate")}</p>}
        {Object.keys(errors).length > 0 && status === "idle" && <p className="rounded-xl bg-red/10 p-4 text-sm font-medium text-red-deep">{t(locale, "form.required")}</p>}
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:min-w-64">
        {status === "sending" ? t(locale, "form.sending") : t(locale, "form.submit")}
        {status !== "sending" && <Icon name="ArrowRight" size={17} strokeWidth={2.25} />}
      </button>
      <p className="text-sm text-slate">
        {t(locale, "form.privacyNote")}{" "}
        <a className="font-medium text-ink underline underline-offset-2" href={href(locale, "/privacy-policy")}>{t(locale, "form.privacyLink")}</a>.
      </p>
    </form>
  );
}
