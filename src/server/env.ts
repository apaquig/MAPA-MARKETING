/** Server-only environment access. Never import from client components. */
const v = (k: string) => (process.env[k] && process.env[k]!.trim() ? process.env[k]!.trim() : undefined);

export const serverEnv = {
  isProd: process.env.NODE_ENV === "production",
  ghl: {
    token: v("GHL_PRIVATE_TOKEN"),
    locationId: v("GHL_LOCATION_ID"),
    webhookUrl: v("GHL_WEBHOOK_URL"),
    pipelineDefault: v("GHL_PIPELINE_ID_DEFAULT"),
    pipelineCrm: v("GHL_PIPELINE_ID_CRM"),
    pipelineMarketing: v("GHL_PIPELINE_ID_MARKETING"),
    pipelineWeb: v("GHL_PIPELINE_ID_WEB"),
    stageNew: v("GHL_STAGE_ID_NEW"),
    assignedUser: v("GHL_ASSIGNED_USER_ID"),
  },
  meta: {
    pixelId: v("META_PIXEL_ID") ?? v("NEXT_PUBLIC_META_PIXEL_ID"),
    token: v("META_CAPI_ACCESS_TOKEN"),
    testCode: v("META_CAPI_TEST_EVENT_CODE"),
  },
  rate: {
    max: Number(v("RATE_LIMIT_MAX") ?? 5),
    windowMs: Number(v("RATE_LIMIT_WINDOW_SECONDS") ?? 600) * 1000,
  },
  allowedOrigins: [v("NEXT_PUBLIC_SITE_URL"), ...(v("ALLOWED_ORIGINS")?.split(",").map((s) => s.trim()) ?? [])].filter(Boolean) as string[],
  customField: (key: string) => v(`GHL_CF_${key}`),
};
