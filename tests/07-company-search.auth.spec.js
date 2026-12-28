const { test, expect } = require('../utils/fixtures');
const { CompaniesPage } = require('../pages/CompaniesPage');
const data = require('../test-data/testData.json');

test.describe('Company search by email', () => {
  /** @type {CompaniesPage} */
  let companies;
  /** An email from the live list, so no real address is stored in the repository. */
  let email;

  test.beforeEach(async ({ signedInPage }) => {
    companies = new CompaniesPage(signedInPage);
    await expect(companies.rows.first()).toBeVisible();

    // Neither the email nor its local part may be in the top row, so unchanged results fail the test.
    const topRow = (await companies.rows.first().innerText()).toLowerCase();
    const emails = await companies.emailCells.allInnerTexts();
    email = emails
      .map((e) => e.trim())
      .reverse()
      .find((e) => e.includes('@') && !topRow.includes(e.split('@')[0].toLowerCase()));
    expect(email, 'needs two companies with different emails').toBeTruthy();
  });

  /**
   * The search also matches names, so each result only has to contain the term somewhere in its row.
   * @param {string} term Matched against the rows ignoring letter case
   */
  async function expectOnlyMatches(term) {
    await expect(companies.rows.filter({ hasNotText: term })).toHaveCount(0);
    await expect(companies.rows.filter({ hasText: email }).first()).toBeVisible();
  }

  test('finds a company by its full email', async () => {
    await companies.search(email);

    await expectOnlyMatches(email);
  });

  test('finds a company by part of its email', async () => {
    const localPart = email.split('@')[0];

    await companies.search(localPart);

    await expectOnlyMatches(localPart);
  });

  test('ignores letter case in an email search', async () => {
    await companies.search(email.toUpperCase());

    await expectOnlyMatches(email);
  });

  test('shows an empty state for an unknown email', { tag: '@negative' }, async () => {
    await companies.search(data.unmatchedEmail);

    await companies.expectVisible(companies.emptyMessage);
    await expect(companies.rows).toHaveCount(0);

    await companies.click(companies.clearSearchLink);
    await expect(companies.rows.first()).toBeVisible();
  });
});
