import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import node from "@astrojs/node";

// Load .env into process.env for server-only vars (GHL_*, META_*…) in dev/preview. In Docker they come from the environment.
try { process.loadEnvFile?.(".env"); } catch { /* no .env file */ }

const site = (process.env.PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default defineConfig({
  site,
  output: "static", // pages prerendered; /api/* and "/" run on the Node server
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  trailingSlash: "never",
  compressHTML: true,
  devToolbar: { enabled: false },
  security: { checkOrigin: false }, // /api/lead does its own Origin allow-list check
});
