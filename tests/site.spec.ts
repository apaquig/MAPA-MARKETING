import { test, expect, type Page } from "@playwright/test";

const SLUGS_SERVICES = ["crm-automation", "social-media-management", "paid-advertising", "web-design-development", "local-seo", "ai-search-optimization", "lead-generation", "marketing-strategy"];
const SLUGS_IND = ["construction", "trucking", "restaurants", "cleaning", "auto-repair", "tax-accounting", "insurance", "professional-services"];
const BASE_PATHS = ["", "/about", "/services", "/pricing", "/industries", "/case-studies", "/blog", "/contact", "/book-a-call", "/thank-you", "/privacy-policy", "/terms-of-service",
  "/blog/what-is-a-crm-for-a-small-business", "/blog/get-your-business-ready-for-ai-search",
  ...SLUGS_SERVICES.map((s) => `/services/${s}`), ...SLUGS_IND.map((s) => `/industries/${s}`)];

/** Islands hydrate lazily (client:visible); wait until the one under test is interactive. */
const hydrated = async (page: Page, component: string) => {
  const island = page.locator(`astro-island[component-url*="${component}"]`).first();
  await island.scrollIntoViewIfNeeded();
  await expect(island).not.toHaveAttribute("ssr", "");
};

const noOverflow = async (page: Page) => {
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  expect(sw, "horizontal overflow").toBeLessThanOrEqual(cw + 1);
};

