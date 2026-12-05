const { chromium } = require('playwright');
const names = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => r.status() >= 400 && errors.push(r.status()+' '+r.url()));
  let i = 0;
  for (const name of names) {
    await page.goto('http://localhost:3100/aprende/placa', { waitUntil: 'networkidle' });
   try {
    await page.locator('button[aria-label="Piezas"]').first().click();
    await page.waitForTimeout(500);
    await page.locator('.ap-library button', { hasText: name }).first().click();
    try { await page.waitForSelector('.ap-viewer-hint', { timeout: 25000 }); await page.waitForTimeout(1500); } catch { console.log('SIN VISOR', name); }
    await page.screenshot({ path: `${__dirname}/view-${i++}.png` });
   } catch (e) { console.log('FALLO', name, String(e).slice(0,160)); }
  }
  console.log('errores', errors.slice(0, 6));
  await browser.close();
})();
