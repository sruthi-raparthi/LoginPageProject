const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Login test for validUser', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login('validUser', 'validPass'); // replace with real creds
await page.waitForTimeout(5000);
await page.screenshot({ path: 'validUser.png' });
  await expect(dashboardPage.welcomeMessage).toBeVisible({ timeout: 15000 });
  const welcomeText = await dashboardPage.getWelcomeText();
  expect(welcomeText).toContain('Welcome'); // adjust to actual message
});

test('Login test for invalidUser', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('invalidUser', 'wrongPass');

  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Invalid credentials'); // adjust to actual error text
});
