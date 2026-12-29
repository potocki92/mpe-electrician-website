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

      // Layout zamiast podziału Atomic Design. Nie przywracamy starych ścieżek.
      "no-restricted-imports": ["error", {
        patterns: [{
          group: ["@/components/atoms", "@/components/atoms/**", "@/components/molecules", "@/components/molecules/**", "@/components/organisms", "@/components/organisms/**"],
          message: "Użyj komponentów z layout lub features.",
        }],
      }],
    },
  },
  {
    files: ["components/ui/**/*.{ts,tsx}"],
    rules: {
      "import/order": "off",
      "no-restricted-imports": "off",
    },
  },
]);
