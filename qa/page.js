async page => {
  const U = 'URL', bad = []; let n = 0; const ok = (c, t) => { n++; if (!c) bad.push(t); };
  page.on('pageerror', e => bad.push('ERR ' + e)); page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  const wait = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a);
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto(U); await wait(2200);
  const px = () => ev(() => { const c = document.querySelector('.kitebox canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = 0; for (let i = 3; i < d.length; i += 97) s = (s * 31 + d[i]) % 1e9; return s; });
  const a = await px(); await wait(300); const b = await px(); ok(await ev(() => document.querySelector('.kitebox').classList.contains('live')), 'kite not live'); ok(a !== b && a > 0, 'kite still');
  ok(await ev(() => { const c = document.querySelector('.kitebox canvas'), x = Math.round(c.width * .93), d = c.getContext('2d').getImageData(x, 0, 4, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) k += d[i] > 200; return k > 20 && k / 4 < c.height * .25; }), 'kite is cut off');
  const off = () => ev(() => [...document.querySelectorAll('#string path')].reduce((t, p) => t + parseFloat(p.style.strokeDashoffset), 0));
  const o1 = await off(); await ev(() => scrollTo({ top: 3000, behavior: 'instant' })); await wait(700); const o2 = await off(); ok(o2 < o1 - 1000, 'string does not follow'); await ev(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })); await wait(900); ok(await off() < 2, 'string unfinished at the end');
  // things play once when reached
  for (const q of ['.days', '.phone', '.look']) { await ev(s => document.querySelector(s).scrollIntoView({ block: 'center', behavior: 'instant' }), q); await wait(300); ok(await ev(s => document.querySelector(s).classList.contains('seen'), q), q + ' not played'); }
  await wait(2600); ok(await ev(() => document.querySelector('.typed').textContent === 'kites that actually fly' && document.querySelector('.look').classList.contains('found-it')), 'search not typed');
  // game: hold climbs, letting go lands, keyboard works too
  await page.locator('.fly').scrollIntoViewIfNeeded(); await wait(300);
  const y = () => ev(() => +document.querySelector('.kite1').getAttribute('transform').match(/translate\([-\d.]+ ([-\d.]+)/)[1]);
  await page.locator('.fly').hover(); await page.mouse.down(); await wait(900); const up = await y(); ok(up < 300, 'does not climb ' + up); ok(await ev(() => +document.querySelector('.ft-now').textContent > 5), 'no feet');
  await page.mouse.up(); await wait(600); ok(await y() > up + 30, 'does not sink'); await page.waitForFunction(() => !document.querySelector('.games').classList.contains('playing'), null, { timeout: 8000 }); ok(/landed after \d+ feet/.test(await page.locator('.games [role=status]').textContent()), 'no result');
  await page.locator('.fly').focus(); await page.keyboard.down(' '); await wait(400); ok(await ev(() => document.querySelector('.games').classList.contains('playing')), 'space does not start'); await page.keyboard.up(' ');
  // home form
  await page.locator('form .btn').click(); ok(await page.locator('[aria-invalid]').count() === 2, 'empty form accepted');
  await page.fill('[name=idea]', 'Boats'); await page.fill('[name=email]', 'sam@'); await page.locator('form .btn').click(); ok(await page.locator('[aria-invalid]').count() === 1, 'bad email accepted');
  await page.fill('[name=email]', 'sam@example.com'); await page.locator('form .btn').click(); await page.locator('.done').waitFor(); ok(/nothing was sent/.test(await page.locator('.done').textContent()), 'not honest'); await page.locator('.done button').click(); ok(await page.locator('form').isVisible() && await page.inputValue('[name=idea]') === '', 'form not reset');
  // page change
  await ev(() => scrollTo({ top: 0, behavior: 'instant' })); await page.locator('.top nav >> text=Services').click(); await page.waitForURL('**/services/'); await wait(900); ok(await ev(() => !document.documentElement.classList.contains('arriving') && getComputedStyle(document.querySelector('.passer')).visibility === 'hidden'), 'kite cloth stays'); ok(!page.url().includes('.html'), '.html');
  await page.goBack(); await wait(500); ok(await ev(() => getComputedStyle(document.querySelector('.passer')).visibility === 'hidden'), 'cloth after going back');
  await page.goto(U + 'services/'); await page.locator('.top nav >> text=How it goes').click(); await page.waitForURL('**/#how'); await wait(1200); ok(await ev(() => Math.abs(document.querySelector('#how').getBoundingClientRect().top) < 120), 'how not reached');
  await page.goto(U + 'contact/'); for (const [k, v] of [['idea', 'An app'], ['name', 'Sam'], ['email', 'sam@example.com']]) await page.fill(`[name=${k}]`, v); await page.locator('form .btn').click(); await page.locator('.done').waitFor({ timeout: 5000 }); ok(await ev(() => document.activeElement.className === 'done'), 'focus lost');
  ok(await ev(() => [...document.querySelectorAll('.sk em')].every(e => e.textContent)), 'no times');
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto(U); await page.click('.menu-open'); ok(await page.locator('.menu').isVisible(), 'menu'); await page.keyboard.press('Escape'); ok(!await page.locator('.menu').isVisible(), 'escape'); await page.click('.menu-open'); await page.locator('.menu nav >> text=Tell us').click(); await page.waitForURL('**/contact/');
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto(U); await wait(400); ok(await ev(() => !document.querySelector('.kitebox').classList.contains('live') && getComputedStyle(document.querySelector('.d3 .fin')).clipPath === 'none'), 'calm mode moves'); ok(await off() === 0, 'calm string hidden');
  return `${n - bad.length}/${n} passed ${bad.join(' | ')}`;
}
