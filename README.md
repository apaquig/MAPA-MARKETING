# MAPA MARKETING — website platform

Bilingual (EN/ES) commercial website for **MAPA MARKETING**: services, packages, interactive budget calculator, industry pages, blog, case-study system, GoHighLevel lead pipeline, SEO/GEO/AEO structured data and consent-aware analytics.

**Stack:** Astro 6 (static pages + Node server for `/api/*`) · React 19 islands · TypeScript (strict) · Tailwind CSS v4 · Motion · Lucide · Zod · Playwright.
Palette: black `#0A0A0B` · red `#D91A2C` · white. Fonts: Space Grotesk + Inter.

> Status: built and tested locally. **Nothing is deployed.** Read [`PENDING.md`](./PENDING.md) for the business data and decisions still needed before launch, and [`PLAN.md`](./PLAN.md) for the architecture rationale.

## Quick start

```bash
npm install
cp .env.example .env.local     # optional in dev: everything unset is hidden or dry-run
npm run dev                    # http://localhost:4321  (→ /en or /es)
```

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Astro dev server / production build / `node dist/server/entry.mjs` (`HOST`, `PORT` env) |
| `npm run typecheck` | `astro check` (TS + `.astro` files) |
| `npm run lint` | ESLint (TS + react-hooks) |
| `npm run test:pricing` | unit tests for the pricing engine |
| `npm run test:e2e` | Playwright (builds a prod bundle, desktop 1440 / tablet 768 / mobile 375, uses system Chrome) |

## Where to change things (single source of truth)

All copy, prices and structure live in `src/content/`. **Components never hard-code prices.**

| File | Contents |
|---|---|
| `packages.ts` | One-time packages, monthly plans, add-ons, CRM licence price, de-duplication metadata |
| `services.ts` | 8 service pages (EN/ES copy, deliverables, process, FAQs) |
| `industries.ts` | 8 industry pages (problems, solutions, lead strategies, automations, FAQs) |
| `faq.ts`, `terms.ts` | Global FAQ; commercial terms (**draft, legal review pending**) |
| `cases.ts` | Case-study / portfolio system (authorisation flag, verified-results model) |
| `blog.ts` | Blog posts |
| `cities.ts` | Local-market architecture (all `published: false` until real copy exists) |
| `site.ts` | Business data, contact, social, analytics IDs — **env-driven, hidden when empty** |
| `dictionary.ts`, `home.ts`, `legal.ts` | UI strings, home sections, legal drafts |

Change a number in `packages.ts` → pricing cards, comparison table, calculator, service pages, JSON-LD, `llms.txt` and the CRM payload all follow.

### Pricing rules (src/lib/pricing.ts, covered by `npm run test:pricing`)
Digital Business Transformation contains the CRM + Marketing implementations (never charged twice) · the $75 CRM licence is billed once and is forced when a CRM implementation is selected · Premium includes GBP management, web maintenance and Meta Ads management (Growth also includes Meta Ads management) · monthly plans are mutually exclusive. The server re-derives every quote from option **ids** only; client-sent prices are ignored.

## Languages & SEO
- Routes: `/en/…` and `/es/…`; bare `/` redirects by `Accept-Language` (default English). Slugs are identical in both languages.
- Per page: metadata, canonical, `hreflang` (en, es, x-default), Open Graph, breadcrumbs (+ JSON-LD), sitemap with alternates, `robots.txt` (blocks indexing on localhost), `llms.txt` (experimental, not a ranking requirement).
- JSON-LD: Organization + ProfessionalService (no street address — no office is claimed), WebSite, Service, FAQPage, BreadcrumbList, Article.
- All prices/services render in server HTML (no JS needed). Legal pages and `/thank-you` are `noindex` (flip legal pages after counsel approves).
- Add a city page: set `published: true` **and** real localized copy in `cities.ts`.

## Lead flow & GoHighLevel
`LeadForm → POST /api/lead → validate (zod) → anti-spam → server-side quote → GoHighLevel`.
1. Upsert contact (tags from service/industry/language/consent/package).
2. Reuse an open opportunity in the pipeline or create one (`GHL_PIPELINE_ID_*`, `GHL_STAGE_ID_NEW`).
3. Add a context note (message, proposal lines, UTMs, landing page, referrer).
4. **Team notification and automations**: build GHL Workflows triggered by the tags (e.g. tag `source-website` → internal notification; `consent-sms` → SMS sequence; `proposal-requested` → task). Nothing is auto-enrolled by the site.
5. Redirect to `/thank-you` (+ booking widget if `PUBLIC_BOOKING_URL`). Set the GHL calendar “redirect after booking” to `/en/thank-you?booked=1` to fire `book_appointment`.

Modes: **API** (`GHL_PRIVATE_TOKEN` + `GHL_LOCATION_ID`) → **inbound webhook** (`GHL_WEBHOOK_URL`) → dev **dry-run** (logs, no network). In production with neither configured the API returns `503`.
SMS/WhatsApp consent boxes are separate, **never pre-checked**, optional, and stored as tags (`consent-sms`, `consent-whatsapp`).
Protections: Origin allow-list, honeypot, minimum fill time, in-memory rate limit (`RATE_LIMIT_*`; swap for Redis if you scale to several replicas), 20 KB body cap, Nginx rate zone, secrets server-only, errors never leak upstream details.

> ⚠️ The GHL endpoints/fields were implemented from the public API v2 docs but **not exercised against a live account** (no credentials were available). Validate with a test location before launch.

## Analytics & consent
GTM (preferred) or GA4, Meta Pixel and Google Ads load **only after the visitor accepts** in the (non-blocking) banner; “Privacy choices” in the footer reopens it. Events: `view_service, view_pricing, select_package, customize_plan, generate_lead, form_start, form_submit, book_appointment, click_phone, click_whatsapp` via `src/lib/track.ts` (never sends name/email/phone). `generate_lead` shares an `event_id` with the server-side **Meta Conversions API** call (`src/server/meta-capi.ts`, hashed PII, only with consent) for de-duplication. Advertising click IDs (`gclid`, `fbclid`…) travel with a lead only if consent was granted.

## Deploy (prepared, not executed)
```bash
cp .env.example .env            # fill values (PUBLIC_* are baked at build time)
npm ci && npm run build         # prerenders every page into dist/
HOST=127.0.0.1 PORT=3000 npm start   # Node server: static pages + /api/*; run it under systemd or pm2
```
Node ≥ 22.12 required. No Docker is used.
- `nginx/default.conf`: gzip, immutable static caching, extra rate limit on `/api/lead`; Cloudflare real-IP instructions (`scripts/update-cloudflare-ips.sh`); TLS block ready to enable.
- Cloudflare: proxy the domain, SSL **Full (strict)** with an Origin Certificate, cache static assets, keep `/api/*` uncached.
- `/api/health` for uptime checks.

## Testing performed
`tsc`, ESLint, production build, pricing unit tests and a 229-test Playwright suite (all pages × EN/ES, overflow, canonical/hreflang, alt text, calculator de-duplication, CRM hand-off against a stub webhook, form validation EN/ES, consent gating, API abuse cases, redirects, mobile menu). Lighthouse (local prod build, mobile profile): see `PENDING.md` → verification notes.

## Upgrade path
If you later need a standalone API (job queues, MongoDB, multi-tenant dashboards), lift `src/server/*` and `src/lib/{lead-schema,pricing}.ts` into an Express service; they have no framework dependencies. The front-end only needs `POST /api/lead` to keep its contract.
