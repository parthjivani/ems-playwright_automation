const { BasePage } = require('./BasePage');
const { AppHeader } = require('./AppHeader');
const { LoginPage } = require('./LoginPage');

/** Actions available to every signed-in user. */
class CommonPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.header = new AppHeader(page);
    this.loginPage = new LoginPage(page);
  }

  async logout() {
    await this.header.signOut();
  }

  async verifyLogout() {
    await this.loginPage.verifyLoginPage();
  }
}

module.exports = { CommonPage };
