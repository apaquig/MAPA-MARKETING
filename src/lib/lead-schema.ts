import { z } from "zod";

export const industryOptions = ["construction", "trucking", "restaurants", "cleaning", "auto-repair", "tax-accounting", "insurance", "professional-services", "other"] as const;
export const serviceOptions = ["crm-automation", "social-media-management", "paid-advertising", "web-design-development", "local-seo", "ai-search-optimization", "lead-generation", "marketing-strategy", "other"] as const;
export const budgetOptions = ["under1", "1to2", "2to5", "5plus", "unsure"] as const;

const attributionSchema = z
  .object({
    utm_source: z.string().max(200),
    utm_medium: z.string().max(200),
    utm_campaign: z.string().max(200),
    utm_content: z.string().max(200),
    utm_term: z.string().max(200),
    landing_page: z.string().max(300),
    referrer: z.string().max(300),
    click_ids: z.record(z.string().max(40), z.string().max(300)),
    fbp: z.string().max(200),
    fbc: z.string().max(300),
  })
  .partial();

const digits = (s: string) => s.replace(/\D/g, "");

export const leadSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().toLowerCase().max(200).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s.-]+$/)
    .refine((v) => digits(v).length >= 10 && digits(v).length <= 15),
  industry: z.string().max(60).default(""),
  cityState: z.string().trim().max(120).default(""),
  website: z.string().trim().max(300).default(""),
  service: z.string().max(60).default(""),
  budget: z.string().max(20).default(""),
  message: z.string().trim().max(2000).default(""),
  language: z.enum(["en", "es"]),
  consentSms: z.boolean().default(false),
  consentWhatsapp: z.boolean().default(false),
  analyticsConsent: z.boolean().default(false),
  /** Raw selection from the calculator / package buttons. Re-validated and re-priced on the server. */
  selection: z.unknown().optional(),
  pkg: z.string().max(40).optional(),
  attribution: attributionSchema.optional(),
  eventId: z.string().max(80).optional(),
  pageUrl: z.string().max(400).optional(),
  /** Honeypot: must stay empty. */
  hp: z.string().max(200).optional().default(""),
  /** ms timestamp when the form was rendered */
  ts: z.number().int().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export type FieldError = "required" | "email" | "phone";

/** Client-side friendly validation using the same schema. */
export function validateLead(data: unknown): Partial<Record<string, FieldError>> {
  const r = leadSchema.safeParse(data);
  if (r.success) return {};
  const out: Partial<Record<string, FieldError>> = {};
  for (const issue of r.error.issues) {
    const k = String(issue.path[0] ?? "form");
    if (out[k]) continue;
    out[k] = k === "email" && (data as Record<string, string>)?.email ? "email" : k === "phone" && (data as Record<string, string>)?.phone ? "phone" : "required";
  }
  return out;
}
