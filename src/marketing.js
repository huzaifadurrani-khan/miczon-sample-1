import { $, $$, calm, start } from './shared.js';
import './string.js';

start();

// A year passes over the chart: both lines are drawn from left to right, each with its kite in front.
const box = $('.cw'), cover = $('.cover', box), END = 1300, STOP = 760;
const rides = $$('[data-ride]', box).map((kite) => {
  const path = $(`#${kite.dataset.ride}`), n = 160, long = path.getTotalLength(), p = Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength(long * i / n));
  return { kite, rest: kite.getAttribute('transform'), at: (x) => { const i = Math.max(1, p.findIndex((q) => q.x >= x)), a = p[i - 1], b = p[i]; return p.at(-1).x <= x ? p.at(-1) : { x, y: a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x || 1) }; } };
});
const notes = $$('[data-at]', box);
function show(x) {
  cover.setAttribute('width', x + 40);
  for (const { kite, at } of rides) { const p = at(x); kite.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y - 4).toFixed(1)}) rotate(40)`); }
  notes.forEach((e) => e.classList.toggle('later', x < +e.dataset.at));
}
const finish = () => { cover.setAttribute('width', 1420); rides.forEach((r) => r.kite.setAttribute('transform', r.rest)); notes.forEach((e) => e.classList.remove('later')); };
if (!calm.matches && !box.classList.contains('seen')) show(0);
box.addEventListener('seen', () => {
  if (calm.matches) { finish(); return; }
  let from = 0;
  // time slows a little when the money stops, so the drop can be read
  const go = (now) => { from ||= now; const t = (now - from) / 1000, x = t < 1.9 ? STOP * t / 1.9 : STOP + (END - STOP) * (t - 1.9) / 2.1; if (x >= END || calm.matches) { finish(); return; } show(x); requestAnimationFrame(go); };
  requestAnimationFrame(go);
});
calm.addEventListener('change', () => calm.matches && finish());
