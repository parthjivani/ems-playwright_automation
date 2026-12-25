const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { CompaniesPage } = require('./CompaniesPage');
const { AddCompanyPage } = require('./AddCompanyPage');
const { CompanyDetailsPage } = require('./CompanyDetailsPage');

/** Company management workflow. Locators live in the screen classes it combines. */
class CompanyPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.list = new CompaniesPage(page);
    this.form = new AddCompanyPage(page);
    this.details = new CompanyDetailsPage(page);
  }

  async openCreateCompanyForm() {
    await this.list.openAddCompany();
    await expect(this.form.heading).toBeVisible();
  }

  /** @param {Parameters<AddCompanyPage['addCompany']>[0]} companyData */
  async createCompany(companyData) {
    await this.form.addCompany(companyData);
  }

  /** @param {{ name: string }} companyData */
  async verifyCompanyCreated(companyData) {
    await expect(this.page).toHaveURL(CompanyDetailsPage.URL_PATTERN);
    await expect(this.details.heading).toHaveText(companyData.name);
  }
}

module.exports = { CompanyPage };
