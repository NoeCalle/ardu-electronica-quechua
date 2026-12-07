const { chromium } = require('playwright');
const S = __dirname;
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [tag, vp] of [['d', { width: 1366, height: 768 }], ['m', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: tag === 'm', deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(tag + ' ' + e.message));
    p.on('console', m => m.type() === 'error' && errs.push(tag + ' ' + m.text()));
    for (const slug of ['conoce-la-placa-madre', 'lee-un-sensor', 'parpadea-un-led', 'pulsa-un-boton', 'reles-y-bombas', 'regula-con-pwm', 'proyecto-semaforo', 'temperatura-y-humedad', 'luz-y-distancia', 'motores-y-servos', 'sonidos-y-pantallas', 'proyecto-dado-electronico', 'proyecto-juego-de-reflejos', 'proyecto-vigia-del-reservorio', 'proyecto-puerta-del-gallinero', 'proyecto-alarma-de-helada', 'proyecto-luz-de-noche', 'proyecto-maceta-que-avisa', 'humedad-del-suelo', 'proyecto-riego-automatico', 'proyecto-bebedero-automatico', 'proyecto-incubadora', 'proyecto-fitotoldo', 'proyecto-contador-de-alpacas', 'proyecto-estacion-del-clima', 'proyecto-piano-de-papas', 'proyecto-pila-de-papas', 'divisor-de-voltaje', 'proyecto-lampara-solar', 'guardar-datos']) {
      await p.goto('http://localhost:3100/aprende/leccion/' + slug, { waitUntil: 'networkidle' });
      if (slug === 'conoce-la-placa-madre') await p.screenshot({ path: `${S}/a-${tag}-lesson.png` });
      const t = p.locator('.ap-build-toggle').first();
      if (!(await t.isVisible())) { console.log(tag, slug, 'toggle NOT visible'); continue; }
      await t.click();
      await p.waitForSelector('.ap-build-board');
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${S}/a-${tag}-${slug}-0.png` });
      const n = await p.locator('.ap-build-tray button').count();
      // wrong slot via tap
      if (n > 1) {
        await p.locator('.ap-build-tray button').first().click();
        // find wrong slot: try slots until warn
        await p.locator('.ap-build-slot').last().click({ force: true });
        console.log(tag, slug, 'status after try:', await p.locator('.ap-sim-status').innerText());
        await p.waitForTimeout(800);
      }
      // place all by brute force: for each piece, drag to each slot until count drops (first piece: drag; rest: tap)
      let guard = 0;
      while ((await p.locator('.ap-build-tray button').count()) > 0 && guard++ < 200) {
        const before = await p.locator('.ap-build-tray button').count();
        const slots = await p.locator('.ap-build-slot').count();
        for (let i = 0; i < slots; i++) {
          const piece = p.locator('.ap-build-tray button').first();
          if (tag === 'd' && guard % 2) {
            const a = await piece.boundingBox(); const s = await p.locator('.ap-build-slot').nth(i).boundingBox();
            await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down();
            await p.mouse.move(s.x + s.width / 2, s.y + s.height / 2, { steps: 6 });
            if (guard === 1 && i === 0) await p.screenshot({ path: `${S}/a-${tag}-${slug}-drag.png` });
            await p.mouse.up();
          } else {
            if ((await piece.getAttribute('aria-pressed')) !== 'true') await piece.click();
            await p.locator('.ap-build-slot').nth(i).click({ force: true });
          }
          if ((await p.locator('.ap-build-tray button').count()) < before) break;
        }
        if (before === Math.ceil(n / 2)) await p.screenshot({ path: `${S}/a-${tag}-${slug}-mid.png` });
      }
      await p.waitForTimeout(300);
      console.log(tag, slug, 'pieces', n, 'done:', await p.locator('.ap-build-done').count(), 'overflowX:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
      await p.screenshot({ path: `${S}/a-${tag}-${slug}-done.png` });
      await p.locator('.ap-build-done .ap-button').first().click();
      await p.waitForTimeout(300);
      console.log(tag, slug, 'after done, build board present:', await p.locator('.ap-build-board').count());
    }
    await p.goto('http://localhost:3100/aprende', { waitUntil: 'networkidle' });
    await p.screenshot({ path: `${S}/a-${tag}-home.png`, fullPage: tag==='d' });
    await ctx.close();
  }
  console.log('errors', errs);
  await b.close();
})();
