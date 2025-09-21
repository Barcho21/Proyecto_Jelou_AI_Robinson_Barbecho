// No funcionales básicos: performance y mensajes seguros
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('NF-LOAD-001 | Tiempos de carga razonables en login', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  const timings = await page.evaluate(() => {
    const t = performance.timing;
    return {
      dcl: t.domContentLoadedEventEnd - t.navigationStart,
      load: t.loadEventEnd - t.navigationStart
    };
  });
  expect(timings.dcl).toBeLessThan(3000);
  expect(timings.load).toBeLessThan(4000);
});

test('NF-SEC-001 | Mensajes de error sin información sensible', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('fake_user', 'bad_pass');
  const text = await login.err.innerText();
  expect(text).not.toMatch(/Exception|trace|<|>/i);
});
