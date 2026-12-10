import { site } from "@/content/site";
import { locales, type Locale } from "@/content/types";
import { href } from "./i18n";

export const abs = (path: string) => `${site.url}${path}`;

/** Framework-neutral page metadata; `layouts/Base.astro` turns it into <head> tags. */
export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  /** hreflang → absolute URL (includes x-default). */
  languages: Record<string, string>;
  noindex: boolean;
  type: "website" | "article";
  locale: Locale;
  publishedTime?: string;
  modifiedTime?: string;
  /** Home keeps its own full title; other pages get "… | Site name". */
  fullTitle: boolean;
}

interface MetaInput {
  locale: Locale;
  /** Path WITHOUT locale prefix, e.g. "/services/crm-automation". "/" for home. */
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** If only one language version exists. */
  onlyLocale?: Locale;
}

export function buildMetadata({ locale, path, title, description, noindex, type = "website", publishedTime, modifiedTime, onlyLocale }: MetaInput): PageMeta {
  const languages: Record<string, string> = {};
  for (const lc of locales) if (!onlyLocale || lc === onlyLocale) languages[lc] = abs(href(lc, path));
  languages["x-default"] = abs(href(onlyLocale ?? "en", path));
  return {
    title,
    description,
    canonical: abs(href(locale, path)),
    languages,
    noindex: Boolean(noindex),
    type,
    locale,
    publishedTime,
    modifiedTime,
    fullTitle: path === "/",
  };
}
