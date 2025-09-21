// Module: Catálogo / Page: Inventory / Tipo: Funcional + Diseño
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { testUsers } = require('./helpers/users');

async function getPrices(page) {
  const prices = await page.locator('.inventory_item_price').allTextContents();
  return prices.map(p => parseFloat(p.replace('$','')));
}

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
});

test('INV-001 | Ordenar por precio Low → High', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.expectLoaded();
  await inv.sortBy('lohi');
  const prices = await getPrices(page);
  const sorted = [...prices].sort((a,b)=>a-b);
  expect(prices).toEqual(sorted);
});

test('INV-002 | Ordenar por precio High → Low', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.expectLoaded();
  await inv.sortBy('hilo');
  const prices = await getPrices(page);
  const sorted = [...prices].sort((a,b)=>b-a);
  expect(prices).toEqual(sorted);
});

test('INV-UI-001 | Cada tarjeta tiene nombre, imagen, precio y botón', async ({ page }) => {
  const cards = page.locator('.inventory_item');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  for (let i=0;i<count;i++){
    const card = cards.nth(i);
    await expect(card.locator('.inventory_item_name')).toBeVisible();
    await expect(card.locator('img.inventory_item_img')).toBeVisible();
    await expect(card.locator('.inventory_item_price')).toBeVisible();
    await expect(card.locator('button')).toBeVisible();
  }
});
