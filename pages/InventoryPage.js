const { expect } = require('@playwright/test');

class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.sortSelect = page.locator('[data-test="product_sort_container"]');
    this.cartLink = page.locator('.shopping_cart_link');
  }
  async expectLoaded() { await expect(this.title).toHaveText('Products'); }
  async addToCartByName(name) {
    const card = this.page.locator('.inventory_item', { hasText: name });
    await card.locator('button:has-text("Add to cart")').click();
  }
  async removeFromCartByName(name) {
    const card = this.page.locator('.inventory_item', { hasText: name });
    await card.locator('button:has-text("Remove")').click();
  }
  async openCart() { await this.cartLink.click(); }
  async sortBy(value) { await this.sortSelect.selectOption(value); }
  async firstItemName() { return this.page.locator('.inventory_item_name').first().innerText(); }
}
module.exports = { InventoryPage };
