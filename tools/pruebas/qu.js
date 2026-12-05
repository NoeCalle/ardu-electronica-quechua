const { chromium } = require('playwright');
const S = __dirname;
const slugs = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const errs = []; const missing = new Set();
  for (const [tag, vp] of [['d', { width: 1366, height: 768 }], ['m', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: tag === 'm', deviceScaleFactor: 1 });
    await ctx.addInitScript(() => localStorage.setItem('ap-lang', 'qu'));
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(tag + ' ' + e.message));
    p.on('console', m => m.type() === 'error' && errs.push(tag + ' ' + m.text().slice(0, 200)));
    for (const slug of slugs) {
      await p.goto('http://localhost:3100/aprende/leccion/' + slug, { waitUntil: 'networkidle' });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${S}/q-${tag}-${slug}.png`, fullPage: tag === 'm' });
      // abrir cada pestaña
      for (const tab of await p.locator('[role=tab]').all()) { try { await tab.click({ timeout: 2000 }); await p.waitForTimeout(150); } catch {} }
      // mover todos los controles del simulador
      for (const r of await p.locator('input[type=range]').all()) { try { await r.fill(await r.getAttribute('max')); await r.fill(await r.getAttribute('min')); } catch {} }
      for (const btn of await p.locator('.ap-sim button').all()) { try { await btn.click({ timeout: 800 }); } catch {} }
      await p.waitForTimeout(300);
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (ov > 0) console.log(tag, slug, 'OVERFLOW', ov);
      for (const m of await p.evaluate(() => [...(window.__apMissing || [])])) missing.add(m);
    }
    await ctx.close();
  }
  console.log('MISSING', missing.size); for (const m of missing) console.log('  ·', JSON.stringify(m));
  console.log('errors', errs);
  await b.close();
})();
