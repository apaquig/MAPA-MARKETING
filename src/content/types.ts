export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A value available in both languages. */
export type L<T = string> = { en: T; es: T };
export const l = <T,>(en: T, es: T): L<T> => ({ en, es });
export const pick = <T,>(v: L<T>, locale: Locale): T => v[locale];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
