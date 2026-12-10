import {
  CRM_LICENSE_PRICE,
  addons,
  alwaysExcluded,
  getAddon,
  getMonthly,
  getOneTime,
  type Addon,
  type MonthlyId,
  type OneTimeId,
} from "@/content/packages";
import { l, type L } from "@/content/types";

export interface Selection {
  oneTime: OneTimeId[];
  monthly: MonthlyId | null;
  crmLicense: boolean;
  addons: Addon["id"][];
}

export const emptySelection: Selection = { oneTime: [], monthly: null, crmLicense: false, addons: [] };

export interface QuoteLine {
  key: string;
  label: L;
  amount: number;
  kind: "initial" | "monthly";
}
export interface IncludedLine {
  key: string;
  label: L;
  reason: L;
}
export interface Quote {
  selection: Selection; // normalised
  initial: number;
  monthly: number;
  firstMonth: number;
  lines: QuoteLine[];
  included: IncludedLine[];
  notIncluded: L[];
  crmLicenseForced: boolean;
  /** options that cannot be toggled because something selected already covers them */
  disabledOneTime: OneTimeId[];
  disabledAddons: Addon["id"][];
  isEmpty: boolean;
}

/** Removes anything already covered by another selection so nothing is billed twice. */
export function normalize(input: Selection): Selection {
  const oneTime = new Set(input.oneTime);
  if (oneTime.has("transformation")) {
    // Transformation already contains the CRM and Marketing implementations.
    oneTime.delete("crm");
    oneTime.delete("marketing");
  }
  const monthly = input.monthly;
  const addonSet = new Set(input.addons);
  for (const a of addons) {
    if (monthly && a.includedInMonthly?.includes(monthly)) addonSet.delete(a.id);
  }
  const forced = oneTime.has("crm") || oneTime.has("transformation");
  return {
    oneTime: [...oneTime],
    monthly,
    crmLicense: forced || input.crmLicense,
    addons: [...addonSet],
  };
}

export function buildQuote(input: Selection): Quote {
  const sel = normalize(input);
  const lines: QuoteLine[] = [];
  const included: IncludedLine[] = [];

  for (const id of sel.oneTime) {
    const p = getOneTime(id);
    lines.push({ key: `one:${id}`, label: p.name, amount: p.price, kind: "initial" });
  }
  if (input.oneTime.includes("transformation")) {
    for (const id of ["crm", "marketing"] as const) {
      if (input.oneTime.includes(id)) {
        included.push({
          key: `inc:${id}`,
          label: getOneTime(id).name,
          reason: l("Already included in Digital Business Transformation", "Ya incluido en Transformación Digital Integral"),
        });
      }
    }
  }

  if (sel.monthly) {
    const m = getMonthly(sel.monthly);
    lines.push({ key: `mon:${m.id}`, label: m.name, amount: m.price, kind: "monthly" });
  }

  const forced = sel.oneTime.includes("crm") || sel.oneTime.includes("transformation");
  if (sel.crmLicense) {
    lines.push({
      key: "crm-license",
      label: l("CRM licence (GoHighLevel)", "Licencia CRM (GoHighLevel)"),
      amount: CRM_LICENSE_PRICE,
      kind: "monthly",
    });
  }

  for (const id of sel.addons) {
    const a = getAddon(id);
    lines.push({ key: `add:${id}`, label: a.name, amount: a.price, kind: "monthly" });
  }
  for (const id of input.addons) {
    if (!sel.addons.includes(id) && sel.monthly) {
      const m = getMonthly(sel.monthly);
      included.push({
        key: `inc:${id}`,
        label: getAddon(id).name,
        reason: l(`Already included in ${m.name.en}`, `Ya incluido en ${m.name.es}`),
      });
    }
  }

  const initial = lines.filter((x) => x.kind === "initial").reduce((s, x) => s + x.amount, 0);
  const monthly = lines.filter((x) => x.kind === "monthly").reduce((s, x) => s + x.amount, 0);

  const disabledOneTime: OneTimeId[] = sel.oneTime.includes("transformation") ? ["crm", "marketing"] : [];
  const disabledAddons = addons
    .filter((a) => sel.monthly && a.includedInMonthly?.includes(sel.monthly))
    .map((a) => a.id);

  return {
    selection: sel,
    initial,
    monthly,
    firstMonth: initial + monthly,
    lines,
    included,
    notIncluded: alwaysExcluded,
    crmLicenseForced: forced,
    disabledOneTime,
    disabledAddons,
    isEmpty: lines.length === 0,
  };
}

/** Validates ids coming from the client (used by the API). */
export function sanitizeSelection(raw: unknown): Selection {
  const r = (raw ?? {}) as Partial<Selection>;
  const oneIds: OneTimeId[] = ["crm", "marketing", "transformation"];
  const monIds: MonthlyId[] = ["presence", "growth", "premium"];
  return {
    oneTime: Array.isArray(r.oneTime) ? r.oneTime.filter((x): x is OneTimeId => oneIds.includes(x as OneTimeId)) : [],
    monthly: monIds.includes(r.monthly as MonthlyId) ? (r.monthly as MonthlyId) : null,
    crmLicense: r.crmLicense === true,
    addons: Array.isArray(r.addons) ? r.addons.filter((x): x is Addon["id"] => addons.some((a) => a.id === x)) : [],
  };
}

/** Plain-text summary for CRM notes (English, internal). */
export function quoteToText(q: Quote): string {
  const rows = q.lines.map((x) => `- ${x.label.en}: $${x.amount}${x.kind === "monthly" ? "/mo" : " one-time"}`);
  return [
    ...rows,
    `Initial investment: $${q.initial}`,
    `Recurring monthly: $${q.monthly}`,
    `First month total: $${q.firstMonth}`,
    "Not included: ad budget, third-party licences/usage, on-site filming, new development.",
  ].join("\n");
}
