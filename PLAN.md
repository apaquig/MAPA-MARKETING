# PLAN.md — MAPA MARKETING platform

> Living document. Written before development started; updated as phases complete.

## 1. Inspection findings (starting state)

- The folder held a **single-page Astro site** (Astro 5, `src/pages/index.astro`, privacy/terms placeholders) plus a built `dist/`. `node_modules/` was tracked in git (13k files) — untracked now, `.gitignore` added.
- **No logo file exists.** The old site used a text "MAPA" mark. The only brand cue is the photo `public/images/marilyn-mapa-business.webp`, which is **black / red / white** — this matches the colours you asked for.
- `public/images/` holds 12 images (10 real client site screenshots + 2 placeholders `roofing`, `cleaning`). The old `src/data/site.ts` lists real client sites with live URLs. Those are reused as the seed for the case-study system, **flagged as needing written client authorisation** (see `PENDING.md`). No metrics or testimonials existed, so none are shown.
- The old site's pricing ($499 / $999 / $1,799 websites) conflicts with the new commercial model; it is **replaced** by the packages in the brief.
- Astro is **removed** (brief: "No utilizar Astro"). Old source remains recoverable from git history (`git show 8152454:src/...`).
- `.openai/hosting.json` (static hosting of `dist/`) is left untouched; the new app is a Node server, so it does not apply. Nothing deployed.

## 2. Brand & visual direction

