const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { EmployeesPage } = require('./EmployeesPage');
const { AddEmployeePage } = require('./AddEmployeePage');
const { EmployeeDetailsPage } = require('./EmployeeDetailsPage');

/** Employee management workflow. Locators live in the screen classes it combines. */
class EmployeePage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.list = new EmployeesPage(page);
    this.form = new AddEmployeePage(page);
    this.details = new EmployeeDetailsPage(page);
  }

  async openCreateEmployeeForm() {
    await this.list.openAddEmployee();
    await expect(this.form.heading).toBeVisible();
  }

  /** @param {Parameters<AddEmployeePage['addEmployee']>[0]} employeeData */
  async createEmployee(employeeData) {
    await this.form.addEmployee(employeeData);
  }

  /**
   * Checks the confirmation and details, then finds the employee in the list.
   * Ends on the employee list.
   * @param {{ code: string, name: string, email: string }} employeeData
   */
  async verifyEmployeeCreated(employeeData) {
    await expect(this.page).toHaveURL(EmployeeDetailsPage.URL_PATTERN);
    await expect(this.details.addedMessage).toBeVisible();
    await expect(this.details.heading).toHaveText(employeeData.name);

    await this.details.backToList();
    // Searching keeps this reliable however many employees the company has.
    await this.list.search(employeeData.code);
    const row = this.list.rows.filter({ hasText: employeeData.code });
    await expect(row).toContainText(employeeData.name);
    await expect(row).toContainText(employeeData.email);
  }
}

module.exports = { EmployeePage };
