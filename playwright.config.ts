import { defineConfig, devices } from "@playwright/test";

/** Run `npm run build` first. `npm run test:e2e:drafts` covers the placeholder (drafts) build. */
const PORT = 3100;
const drafts = process.env.E2E_DRAFTS === "true";

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: drafts ? "drafts.spec.ts" : /(?<!drafts)\.spec\.ts$/,
  fullyParallel: true,
  workers: 2,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: { command: `npx next start -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: false },
});
