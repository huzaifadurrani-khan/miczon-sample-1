// The small kite game. One control: hold to climb, let go to sink.
import { $, $$, calm } from './shared.js';
import { ground } from './ground.js';

const scene = $('.games'), play = $('.play'), fly = $('.fly'), line = $('.line', play), kite = $('.kite1', play), tails = $$('.tail', play), flyer = $('.flyer', play), rings = $('.rings', play);
const now = $('.ft-now'), best = $('.ft-best'), status = $('[role=status]', scene);
const NS = 'http://www.w3.org/2000/svg';
let top = 480; try { top = Math.max(top, +localStorage.kiteBest || 0); } catch { /* kept for this visit only */ }
best.textContent = top;
let view = { left: 0, width: 1440 }, s = null, last = 0, ticking = false, visible = false, held = false;

/** One step of the game. Pure, so it can be tested: state in, state out. */
export function step(g, dt, up, floor) {
  const vy = Math.max(-330, Math.min(330, g.vy + (up ? -620 : 420) * dt));
  let y = g.y + vy * dt, v = vy;
  if (y < 90) { y = 90; v = Math.max(0, v); }
  const hoops = g.hoops.map((o) => ({ ...o, x: o.x - g.speed * dt })).filter((o) => o.x > g.end), got = hoops.filter((o) => Math.hypot(o.x - g.x, o.y - y) < 44);
  return { ...g, y, vy: v, feet: g.feet + dt * 14 + got.length * 25, hoops: hoops.filter((o) => !got.includes(o)), got: got.length, speed: Math.min(430, g.speed + dt * 5), down: y > floor - 50 };
}
const people = () => view.left + view.width * .3, home = () => view.left + view.width * .715;
function paint(x, y, tilt, t, hoops) {
  const px = people(), py = ground(px) + 4;
  kite.setAttribute('transform', `translate(${x} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)})`);
  flyer.setAttribute('transform', `translate(${px} ${py.toFixed(1)})`);
  line.setAttribute('d', `M${px + 13} ${py - 32}Q${(px + x) / 2 + 70} ${(py + y) / 2 + 150} ${x - 4} ${y + 12}`);
  tails.forEach((p, i) => {
    let d = `M${x + 8} ${(y + 44 + i * 4).toFixed(1)}`;
    for (let k = 1; k <= 12; k++) d += `L${x + 8 + k * 26} ${(y + 44 + i * 13 + Math.sin(k * .62 - t * 4 + i * .4) * k * 2.1).toFixed(1)}`;
    p.setAttribute('d', d);
  });
  while (rings.childElementCount < hoops.length) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 17); rings.append(c); }
  while (rings.childElementCount > hoops.length) rings.lastChild.remove();
  hoops.forEach((o, i) => { rings.children[i].setAttribute('cx', o.x.toFixed(1)); rings.children[i].setAttribute('cy', o.y.toFixed(1)); });
}
const low = () => (view.width < 900 ? 190 : 0); // on a phone the words are above the kite, not beside it
const rest = (t = 0) => paint(home(), 300 + low() + Math.sin(t * .9) * 14, -28 + Math.sin(t * .7) * 5, t, [[.8, 214], [.86, 196], [.915, 206], [.965, 236]].map(([x, y]) => ({ x: view.left + view.width * x, y: y + low() })));
function tick(at) {
  const dt = Math.min(.04, (at - last) / 1000); last = at;
  if (s) {
    if (s.next < 0) { s.hoops.push({ x: view.left + view.width + 40, y: 150 + Math.random() * 380 }); s.next = .9 + Math.random() * .7; }
    s = { ...step(s, dt, held, ground(s.x)), next: s.next - dt };
    now.textContent = Math.floor(s.feet);
    paint(s.x, s.y, -28 + s.vy * .07, at / 1000, s.hoops);
    if (s.down) end();
  } else if (visible && !calm.matches) rest(at / 1000);
  if (s || (visible && !calm.matches)) requestAnimationFrame(tick); else ticking = false;
}
const wake = () => { if (!ticking) { ticking = true; last = performance.now(); requestAnimationFrame(tick); } };
function begin() {
  s = { x: home(), y: 330, vy: -120, feet: 0, hoops: [], next: .5, speed: 250, end: view.left - 40 };
  scene.classList.add('playing'); fly.textContent = 'Hold to climb'; status.textContent = ''; wake();
}
function end() {
  const feet = Math.floor(s.feet), record = feet > top; s = null; held = false;
  if (record) { top = feet; best.textContent = top; try { localStorage.kiteBest = top; } catch { /* kept for this visit only */ } }
  scene.classList.remove('playing'); fly.textContent = 'Fly it again'; status.textContent = `The kite landed after ${feet} feet.${record ? ' A new best.' : ''}`;
}
const press = (e) => { if (e.button) return; e.preventDefault(); if (!s) begin(); held = true; };
fly.addEventListener('pointerdown', (e) => { press(e); fly.focus({ preventScroll: true }); });
fly.addEventListener('contextmenu', (e) => e.preventDefault());
scene.addEventListener('pointerdown', (e) => { if (s && e.pointerType === 'mouse' && !e.target.closest('button')) press(e); });
['pointerup', 'pointercancel', 'blur'].forEach((n) => addEventListener(n, () => { held = false; }));
fly.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) { if (!s) begin(); held = true; } } });
addEventListener('keyup', () => { held = false; });
fly.addEventListener('click', (e) => { if (!e.detail && !s) begin(); }); // pressed by a screen reader
new ResizeObserver(() => { const r = play.getBoundingClientRect(), k = Math.max(r.width / 1440, r.height / 860), width = r.width / k; view = { left: 720 - width / 2, width }; if (!s) rest(); }).observe(play);
new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (!visible && s) end(); if (visible) wake(); }).observe(scene);
