const { expect } = require('@playwright/test');

/**
 * Behaviour shared by every page object.
 * Playwright actions auto-wait for actionability, so no fixed sleeps are needed.
 */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  /** @param {string} path Relative to `baseURL` in playwright.config.js */
  async goto(path) {
    await this.page.goto(path);
  }

  /** @param {import('@playwright/test').Locator} locator */
  async click(locator) {
    await locator.click();
  }

  /**
   * @param {import('@playwright/test').Locator} locator
   * @param {string} value
   */
  async fill(locator, value) {
    await locator.fill(value);
  }

  /**
   * For native <select> elements. The login page has none.
   * @param {import('@playwright/test').Locator} locator
   * @param {string | { label?: string, value?: string, index?: number }} option
   */
  async selectDropdown(locator, option) {
    await locator.selectOption(option);
  }

  /** @param {import('@playwright/test').Locator} locator */
  async waitForVisible(locator) {
    await locator.waitFor({ state: 'visible' });
  }

  /** @param {import('@playwright/test').Locator} locator */
  async expectVisible(locator) {
    await expect(locator).toBeVisible();
  }

  /**
   * Asserted through the input's accessible description, which proves the
   * message belongs to that field (the description may also hold a hint).
   * @param {import('@playwright/test').Locator} input
   * @param {string} message
   */
  async expectFieldError(input, message) {
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(new RegExp(message));
    await expect(this.page.getByText(message)).toBeVisible();
  }

  /** @param {import('@playwright/test').Locator} input */
  async expectNoFieldError(input) {
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  }

  /** @param {string | RegExp} title */
  async expectTitle(title) {
    await expect(this.page).toHaveTitle(title);
  }
}

module.exports = { BasePage };
