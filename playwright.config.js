// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000, // 60s per test
  use: {
    headless: false, // run in visible browser for debugging
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on', // record video for debugging failures
    screenshot: 'only-on-failure',
  },
  reporter: [['list'], ['html', { open: 'never' }]],
});
