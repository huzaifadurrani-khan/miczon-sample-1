import { $, $$, calm, start } from './shared.js';
import { ideaForm } from './form.js';

start();
const form = $('form'), drop = $('.drop'), picked = $('.picked', drop), file = $('input', drop), hint = picked.textContent;

// ---- a CV or an idea: each asks only for what it needs
const mode = () => $('[name=kind]:checked', form).value;
const sort = () => $$('[data-for]', form).forEach((e) => { e.hidden = e.dataset.for !== mode(); });
const named = () => { const f = file.files[0]; picked.textContent = f ? f.name : hint; drop.classList.toggle('has', !!f); };
form.addEventListener('change', (e) => { if (e.target.name === 'kind') sort(); if (e.target === file) named(); });
form.addEventListener('reset', () => setTimeout(() => { sort(); named(); }));
['dragenter', 'dragover'].forEach((n) => drop.addEventListener(n, () => drop.classList.add('over')));
['dragleave', 'drop'].forEach((n) => drop.addEventListener(n, () => drop.classList.remove('over')));
sort();

// ---- "Apply for this job" fills in the job
$$('[data-job]').forEach((a) => a.addEventListener('click', () => {
  $('.done button')?.click();
  $('[name=kind][value=cv]', form).checked = true; sort();
  const work = $('[name=work]', form); work.value = a.dataset.job; work.dispatchEvent(new Event('input', { bubbles: true }));
  setTimeout(() => $('[name=name]', form).focus({ preventScroll: true }), calm.matches ? 0 : 700);
}));

const THERE = 'This is still a design, so nothing was sent. To apply today, use the <a href="https://miczon.com/careers">careers page on miczon.com</a>.';
ideaForm((note) => {
  if (calm.matches) return undefined;
  const n = note.getBoundingClientRect(), s = $('.tal').getBoundingClientRect(), wide = matchMedia('(min-width:1000px)').matches, u = innerWidth / 1440;
  const go = wide ? `translate(${s.left + 580 * u - n.left - n.width / 2}px,${s.top + 560 * u - n.top - n.height / 2}px)` : `translate(0,${-n.height / 2 - 160}px)`;
  return note.animate([{ transform: wide ? 'rotate(1.6deg)' : 'none' }, { transform: 'translate(-10px,14px) rotate(2deg) scale(.3)', offset: .4, easing: 'cubic-bezier(.5,0,.6,1)' }, { transform: `${go} rotate(-30deg) scale(.045)`, opacity: 1, offset: .96 }, { transform: `${go} rotate(-30deg) scale(.03)`, opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards' }).finished;
}, () => (mode() === 'cv' ? { title: 'It’s up', text: `Your note reached the kite. ${THERE}`, again: 'Send another' } : { title: 'It’s up', text: `Your idea reached the kite. ${THERE.replace('To apply today', 'To pitch it today')}`, again: 'Pitch another' }));
