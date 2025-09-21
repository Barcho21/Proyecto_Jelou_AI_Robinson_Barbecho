// Tipo: Diseño/UX global (header, responsive)
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test('UI-HEADER-001 | Header visible y carrito accesible en desktop', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  const inv = new InventoryPage(page);
  await inv.expectLoaded();
  await expect(page.locator('#header_container')).toBeVisible();
  await expect(inv.cartLink).toBeVisible();
});

test('UI-RESP-002 | Responsive 414x896 (iPhone 11)', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 414, height: 896 } });
  const page = await context.newPage();
  const login = new (require('../pages/LoginPage').LoginPage)(page);
  const inv = new (require('../pages/InventoryPage').InventoryPage)(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await inv.expectLoaded();
  await expect(page.locator('.inventory_list')).toBeVisible();
  await context.close();
});
