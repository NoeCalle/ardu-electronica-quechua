// Revisa textos sin traducir en las páginas de cuenta, en quechua, con sesión de alumno y de docente.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const mod = require(path.join(__dirname, 'cuentas-mock.js'));
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('http://sb.test/**', mod.handle);
  const p = await ctx.newPage(); const missing = new Set(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const grab = async () => { for (const m of await p.evaluate(() => [...(window.__apMissing || [])])) missing.add(m); };
  await p.goto('http://localhost:3100/aprende'); await p.evaluate(() => localStorage.setItem('ap-lang', 'qu'));
  for (const u of ['/aprende', '/aprende/cuenta', '/aprende/cuenta/recuperar', '/aprende/cuenta/nueva-clave', '/aprende/docente']) { await p.goto('http://localhost:3100' + u); await p.waitForTimeout(800); await grab(); }
  await p.goto('http://localhost:3100/aprende/cuenta');
  await p.locator('input[type=email]').fill('profe@test.pe'); await p.locator('input[type=password]').fill('clave1234');
  await p.locator('form button[type=submit]').click(); await p.waitForTimeout(1500); await grab();
  await p.screenshot({ path: path.join(__dirname, 'cuentas-qu.png'), fullPage: true });
  await p.goto('http://localhost:3100/aprende/docente'); await p.waitForTimeout(1500); await grab();
  await p.goto('http://localhost:3100/aprende/leccion/resistencias'); await p.waitForTimeout(1000); await grab();
  console.log('MISSING', missing.size, [...missing]); console.log('errors', errs);
  await b.close();
})();
