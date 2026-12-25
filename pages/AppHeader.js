const { BasePage } = require('./BasePage');

/** Header and navigation shown on every signed-in page. */
class AppHeader extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.banner = page.getByRole('banner');
    this.companiesLink = page.getByRole('navigation').getByRole('link', { name: 'Companies' });
    this.employeesLink = page.getByRole('navigation').getByRole('link', { name: 'Employees' });
    this.changePasswordLink =page.getByRole('link', { name: 'Change password' });
    this.signOutButton = page.getByRole('button', { name: 'Sign out' });
  }

  async goToCompanies() {
    await this.click(this.companiesLink);
  }

  async goToEmployees() {
    await this.click(this.employeesLink);
  }

  async goToChangePassword() {
    await this.click(this.changePasswordLink);
  }

  async signOut() {
    await this.click(this.signOutButton);
  }
}

module.exports = { AppHeader };
