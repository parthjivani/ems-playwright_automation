const { BasePage } = require('./BasePage');

/** Forced password change shown the first time a temporary password is used. */
class FirstSignInPage extends BasePage {
  static PATH = '/change-password';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Choose a new password', level: 1 });
    this.temporaryPassword = page.getByLabel('Temporary password');
    // exact: "Confirm new password" also contains "New password".
    this.newPassword = page.getByLabel('New password', { exact: true });
    this.confirmPassword = page.getByLabel('Confirm new password');
    this.submitButton = page.getByRole('button', { name: 'Change password' });
  }

  /**
   * @param {string} temporary
   * @param {string} replacement
   */
  async replacePassword(temporary, replacement) {
    await this.fill(this.temporaryPassword, temporary);
    await this.fill(this.newPassword, replacement);
    await this.fill(this.confirmPassword, replacement);
    await this.click(this.submitButton);
  }
}

module.exports = { FirstSignInPage };
