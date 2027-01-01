import { $, $$, calm, start } from './shared.js';
import './string.js';
import { ideaForm } from './form.js';
import { place } from './places.js';

start();
// the note folds small and climbs the kite's real string
ideaForm((note) => {
  if (calm.matches) return undefined;
  const sky = $('.k2 img').getBoundingClientRect(), n = note.getBoundingClientRect(), wide = matchMedia('(min-width:1000px)').matches;
  const scale = Math.max(sky.width, sky.height * 1.5) / 1500, x = wide ? sky.left + sky.width * .385 : n.left + n.width * .2, y = sky.top + (wide ? sky.height * .49 : 360 * Math.min(1, scale));
  const go = `translate(${x - n.left - n.width / 2}px, ${y - n.top - n.height / 2}px)`;
  return note.animate([{ transform: wide ? 'rotate(-2deg)' : 'none' }, { transform: 'translate(10px, 14px) rotate(-2deg) scale(.3)', offset: .35, easing: 'cubic-bezier(.5,0,.6,1)' }, { transform: `${go} rotate(38deg) scale(.045)`, opacity: 1, offset: .96 }, { transform: `${go} rotate(38deg) scale(.03)`, opacity: 0 }], { duration: 1700, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards' }).finished;
});
const tell = () => $$('[data-zone]').forEach((e) => { const p = place(e.dataset.zone, e.dataset.exact, new Date()); e.className = p.sky; $('em', e).textContent = p.text; });
tell(); setInterval(tell, 20000);
