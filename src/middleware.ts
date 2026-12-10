import { defineMiddleware } from "astro:middleware";

/** Security headers for on-demand routes (API, "/" redirect). Nginx adds the same set for static pages in production. */
export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
  return res;
});
