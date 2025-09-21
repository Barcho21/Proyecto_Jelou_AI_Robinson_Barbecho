// Module: Carrito / Page: Cart / Tipo: Funcional
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test('CRT-001 | Agregar y eliminar producto en carrito', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  const inv = new InventoryPage(page);
  await inv.expectLoaded();
  const PRODUCT = 'Sauce Labs Backpack';
  await inv.addToCartByName(PRODUCT);
  await inv.openCart();

  const cart = new CartPage(page);
  await cart.expectLoaded();
  await cart.expectItem(PRODUCT);
  await cart.removeItem(PRODUCT);
  await expect(page.locator('.cart_item').filter({ hasText: PRODUCT })).toHaveCount(0);
});
