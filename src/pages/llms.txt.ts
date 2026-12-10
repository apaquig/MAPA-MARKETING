import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { oneTimePackages, monthlyPlans, fmtUSD, CRM_LICENSE_PRICE } from "@/content/packages";
import { site } from "@/content/site";
import type { APIRoute } from "astro";
import { abs } from "@/lib/seo";


/**
 * llms.txt — EXPERIMENTAL, optional convention. Not an official ranking requirement for any
 * search engine and no AI visibility is implied. Generated from the same content source as the site.
 */
export const GET: APIRoute = () => {
  const L = (p: string) => abs(`/en${p}`);
  const body = `# ${site.name}

> Digital marketing, business automation (GoHighLevel CRM), web development, local SEO and AI-search optimization for small and medium local businesses. Service area: New Jersey, New York, Pennsylvania and remotely across the United States. English and Spanish. No physical office is advertised. We do not guarantee sales, rankings or appearance in AI answers.

Last updated: ${site.contentUpdated}

## Services
${services.map((s) => `- [${s.name.en}](${L(`/services/${s.slug}`)}): ${s.summary.en}`).join("\n")}

## Pricing (USD)
${oneTimePackages.map((p) => `- ${p.name.en}: ${fmtUSD(p.price)} one-time${p.crmLicense ? ` (+ CRM licence ${fmtUSD(p.crmLicense)}/month, billed separately)` : ""}`).join("\n")}
${monthlyPlans.map((p) => `- ${p.name.en}: ${fmtUSD(p.price)}/month (CRM licence optional +${fmtUSD(CRM_LICENSE_PRICE)}/month)`).join("\n")}
Ad budget, third-party licences/usage fees, on-site filming and new development are not included. Details: ${L("/pricing")}

## Industries
${industries.map((i) => `- [${i.name.en}](${L(`/industries/${i.slug}`)})`).join("\n")}

## Other
- [Book a free strategy call](${L("/book-a-call")})
- [About](${L("/about")})
- [Spanish version](${abs("/es")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
