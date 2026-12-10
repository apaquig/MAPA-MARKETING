import { defineConfig } from "@playwright/test";

const env = "PUBLIC_SITE_URL=http://localhost:3200 PUBLIC_META_PIXEL_ID=1234567890 PUBLIC_WHATSAPP_E164=12015550100 GHL_WEBHOOK_URL=http://localhost:3201/hook RATE_LIMIT_MAX=200";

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
      command: `${env} npm run build && ${env} HOST=127.0.0.1 PORT=3200 npm run start`,
      url: "http://localhost:3200/api/health",
      timeout: 360_000,
      reuseExistingServer: true,
    },
  ],
});