for (const locale of ["en", "es"] as const) {
  test.describe(`pages [${locale}]`, () => {
    for (const p of BASE_PATHS) {
      test(`${locale}${p || "/"} renders, is accessible-ish and fits the viewport`, async ({ page }) => {
        const res = await page.goto(`/${locale}${p}`);
        expect(res?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("lang", locale === "en" ? "en-US" : "es-US");
        await expect(page.locator("h1")).toHaveCount(1);
        await noOverflow(page);
        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        expect(canonical).toBe(`http://localhost:3200/${locale}${p}`);
        // hreflang pairs
        await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
        await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
        // every image has alt, every button/link has an accessible name
        const bad = await page.evaluate(() => [
          ...[...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => `img:${i.src}`),
          ...[...document.querySelectorAll("button, a")].filter((e) => !(e.textContent || "").trim() && !e.getAttribute("aria-label") && !e.querySelector("[aria-label]") && !e.querySelector(".sr-only")).map((e) => `noname:${e.outerHTML.slice(0, 80)}`),
        ]);
        expect(bad).toEqual([]);
      });
    }
  });
}

test("root redirects by language", async ({ browser }) => {
  const es = await browser.newContext({ locale: "es-US", extraHTTPHeaders: { "accept-language": "es-US,es;q=0.9" } });
  const p1 = await es.newPage();
  await p1.goto("/");
  expect(new URL(p1.url()).pathname).toBe("/es");
  const en = await browser.newContext({ extraHTTPHeaders: { "accept-language": "en-US" } });
  const p2 = await en.newPage();
  await p2.goto("/");
  expect(new URL(p2.url()).pathname).toBe("/en");
});

test("language switcher keeps the same page", async ({ page, isMobile }) => {
  await page.goto("/en/pricing");
  if (isMobile) await page.getByRole("button", { name: /open menu/i }).click();
  await page.getByRole("link", { name: /switch language/i }).first().click();
  await expect(page).toHaveURL(/\/es\/pricing$/);
  await expect(page.locator("h1")).toHaveText("Precios");
});

test("mobile menu opens, lists services and closes on navigation", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/en");
  await page.getByRole("button", { name: /open menu/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/\/en\/pricing$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("legal pages are noindex while in draft; thank-you is noindex", async ({ page }) => {
  for (const p of ["/en/privacy-policy", "/en/terms-of-service", "/en/thank-you"]) {
    await page.goto(p);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("structured data: org + service + faq + breadcrumb present and parseable", async ({ page }) => {
  await page.goto("/en/services/crm-automation");
  const blocks = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => JSON.parse(e.textContent || "null")));
  const types = blocks.flat().flatMap((b: { "@type": string | string[] }) => (Array.isArray(b["@type"]) ? b["@type"] : [b["@type"]]));
  for (const t of ["Organization", "ProfessionalService", "WebSite", "Service", "FAQPage", "BreadcrumbList"]) expect(types).toContain(t);
  const org = blocks.flat().find((b: { "@type": string | string[] }) => Array.isArray(b["@type"]) && b["@type"].includes("Organization"));
  expect(org.address).toBeUndefined(); // no invented office
});

test("prices come from the single source: pricing page, service page and llms.txt agree", async ({ page, request }) => {
  await page.goto("/en/pricing");
  const text = await page.locator("#packages").innerText();
  for (const v of ["$800", "$1,000", "$4,000", "$4,700", "$700"]) expect(text).toContain(v);
  const llms = await (await request.get("/llms.txt")).text();
  for (const v of ["$800", "$1,000", "$4,000", "$650", "$1,200", "$2,000"]) expect(llms).toContain(v);
});

test("monthly plans: CRM toggle updates totals", async ({ page }) => {
  await page.goto("/en/pricing");
  await hydrated(page, "MonthlyPlans");
  const sw = page.locator("#monthly").getByRole("switch");
  await page.locator("#monthly label", { hasText: "Optional: GoHighLevel CRM licence" }).click();
  await expect(sw).toBeChecked();
  const section = page.locator("#monthly");
  await expect(section).toContainText("$725");
  await expect(section).toContainText("$1,275");
  await expect(section).toContainText("$2,075");
  await page.locator("#monthly label", { hasText: "Optional: GoHighLevel CRM licence" }).click();
  await expect(section.locator("article").first()).toContainText("$650");
});

test.describe("calculator", () => {
  const pick = (page: Page, text: string) => page.locator("#calculator label", { hasText: text }).first();
  const summary = (page: Page) => page.locator("#calculator aside");

  test("no double charging and correct totals", async ({ page }) => {
    await page.goto("/en/pricing");
    await hydrated(page, "Calculator");
    await pick(page, "Digital Business Transformation").click();
    await expect(pick(page, "CRM & Business Automation").locator("input")).toBeDisabled();
    await expect(pick(page, "Social Media & Marketing Automation").locator("input")).toBeDisabled();
    await pick(page, "Digital Growth Premium").click();
    await expect(pick(page, "Google Business Profile management").locator("input")).toBeDisabled();
    await expect(pick(page, "Website maintenance").locator("input")).toBeDisabled();
    await expect(pick(page, "Standalone Meta Ads management").locator("input")).toBeDisabled();
    await pick(page, "Standalone Google Ads management").click();
    await expect(summary(page)).toContainText("$4,000");
    await expect(summary(page)).toContainText("$2,675");
    await expect(summary(page)).toContainText("$6,675");
    await expect(pick(page, "CRM licence").locator("input")).toBeDisabled(); // forced by transformation
  });

  test("proposal hands off to the contact form and reaches the CRM with server-side pricing", async ({ page, request }) => {
    await page.goto("/en/pricing");
    await hydrated(page, "Calculator");
    await pick(page, "Social Media & Marketing Automation").click();
    await pick(page, "Business Growth").click();
    await page.getByRole("button", { name: /request my custom proposal/i }).click();
    await expect(page).toHaveURL(/\/en\/contact\?source=calculator/);
    await expect(page.getByText("Your selected plan")).toBeVisible();
    await page.fill('[name="firstName"]', "Ada");
    await page.fill('[name="lastName"]', "Lovelace");
    await page.fill('[name="company"]', "Analytical Engines LLC");
    await page.fill('[name="email"]', "ada@example.com");
    await page.fill('[name="phone"]', "(201) 555-0123");
    await page.waitForTimeout(2700);
    await page.getByRole("button", { name: /send my request/i }).click();
    await expect(page).toHaveURL(/\/en\/thank-you$/);
    const last = await (await request.get("http://localhost:3201/last")).json();
    expect(last.email).toBe("ada@example.com");
    expect(last.tags).toEqual(expect.arrayContaining(["source-website", "lang-en", "proposal-requested", "pkg-marketing", "plan-growth"]));
    expect(last.proposal).toContain("First month total: $2200"); // 1000 + 1200
    expect(last.consentSms).toBe(false); // never pre-checked
  });
});

test("contact form: validation messages (EN + ES) and unchecked consent boxes", async ({ page }) => {
  for (const [locale, msg] of [["en", "This field is required"], ["es", "Este campo es obligatorio"]] as const) {
    await page.goto(`/${locale}/contact`);
    await expect(page.locator('[name="consentSms"]')).not.toBeChecked();
    await expect(page.locator('[name="consentWhatsapp"]')).not.toBeChecked();
    await page.locator("form button[type=submit]").click();
    await expect(page.getByText(msg).first()).toBeVisible();
    await page.fill('[name="email"]', "not-an-email");
    await page.locator("form button[type=submit]").click();
    await expect(page.locator("#e-email")).toBeVisible();
  }
});

test("lead API: rejects foreign origins, bots and malformed payloads", async ({ request }) => {
  const good = { firstName: "A", lastName: "B", company: "C", email: "a@b.co", phone: "2015550100", language: "en", ts: Date.now() - 10_000 };
  const bad = await request.post("/api/lead", { data: good, headers: { origin: "https://evil.example" } });
  expect(bad.status()).toBe(403);
  const inv = await request.post("/api/lead", { data: { ...good, email: "x" }, headers: { origin: "http://localhost:3200" } });
  expect(inv.status()).toBe(400);
  const bot = await request.post("/api/lead", { data: { ...good, hp: "spam" }, headers: { origin: "http://localhost:3200" } });
  expect((await bot.json()).ok).toBe(true); // silently dropped
  const stub = await (await request.get("http://localhost:3201/last")).json();
  expect(stub?.companyName).not.toBe("C"); // honeypot hit never reached the CRM
  expect((await request.get("/api/lead")).status()).toBe(405);
});

test("consent: no tracking script before consent; decline keeps it off; accept loads it", async ({ page }) => {
  const hits: string[] = [];
  await page.route("**/connect.facebook.net/**", (r) => { hits.push(r.request().url()); return r.abort(); });
  await page.goto("/en");
  const banner = page.getByRole("region", { name: /privacy choices/i });
  await expect(banner).toBeVisible();
  await page.waitForTimeout(1200);
  expect(hits).toHaveLength(0);
  await banner.getByRole("button", { name: "Decline" }).click();
  await page.reload();
  await expect(banner).toHaveCount(0);
  await page.waitForTimeout(1200);
  expect(hits).toHaveLength(0);
  await page.getByRole("button", { name: "Privacy choices" }).click();
  await page.getByRole("region", { name: /privacy choices/i }).getByRole("button", { name: "Accept" }).click();
  await expect.poll(() => hits.length).toBeGreaterThan(0);
});

test("WhatsApp button appears only because a number is configured", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", "https://wa.me/12015550100");
});

test("home is short and clear: hero, services, steps, cases and one call to action", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Grow");
  await expect(page.locator("main section")).toHaveCount(5);
  await expect(page.locator("#services li")).toHaveCount(8);
  await expect(page.locator("main")).not.toContainText("$800");
  await expect(page.getByRole("link", { name: "See pricing" }).first()).toHaveAttribute("href", "/en/pricing");
  await expect(page.getByRole("link", { name: "Book a Free Strategy Call" }).first()).toHaveAttribute("href", "/en/book-a-call");
});

test("case studies only show authorised real projects, with no invented metrics", async ({ page }) => {
  await page.goto("/en/case-studies");
  await expect(page.locator("article")).not.toHaveCount(0);
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/\d+%/);
  expect((await page.goto("/en/case-studies/audicont-consulting"))?.status()).toBe(404); // no verified story → no detail page
});

test("city landing pages are not published yet", async ({ page }) => {
  expect((await page.goto("/en/locations/newark"))?.status()).toBe(404);
});

test("sitemap and robots", async ({ request }) => {
  const sm = await (await request.get("/sitemap.xml")).text();
  expect(sm).toContain("http://localhost:3200/en/pricing");
  expect(sm).toContain("hreflang");
  expect(sm).not.toContain("privacy-policy");
  expect(sm).not.toContain("thank-you");
});
