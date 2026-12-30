const { BasePage } = require('./BasePage');

class EmployeeDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.addedNotice = page.getByText('Employee added.');
    this.allEmployeesLink = page.getByRole('link', { name: 'All employees' });
  }

  /** The value shown next to a label such as "Employee code" or "Email". */
  detail(label) {
    // The label and value have no accessible link, so find the list entry that holds both.
    return this.page
      .locator('dl > div')
      .filter({ has: this.page.getByRole('term').filter({ hasText: new RegExp(`^${label}$`) }) })
      .getByRole('definition');
  }

  async backToList() {
    await this.allEmployeesLink.click();
  }
}

module.exports = { EmployeeDetailsPage };
