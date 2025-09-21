const { expect } = require('@playwright/test');

class OverviewPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.finishBtn = page.locator('#finish');
    this.completeHeader = page.locator('.complete-header');
  }
  async expectLoaded() { await expect(this.title).toHaveText('Checkout: Overview'); }
  async finish() { await this.finishBtn.click(); }
  async expectOrderComplete() { await expect(this.completeHeader).toHaveText('Thank you for your order!'); }
}
module.exports = { OverviewPage };
