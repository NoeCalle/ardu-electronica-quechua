const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const range = async (i, v) => p.locator('.ap-sim input[type=range]').nth(i).evaluate((el, v) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); }, String(v));
  const run = async (slug, act, wait = 600) => {
    await p.goto('http://localhost:3100/aprende/leccion/' + slug, { waitUntil: 'networkidle' });
    const a = await p.locator('.ap-try-solved').count(); await act(); await p.waitForTimeout(wait); const z = await p.locator('.ap-try-solved').count();
    console.log(slug, a === 0 && z === 1 ? 'RETO 1 OK' : `FALLA (${a} -> ${z})`);
  };
  const btn = name => p.locator('.ap-sim button', { hasText: name }).first().click();
  await run('reles-y-bombas', () => btn('Encender'));
  await run('sonidos-y-pantallas', () => btn(/^La$/));
  await run('temperatura-y-humedad', () => btn('Helada'), 2600);
  await run('motores-y-servos', () => range(0, 90), 3000);
  await run('divisor-de-voltaje', () => range(0, 10));
  await run('luz-y-distancia', () => range(0, 60));
  await run('energia-solar', async () => {}, 14000);
  await run('guardar-datos', async () => {}, 18000);
  await run('el-multimetro', async () => { const seg = p.locator('.ap-sim .ap-segment'); await seg.nth(1).locator('button', { hasText: /^A$/ }).click(); await seg.nth(2).locator('button', { hasText: /^E$/ }).click(); });
  await run('humedad-del-suelo', async () => { await btn('Día de sol'); await btn('Día de sol'); await btn('Guardar SECO'); });
  await run('proyecto-fitotoldo', async () => { await range(1, 6); await btn('Reiniciar'); }, 5500);
  await run('la-protoboard', async () => { const box = await p.locator('.ap-sim svg').first().boundingBox(); for (const fy of [0.06,0.1,0.14,0.9,0.94]) { await p.mouse.click(box.x + box.width*0.5, box.y + box.height*fy); } });
  console.log('errors', errs); await b.close();
})();
