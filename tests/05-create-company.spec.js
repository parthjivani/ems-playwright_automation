// WRITES DATA: each run creates one company in the target environment.
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { CompanyPage } = require('../pages/CompanyPage');
const { CommonPage } = require('../pages/CommonPage');
const { getCredentials } = require('../utils/testUtils');
const { generateCompany } = require('../utils/testDataGenerator');
const { saveCompanyCredentials, getCompanyCredentials } = require('../utils/dataManager');

test('admin creates a company and signs out', async ({ page }) => {
  // Fail rather than skip: a skipped test would let Test 2 run on stale credentials.
  const admin = getCredentials();
  expect(admin !== null, 'Set ADMIN_EMAIL and ADMIN_PASSWORD in .env').toBe(true);

  const company = generateCompany();
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const companyPage = new CompanyPage(page);
  const common = new CommonPage(page);

  await test.step('sign in as admin', async () => {
    await loginPage.navigateToLogin();
    await loginPage.login(admin.email, admin.password);
    await loginPage.verifyLoginSuccessful();
    await dashboard.verifyAdminDashboard();
  });

  await test.step('create a company', async () => {
    await dashboard.navigateToCompanyManagement();
    await companyPage.openCreateCompanyForm();
    await companyPage.createCompany(company);
    await companyPage.verifyCompanyCreated(company);
  });

  await test.step('store the company credentials', async () => {
    saveCompanyCredentials({
      companyName: company.name,
      companyEmail: company.email,
      email: company.adminEmail,
      password: company.temporaryPassword,
      passwordIsTemporary: true,
    });
    // Compared without values so a failure cannot print the password.
    expect(getCompanyCredentials().email === company.adminEmail, 'credentials were stored').toBe(true);
  });

  await test.step('sign out', async () => {
    await common.logout();
    await common.verifyLogout();
  });
});
