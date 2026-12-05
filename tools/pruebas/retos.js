const { chromium } = require('playwright');
const base = 'http://localhost:3100/aprende/leccion/';
const setRange = async (page, label, value) => {
  const input = page.locator('.ap-slider', { hasText: label }).locator('input');
  await input.evaluate((el, v) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); }, String(value));
};
const seg = (page, text) => page.locator('.ap-segment button', { hasText: new RegExp(`^${text}$`) }).click();
const btn = (page, text) => page.locator('.ap-sim button', { hasText: text }).first().click();
const swatch = (page, name) => page.locator('.ap-swatches button', { hasText: name }).click();
const plans = {
  'resistencias': [
    async p => { await seg(p,'1'); await swatch(p,'Rojo'); await seg(p,'2'); await swatch(p,'Rojo'); await seg(p,'3'); await swatch(p,'Marrón'); },
    async p => { await seg(p,'1'); await swatch(p,'Marrón'); await seg(p,'2'); await swatch(p,'Negro'); await seg(p,'3'); await swatch(p,'Naranja'); },
    async p => { await seg(p,'1'); await swatch(p,'Amarillo'); await seg(p,'2'); await swatch(p,'Violeta'); await seg(p,'3'); await swatch(p,'Rojo'); await seg(p,'4'); await swatch(p,'Marrón'); },
  ],
  'condensadores': [
    async p => { await seg(p,'Cargar'); await p.waitForTimeout(4500); },
    async p => { await seg(p,'Descargar'); await p.waitForTimeout(4500); },
    async p => { await setRange(p,'Resistencia',0); await setRange(p,'Condensador',2); },
  ],
  'diodos-y-leds': [
    async p => { await btn(p,'Darle la vuelta'); },
    async p => { await btn(p,'Ponerlo al derecho'); await seg(p,'Rojo'); },
    async p => { await seg(p,'Azul'); },
  ],
  'transistores': [
    async p => setRange(p,'Señal de control',5),
    async p => setRange(p,'Señal de control',1.7),
    async p => setRange(p,'Señal de control',0.5),
  ],
  'senales-digitales': [
    async p => setRange(p,'Voltaje del cable',4),
    async p => setRange(p,'Voltaje del cable',2.2),
    async p => { await p.locator('.ap-bit-row button').nth(1).click(); await p.locator('.ap-bit-row button').nth(3).click(); },
    async p => { for (const i of [0,1,2,3]) await p.locator('.ap-bit-row button').nth(i).click(); },
  ],
  'compuertas-logicas': [
    async p => { await btn(p,'A = 0'); await btn(p,'B = 0'); },
    async p => { await seg(p,'O'); await btn(p,'B = 1'); },
    async p => { await seg(p,'NO'); await btn(p,'A = 1'); },
    async p => { await seg(p,'XOR'); await btn(p,'A = 0'); await btn(p,'B = 0'); },
  ],
  'el-microcontrolador': [
    async p => setRange(p,'Temperatura',32),
    async p => setRange(p,'Límite',34),
    async p => { await setRange(p,'Límite',35); await setRange(p,'Temperatura',38); },
  ],
  'conoce-el-arduino': [
    async p => p.locator('.ap-uno-list button', { hasText: 'USB' }).click(),
    async p => p.locator('.ap-uno-zone[aria-label^="Microcontrolador"]').click(),
    async p => p.locator('.ap-uno-zone[aria-label^="Entradas"]').click(),
    async p => p.locator('.ap-uno-zone[aria-label^="LED"]').click(),
  ],
  'parpadea-un-led': [
    async p => { await setRange(p,'Encendido',200); await setRange(p,'Apagado',100); },
    async p => setRange(p,'Apagado',1500),
    async p => { await setRange(p,'Encendido',500); await setRange(p,'Apagado',500); },
  ],
  'pulsa-un-boton': [
    async p => { const b = p.locator('.ap-press'); const box = await b.boundingBox(); await p.mouse.move(box.x+20, box.y+20); await p.mouse.down(); await p.waitForTimeout(150); await p.mouse.up(); },
    async p => { await seg(p,'Invertido'); const box = await p.locator('.ap-press').boundingBox(); await p.mouse.move(box.x+20, box.y+20); await p.mouse.down(); await p.waitForTimeout(150); await p.mouse.up(); },
    async p => { await seg(p,'Interruptor'); const box = await p.locator('.ap-press').boundingBox(); await p.mouse.move(box.x+20, box.y+20); await p.mouse.down(); await p.waitForTimeout(150); await p.mouse.up(); },
  ],
  'lee-un-sensor': [
    async p => setRange(p,'Gira la perilla',50),
    async p => setRange(p,'Gira la perilla',100),
    async p => seg(p,'Alarma'),
  ],
  'regula-con-pwm': [
    async p => setRange(p,'Tiempo encendido',50),
    async p => setRange(p,'Tiempo encendido',10),
    async p => { await seg(p,'Motor'); await setRange(p,'Tiempo encendido',100); },
  ],
  'proyecto-semaforo': [
    async p => { await setRange(p,'Verde',2000); await setRange(p,'Rojo',2000); await p.waitForTimeout(6500); },
    async p => { await p.waitForSelector('.ap-press:not([disabled])', { timeout: 8000 }); await p.locator('.ap-press').click(); },
    async p => setRange(p,'Rojo',3000),
  ],
};
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type()==='error' && errors.push(m.text()));
  let fail = 0;
  for (const [slug, steps] of Object.entries(plans)) {
    await page.goto(base + slug, { waitUntil: 'networkidle' });
    const out = [];
    for (const [i, step] of steps.entries()) {
      const pre = await page.locator('.ap-try-solved').count();
      await step(page);
      await page.waitForTimeout(250);
      const ok = await page.locator('.ap-try-solved').count();
      out.push(`${i+1}:${pre ? 'YA-RESUELTO' : ok ? 'ok' : 'FALLA'}`);
      if (!ok || pre) fail++;
      if (ok) await page.locator('.ap-try-solved button').click();
    }
    const done = await page.getByText('¡Retos completados!').count();
    // quiz
    await page.locator('.ap-tabs button, [role=tab]', { hasText: 'Comprueba' }).first().click().catch(()=>{});
    console.log(slug, out.join(' '), done ? 'COMPLETO' : 'incompleto');
    if (process.argv[2]) await page.screenshot({ path: `${process.argv[2]}/r-${slug}.png` });
  }
  console.log('fallas', fail, 'errores', errors.slice(0,5));
  await browser.close();
})();
