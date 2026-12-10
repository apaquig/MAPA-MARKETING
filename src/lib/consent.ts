"use client";

export type ConsentState = "granted" | "denied" | "unset";
const KEY = "mapa_consent_v1";
export const CONSENT_EVENT = "mapa:consent";

export function getConsent(): ConsentState {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    return "unset";
  }
}

export function setConsent(v: Exclude<ConsentState, "unset">) {
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* storage blocked: choice applies to this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}
