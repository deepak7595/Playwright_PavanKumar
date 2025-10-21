import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',  // Directory where tests are located.
  /* Run tests in files in parallel */
  fullyParallel: true,  // Run tests in files in parallel. we can set this to false if we want to run tests sequentially.
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, // Fail the build if test.only is left in the code when running on CI.
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,   // Retry failed tests only on CI is 2, in local development it is 0.
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined, // if we set workers to 1, then tests will run sequentially. Consider if we set 2, each test file will run in parallel with 2 workers {browsers in Tabs}. If we set it to undefined, it will use the default number of workers based on the CPU cores available.
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html', // Its default reporter comes along with playwright.
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',
    headless: false,
    screenshot:'on', // takes screenshot when the script fails.
    video:'on',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',  //
  },
  
// Testcases will be automatically attached to the server running on port 3000.
  webServer: {
  command: 'npx http-server . -p 3000',
  port: 3000,
  reuseExistingServer: true
},

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

  //  {
  //    name: 'webkit',
  //    use: { ...devices['Desktop Safari'] },
  //  },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },   
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },



});
