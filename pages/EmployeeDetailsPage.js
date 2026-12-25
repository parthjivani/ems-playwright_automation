const { BasePage } = require('./BasePage');

class EmployeeDetailsPage extends BasePage {
  static URL_PATTERN = /\/employees\/[0-9a-f-]{36}$/;

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.addedMessage = page.getByRole('status').filter({ hasText: 'Employee added.' });
    this.values = page.getByRole('definition');
    this.editLink = page.getByRole('link', { name: 'Edit' });
    this.allEmployeesLink = page.getByRole('link', { name: 'All employees' });
  }

  async openEdit() {
    await this.click(this.editLink);
  }

  async backToList() {
    await this.click(this.allEmployeesLink);
  }
}

module.exports = { EmployeeDetailsPage };
