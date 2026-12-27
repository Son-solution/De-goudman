import { defineConfig, devices } from "@playwright/test";

const { CHROMIUM_PATH, FIREFOX_PATH, WEBKIT_PATH } = process.env;
const exe = (p?: string) => (p ? { launchOptions: { executablePath: p } } : {});

/** Draait tegen een productiebuild: npm run build && npm test */
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  workers: 3,
  fullyParallel: true,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:3000", locale: "nl-NL", timezoneId: "Europe/Amsterdam" },
  webServer: process.env.BASE_URL ? undefined : { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: true },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], ...exe(CHROMIUM_PATH) } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], ...exe(FIREFOX_PATH) } },
    { name: "webkit", use: { ...devices["Desktop Safari"], ...exe(WEBKIT_PATH) } },
    { name: "mobiel", use: { ...devices["Pixel 7"], ...exe(CHROMIUM_PATH) } },
  ],
});
