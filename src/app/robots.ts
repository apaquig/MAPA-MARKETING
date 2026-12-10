import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Block everything on non-production hosts so staging never gets indexed.
  const isLocal = /localhost|127\.0\.0\.1/.test(site.url);
  return {
    rules: isLocal ? [{ userAgent: "*", disallow: "/" }] : [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
