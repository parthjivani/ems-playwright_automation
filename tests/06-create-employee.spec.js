// WRITES DATA: adds one employee, and replaces the temporary password on first sign-in.
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { EmployeePage } = require('../pages/EmployeePage');
const { CommonPage } = require('../pages/CommonPage');
const { generateEmployee, generatePassword } = require('../utils/testDataGenerator');
const { getCompanyCredentials, saveCompanyCredentials } = require('../utils/dataManager');

test('new company administrator adds an employee and signs out', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const employeePage = new EmployeePage(page);
  const common = new CommonPage(page);
  const employee = generateEmployee();

  const credentials = await test.step('read the company credentials', async () => getCompanyCredentials());

  await test.step('sign in as the company administrator', async () => {
    await loginPage.navigateToLogin();
    await loginPage.login(credentials.email, credentials.password);

    if (credentials.passwordIsTemporary) {
      const password = generatePassword();
      await loginPage.replaceTemporaryPassword(credentials.password, password);
      // Saved straight away so this test can be run again for the same company.
      saveCompanyCredentials({ ...credentials, password, passwordIsTemporary: false });
    }

    await loginPage.verifyLoginSuccessful();
    await dashboard.verifyCompanyDashboard(credentials.companyName);
  });

  await test.step('create an employee', async () => {
    await dashboard.navigateToEmployeeManagement();
    await employeePage.openCreateEmployeeForm();
    await employeePage.createEmployee(employee);
    await employeePage.verifyEmployeeCreated(employee);
  });

  await test.step('sign out', async () => {
    await common.logout();
    await common.verifyLogout();
  });
});
