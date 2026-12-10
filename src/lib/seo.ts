import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, type Locale } from "@/content/types";
import { href } from "./i18n";

export const abs = (path: string) => `${site.url}${path}`;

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

export function buildMetadata({ locale, path, title, description, noindex, type = "website", publishedTime, modifiedTime, onlyLocale }: MetaInput): Metadata {
  const url = abs(href(locale, path));
  const languages: Record<string, string> = {};
  for (const lc of locales) if (!onlyLocale || lc === onlyLocale) languages[lc] = abs(href(lc, path));
  languages["x-default"] = abs(href(onlyLocale ?? "en", path));
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: locale === "en" ? "en_US" : "es_US",
      alternateLocale: locale === "en" ? ["es_US"] : ["en_US"],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
