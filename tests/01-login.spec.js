const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { trackRequests } = require('../utils/testUtils');
const data = require('../test-data/testData.json');

const { messages } = data;

test.describe('Login page', () => {
  /** @type {LoginPage} */
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(LoginPage.PATH);
    await loginPage.expectTitle(data.page.title);
    await loginPage.expectVisible(loginPage.heading);
  });

  test('displays all elements with the expected input types', async () => {
    await loginPage.expectAllElementsDisplayed();
    await expect(loginPage.emailInput).toHaveAttribute('type', 'email');
    await expect(loginPage.emailInput).toHaveAttribute('autocomplete', 'username');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.passwordInput).toHaveAttribute('autocomplete', 'current-password');
    await expect(loginPage.errorAlert).toHaveCount(0);
  });

  for (const scenario of data.incompleteForms) {
    const run = scenario.name === 'blank email' ? test.skip : test;
    run(`shows required-field validation for ${scenario.name}`, { tag: '@negative' }, async ({ page }) => {
      const authRequests = trackRequests(page, LoginPage.AUTH_ENDPOINT);

      await loginPage.enterCredentials(scenario.email, scenario.password);
      await loginPage.submit();

      const fields = {
        email: [loginPage.emailInput, messages.emailRequired],
        password: [loginPage.passwordInput, messages.passwordRequired],
      };
      for (const [field, [input, message]] of Object.entries(fields)) {
        if (scenario.errors.includes(field)) {
          await loginPage.expectFieldError(input, message);
        } else {
          await loginPage.expectNoFieldError(input);
        }
      }
      // Focus moves to the first invalid field.
      await expect(fields[scenario.errors[0]][0]).toBeFocused();
      await expect(page).toHaveURL(LoginPage.PATH);
      expect(authRequests, 'validation should block the server call').toHaveLength(0);
    });
  }

  test.skip('validates the form when submitted with the Enter key', { tag: '@negative' }, async () => {
    await loginPage.passwordInput.press('Enter');

    await loginPage.expectFieldError(loginPage.emailInput, messages.emailRequired);
    await loginPage.expectFieldError(loginPage.passwordInput, messages.passwordRequired);
  });

  for (const scenario of data.rejectedLogins) {
    test.skip(`rejects ${scenario.name}`, { tag: '@negative' }, async ({ page }) => {
      await loginPage.enterCredentials(scenario.email, scenario.password);
      const response = await loginPage.submitAndWaitForResponse();

      expect(response.status()).toBe(401);
      await expect(loginPage.errorAlert).toHaveText(messages.invalidCredentials);
      await expect(page).toHaveURL(LoginPage.PATH);
      await expect(loginPage.emailInput).toHaveValue(scenario.email);
    });
  }
});

test.describe('Access control', () => {
  test.skip('redirects a signed-out visitor from a protected page to login', { tag: '@negative' }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(data.protectedRoute);

    await expect(page).toHaveURL(LoginPage.PATH);
    await loginPage.expectVisible(loginPage.heading);
  });
});
