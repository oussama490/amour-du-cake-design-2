import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Outillage de QA exécuté par Node, hors périmètre de l'application.
    "scripts/**",
    ".qa/**",
    ".tmp-phase3-qa/**",
    ".tmp-phase4-qa/**",
    ".tmp-phase5-qa/**",
  ]),
]);

export default eslintConfig;
