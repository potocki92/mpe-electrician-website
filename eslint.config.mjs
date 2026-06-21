import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import importPlugin from "eslint-plugin-import";

export default defineConfig([
  ...nextVitals,

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),

  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: process.cwd(),
        ecmaVersion: 2022,
        sourceType: "module",
      },
    },

    plugins: {
      "@typescript-eslint": tsPlugin,
      import: importPlugin,
    },

    settings: {
      "import/resolver": {
        typescript: true,
      },
    },

    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],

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
          pathGroups: [
            {
              pattern: "@/**",
              group: "internal",
              position: "before",
            },
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],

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
    files: ["*.mjs"],
    languageOptions: {
      parserOptions: {
        projectService: false,
      },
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
