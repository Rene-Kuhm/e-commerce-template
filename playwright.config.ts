import { defineConfig, devices } from "@playwright/test";

const defaultPort = 3100;
const rawPort = process.env.PLAYWRIGHT_PORT ?? String(defaultPort);
const port = Number(rawPort);

if (
  !/^\d+$/.test(rawPort) ||
  !Number.isSafeInteger(port) ||
  port < 1 ||
  port > 65_535
) {
  throw new Error("PLAYWRIGHT_PORT must be an integer between 1 and 65535");
}

const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./src/test/e2e",
  fullyParallel: false,
  retries: 1,
  failOnFlakyTests: true,
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start --hostname 127.0.0.1 --port ${port}`,
    url: `${baseURL}/es-AR`,
    reuseExistingServer: false,
    timeout: 120_000,
    stdout: "pipe",
    stderr: "pipe",
  },
});
