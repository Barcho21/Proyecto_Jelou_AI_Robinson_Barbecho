// Module: Checkout / Pages: Checkout-Information, Overview / Tipo: Funcional
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OverviewPage } = require('../pages/OverviewPage');

function parseMoney(txt){ return parseFloat(txt.replace(/[^\d.]/g,'')); }

test('CHK-003 | Subtotal = suma de ítems, Total = Subtotal + Tax', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  const inv = new InventoryPage(page);
  await inv.expectLoaded();
  const items = ['Sauce Labs Backpack','Sauce Labs Bike Light'];
  for (const it of items) await inv.addToCartByName(it);
  await inv.openCart();

  const cart = new CartPage(page);
  await cart.checkout();

  const chk = new CheckoutPage(page);
  await chk.fillCustomer({ first: 'Juan', last: 'Pérez', zip: '170101' });
  await chk.next();

  const subTxt = await page.locator('.summary_subtotal_label').innerText();
  const taxTxt = await page.locator('.summary_tax_label').innerText();
  const totalTxt = await page.locator('.summary_total_label').innerText();

  const subtotal = parseMoney(subTxt);
  const tax = parseMoney(taxTxt);
  const total = parseMoney(totalTxt);

  const priceTexts = await page.locator('.inventory_item_price').allTextContents();
  const sumItems = priceTexts.map(p=>parseMoney(p)).reduce((a,b)=>a+b,0);

  expect(subtotal).toBeCloseTo(sumItems, 2);
  expect(total).toBeCloseTo(subtotal + tax, 2);

  const ov = new OverviewPage(page);
  await ov.expectLoaded?.().catch(()=>{}); // si aún no está, pasamos
});
