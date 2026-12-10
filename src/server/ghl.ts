import { serverEnv as env } from "./env";
import type { LeadInput } from "@/lib/lead-schema";
import { quoteToText, type Quote } from "@/lib/pricing";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";

const BASE = "https://services.leadconnectorhq.com";

export class LeadConfigError extends Error {}
export class LeadUpstreamError extends Error {}

export interface SubmitResult {
  mode: "api" | "webhook" | "dry-run";
  contactId?: string;
  opportunityId?: string;
}

const headers = () => ({
  Authorization: `Bearer ${env.ghl.token}`,
  Version: "2021-07-28",
  "Content-Type": "application/json",
  Accept: "application/json",
});

async function ghl<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) {
    // Log status only. Never log the token or full payloads (they contain PII).
    console.error(`[ghl] ${method} ${path.split("?")[0]} → ${res.status}`);
    throw new LeadUpstreamError(`GHL ${res.status}`);
  }
  return (await res.json()) as T;
}

/** Tags drive GHL workflows: team notification, nurture and review automation key off these. */
export function buildTags(lead: LeadInput, quote: Quote | null): string[] {
  const tags = new Set<string>(["source-website", `lang-${lead.language}`]);
  const svc = lead.service && getService(lead.service);
  if (svc) tags.add(svc.tag);
  const ind = lead.industry && getIndustry(lead.industry);
  if (ind) tags.add(ind.tag);
  if (lead.consentSms) tags.add("consent-sms");
  if (lead.consentWhatsapp) tags.add("consent-whatsapp");
  if (lead.pkg) tags.add(`pkg-${lead.pkg}`);
  if (quote && !quote.isEmpty) {
    tags.add("proposal-requested");
    quote.selection.oneTime.forEach((id) => tags.add(`pkg-${id}`));
    if (quote.selection.monthly) tags.add(`plan-${quote.selection.monthly}`);
    quote.selection.addons.forEach((id) => tags.add(`addon-${id}`));
  }
  return [...tags];
}

function pipelineFor(service: string): string | undefined {
  const p = env.ghl;
  if (service === "crm-automation") return p.pipelineCrm ?? p.pipelineDefault;
  if (service === "social-media-management" || service === "paid-advertising" || service === "lead-generation") return p.pipelineMarketing ?? p.pipelineDefault;
  if (service === "web-design-development" || service === "local-seo") return p.pipelineWeb ?? p.pipelineDefault;
  return p.pipelineDefault;
}

function customFields(lead: LeadInput, quote: Quote | null) {
  const a = lead.attribution ?? {};
  const map: Record<string, string | undefined> = {
    INDUSTRY: lead.industry,
    SERVICE_INTEREST: lead.service,
    BUDGET: lead.budget,
    WEBSITE: lead.website,
    PREFERRED_LANGUAGE: lead.language,
    PACKAGE: lead.pkg,
    PROPOSAL_SELECTION: quote && !quote.isEmpty ? quoteToText(quote) : undefined,
    UTM_SOURCE: a.utm_source,
    UTM_MEDIUM: a.utm_medium,
    UTM_CAMPAIGN: a.utm_campaign,
    UTM_CONTENT: a.utm_content,
    UTM_TERM: a.utm_term,
    LANDING_PAGE: a.landing_page ?? lead.pageUrl,
    REFERRER: a.referrer,
  };
  return Object.entries(map)
    .map(([key, value]) => ({ id: env.customField(key), field_value: value }))
    .filter((f): f is { id: string; field_value: string } => Boolean(f.id && f.field_value));
}

