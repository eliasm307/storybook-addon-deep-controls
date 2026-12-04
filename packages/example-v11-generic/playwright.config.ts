import {defineConfig, devices} from "@playwright/test";
import {CONFIG, STORYBOOK_PORT, TEST_TIMEOUT_MS} from "./src/utils/constants.js";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./src/stories",
  globalSetup: require.resolve("./global-setup"),
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [["html", {open: "never"}]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    actionTimeout: 10_000,
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://127.0.0.1:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    // we just need to test one browser, we are testing storybook functionality not its browser compatibility
    {
      name: "chromium",
      // Storybook 11 requires Chrome 147+. Use installed Chrome with the repo runner.
      use: {
        ...devices["Desktop Chrome"],
        channel: "chrome",
        // Leave room for Storybook 11's sidebar, onboarding, and Controls panel.
        viewport: {width: 1440, height: 1000},
      },
    },
  ],

  quiet: false,

  /** @see https://playwright.dev/docs/api/class-testconfig#test-config-web-server */
  webServer: {
    command: process.env.STORYBOOK_ADDON_PREBUILT === "true" ? `${CONFIG.devCommand}:prebuilt` : CONFIG.devCommand,
    url: `http://localhost:${STORYBOOK_PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: TEST_TIMEOUT_MS,
  },
});
