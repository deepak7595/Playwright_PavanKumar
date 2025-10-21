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
  testDir: './tests',
  /* Run tests in files in parallel */


  /**
   * Tags also declared here.
   *if we wont specify the tags in the command line, while trigger the test.. We can also declare the tags in Configuration. 
   */

  // grep : /@sanity/,   
  // grepInvert: /@regression/,

  /**
   * if the values is "true", all the testcases run parallel. if you want to execute in serial mode, make it as "false".
   */

  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */


  /**
   * The below one only work, when we run through pipeline
   */
 // retries: process.env.CI ? 2 : 0,

  /**
   * To set its in local
   */

  retries : 0,  //---- > Try to execute the script 3 times.   --- added by deepak 

  /* Opt out of parallel tests on CI. */


   /**
   * The below one only work, when we run through pipeline
   */
 // workers: process.env.CI ? 1 : undefined,

  /**
   * To set its in local
   */

  workers: 1,



  /* Reporter to use. See https://playwright.dev/docs/test-reporters */


  /**
   * We can make the changes in reports also
   * 
   */

  //reporter: 'html',
  //reporter: [ ['html', {open : 'always', outputFolder : 'html-report'} ] ], // This will open the report irrespective of failure and pass {value can be changed}....    // Added by deepak 
  //outputFolder : 'html-report'  --> using this, will change the reporter saving path.. html-report is a folder here.. 
  // npx playwright show-report html-report  

  reporter: [ ['html', {open : 'always', outputFolder : 'html-report'} ],
            ['list'],
            ['line'],
            ['dot'],
            ['junit', {outputFile: 'results.xml'}],  // File name.. report will be generated on the file.  
            ['json', {outputFile: 'results.json'}],  
            ['allure-playwright'], 
          ],  // we can configure multiple in same report.  or we can set individually also... 

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

 // reporter: 'allure-playwright',   // added by me  ==> use allure report alone. the above one is just for example



  timeout: 60000, // Timeout Globally for all tests(default is 30sec)
  expect: {timeout: 60000},   // To apply longer wait for all expect conditions (default is 5sec)

  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    screenshot:'only-on-failure',
    video : 'retain-on-failure',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless: false,
    //testIdAttribute: 'data-pw' ===> Configured data-testid. if data-testid got changed, we can set the attribute here, which help to run the script successfully.
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // fullyParallel : true   -- if we declare there. Then this will apply the parellel function, only when we use chrome.... Another parellel option assigned should be removed from config Option. 
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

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
