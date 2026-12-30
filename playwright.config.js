// @ts-check
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');
const { requireEnv } = require('./utils/env');

require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true });

module.exports = defineConfig({
  testDir: './tests',
  timeout: 90_000,
  workers: 1,
  retries: 0,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: requireEnv('BASE_URL'),
    headless: process.env.HEADLESS !== 'false',
    screenshot: 'only-on-failure',
    trace: 'off',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
