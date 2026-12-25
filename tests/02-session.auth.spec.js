const { test, expect } = require('../utils/fixtures');
const { LoginPage } = require('../pages/LoginPage');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { AppHeader } = require('../pages/AppHeader');
const { getCredentials } = require('../utils/testUtils');
const data = require('../test-data/testData.json');

test.describe('Signed-in session', () => {
  test('valid credentials open the Companies page', async ({ signedInPage: page }) => {
    const companies = new CompaniesPage(page);
    const header = new AppHeader(page);

    await expect(page).toHaveURL(CompaniesPage.PATH);
    await companies.expectTitle(data.titles.companies);
    await companies.expectVisible(companies.heading);
    await expect(header.banner).toContainText(getCredentials().email);
    await companies.expectVisible(header.companiesLink);
    await companies.expectVisible(header.signOutButton);
  });

  test('survives a page reload', async ({ signedInPage: page }) => {
    await page.reload();

    await expect(page).toHaveURL(CompaniesPage.PATH);
    await expect(new CompaniesPage(page).heading).toBeVisible();
  });

  test('sign out returns to login and protects the app', async ({ signedInPage: page }) => {
    await new AppHeader(page).signOut();
    await expect(page).toHaveURL(LoginPage.PATH);

    await page.goto(CompaniesPage.PATH);
    await expect(page).toHaveURL(LoginPage.PATH);
  });
});
