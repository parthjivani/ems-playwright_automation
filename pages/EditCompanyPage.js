const { BasePage } = require('./BasePage');

class EditCompanyPage extends BasePage {
  static URL_PATTERN = /\/companies\/[0-9a-f-]{36}\/edit$/;

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Edit company', level: 1 });
    this.companyName = page.getByLabel('Company name');
    this.companyEmail = page.getByLabel('Company email');
    this.address = page.getByLabel('Address');
    this.saveButton = page.getByRole('button', { name: 'Save changes' });
    this.cancelLink = page.getByRole('link', { name: 'Cancel' });
  }

  async cancel() {
    await this.click(this.cancelLink);
  }
}

module.exports = { EditCompanyPage };
