// @ts-check
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true });

module.exports = defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  timeout: 30_000,
  expect: { timeout: 10_000 },
  // One worker keeps the numbered files running in order.
  workers: 1,
  forbidOnly: !!process.env.CI,

  reporter: [
    ['./utils/redactReporter.js'], // must stay first
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://ems-production-2a7258b4.up.railway.app',
    headless: process.env.HEADLESS !== 'false',
    // Set BROWSER_CHANNEL=chrome to use the installed Google Chrome.
    channel: process.env.BROWSER_CHANNEL || undefined,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // Traces of a failed run contain the passwords that were typed: do not share them.
    trace: 'retain-on-failure',
  },

  projects: [
    {
      // Signed out.
      name: 'chromium',
      testMatch: /01-login\.spec\.js/,
      retries: 1,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Signed in, writes blocked. Traces would store the admin password, so they are off.
      name: 'chromium-authenticated',
      testMatch: /\.auth\.spec\.js/,
      retries: 1,
      // Service workers are blocked because their requests would skip the write block.
      use: { ...devices['Desktop Chrome'], trace: 'off', serviceWorkers: 'block' },
    },
    // Company then employee. Both create real data, so no retries.
    {
      name: 'company',
      testMatch: /\d+-create-company\.spec\.js/,
      retries: 0,
      timeout: 90_000,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // The dependency creates the company first and skips this project if it fails.
      name: 'employee',
      testMatch: /\d+-create-employee\.spec\.js/,
      dependencies: ['company'],
      retries: 0,
      timeout: 90_000,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
