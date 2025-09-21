// Suite parametrizada: core sanity por cada usuario soportado
const { test } = require('@playwright/test');
const { testUsers } = require('./helpers/users');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

for (const u of testUsers) {
  test(`USR-SANITY | ${u.name} — comportamiento base de login`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(u.user, u.pass);

    if (u.user === 'locked_out_user') {
      await login.expectErrorContains('locked out');
      return;
    }
    const inv = new InventoryPage(page);
    await inv.expectLoaded();
  });
}
