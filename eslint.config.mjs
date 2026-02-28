import js from "@eslint/js";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["tests/**/*.ts", "pages/**/*.ts"],
    plugins: { playwright },
    rules: {
      ...playwright.configs.recommended.rules
    }
  },
  {
    ignores: ["node_modules/", "playwright-report/", "test-results/"]
  }
];