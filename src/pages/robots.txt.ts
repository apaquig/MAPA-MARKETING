import type { APIRoute } from "astro";
import { site } from "@/content/site";

export const GET: APIRoute = () => {
  // Block everything on non-production hosts so staging never gets indexed.
  const isLocal = /localhost|127\.0\.0\.1/.test(site.url);
  const body = isLocal
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\nHost: ${site.url}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
