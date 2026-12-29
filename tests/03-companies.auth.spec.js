const { test, expect } = require('../utils/fixtures');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { CompanyDetailsPage } = require('../pages/CompanyDetailsPage');
const { EditCompanyPage } = require('../pages/EditCompanyPage');
const data = require('../test-data/testData.json');

test.describe('Companies list', () => {
  /** @type {CompaniesPage} */
  let companies;

  test.beforeEach(async ({ signedInPage }) => {
    companies = new CompaniesPage(signedInPage);
    await expect(companies.rows.first()).toBeVisible();
  });

  test('shows the expected columns and controls', async () => {
    await expect(companies.table.locator('thead th')).toHaveText(data.companyColumns);
    // The email is listed under the company name, not in its own column.
    await expect(companies.rows.first()).toContainText(/\S+@\S+/);
    for (const control of [companies.searchInput, companies.statusSelect, companies.searchButton, companies.addCompanyLink]) {
      await companies.expectVisible(control);
    }
  });

  test('finds an existing company by name', async () => {
    // Search for a company that is not already on top, so unchanged results fail the test.
    const topRow = await companies.rows.first().innerText();
    const names = await companies.rows.getByRole('link').allInnerTexts();
    const name = names.map((n) => n.trim()).reverse().find((n) => !topRow.includes(n));
    expect(name, 'needs two companies with different names').toBeTruthy();

    await companies.search(name);

    await expect(companies.rows.first()).toContainText(name);
  });

  test('shows an empty state and can clear the search', { tag: '@negative' }, async () => {
    await companies.search(data.unmatchedSearch);

    await companies.expectVisible(companies.emptyMessage);
    await expect(companies.rows).toHaveCount(0);

    await companies.click(companies.clearSearchLink);
    await expect(companies.rows.first()).toBeVisible();
  });

  // Inactive may be empty, but it must never list an active company.
  test('filters by status', async ({ signedInPage: page }) => {
    for (const status of /** @type {const} */ (['Inactive', 'Active'])) {
      await companies.filterByStatus(status);

      await expect(page).toHaveURL(new RegExp(`status=${status.toUpperCase()}`));
      const statusCell = page.getByRole('cell', { name: status, exact: true });
      const matching = companies.rows.filter({ has: statusCell }).first();
      await expect(status === 'Active' ? matching : matching.or(companies.emptyMessage)).toBeVisible();
      await expect(companies.rows.filter({ hasNot: statusCell })).toHaveCount(0);
    }
  });
});

test.describe('Company details and edit', () => {
  test('opens a company and leaves the edit form without saving', async ({ signedInPage: page }) => {
    const companies = new CompaniesPage(page);
    const details = new CompanyDetailsPage(page);
    const edit = new EditCompanyPage(page);

    // Only an active company offers "Disable company", and the top one may be inactive.
    await companies.filterByStatus('Active');
    await expect(page).toHaveURL(/status=ACTIVE/);
    await expect(companies.rows.filter({ hasNot: page.getByRole('cell', { name: 'Active', exact: true }) })).toHaveCount(0);

    const name = (await companies.firstCompanyLink.innerText()).trim();

    await companies.openFirstCompany();
    await expect(page).toHaveURL(CompanyDetailsPage.URL_PATTERN);
    await expect(details.heading).toHaveText(name);
    await details.expectVisible(details.disableButton);
    await details.expectVisible(details.resetPasswordButton);

    await details.openEdit();
    await expect(page).toHaveURL(EditCompanyPage.URL_PATTERN);
    await expect(edit.companyName).toHaveValue(name);
    await edit.expectVisible(edit.saveButton);

    await edit.cancel();
    await expect(page).toHaveURL(CompanyDetailsPage.URL_PATTERN);
  });
});
