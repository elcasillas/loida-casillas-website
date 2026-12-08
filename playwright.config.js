import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: process.env.SITE_URL || "http://127.0.0.1:8787" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
    },
  ],
  webServer: process.env.SITE_URL
    ? undefined
    : {
        command: "npm run dev -- --ip 127.0.0.1 --port 8787",
        url: "http://127.0.0.1:8787",
        reuseExistingServer: !process.env.CI,
        timeout: 60000,
      },
});
