import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", ".next-e2e/**", "node_modules/**", "next-env.d.ts", "tests/**", "scripts/**", "playwright-report/**", "test-results/**"] },
  { rules: { "react-hooks/set-state-in-effect": "off" } },
];

export default config;
