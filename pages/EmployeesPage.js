const { BasePage } = require('./BasePage');

class EmployeesPage extends BasePage {
  static PATH = '/employees';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Employees', level: 1 });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add employee' });
    this.searchInput = page.getByLabel('Code, name or email');
    this.statusSelect = page.getByLabel('Status');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.emptyMessage = page.getByText('No employees yet.');
    this.table = page.getByRole('table', { name: 'Employees' });
    this.columnHeaders = this.table.getByRole('columnheader');
    this.rows = this.table.locator('tbody tr');
  }

  async openAddEmployee() {
    await this.click(this.addEmployeeLink);
  }

  /** @param {string} term */
  async search(term) {
    await this.fill(this.searchInput, term);
    await this.click(this.searchButton);
  }

  /** @param {string} name */
  async openEmployee(name) {
    await this.click(this.rows.getByRole('link', { name, exact: true }));
  }
}

module.exports = { EmployeesPage };
