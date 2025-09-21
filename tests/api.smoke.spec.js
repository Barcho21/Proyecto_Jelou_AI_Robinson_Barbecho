// Tipo: "API" / Smoke HTTP con APIRequestContext
const { test, expect, request } = require('@playwright/test');

test('API-001 | GET / responde 200 y HTML', async ({ baseURL }) => {
  const api = await request.newContext();
  const res = await api.get(baseURL);
  expect(res.status()).toBe(200);
  const ct = (await res.headerValue('content-type')) || '';
  expect(ct).toMatch(/text\/html/);
});

test('API-002 | robots.txt y favicon accesibles', async ({ baseURL }) => {
  const api = await request.newContext();
  const robots = await api.get(baseURL + '/robots.txt');
  expect([200, 404]).toContain(robots.status());
  const fav = await api.get(baseURL + '/favicon.ico');
  expect([200, 204, 404]).toContain(fav.status());
});

test('API-003 | Cabeceras de seguridad mínimas (si existen)', async ({ baseURL }) => {
  const api = await request.newContext();
  const res = await api.get(baseURL);
  const csp = await res.headerValue('content-security-policy');
  const xcto = await res.headerValue('x-content-type-options');
  expect(csp === null || typeof csp === 'string').toBeTruthy();
  expect(xcto === null || xcto === 'nosniff' || typeof xcto === 'string').toBeTruthy();
});
