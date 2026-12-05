const { chromium } = require('playwright');
const slugs = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const lang of ['es', 'qu']) for (const [tag, vp] of [['d', { width: 1366, height: 768 }], ['m', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
    await ctx.addInitScript(l => localStorage.setItem('ap-lang', l), lang);
    const p = await ctx.newPage();
    for (const slug of slugs) {
      await p.goto('http://localhost:3100/aprende/leccion/' + slug, { waitUntil: 'networkidle' });
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const st = document.querySelector('.ap-stage'); const sim = document.querySelector('.ap-sim');
        if (!st || !sim) return null;
        const sr = sim.getBoundingClientRect(); const out = [];
        for (const el of sim.querySelectorAll('*')) {
          const e = el.getBoundingClientRect(); if (!e.width) continue;
          if (e.right > sr.right + 1 || e.left < sr.left - 1) {
            // ignore if an ancestor clips/scrolls horizontally
            let a = el.parentElement, clipped = false;
            while (a && a !== sim) { const o = getComputedStyle(a).overflowX; if (o !== 'visible') { clipped = true; break; } a = a.parentElement; }
            if (!clipped) out.push((el.className?.baseVal ?? el.className ?? el.tagName) + ':' + (el.textContent || '').slice(0, 24) + ' +' + Math.round(e.right - sr.right));
          }
        }
        return { stageH: st.clientHeight, stageScroll: st.scrollHeight, simH: Math.round(sr.height), ovY: getComputedStyle(st).overflowY, out: out.slice(0, 4) };
      });
      if (!r) { console.log(lang, tag, slug, 'NO SIM'); continue; }
      const bad = r.stageScroll > r.stageH + 2 || r.out.length;
      if (bad) console.log(lang, tag, slug, JSON.stringify(r));
    }
    await ctx.close();
  }
  console.log('done'); await b.close();
})();
