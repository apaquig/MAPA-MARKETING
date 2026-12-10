import { defaultLocale, locales, type L, type Locale } from "@/content/types";
import { ui, type UiKey } from "@/content/dictionary";

export { locales, defaultLocale };
export type { Locale };

export const t = (locale: Locale, key: UiKey): string => ui[key][locale];

export const tx = <T,>(v: L<T>, locale: Locale): T => v[locale];

/** Builds a locale-prefixed internal path. "/" → "/en". */
export const href = (locale: Locale, path: string = "/") => `/${locale}${path === "/" ? "" : path}`;

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "es" : "en");

export const htmlLang = (locale: Locale) => (locale === "en" ? "en-US" : "es-US");
