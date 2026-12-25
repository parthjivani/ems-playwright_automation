const { BasePage } = require('./BasePage');

class AddCompanyPage extends BasePage {
  static PATH = '/companies/new';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add company', level: 1 });
    this.companyName = page.getByLabel('Company name');
    this.companyEmail = page.getByLabel('Company email');
    this.address = page.getByLabel('Address');
    this.adminEmail = page.getByLabel('Administrator login email');
    this.temporaryPassword = page.getByLabel('Temporary password');
    this.showPassword = page.getByLabel('Show password');
    this.submitButton = page.getByRole('button', { name: 'Add company' });
    this.cancelLink = page.getByRole('link', { name: 'Cancel' });
  }

  /** @param {{ name: string, email: string, address: string, adminEmail: string, temporaryPassword: string }} company */
  async addCompany(company) {
    await this.fill(this.companyName, company.name);
    await this.fill(this.companyEmail, company.email);
    await this.fill(this.address, company.address);
    await this.fill(this.adminEmail, company.adminEmail);
    await this.fill(this.temporaryPassword, company.temporaryPassword);
    await this.submit();
  }

  async submit() {
    await this.click(this.submitButton);
  }
}

module.exports = { AddCompanyPage };
