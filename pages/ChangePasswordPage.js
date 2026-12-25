const { BasePage } = require('./BasePage');

class ChangePasswordPage extends BasePage {
  static PATH = '/account/password';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Change password', level: 1 });
    this.currentPassword = page.getByLabel('Current password');
    // exact: "Confirm new password" also contains "New password".
    this.newPassword = page.getByLabel('New password', { exact: true });
    this.confirmPassword = page.getByLabel('Confirm new password');
    this.submitButton = page.getByRole('button', { name: 'Change password' });
  }

  async submit() {
    await this.click(this.submitButton);
  }
}

module.exports = { ChangePasswordPage };
