const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.first = page.locator('#first-name');
    this.last = page.locator('#last-name');
    this.zip = page.locator('#postal-code');
    this.continueBtn = page.locator('#continue');
    this.error = page.locator('[data-test="error"]');
  }
  async fillCustomer({ first = '', last = '', zip = '' } = {}) {
    await this.first.fill(first);
    await this.last.fill(last);
    await this.zip.fill(zip);
  }
  async next() { await this.continueBtn.click(); }
  async expectErrorContains(text) {
    await expect(this.error).toBeVisible();
    await expect(this.error).toContainText(text);
  }
}
module.exports = { CheckoutPage };
