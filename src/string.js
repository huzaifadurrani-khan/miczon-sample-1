// The kite string: one line down the whole page. It passes through every .pin and is drawn as you scroll.
import { $, $$, calm, onScroll } from './shared.js';

const svg = $('#string');
let parts = [], height = 0, born = 0;

/** A smooth path through the points. Near the edge of the page it runs straight up and down, so it never leaves it. */
export function curve(points, width) {
  const lines = []; let d = '';
  const pull = (p) => (p.x < 40 || p.x > width - 45 ? 0 : .17);
  points.forEach((b, i) => {
    const c = points[i + 1];
    if (!d) d = `M${b.x} ${b.y}`;
    if (!c || b.cut) { if (d.includes('C')) lines.push(d); d = ''; return; }
    const a = points[i - 1] || b, e = points[i + 2] || c;
    d += `C${b.x + (c.x - a.x) * pull(b)} ${b.y + (c.y - a.y) * .17} ${c.x - (e.x - b.x) * pull(c)} ${c.y - (e.y - b.y) * .17} ${c.x} ${c.y}`;
  });
  return lines;
}

function measure() {
  const width = document.documentElement.clientWidth, top = scrollY; height = document.body.scrollHeight;
  const points = $$('.pin').filter((e) => getComputedStyle(e).display !== 'none').map((e) => { const r = e.getBoundingClientRect(); return { x: +r.left.toFixed(1), y: +(r.top + top).toFixed(1), cut: e.classList.contains('u') }; });
  const stops = $$('main > section').flatMap((s) => { const r = s.getBoundingClientRect(), c = getComputedStyle(s).getPropertyValue('--s').trim() || '#14212e'; return [[r.top + top, c], [r.bottom + top - 1, c]]; });
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.innerHTML = `<defs><linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="${height}">${stops.map(([y, c]) => `<stop offset="${(y / height).toFixed(5)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>${curve(points, width).map((d) => `<path d="${d}"/>`).join('')}`;
  parts = $$('path', svg).map((path) => {
    const len = path.getTotalLength(), n = Math.max(2, Math.ceil(len / 14)), low = []; let max = 0;
    for (let i = 0; i <= n; i++) { max = Math.max(max, path.getPointAtLength(len * i / n).y); low.push(max); }
    path.style.strokeDasharray = `${len} ${len + 9}`;
    return { path, len, low, was: -1 };
  });
}
function draw(at) {
  if (!born) { born = performance.now(); grow(); }
  const age = Math.min(1, (performance.now() - born) / 1500), first = 1 - (1 - age) ** 3;
  const end = Math.min(1, at / Math.max(1, height - innerHeight)), reach = at + innerHeight * (.72 + .28 * Math.max(0, 1 - at / 400) + .3 * end) * first;
  for (const p of parts) {
    let i = p.low.findIndex((y) => y > reach), n = p.low.length - 1;
    const f = i < 0 ? n : i === 0 ? 0 : i - 1 + (reach - p.low[i - 1]) / (p.low[i] - p.low[i - 1] || 1), off = +(p.len * (1 - f / n)).toFixed(1);
    if (off !== p.was) { p.was = off; p.path.style.strokeDashoffset = off; p.path.style.visibility = off >= p.len - .5 ? 'hidden' : ''; }
  }
}
// on the first screen the string comes down by itself
function grow() { if (calm.matches) return; draw(scrollY); if (performance.now() - born < 1600) requestAnimationFrame(grow); }
const still = () => parts.forEach((p) => { p.was = -1; p.path.style.strokeDashoffset = 0; p.path.style.visibility = ''; });
onScroll({ measure, draw, still });
