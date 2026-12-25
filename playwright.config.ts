import { defineConfig } from "@playwright/test";

// Tests run against the production build in dist/ (run `npm run build` first).
const port = Number(process.env.TEST_PORT ?? 4399);
const chromium = { browserName: "chromium" as const };

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  use: {
    baseURL: process.env.BASE_URL ?? `http://localhost:${port}`,
    locale: "nl-NL",
    timezoneId: "Europe/Amsterdam",
    trace: "retain-on-failure",
    actionTimeout: 10_000,
  },
  projects: [
    { name: "telefoon", use: { ...chromium, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
    { name: "tablet", use: { ...chromium, viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { ...chromium, viewport: { width: 1280, height: 900 } } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `node node_modules/astro/astro.js preview --port ${port}`, port, reuseExistingServer: false },
});
