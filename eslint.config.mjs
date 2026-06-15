import next from "eslint-config-next";

/** Flat config ESLint 9 / Next 16 (eslint-config-next exporte déjà un flat array). */
const config = [
  {
    ignores: [
      ".next/**",
      ".open-next/**",
      "node_modules/**",
      "out/**",
      "drizzle/**",
      "scripts/**",
      "*.config.mjs",
      "*.config.ts",
      "cloudflare-env.d.ts",
      "next-env.d.ts",
    ],
  },
  ...next,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
];

export default config;
