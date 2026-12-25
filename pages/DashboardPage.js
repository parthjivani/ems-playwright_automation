const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { AppHeader } = require('./AppHeader');
const { CompaniesPage } = require('./CompaniesPage');
const { EmployeesPage } = require('./EmployeesPage');

/**
 * The app has no separate dashboard screen: a System Administrator lands on
 * Companies, and a company administrator lands on Employees.
 */
class DashboardPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.header = new AppHeader(page);
    this.companies = new CompaniesPage(page);
    this.employees = new EmployeesPage(page);
  }

  async verifyAdminDashboard() {
    await expect(this.page).toHaveURL(CompaniesPage.PATH);
    await expect(this.companies.heading).toBeVisible();
  }

  /** @param {string} companyName */
  async verifyCompanyDashboard(companyName) {
    await expect(this.page).toHaveURL(EmployeesPage.PATH);
    await expect(this.employees.heading).toBeVisible();
    await expect(this.header.banner).toContainText(companyName);
  }

  async navigateToCompanyManagement() {
    await this.header.goToCompanies();
    await expect(this.companies.heading).toBeVisible();
  }

  async navigateToEmployeeManagement() {
    await this.header.goToEmployees();
    await expect(this.employees.heading).toBeVisible();
  }
}

module.exports = { DashboardPage };
