import { $, $$, calm, start } from './shared.js';
import { LINES, lean, measure, place, spot } from './line.js';
import { BOARD, FIRST, blocker, shape } from './puzzle.js';

start();

// ---- the icons slide up the string into place, then the whole line moves in the wind
const hero = $('.fl'), trains = $$('.tr').map((box) => {
  const line = LINES[box.dataset.line], run = measure(line.curves);
  return { box, line, run, path: $('path', box), still: $('path', box).getAttribute('d'), icons: $$('img:not(.kt)', box).map((e, k) => { const s = run.length * place(line, k), p = spot(run, s); return { e, k, s, x: p.x, y: p.y, rest: e.style.transform }; }) };
});
let born = 0, near = true, running = false;
function wave(now) {
  if (!near || calm.matches || document.hidden) { running = false; return; }
  born ||= now; const t = (now - born) / 1000;
  for (const { box, line, run, path, icons } of trains) {
    if (!box.offsetWidth) continue;
    const scale = box.offsetWidth / line.w, high = line.w / 1440 * 13 + 4, long = line.size * 3.4;
    const at = (s) => { const p = spot(run, s), up = high * Math.min(1, s / run.length * 1.6) * (Math.sin(s / long - t * 1.7) + .35 * Math.sin(s / long * 2.3 - t * 2.9)); return { x: p.x - Math.sin(p.angle) * up, y: p.y + Math.cos(p.angle) * up, angle: p.angle }; };
    const late = (k) => { const q = Math.min(1, Math.max(0, (t - .15 - k * .05) / 1.5)); return (1 - q) ** 4 * run.length * 1.1; };
    for (const { e, k, s, x, y } of icons) { const p = at(s + late(k)); e.style.transform = `translate(${((p.x - x) * scale).toFixed(1)}px,${((p.y - y) * scale).toFixed(1)}px) rotate(${(lean(p.angle, k) + 3 * Math.sin(s / long - t * 1.7 + 1)).toFixed(1)}deg)`; }
    let d = ''; for (let i = 0; i <= 200; i++) { const p = at(run.length * i / 200); d += `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }
    path.setAttribute('d', d);
  }
  requestAnimationFrame(wave);
}
const blow = () => {
  if (calm.matches) { trains.forEach((t) => { t.path.setAttribute('d', t.still); t.icons.forEach((i) => { i.e.style.transform = i.rest; }); }); return; }
  if (!running && near) { running = true; requestAnimationFrame(wave); }
};
new IntersectionObserver(([x]) => { near = x.isIntersecting; blow(); }).observe(hero);
document.addEventListener('visibilitychange', blow); calm.addEventListener('change', blow); blow();

// ---- the puzzle
const pz = $('.pz'), arrows = $$('.ar', pz), status = $('[role=status]', pz), again = $('.again', pz);
let left, taps = 0, round = 0;
const draw = (k, gone) => { const s = shape(BOARD[k], gone); $$('polyline', arrows[k]).forEach((p) => p.setAttribute('points', s.line)); $('polygon', arrows[k]).setAttribute('points', s.head); };
const glide = (ms, step) => new Promise((done) => { const from = performance.now(), mine = round; const go = (now) => { const t = Math.min(1, Math.max(0, (now - from) / ms)); if (mine !== round) return; step(t); if (t < 1) requestAnimationFrame(go); else done(); }; requestAnimationFrame(go); });
function deal() {
  round++; left = new Set(BOARD.keys()); taps = 0; status.textContent = ''; again.hidden = true;
  arrows.forEach((a, k) => { draw(k, 0); a.classList.remove('gone', 'stuck'); a.setAttribute('tabindex', '0'); a.removeAttribute('aria-hidden'); });
}
async function leave(k) {
  const a = arrows[k], held = document.activeElement === a; left.delete(k); a.setAttribute('tabindex', '-1'); a.setAttribute('aria-hidden', 'true');
  if (held) (left.size ? arrows[[...left][0]] : again).focus({ preventScroll: true });
  if (!calm.matches) await glide(620, (t) => draw(k, t * t * 900));
  a.classList.add('gone');
}
function tap(k) {
  if (!left.has(k)) return;
  taps++; const wall = blocker(k, left);
  if (wall < 0) {
    const last = left.size === 1; if (last) again.hidden = false;
    leave(k); status.textContent = last ? `Board cleared in ${taps} taps.` : `${left.size} to go.`; return;
  }
  const a = arrows[k]; a.classList.add('stuck'); setTimeout(() => a.classList.remove('stuck'), 420);
  if (!calm.matches) glide(260, (t) => left.has(k) && draw(k, Math.sin(t * Math.PI) * 11));
  status.textContent = 'Something’s in its way. Try another.';
}
arrows.forEach((a, k) => {
  a.addEventListener('click', () => tap(k));
  a.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) tap(k); } });
});
again.addEventListener('click', () => { deal(); arrows[0].focus({ preventScroll: true }); });
deal();
// the yellow arrow goes first, to show how it works
pz.addEventListener('seen', () => { if (!calm.matches) setTimeout(() => { if (left.has(FIRST)) leave(FIRST); }, 500); });
