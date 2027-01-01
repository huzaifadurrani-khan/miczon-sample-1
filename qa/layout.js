async page => {
  const bad = []; let n = 0; await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const p of ['PART']) for (const [w, h] of [[320, 568], [360, 740], [390, 844], [430, 932], [600, 900], [768, 1024], [844, 390], [999, 700], [1000, 700], [1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1440]]) {
    await page.setViewportSize({ width: w, height: h }); await page.goto('URL' + p); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150);
    const r = await page.evaluate(() => {
      const out = [], W = innerWidth; if (document.documentElement.scrollWidth > W) out.push('scrolls sideways ' + document.documentElement.scrollWidth);
      const inside = e => e.closest('[role=img],[aria-hidden],.days,.soc ol,.passer,dialog,.skip,.sr'), T = [...document.querySelectorAll('h1,h2,h3,p,li,a,button,label,small,figcaption,b,em')].filter(e => !inside(e) && e.offsetParent && e.checkVisibility() && e.textContent.trim() && !e.querySelector('h1,h2,h3,p,li,a,button,label,small,b,em'));
      const box = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }, B = T.map(e => [e, box(e)]);
      for (const [e, b] of B) { if (b.left < -1 || b.right > W + 1) out.push('outside: ' + e.textContent.slice(0, 24)); if (parseFloat(getComputedStyle(e).fontSize) < 13) out.push('small: ' + e.textContent.slice(0, 20)); }
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const [e, a] = B[i], [f, b] = B[j]; if (e.contains(f) || f.contains(e)) continue; const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 3 && y > Math.max(5, .2 * Math.max(parseFloat(getComputedStyle(e).fontSize), parseFloat(getComputedStyle(f).fontSize)))) out.push(`overlap: ${e.textContent.slice(0, 18)} / ${f.textContent.slice(0, 18)}`); }
      for (const e of document.querySelectorAll('h1,h2')) { const c = getComputedStyle(e); if (parseFloat(c.lineHeight) < parseFloat(c.fontSize) * .98) out.push('tight lines: ' + e.textContent.slice(0, 20)); }
      if (W < 1000) for (const e of document.querySelectorAll('button,.btn,.chips label,summary,.alt a,.ios a')) { const b = e.getBoundingClientRect(); if (b.height && b.height < 44) out.push('small target: ' + e.textContent.slice(0, 20)); }
      return [...new Set(out)];
    }); n++; if (r.length) bad.push(`${p || 'home'} ${w}: ${r.slice(0, 5).join('; ')}`);
  }
  return `${n - bad.length}/${n} sizes passed ${bad.join(' | ')}`;
}
