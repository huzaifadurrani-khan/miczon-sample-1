export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
const html = document.documentElement;

// ---- a big red kite flies up past the window while the page changes
const passer = $('.passer'), cloth = $('.passer div'), menu = $('.menu');
let flight = null;
const hide = () => { flight?.cancel(); flight = null; passer.style.visibility = ''; };
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(link.href);
  if (menu.open) menu.close();
  if (url.origin !== location.origin || url.pathname === location.pathname && url.hash || calm.matches) return;
  e.preventDefault();
  if (url.pathname === location.pathname) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
  hide(); passer.style.visibility = 'visible';
  const mine = flight = cloth.animate([{ transform: 'translateY(100vh)' }, { transform: 'translateY(-85vh)' }], { duration: 420, easing: 'cubic-bezier(.5,.1,.7,.9)', fill: 'forwards' });
  mine.onfinish = () => { if (flight !== mine) return; try { sessionStorage.flying = '1'; } catch { /* the next page simply appears */ } location.href = url.href; };
});
addEventListener('pageshow', (e) => { if (e.persisted) hide(); });
html.addEventListener('animationend', (e) => { if (e.animationName === 'kite-leaves') html.classList.remove('arriving'); });

$('.menu-open').addEventListener('click', () => menu.showModal());
$('.menu-close').addEventListener('click', () => menu.close());
matchMedia('(min-width: 1000px)').addEventListener('change', () => menu.open && menu.close());

// ---- things that play once, when you first reach them
const eyes = new IntersectionObserver((list) => list.forEach((x) => {
  const e = x.target, enough = Math.min(+e.dataset.seen, innerHeight * .6 / e.offsetHeight);
  if (x.intersectionRatio >= enough) { eyes.unobserve(e); e.classList.add('seen'); e.dispatchEvent(new Event('seen')); }
}), { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
$$('[data-seen]').forEach((e) => eyes.observe(e));

// ---- pictures are fetched and unpacked a little before they scroll in, so the page never stops for them
const ahead = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { ahead.unobserve(x.target); x.target.loading = 'eager'; x.target.decode().catch(() => {}); } }), { rootMargin: '1800px 0px' });
$$('img[loading=lazy]').forEach((e) => ahead.observe(e));

// ---- everything tied to the scroll position
const drifts = $$('[data-drift]');
const jobs = [];
export const onScroll = (job) => jobs.push(job);
export function start() {
  let at = scrollY, running = false, last = 0;
  const draw = () => {
    for (const e of drifts) { const r = e.parentElement.getBoundingClientRect(); if (r.bottom > -100 && r.top < innerHeight + 100) e.style.transform = `translateY(${(((r.top + r.height / 2) / innerHeight - .5) * -e.dataset.drift).toFixed(1)}px) scale(1.07)`; }
    jobs.forEach((j) => j.draw(at));
  };
  const step = (now) => {
    const dt = Math.min(50, now - last), gap = scrollY - at; last = now;
    at = Math.abs(gap) < .4 || Math.abs(gap) > innerHeight * 3 ? scrollY : at + gap * (1 - Math.exp(-dt / 90));
    draw();
    if (at !== scrollY) requestAnimationFrame(step); else running = false;
  };
  const settle = () => { at = scrollY; jobs.forEach((j) => j.measure?.()); if (calm.matches) { drifts.forEach((e) => { e.style.transform = ''; }); jobs.forEach((j) => j.still?.()); } else draw(); };
  document.fonts.ready.then(settle); settle();
  addEventListener('scroll', () => { if (!running && !calm.matches) { running = true; last = performance.now(); requestAnimationFrame(step); } }, { passive: true });
  new ResizeObserver(settle).observe(document.body); calm.addEventListener('change', settle);
}
