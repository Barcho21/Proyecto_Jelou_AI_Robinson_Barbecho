// Module: Auth / Page: Login / Tipo: Funcional + Diseño
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { testUsers } = require('./helpers/users');

test.describe('Login - Funcional', () => {
  test('LGN-001 | Login válido redirige a Products (standard_user)', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    const inventory = new InventoryPage(page);
    await inventory.expectLoaded();
  });

  test('LGN-002 | Usuario bloqueado muestra error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('locked_out_user', 'secret_sauce');
    await login.expectErrorContains('locked out');
  });

  test('LGN-003 | Credenciales inválidas', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('fake_user', 'wrong_pass');
    await login.expectErrorContains('Username and password do not match');
  });
});

test.describe('Login - Diseño/UX', () => {
  test('LGN-UI-001 | Elementos visibles y foco por teclado', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(login.user).toBeVisible();
    await expect(login.pass).toBeVisible();
    await expect(login.btn).toBeEnabled();
    await page.keyboard.press('Tab');
    await expect(login.user).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(login.pass).toBeFocused();
  });

  test('LGN-RESP-001 | Responsive 375x667 (móvil)', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 375, height: 667 } });
    const page = await context.newPage();
    const login = new (require('../pages/LoginPage').LoginPage)(page);
    await login.goto();
    await expect(login.user).toBeVisible();
    await expect(login.btn).toBeVisible();
    await context.close();
  });
});

test.describe('Login - Parametrizado por usuario (sanity)', () => {
  for (const u of testUsers) {
    test(`LGN-PARAM-001 | Intento de login — ${u.name}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();
      await login.login(u.user, u.pass);
      if (u.user === 'locked_out_user') {
        await login.expectErrorContains('locked out');
      } else {
        const inventory = new (require('../pages/InventoryPage').InventoryPage)(page);
        // algunos perfiles "problem/error/visual" aún deberían llegar a Products
        await inventory.expectLoaded();
      }
    });
  }
});
