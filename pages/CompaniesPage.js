const { BasePage } = require('./BasePage');

class CompaniesPage extends BasePage {
  static PATH = '/companies';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Companies', level: 1 });
    this.addCompanyLink = page.getByRole('link', { name: 'Add company' });
    this.searchInput = page.getByLabel('Name or email');
    this.statusSelect = page.getByLabel('Status');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.clearSearchLink = page.getByRole('link', { name: 'Clear search' });
    this.emptyMessage = page.getByText('No companies match your search.');
    this.table = page.getByRole('table', { name: 'Companies' });
    this.rows = this.table.locator('tbody tr');
    // Second column: Name, Email, Status, Added.
    this.emailCells = this.rows.locator('td:nth-child(2)');
    this.firstCompanyLink = this.rows.first().getByRole('link');
  }

  /** @param {string} term */
  async search(term) {
    await this.fill(this.searchInput, term);
    await this.click(this.searchButton);
  }

  /** @param {'All' | 'Active' | 'Inactive'} status */
  async filterByStatus(status) {
    await this.selectDropdown(this.statusSelect, { label: status });
    await this.click(this.searchButton);
  }

  async openFirstCompany() {
    await this.click(this.firstCompanyLink);
  }

  async openAddCompany() {
    await this.click(this.addCompanyLink);
  }
}

module.exports = { CompaniesPage };
