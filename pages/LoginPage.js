const { expect } = require('@playwright/test');

class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.user = page.locator('#user-name');
    this.pass = page.locator('#password');
    this.btn = page.locator('#login-button');
    this.err = page.locator('[data-test="error"]');
  }
  async goto() { await this.page.goto('/'); }
  async login(username, password) {
    await this.user.fill(username);
    await this.pass.fill(password);
    await this.btn.click();
  }
  async expectErrorContains(text) {
    await expect(this.err).toBeVisible();
    await expect(this.err).toContainText(text);
  }
}
module.exports = { LoginPage };
