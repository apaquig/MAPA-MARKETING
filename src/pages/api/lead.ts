import type { APIRoute } from "astro";
import { leadSchema } from "@/lib/lead-schema";
import { buildQuote, sanitizeSelection, emptySelection, type Selection } from "@/lib/pricing";
import { serverEnv as env } from "@/server/env";
import { rateLimit } from "@/server/rate-limit";
import { LeadConfigError, submitLead } from "@/server/ghl";
import { sendMetaLead } from "@/server/meta-capi";
import type { OneTimeId, MonthlyId } from "@/content/packages";

export const prerender = false;


const MIN_FILL_MS = 2500;
const MAX_BODY = 20_000;

const json = (body: Record<string, unknown>, status = 200, headers?: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });

function originAllowed(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return !env.isProd; // browsers always send Origin on cross-site/JSON POSTs
  if (env.allowedOrigins.includes(origin)) return true;
  if (!env.isProd && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  return false;
}

export const POST: APIRoute = async (ctx) => {
  const req = ctx.request;
  // clientAddress throws if the adapter cannot resolve one; proxies normally set x-forwarded-for.
  const socketIp = (() => { try { return ctx.clientAddress; } catch { return undefined; } })();
  if (!originAllowed(req)) return json({ ok: false, error: "forbidden" }, 403);

  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? req.headers.get("x-real-ip") ?? socketIp ?? "unknown").trim();
  const rl = rateLimit(`lead:${ip}`, env.rate.max, env.rate.windowMs);
  if (!rl.ok) return json({ ok: false, error: "rate_limited" }, 429, { "Retry-After": String(rl.retryAfter) });

  const text = await req.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);

  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return json({ ok: false, error: "bad_json" }, 400); }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "invalid", fields: parsed.error.issues.map((i) => String(i.path[0])) }, 400);
  const lead = parsed.data;

  // Anti-spam: honeypot filled or form submitted impossibly fast → pretend success, store nothing.
  if (lead.hp || !lead.ts || Date.now() - lead.ts < MIN_FILL_MS) return json({ ok: true });

  // Never trust client prices: re-derive the quote from ids only.
  let quote = null;
  if (lead.selection) {
    const sel = sanitizeSelection(lead.selection);
    quote = buildQuote(sel);
  } else if (lead.pkg) {
    const sel: Selection = { ...emptySelection };
    if (["crm", "marketing", "transformation"].includes(lead.pkg)) sel.oneTime = [lead.pkg as OneTimeId];
    if (["presence", "growth", "premium"].includes(lead.pkg)) sel.monthly = lead.pkg as MonthlyId;
    quote = buildQuote(sel);
  }

  try {
    const result = await submitLead(lead, quote);
    void sendMetaLead(lead, { ip, userAgent: req.headers.get("user-agent") ?? undefined });
    return json({ ok: true, mode: result.mode });
  } catch (e) {
    if (e instanceof LeadConfigError) return json({ ok: false, error: "not_configured" }, 503);
    return json({ ok: false, error: "upstream" }, 502);
  }
};

export const GET: APIRoute = () => {
  return json({ ok: false, error: "method_not_allowed" }, 405, { Allow: "POST" });
};
