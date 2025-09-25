import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import tsParser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";

export default defineConfig([
  globalIgnores([
    "**/*.md",
    "**/*.js",
    "**/*.json",
    "**/node_modules/**",
    "**/dist/**",
    "**/test/**",
  ]),

  prettierConfig,
  tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    plugins: { js, import: importPlugin, prettier: prettierPlugin },
    extends: ["js/recommended"],
    languageOptions: {
      globals: { ...globals.node, ...globals.jest },

      parser: tsParser,
      parserOptions: {
        project: true,
      },
    },
    rules: {
      "no-unused-vars": "off",

      "@typescript-eslint/no-explicit-any": "warn",
      "import/order": [
        "warn",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling", "index"],
            "object",
            "type",
          ],
          pathGroups: [
            {
              pattern: "@app/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@domain/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@rest/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@config/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@utils/**",
              group: "internal",
              position: "after",
            },
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
          "newlines-between": "always",
          warnOnUnassignedImports: true,
        },
      ],

      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "import/consistent-type-specifier-style": ["error", "prefer-top-level"],

      "prettier/prettier": [
        "error",
        {
          arrowParens: "always",
          bracketSpacing: true,
          bracketSameLine: false,
          printWidth: 100,
          proseWrap: "always",
          quoteProps: "as-needed",
          requirePragma: false,
          semi: true,
          singleQuote: true,
          tabWidth: 2,
          trailingComma: "all",
          useTabs: false,
        },
      ],
      "lines-between-class-members": [
        "error",
        "always",
        { exceptAfterSingleLine: true },
      ],

      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "return" },
      ],
    },
  },
]);
