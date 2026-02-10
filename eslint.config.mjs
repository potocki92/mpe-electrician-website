import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import importPlugin from "eslint-plugin-import";
import tsParser from "@typescript-eslint/parser"; // ✅ parser jako obiekt

export default defineConfig([
  ...nextVitals,

  // ignorowane foldery
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "eslint.config.mjs",
    "next.config.mjs",
    "postcss.config.mjs",
  ]),

  {
    languageOptions: {
      parser: tsParser, // ✅ obiekt parsera, nie string
      parserOptions: {
        project: "./tsconfig.json", // wymagane dla rules typu 'consistent-type-imports'
        tsconfigRootDir: process.cwd(),
        ecmaVersion: 2020,
        sourceType: "module",
      },
    },

    plugins: {
      "@typescript-eslint": tsPlugin,
      import: importPlugin,
    },

    rules: {
      // TS
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],

      // import/order
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],

      // ograniczenie importów dla molecules/field
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@/components/molecules",
              message:
                "Importuj komponenty tylko przez barrel exports (index.ts)",
            },
            {
              name: "@/components/molecules/**",
              message:
                "Importuj komponenty tylko przez barrel exports (index.ts)",
            },
            {
              name: "@/components/templates",
              message:
                "Importuj komponenty tylko przez barrel exports (index.ts)",
            },
            {
              name: "@/components/templates/**",
              message:
                "Importuj komponenty tylko przez barrel exports (index.ts)",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["components/ui/**/*.{ts,tsx}"],
    rules: {
      "import/order": "off",
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["components/atoms/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
]);
