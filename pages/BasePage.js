/** Shared by all screens. */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    // Shown in the header of every signed-in screen.
    this.signOutButton = page.getByRole('button', { name: 'Sign out' });
  }

  async signOut() {
    await this.signOutButton.click();
  }
}

module.exports = { BasePage };
