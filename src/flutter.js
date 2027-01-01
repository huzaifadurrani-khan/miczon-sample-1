// The red kite's tails move in the wind: the cut-out photo is drawn in thin upright slices, each a little higher or lower.
import { $, calm } from './shared.js';

const box = $('.kitebox'), canvas = $('canvas', box), photo = $('.kiteimg', box), img = new Image(), c = canvas.getContext('2d');
const SLICE = 3, PAD = .25; // room above and below the kite, as a part of its height
let w = 0, h = 0, seen = true, running = false;
function size() {
  const r = canvas.getBoundingClientRect(), k = Math.min(1.5, devicePixelRatio || 1);
  w = canvas.width = Math.round(r.width * k); h = canvas.height = Math.round(r.height * k);
}
function frame(now) {
  if (!seen || calm.matches || document.hidden) { running = false; return; }
  const t = now / 1000, kh = h / (1 + 2 * PAD), iw = img.naturalWidth, ih = img.naturalHeight, gust = .75 + .25 * Math.sin(t * .37);
  c.clearRect(0, 0, w, h);
  for (let x = 0; x < w; x += SLICE) {
    const s = Math.max(0, .74 - x / w) / .74; // 0 at the kite, 1 at the end of the tails
    const dy = kh * .1 * gust * s ** 1.25 * (Math.sin(s * 7.5 - t * 2.3) + .35 * Math.sin(s * 15 - t * 3.9));
    c.drawImage(img, x / w * iw, 0, SLICE / w * iw, ih, x, kh * PAD + dy, SLICE, kh);
  }
  box.classList.add('live');
  requestAnimationFrame(frame);
}
const go = () => { if (calm.matches) { box.classList.remove('live'); return; } if (!running && seen && img.complete && img.naturalWidth) { running = true; requestAnimationFrame(frame); } };
new ResizeObserver(() => { size(); go(); }).observe(canvas);
new IntersectionObserver(([x]) => { seen = x.isIntersecting; go(); }).observe(box);
// a plain copy of the file the browser chose: with srcset, naturalWidth is not the real width in pixels
const load = () => { img.src = photo.currentSrc; img.decode().then(go, () => {}); };
if (photo.complete && photo.currentSrc) load(); photo.addEventListener('load', load); document.addEventListener('visibilitychange', go); calm.addEventListener('change', go);
