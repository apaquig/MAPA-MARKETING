import { defineConfig } from "@playwright/test";

const env = "NEXT_DIST_DIR=.next-e2e NEXT_PUBLIC_SITE_URL=http://localhost:3200 NEXT_PUBLIC_META_PIXEL_ID=1234567890 NEXT_PUBLIC_WHATSAPP_E164=12015550100 GHL_WEBHOOK_URL=http://localhost:3201/hook RATE_LIMIT_MAX=200";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3200", channel: "chrome", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
  ],
  webServer: [
    { command: "node tests/stub-webhook.mjs", url: "http://localhost:3201/last", reuseExistingServer: true },
    {
      command: `${env} npm run build && ${env} npm run start -- -p 3200`,
      url: "http://localhost:3200/api/health",
      timeout: 360_000,
      reuseExistingServer: true,
    },
  ],
});