const normalizeUrl = (u: string) => (!u ? undefined : /^https?:\/\//i.test(u) ? u : `https://${u}`);

function splitCityState(s: string) {
  const [city, state] = s.split(",").map((x) => x.trim());
  return { city: city || undefined, state: state || undefined };
}

function noteBody(lead: LeadInput, quote: Quote | null) {
  const a = lead.attribution ?? {};
  return [
    "New website enquiry — MAPA MARKETING",
    `Business: ${lead.company}`,
    `Service of interest: ${lead.service || "—"} · Industry: ${lead.industry || "—"} · Budget: ${lead.budget || "—"}`,
    `Location: ${lead.cityState || "—"} · Website: ${lead.website || "—"} · Language: ${lead.language}`,
    `Consent — SMS: ${lead.consentSms ? "yes" : "no"} · WhatsApp: ${lead.consentWhatsapp ? "yes" : "no"}`,
    lead.message ? `Message: ${lead.message}` : "",
    quote && !quote.isEmpty ? `\nRequested proposal:\n${quoteToText(quote)}` : "",
    `\nAttribution: source=${a.utm_source ?? "—"} medium=${a.utm_medium ?? "—"} campaign=${a.utm_campaign ?? "—"} content=${a.utm_content ?? "—"} term=${a.utm_term ?? "—"}`,
    `Landing: ${a.landing_page ?? "—"} · Referrer: ${a.referrer ?? "—"}`,
  ].filter(Boolean).join("\n");
}

export async function submitLead(lead: LeadInput, quote: Quote | null): Promise<SubmitResult> {
  const { token, locationId, webhookUrl } = env.ghl;

  /* 1) Official API (preferred) */
  if (token && locationId) {
    const tags = buildTags(lead, quote);
    const { city, state } = splitCityState(lead.cityState);
    const up = await ghl<{ contact: { id: string } }>("POST", "/contacts/upsert", {
      locationId,
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      companyName: lead.company,
      website: normalizeUrl(lead.website),
      city,
      state,
      source: "MAPA MARKETING website",
      tags,
      customFields: customFields(lead, quote),
    });
    const contactId = up.contact.id;
    let opportunityId: string | undefined;

    const pipelineId = pipelineFor(lead.service);
    if (pipelineId && env.ghl.stageNew) {
      // Avoid duplicates: reuse an open opportunity for this contact in the same pipeline.
      const existing = await ghl<{ opportunities?: { id: string }[] }>(
        "GET",
        `/opportunities/search?location_id=${encodeURIComponent(locationId)}&contact_id=${encodeURIComponent(contactId)}&pipeline_id=${encodeURIComponent(pipelineId)}&status=open`
      ).catch(() => ({ opportunities: [] as { id: string }[] }));
      const found = existing.opportunities?.[0];
      const value = quote && !quote.isEmpty ? quote.initial : undefined;
      if (found) {
        opportunityId = found.id;
        await ghl("PUT", `/opportunities/${found.id}`, { ...(value ? { monetaryValue: value } : {}) }).catch(() => undefined);
      } else {
        const created = await ghl<{ opportunity: { id: string } }>("POST", "/opportunities/", {
          pipelineId,
          locationId,
          name: `${lead.company} — ${lead.firstName} ${lead.lastName}`,
          pipelineStageId: env.ghl.stageNew,
          status: "open",
          contactId,
          ...(value ? { monetaryValue: value } : {}),
          ...(env.ghl.assignedUser ? { assignedTo: env.ghl.assignedUser } : {}),
        });
        opportunityId = created.opportunity.id;
      }
    }

    // Note with the full context for the sales team (best effort).
    await ghl("POST", `/contacts/${contactId}/notes`, { body: noteBody(lead, quote) }).catch(() => undefined);
    return { mode: "api", contactId, opportunityId };
  }

  /* 2) Inbound webhook fallback (GHL workflow "Inbound Webhook" trigger) */
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: lead.firstName, lastName: lead.lastName, email: lead.email, phone: lead.phone,
        companyName: lead.company, industry: lead.industry, cityState: lead.cityState, website: lead.website,
        service: lead.service, budget: lead.budget, message: lead.message, language: lead.language,
        consentSms: lead.consentSms, consentWhatsapp: lead.consentWhatsapp,
        tags: buildTags(lead, quote), proposal: quote && !quote.isEmpty ? quoteToText(quote) : "",
        ...(lead.attribution ?? {}), source: "MAPA MARKETING website",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new LeadUpstreamError(`webhook ${res.status}`);
    return { mode: "webhook" };
  }

  /* 3) Nothing configured */
  if (env.isProd) throw new LeadConfigError("CRM not configured");
  console.info("[lead:dry-run] CRM not configured. Lead accepted locally:", {
    company: lead.company, service: lead.service, language: lead.language, tags: buildTags(lead, quote), proposalLines: quote?.lines.length ?? 0,
  });
  return { mode: "dry-run" };
}
