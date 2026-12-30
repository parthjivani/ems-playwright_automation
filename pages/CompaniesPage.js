const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/** The administrator's company list. */
class CompaniesPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Companies', level: 1 });
    this.searchInput = page.getByRole('searchbox', { name: 'Name or email' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.table = page.getByRole('table', { name: 'Companies' });
    this.noResults = page.getByText('No companies match your search.');
    this.pagination = page.getByRole('navigation', { name: 'Pagination' });
    this.nextButton = this.pagination.getByRole('button', { name: 'Next' });
  }

  companyLink(name) {
    return this.table.getByRole('link', { name, exact: true });
  }

  /**
   * Searches for the company and stops on the result page that lists it. The search also matches
   * parts of names and emails, so the results can fill more than one page.
   */
  async findCompany(name) {
    await expect(this.table).toBeVisible();
    const response = this.page.waitForResponse(
      (r) => r.url().includes('/api/v1/companies?') && new URL(r.url()).searchParams.get('q') === name,
    );
    await this.searchInput.fill(name);
    await this.searchButton.click();
    await response;

    // Wait until the unfiltered rows are gone.
    const rows = this.table.getByRole('row').filter({ has: this.page.getByRole('rowheader') });
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(rows.filter({ hasNotText: new RegExp(escaped, 'i') })).toHaveCount(0);
    await expect(this.table.or(this.noResults)).toBeVisible();

    for (let pageNumber = 2; (await this.companyLink(name).count()) === 0; pageNumber += 1) {
      const hasNext =
        (await this.nextButton.count()) > 0 && (await this.nextButton.getAttribute('aria-disabled')) !== 'true';
      if (!hasNext) return;
      await this.nextButton.click();
      await expect(this.pagination).toContainText(`Page ${pageNumber} of`);
      await expect(this.table).toBeVisible();
    }
  }
}

module.exports = { CompaniesPage };
