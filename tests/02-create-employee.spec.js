const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { EmployeesPage } = require('../pages/EmployeesPage');
const { AddEmployeePage } = require('../pages/AddEmployeePage');
const { EmployeeDetailsPage } = require('../pages/EmployeeDetailsPage');
const { generateEmployee } = require('../utils/employeeData');
const { requireEnv } = require('../utils/env');

test('company can create an employee', async ({ page }) => {
  const email = requireEnv('COMPANY_EMAIL');
  const password = requireEnv('COMPANY_PASSWORD');
  const employee = generateEmployee();
  const loginPage = new LoginPage(page);
  const employeesPage = new EmployeesPage(page);
  const addEmployeePage = new AddEmployeePage(page);
  const detailsPage = new EmployeeDetailsPage(page);

  await test.step('Sign in as the company', async () => {
    await loginPage.goto();
    await loginPage.signIn(email, password);
    await expect(employeesPage.heading).toBeVisible();
  });

  await test.step(`Create employee ${employee.name} (${employee.code})`, async () => {
    await employeesPage.openAddEmployee();
    await expect(addEmployeePage.heading).toBeVisible();
    await addEmployeePage.addEmployee(employee);
  });

  await test.step('Verify the employee details', async () => {
    await expect(detailsPage.addedNotice).toBeVisible();
    await expect(detailsPage.heading).toHaveText(employee.name);
    await expect(detailsPage.detail('Employee code')).toHaveText(employee.code);
    await expect(detailsPage.detail('Email')).toHaveText(employee.email);
    await expect(detailsPage.detail('Designation')).toHaveText(employee.designation);
    await expect(detailsPage.detail('Address')).toHaveText(employee.address);
  });

  await test.step('Verify the employee is in the list', async () => {
    await detailsPage.backToList();
    await employeesPage.search(employee.code);
    await expect(employeesPage.row(employee.code)).toContainText(employee.name);
    await expect(employeesPage.row(employee.code)).toContainText(employee.email);
  });

  await test.step('Sign out', async () => {
    await employeesPage.signOut();
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });
});