Palette (overrides the brief's provisional blue palette per your instruction: **black, red, white**):

| Token | Value | Use |
|---|---|---|
| ink | `#0A0A0B` | dark sections, text |
| ink-2 | `#141416` | cards on dark |
| red | `#D91A2C` | primary accent / CTAs (white text on it = 5.1:1, WCAG AA) |
| red-deep | `#B3121F` | hover, gradients |
| white | `#FFFFFF` | light sections |
| mist | `#F5F5F6` | alt light bg |
| steel | `#9A9AA3` | secondary text on dark |

Fonts: Space Grotesk (headings), Inter (body) via `@fontsource-variable/*` (self-hosted). Icons: Lucide. Motion: `motion` with `prefers-reduced-motion` respected.
Logo: **provisional** SVG mark (pin + four "pillars") built as a component; replace when the official logo arrives.
Concept: **MAPA = Marketing · Automation · Positioning · Acquisition** (the four pillars; also "map").

## 3. Architecture

- **Astro 6 (static output + `@astrojs/node` standalone), React 19 islands, TypeScript (strict), Tailwind CSS v4 (PostCSS)**, `motion`, `lucide-react`, `zod`. Astro 6 rather than 7 because 7.5 needs Node ≥ 22.23.4. Pages are `.astro` files in `src/pages/[locale]/` that render React *views* (`src/views/`, static HTML, no JS) and hydrate only real islands (mobile menu, consent banner, analytics loader, monthly-plans toggle, calculator, lead form, method timeline). Analytics click/view events use `data-track*` attributes plus one delegated listener in `layouts/Base.astro`.
- Routes under `/[locale]/…` with `locale ∈ {en, es}`; `/` redirects by `Accept-Language` (default `en`). All pages are prerendered; only `/api/*` and the bare `/` redirect run on the Node server.
- **Single source of truth**: `src/content/*` (packages, services, industries, FAQ, terms, cities, cases, blog, site config). Every component, pricing table and the calculator reads from it. `src/lib/pricing.ts` is the only pricing engine (used by calculator UI *and* the server to recompute totals — never trusts client prices).
- **Bilingual content** modelled as `{ en, es }` (`Localized<T>`), UI strings in `src/content/dictionary.ts`.
- **Backend decision**: Astro endpoints (`src/pages/api/lead.ts`) with the CRM client isolated in `src/server/` (framework-agnostic, can be lifted into a standalone Express service unchanged). Express + MongoDB are **not** introduced: there is no persistent data need yet (the CRM is the system of record). Documented upgrade path in README.
- **Security**: zod validation, honeypot + min-fill-time, in-memory rate limiter (documented swap to Redis), same-origin check, secrets server-only, security headers via `src/middleware.ts` (dynamic routes) + Nginx (all responses).
- **Deploy prep**: Node server (`dist/server/entry.mjs`) behind an optional `nginx/` config, `.env.example`, Cloudflare notes (no Docker). **Nothing is deployed.**

## 4. Sitemap (each exists in `/en` and `/es`)

```
/                       Home
/about
/services               + /services/{crm-automation, social-media-management, paid-advertising,
                          web-design-development, local-seo, ai-search-optimization,
                          lead-generation, marketing-strategy}
/pricing                packages + monthly plans + calculator
/industries             + /industries/{construction, trucking, restaurants, cleaning, auto-repair,
                          tax-accounting, insurance, professional-services}
/case-studies           + /case-studies/{slug}   (only authorised, real projects)
/blog                   + /blog/{slug}
/contact
/book-a-call
/thank-you
/privacy-policy
/terms-of-service
/locations/{city}       architecture ready; 0 published (no thin pages)
```
Plus `sitemap.xml`, `robots.txt`, `llms.txt` (experimental), `/api/lead`, `/api/health`.

## 5. Package data model (`src/content/packages.ts`)

```ts
OneTimePackage { id, price, crmLicense?, anchorValue?, savings?, featured?, includes[], notIncluded[], cta }
MonthlyPlan    { id, price, crmLicense, popular?, includes[], includesMaintenance, includesGbp, metaCampaignsIncluded }
Addon          { id, price, recurring, includedIn: PlanId[] }   // used for de-duplication
```
De-dup rules: Transformation ⊃ CRM + Marketing implementation; CRM licence counted once and forced when a CRM implementation is chosen; web maintenance & GBP management included in Premium; Meta Ads management included in Business Growth / Premium (2 / 4 campaigns); monthly plans mutually exclusive.

## 6. Components

`ui/` Button, Container, Section, Eyebrow, Reveal, Badge · `layout/` Header (mega-menu, language switch, mobile), Footer, Breadcrumbs, ConsentBanner, WhatsAppFloat (renders only with a confirmed number) · `home/` Hero + EcosystemVisual, Problems, ServicesBento, Foundation (one-time), MonthlyPlans, GrowthMethod (interactive timeline), IndustriesGrid, CaseStudiesPreview, FaqList, CtaBand · `pricing/` Calculator · `forms/` LeadForm · `visuals/` PipelineVisual, FunnelVisual (conceptual, no fake numbers) · `seo/` JsonLd.

## 7. SEO / GEO / AEO strategy

Per-page metadata + canonical + `hreflang` (en, es, x-default) + OG; sitemap with alternates; JSON-LD: Organization, ProfessionalService (no street address — service-area only), Service, BreadcrumbList, FAQPage, Article, WebSite; direct-answer blocks on service/pricing/FAQ pages; all price/service info is server-rendered HTML (no JS needed); `llms.txt` as an experimental extra; no ranking or AI-citation promises anywhere.

## 8. Lead flow (GoHighLevel)

Validate → upsert contact → find/create opportunity (no duplicates) in pipeline from env → tags by service → internal note with attribution → team notification (via GHL workflow trigger by tag) → redirect to `/thank-you` → booking widget. SMS/WhatsApp consent: separate unchecked boxes, stored as tags. Pipeline/stage/calendar/custom-field IDs only via env vars. Works in **dry-run** (logged, no network) when unconfigured in development; returns 503 in production if neither API nor webhook is configured.

## 9. Analytics

GTM (preferred) or GA4, Meta Pixel — loaded **only after consent**. `track()` fires `view_service, view_pricing, select_package, customize_plan, generate_lead, form_start, form_submit, book_appointment, click_phone, click_whatsapp` with a shared `event_id`; server-side Meta CAPI sends the same `event_id` (dedup), hashed PII, only when consent was granted and env is set.

## 10. Phases

| # | Phase | Output |
|---|---|---|
| 1 | Architecture & config | Astro scaffold, tsconfig, env, i18n, content skeleton |
| 2 | Design system | tokens, UI primitives, layout, logo |
| 3 | Home | hero ecosystem, problems, bento, method, FAQ, CTAs |
| 4 | Services & packages | 8 service pages, pricing sections |
| 5 | Calculator | pricing engine + UI |
| 6 | Industries | 8 unique pages |
| 7 | i18n | EN/ES dictionary, hreflang, switcher |
| 8 | CRM integration | `/api/lead`, GHL client, forms |
| 9 | SEO & analytics | metadata, JSON-LD, sitemap, consent, events |
| 10 | Testing | tsc, lint, build, Playwright (desktop/tablet/mobile), forms, nav |
| 11 | Production prep | Nginx config, README, PENDING.md |

## 11. Hard rules followed

No invented clients, metrics, testimonials, addresses, delivery times, ownership policies or guarantees. Missing facts live in `src/content/site.ts` as env-driven values and are listed in `PENDING.md`. Commercial terms are a **configurable draft pending legal review**. No deploy, no external services purchased, no production infrastructure touched.
