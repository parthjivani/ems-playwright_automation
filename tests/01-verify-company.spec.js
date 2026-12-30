const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { requireEnv } = require('../utils/env');

test('admin can see the company in the company list', async ({ page }) => {
  const email = requireEnv('ADMIN_EMAIL');
  const password = requireEnv('ADMIN_PASSWORD');
  const companyName = requireEnv('COMPANY_NAME');
  const loginPage = new LoginPage(page);
  const companiesPage = new CompaniesPage(page);

  await test.step('Sign in as administrator', async () => {
    await loginPage.goto();
    await loginPage.signIn(email, password);
    await expect(companiesPage.heading).toBeVisible();
  });

  await test.step('Verify the company is listed', async () => {
    await companiesPage.findCompany(companyName);
    await expect(companiesPage.companyLink(companyName)).toBeVisible();
  });

  await test.step('Sign out', async () => {
    await companiesPage.signOut();
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });
});
