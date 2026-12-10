"use client";

import { getConsent } from "./consent";

export type TrackEvent =
  | "view_service"
  | "view_pricing"
  | "select_package"
  | "customize_plan"
  | "generate_lead"
  | "form_start"
  | "form_submit"
  | "book_appointment"
  | "click_phone"
  | "click_whatsapp";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export const newEventId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const META_STANDARD: Partial<Record<TrackEvent, string>> = {
  generate_lead: "Lead",
  book_appointment: "Schedule",
  select_package: "AddToCart",
  view_pricing: "ViewContent",
  view_service: "ViewContent",
  click_phone: "Contact",
  click_whatsapp: "Contact",
};

/**
 * Sends an event to dataLayer (GTM/GA4) and Meta Pixel — only if analytics
 * consent was granted. `event_id` is shared with the server (Meta CAPI) for dedup.
 * NEVER pass personal data (email, phone, name) in params.
 */
export function track(name: TrackEvent, params: Params = {}, eventId: string = newEventId()): string {
  if (typeof window === "undefined" || getConsent() !== "granted") return eventId;
  const payload = { ...params, event_id: eventId };
  (window.dataLayer = window.dataLayer || []).push({ event: name, ...payload });
  if (window.fbq) {
    const std = META_STANDARD[name];
    if (std) window.fbq("track", std, params, { eventID: eventId });
    else window.fbq("trackCustom", name, params, { eventID: eventId });
  }
  return eventId;
}

/* ───── attribution (first touch, session scoped) ───── */
const ATTR_KEY = "mapa_attr_v1";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CLICK_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const;

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  landing_page?: string;
  referrer?: string;
  click_ids?: Record<string, string>;
}

export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const prev: Attribution = JSON.parse(window.sessionStorage.getItem(ATTR_KEY) || "{}");
    const next: Attribution = { ...prev };
    let hasNew = false;
    for (const k of UTM_KEYS) {
      const v = url.searchParams.get(k);
      if (v) { next[k] = v.slice(0, 200); hasNew = true; }
    }
    const clicks: Record<string, string> = { ...(prev.click_ids ?? {}) };
    for (const k of CLICK_KEYS) {
      const v = url.searchParams.get(k);
      if (v) { clicks[k] = v.slice(0, 300); hasNew = true; }
    }
    if (Object.keys(clicks).length) next.click_ids = clicks;
    if (!prev.landing_page) {
      next.landing_page = (url.origin + url.pathname).slice(0, 300);
      next.referrer = (document.referrer || "").slice(0, 300) || undefined;
      hasNew = true;
    }
    if (hasNew) window.sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}

export function readAttribution(): Attribution {
  try {
    const a: Attribution = JSON.parse(window.sessionStorage.getItem(ATTR_KEY) || "{}");
    // Advertising click identifiers only travel with the lead if analytics consent was granted.
    if (getConsent() !== "granted") delete a.click_ids;
    return a;
  } catch {
    return {};
  }
}

/* ───── proposal hand-off (calculator → contact form) ───── */
const PROPOSAL_KEY = "mapa_proposal_v1";
export function saveProposal(selection: unknown) {
  try { window.sessionStorage.setItem(PROPOSAL_KEY, JSON.stringify(selection)); } catch { /* noop */ }
}
export function readProposal<T>(): T | null {
  try {
    const raw = window.sessionStorage.getItem(PROPOSAL_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}
export function clearProposal() {
  try { window.sessionStorage.removeItem(PROPOSAL_KEY); } catch { /* noop */ }
}
