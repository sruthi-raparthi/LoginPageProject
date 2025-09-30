const { test } = require('@playwright/test');

test('Check page load', async ({ page }) => {
  await page.goto('https://finvi.com/', { waitUntil: 'load', timeout: 60000 });
  console.log('✅ Page loaded successfully');
});
