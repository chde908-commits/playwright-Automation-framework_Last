// @ts-check
// import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
//by default it will run on qa environment if we want to run on stage then we can pass env=stage in command line
// if (!process.env.CI) {
//     require('dotenv').config({
//         path: `.env.${process.env.ENV || 'qa'}`
//     });
// }

// below three line only execute on local pick the qa, stage env file based on the env variable passed in command line
// require('dotenv').config({
//     path: `.env.${process.env.ENV || 'qa'}`
// });
// export default defineConfig({
  
//   testDir: './tests',
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 :0,
//   /* Opt out of parallel tests on CI. */
//   workers: process.env.CI ? 2: 4,
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: process.env.CI
//   ? [
//       ['blob', { outputDir: 'blob-report' }],
//       ['allure-playwright', { resultsDir: 'allure-results' }]
//     ]
//   : [
//       ['html', {
//         outputFolder: 'playwright-report',
//         open: 'never'
//       }],
//       ['allure-playwright', { resultsDir: 'allure-results' }]
//     ],
  
//   // reporter: process.env.CI
//   //   ? [['blob', { outputDir: 'blob-report' }]]
//   //   : [['html', { outputFolder: 'playwright-report', open: 'never' }]],
//   // /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  
//   expect:{
//     timeout:10000
//   },
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
     
//     baseURL: process.env.BASE_URL,
    
//    trace: 'on-first-retry',

//   screenshot: 'only-on-failure',

//   video: 'retain-on-failure',
//   },

// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment file locally.
// Default environment is QA.
// Example: ENV=staging npx playwright test
if (!process.env.CI) {
  dotenv.config({
    path: `.env.${process.env.ENV || 'qa'}`
  });
}

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,

  reporter: process.env.CI
    ? [
        ['blob', { outputDir: 'blob-report' }],
        ['allure-playwright', { resultsDir: 'allure-results' }]
      ]
    : [
        ['html', {
          outputFolder: 'playwright-report',
          open: 'never'
        }],
        ['allure-playwright', { resultsDir: 'allure-results' }]
      ],

  expect: {
    timeout: 10000
  },

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  // env:{

  // },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Configure projects for major browsers */
  // projects: [
  //   {
  //     name: 'chromium',
  //     use: { ...devices['Desktop Chrome'] },
  //   },

  //   {
  //     name: 'firefox',
  //     use: { ...devices['Desktop Firefox'] },
  //   },

  //   {
  //     name: 'webkit',
  //     use: { ...devices['Desktop Safari'] },
  //   },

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
  // ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

