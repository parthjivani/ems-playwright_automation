const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { getCredentials } = require('./testUtils');

const SESSION_CALLS = /\/auth\/(login|refresh|logout)$/;

const test = base.test.extend({
  // Signed-in page that cannot modify data: all other writes are aborted.
  signedInPage: async ({ page }, use) => {
    const credentials = getCredentials();
    base.test.skip(!credentials, 'Set ADMIN_EMAIL and ADMIN_PASSWORD to run (see README)');

    const blocked = [];
    // Routed on the context so popups and new tabs are covered too.
    await page.context().route('**/*', (route) => {
      const request = route.request();
      const { pathname } = new URL(request.url());
      if (['GET', 'HEAD', 'OPTIONS'].includes(request.method()) || SESSION_CALLS.test(pathname)) {
        return route.continue();
      }
      blocked.push(`${request.method()} ${pathname}`);
      return route.abort();
    });

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.enterCredentials(credentials.email, credentials.password);
    await loginPage.submit();
    await base.expect(page).toHaveURL(CompaniesPage.PATH);

    await use(page);

    base.expect(blocked, 'a test tried to modify data').toEqual([]);
  },
});

module.exports = { test, expect: base.expect };
