// Only empty forms are submitted: client-side validation stops them before the server.
const { test, expect } = require('../utils/fixtures');
const { AppHeader } = require('../pages/AppHeader');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { AddCompanyPage } = require('../pages/AddCompanyPage');
const { ChangePasswordPage } = require('../pages/ChangePasswordPage');
const data = require('../test-data/testData.json');

test.describe('Add company form', () => {
  /** @type {AddCompanyPage} */
  let form;

  test.beforeEach(async ({ signedInPage }) => {
    await new CompaniesPage(signedInPage).openAddCompany();
    form = new AddCompanyPage(signedInPage);
    await form.expectVisible(form.heading);
  });

  test('flags every required field when empty', { tag: '@negative' }, async ({ signedInPage: page }) => {
    await form.submit();

    for (const [field, message] of Object.entries(data.addCompanyErrors)) {
      await form.expectFieldError(form[field], message);
    }
    await expect(form.companyName).toBeFocused();
    await expect(page).toHaveURL(AddCompanyPage.PATH);
  });

  test('can reveal the temporary password', async () => {
    await expect(form.temporaryPassword).toHaveAttribute('type', 'password');
    await form.showPassword.check();
    await expect(form.temporaryPassword).toHaveAttribute('type', 'text');
    await form.showPassword.uncheck();
    await expect(form.temporaryPassword).toHaveAttribute('type', 'password');
  });

  test('returns to the list on Cancel', async ({ signedInPage: page }) => {
    await form.click(form.cancelLink);

    await expect(page).toHaveURL(CompaniesPage.PATH);
  });
});

test.describe('Change password form', () => {
  test('flags every required field when empty', { tag: '@negative' }, async ({ signedInPage: page }) => {
    await new AppHeader(page).goToChangePassword();
    const form = new ChangePasswordPage(page);
    await expect(page).toHaveURL(ChangePasswordPage.PATH);

    await form.submit();

    for (const [field, message] of Object.entries(data.changePasswordErrors)) {
      await form.expectFieldError(form[field], message);
    }
  });
});
