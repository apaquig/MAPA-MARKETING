import { site } from "@/content/site";
import { areaServed } from "@/content/cities";
import { oneTimePackages, monthlyPlans } from "@/content/packages";
import type { Service } from "@/content/services";
import type { Faq } from "@/content/services";
import type { BlogPost } from "@/content/blog";
import type { Locale } from "@/content/types";
import { abs } from "./seo";
import { href } from "./i18n";

type Json = Record<string, unknown>;

const sameAs = () =>
  [site.gbpUrl, ...Object.values(site.social)].filter((x): x is string => Boolean(x));

export const orgId = () => `${site.url}/#organization`;

export function organizationSchema(locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId(),
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: abs("/logo.svg"),
    image: abs("/logo.svg"),
    slogan: site.tagline[locale],
    description:
      locale === "en"
        ? "Digital marketing, business automation, web development and AI-search optimization for local businesses in New Jersey, New York, Pennsylvania and across the United States."
        : "Marketing digital, automatización empresarial, desarrollo web y optimización para búsqueda con IA para negocios locales en New Jersey, New York, Pennsylvania y todo Estados Unidos.",
    areaServed: areaServed.map((name) => ({ "@type": name === "United States" ? "Country" : "State", name })),
    knowsLanguage: ["en", "es"],
    ...(site.email ? { email: site.email } : {}),
    ...(site.phoneE164 ? { telephone: site.phoneE164 } : {}),
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
    // No street address on purpose: no physical office is claimed.
  };
}

export function websiteSchema(locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: abs(href(locale)),
    name: site.name,
    inLanguage: locale === "en" ? "en-US" : "es-US",
    publisher: { "@id": orgId() },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(faqs: Faq[], locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q[locale],
      acceptedAnswer: { "@type": "Answer", text: f.a[locale] },
    })),
  };
}

export function serviceSchema(s: Service, locale: Locale): Json {
  const offers = [...oneTimePackages.filter((p) => s.related.oneTime?.includes(p.id)).map((p) => ({ n: p.name[locale], price: p.price })), ...monthlyPlans.filter((p) => s.related.monthly?.includes(p.id)).map((p) => ({ n: p.name[locale], price: p.price }))];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name[locale],
    description: s.answer[locale],
    url: abs(href(locale, `/services/${s.slug}`)),
    provider: { "@id": orgId() },
    areaServed: areaServed,
    serviceType: s.name.en,
    ...(offers.length
      ? { offers: offers.map((o) => ({ "@type": "Offer", name: o.n, price: o.price, priceCurrency: "USD", availability: "https://schema.org/InStock" })) }
      : {}),
  };
}

export function articleSchema(p: BlogPost, locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title[locale],
    description: p.excerpt[locale],
    datePublished: p.published,
    dateModified: p.updated,
    inLanguage: locale === "en" ? "en-US" : "es-US",
    mainEntityOfPage: abs(href(locale, `/blog/${p.slug}`)),
    author: { "@type": p.author.type, name: p.author.name, url: site.url },
    publisher: { "@id": orgId() },
  };
}
