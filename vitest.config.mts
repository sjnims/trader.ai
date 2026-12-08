import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    exclude: [...configDefaults.exclude, "e2e/**"],
    coverage: {
      provider: "v8",
      include: [
        "app/**/*.{ts,tsx}",
        "components/**/*.{ts,tsx}",
        "lib/**/*.ts",
        "db/**/*.ts",
      ],
    },
    projects: [
      // Plain logic (lib/, db/): Node, no DOM.
      {
        extends: true,
        test: { name: "unit", include: ["**/*.test.ts"], environment: "node" },
      },
      // Components: real Chromium, so layout, CSS, and color are real.
      {
        extends: true,
        test: {
          name: "browser",
          include: ["**/*.test.tsx"],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
