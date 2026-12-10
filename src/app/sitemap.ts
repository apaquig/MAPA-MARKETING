import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { blogPosts } from "@/content/blog";
import { publicCaseStudies, hasFullStory } from "@/content/cases";
import { publishedCities } from "@/content/cities";
import { site } from "@/content/site";
import { locales } from "@/content/types";
import { abs } from "@/lib/seo";
import { href } from "@/lib/i18n";

type Entry = { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified?: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/about", priority: 0.6, freq: "monthly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8, freq: "monthly" as const })),
    { path: "/pricing", priority: 0.9, freq: "monthly" },
    { path: "/industries", priority: 0.8, freq: "monthly" },
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, priority: 0.7, freq: "monthly" as const })),
    { path: "/case-studies", priority: 0.6, freq: "monthly" },
    ...publicCaseStudies().filter(hasFullStory).map((c) => ({ path: `/case-studies/${c.slug}`, priority: 0.6, freq: "monthly" as const })),
    { path: "/blog", priority: 0.6, freq: "weekly" },
    ...blogPosts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, freq: "monthly" as const, lastModified: p.updated })),
    ...publishedCities().map((c) => ({ path: `/locations/${c.slug}`, priority: 0.7, freq: "monthly" as const })),
    { path: "/contact", priority: 0.7, freq: "yearly" },
    { path: "/book-a-call", priority: 0.8, freq: "yearly" },
  ];
  // Legal pages and /thank-you are noindex and intentionally excluded.
  return entries.flatMap((e) =>
    locales.map((locale) => ({
      url: abs(href(locale, e.path)),
      lastModified: e.lastModified ?? site.contentUpdated,
      changeFrequency: e.freq,
      priority: e.priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(href(l, e.path))])) },
    }))
  );
}
