const { chromium } = require('playwright');
const S = __dirname;
(async () => {
  const b = await chromium.launch(); const errs = []; const missing = new Set();
  for (const lang of ['es', 'qu']) for (const [tag, vp] of [['d', { width: 1366, height: 768 }], ['m', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
    await ctx.addInitScript((l) => localStorage.setItem('ap-lang', l), lang);
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
    await p.goto('http://localhost:3100/aprende', { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    for (const d of await p.locator('details').all()) await d.evaluate(e => e.open = true); await p.waitForTimeout(200); for (const m of await p.evaluate(() => [...(window.__apMissing || [])])) missing.add(m); for (const d of await p.locator('details').all()) await d.evaluate(e => e.open = false);
    for (const m of await p.evaluate(() => [...(window.__apMissing || [])])) missing.add(m);
    await p.screenshot({ path: `${S}/h-${lang}-${tag}.png`, fullPage: true });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(lang, tag, 'overflow', ov, 'height', await p.evaluate(() => document.documentElement.scrollHeight));
    for (const f of await p.locator('.ap-filter button').all()) { await f.click(); }
    console.log(' projects after last filter:', await p.locator('.ap-project').count());
    // lecciones: hoja con niveles + pieza
    await p.goto('http://localhost:3100/aprende/placa?pieza=cmos', { waitUntil: 'networkidle' });
    await p.goto('http://localhost:3100/aprende/leccion/temperatura-y-humedad', { waitUntil: 'networkidle' });
    await p.screenshot({ path: `${S}/h-${lang}-${tag}-soon.png` });
    for (const m of await p.evaluate(() => [...(window.__apMissing || [])])) missing.add(m);
    await ctx.close();
  }
  console.log('MISSING', missing.size); for (const m of missing) console.log(JSON.stringify(m) + ',');
  console.log('errors', errs); await b.close();
})();
