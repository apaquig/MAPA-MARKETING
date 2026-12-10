# PENDING.md — what the site cannot know yet

Nothing below was invented. Each item is either hidden in the UI, driven by an env var, or worded so it does not make a claim.

## 1. Brand
- [ ] **Official logo.** None exists in the project. A provisional mark/wordmark is in `src/components/ui/Logo.tsx` and `public/logo.svg` (also used in Organization schema). Replace both.
- [ ] Confirm brand red. I used `#D91A2C` (white text passes WCAG AA); the old pure `#E11D2E` gave 4.4:1.
- [ ] OG/social share image (not created).

## 2. Business data (`.env`, see `.env.example`)
- [ ] Production domain → `PUBLIC_SITE_URL` (canonicals, sitemap, hreflang, schema all use it; `robots.txt` blocks everything on localhost).
- [ ] Legal entity name (`site.legalName`), business email, phone (display + E.164), **WhatsApp number** (floating button appears only when set), social profile URLs.
- [ ] Booking calendar embed URL (`PUBLIC_BOOKING_URL`). Without it `/book-a-call` shows a contact fallback.
- [ ] Google Business Profile link — seeded from the old site (`https://share.google/roZiLY2ePPz78qgmF`). Confirm it is the right profile.
- [ ] No physical address is published anywhere (service-area only). Add one only if a real, verifiable location exists.

## 3. GoHighLevel
- [ ] Private Integration token + Location ID.
- [ ] Pipeline IDs (default / CRM / marketing / web) and the “New” stage ID.
- [ ] Custom field IDs (`GHL_CF_*`) — create the fields first.
- [ ] Workflows keyed on tags: team notification, nurture, review requests, SMS/WhatsApp (only for `consent-*` tags).
- [ ] Calendar “redirect after booking” → `/en/thank-you?booked=1`.
- [ ] WhatsApp Business approval (outside our control).
- [ ] **Test the API integration against a sandbox location** — written from docs, not run live.

## 4. Analytics
- [ ] GTM / GA4 / Meta Pixel / Google Ads IDs; Search Console verification token; Meta CAPI token (+ test event code for testing).
- [ ] Configure GA4/Ads conversions on the event names listed in README.

## 5. Legal & commercial (all marked DRAFT in the UI)
- [ ] Counsel review of Privacy Policy and Terms (`src/content/legal.ts`); retention periods, governing law, mailing address are bracketed placeholders. Then remove `noindex` from both pages.
- [ ] Counsel review of commercial terms (`src/content/terms.ts`, shown on /pricing).
- [ ] **FAQ answers that intentionally avoid inventing policy:** implementation timeline; ownership of ad accounts and assets (`faq.ts` ids `timeline`, `ownership`). Define the real policy, then update the copy.
- [ ] SMS/10DLC carrier registration before sending commercial SMS.

## 6. Pricing decisions I had to make — please confirm
- Premium **includes** GBP management ($350), website maintenance ($125) and Meta Ads management ($500) → not charged again in the calculator.
- Business Growth includes Meta Ads management for up to 2 campaigns → standalone Meta Ads add-on is not charged with it.
- **Advanced local SEO ($750) is NOT treated as included in Premium** (Premium lists “ongoing local SEO”). If it should be, add `includedInMonthly: ["premium"]` to that add-on in `packages.ts`.
- Web hosting ($35) is not included in any package.
- CRM licence is **forced** when a CRM implementation or Transformation is chosen (the package page says the licence is required) and counted once.
- “Digital Business Transformation” shows $4,700 individual value / $700 saving exactly as briefed; no breakdown of the $4,700 is published (none was provided).

## 7. Case studies & proof
- [ ] **Written authorisation** to show the 9 client sites on `/case-studies` (they came from the previous version of the site; screenshots in `public/images/`; `authorized: true` in `cases.ts` reflects that they were already public, not a verified permission). Set `false` to hide any.
- [ ] To publish a full case page add `problem`, `strategy` and ≥1 verified `results` entry (with period + source) to the entry. No metrics or testimonials exist today, so none are shown.
- [ ] Two old placeholder images (`roofing.avif`, `cleaning.avif`, `landscaping.avif`) are unused; delete when ready.

## 8. Content
- [ ] Blog bylines are “MAPA MARKETING” (organisation). Name real authors for verifiable authorship.
- [ ] Native-speaker review of the Spanish copy.
- [ ] Local city pages: none published (by design). Write genuinely local content per city before setting `published: true`.
- [ ] Blog: 2 starter articles exist; plan a content calendar around the target keywords.

## 9. Infra
- [ ] Production run on the VPS (Node ≥ 22.12 + process manager such as systemd/pm2, optional Nginx) not exercised here; only the local `node dist/server/entry.mjs` run was tested.
- [ ] `.openai/hosting.json` (old static hosting of `dist/`) was left untouched and no longer applies — this is a Node app.
- [ ] Cloudflare/VPS/DNS setup — not touched.

## Verification notes (measured, local, mobile profile, production build)
Home `/en`: Performance 100 · Accessibility 97 (re-measured after the contrast fix; one remaining `color-contrast` item on the home page to review) · Best practices 100 · LCP 0.9 s · CLS 0 · TBT 20 ms.
SEO audit “not crawlable” is expected on localhost (robots blocks it by design); re-run on the real domain. Re-measure in production behind Cloudflare; these were not measured on a live site.
