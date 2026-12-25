const { BasePage } = require('./BasePage');

class CompanyDetailsPage extends BasePage {
  static URL_PATTERN = /\/companies\/[0-9a-f-]{36}$/;

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.editLink = page.getByRole('link', { name: 'Edit' });
    this.allCompaniesLink = page.getByRole('link', { name: 'All companies' });
    // Exposed for visibility checks only. These change data: do not click them.
    this.disableButton = page.getByRole('button', { name: 'Disable company' });
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset administrator password' });
  }

  async openEdit() {
    await this.click(this.editLink);
  }
}

module.exports = { CompanyDetailsPage };
