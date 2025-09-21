const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.checkoutBtn = page.locator('#checkout');
  }
  async expectLoaded() { await expect(this.title).toHaveText('Your Cart'); }
  async expectItem(name) {
    await expect(this.page.locator('.cart_item', { hasText: name })).toBeVisible();
  }
  async removeItem(name) {
    const row = this.page.locator('.cart_item', { hasText: name });
    await row.locator('button:has-text("Remove")').click();
  }
  async checkout() { await this.checkoutBtn.click(); }
}
module.exports = { CartPage };
