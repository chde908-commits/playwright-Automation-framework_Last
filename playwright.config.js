
// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables locally.
// Default environment: QA.
// Example: ENV=staging npx playwright test
if (!process.env.CI) {
  dotenv.config({
    path: `.env.${process.env.ENV || 'qa'}`
  });
}

export default defineConfig({

  testDir: './tests',

  // Run tests in parallel
  fullyParallel: false,

  // Prevent test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Worker configuration
  workers: process.env.CI ? 2 : 2,

  // Reporters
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

  // Assertion timeout
  expect: {
    timeout: 10000
  },

  // Common test settings
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Browser projects
  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Multiple browser execution (can enable later)
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

  ],

});
