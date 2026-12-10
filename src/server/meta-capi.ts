import { createHash } from "node:crypto";
import { serverEnv as env } from "./env";
import type { LeadInput } from "@/lib/lead-schema";

const sha = (s: string) => createHash("sha256").update(s.trim().toLowerCase()).digest("hex");

/**
 * Server-side Meta Conversions API "Lead" event. Shares `event_id` with the browser Pixel so
 * Meta de-duplicates. Sent ONLY if the visitor granted analytics consent and env is configured.
 * PII is SHA-256 hashed before leaving the server, as Meta requires.
 */
export async function sendMetaLead(lead: LeadInput, ctx: { ip?: string; userAgent?: string }) {
  const { pixelId, token, testCode } = env.meta;
  if (!pixelId || !token || !lead.analyticsConsent || !lead.eventId) return;
  const a = lead.attribution ?? {};
  const fbclid = a.click_ids?.fbclid;
  const fbc = a.fbc ?? (fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined);
  const phoneDigits = lead.phone.replace(/\D/g, "");
  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId,
        action_source: "website",
        event_source_url: lead.pageUrl,
        user_data: {
          em: [sha(lead.email)],
          ph: [sha(phoneDigits)],
          fn: [sha(lead.firstName)],
          ln: [sha(lead.lastName)],
          client_ip_address: ctx.ip,
          client_user_agent: ctx.userAgent,
          ...(fbc ? { fbc } : {}),
          ...(a.fbp ? { fbp: a.fbp } : {}),
        },
        custom_data: { content_category: lead.service || "general", lead_language: lead.language },
      },
    ],
    ...(testCode ? { test_event_code: testCode } : {}),
  };
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) console.error(`[capi] Lead → ${res.status}`);
  } catch {
    console.error("[capi] Lead request failed");
  }
}
