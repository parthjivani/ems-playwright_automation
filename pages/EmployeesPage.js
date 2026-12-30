const { BasePage } = require('./BasePage');

/** The company's employee list. */
class EmployeesPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Employees', level: 1 });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add employee' });
    this.searchInput = page.getByRole('searchbox', { name: 'Name, code or email' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.table = page.getByRole('table', { name: 'Employees' });
  }

  async openAddEmployee() {
    await this.addEmployeeLink.click();
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  /** The table row of the employee with this code. */
  row(code) {
    return this.table.getByRole('row').filter({ has: this.page.getByRole('cell', { name: code, exact: true }) });
  }
}

module.exports = { EmployeesPage };
