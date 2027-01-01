// The idea form. This is a design, so a finished form is checked and then goes nowhere.
import { $, $$ } from './shared.js';

export const problem = (name, value) => {
  const v = value.trim();
  if (name === 'idea') return v.length < 3 ? 'Tell us the idea in a few words.' : '';
  if (name === 'name') return v ? '' : 'Tell us your name.';
  if (name === 'email') return !v ? 'We need an email to write back to.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email looks unfinished. It needs an @ and a dot.';
  return '';
};
export function ideaForm(send = async () => {}) {
  const form = $('form'), slot = $('.slot'), fields = $$('.field input', form);
  const check = (i) => {
    const text = problem(i.name, i.value); let p = $(`#${i.name}-why`);
    if (text && !p) { p = document.createElement('span'); p.id = `${i.name}-why`; p.className = 'why'; i.after(p); i.setAttribute('aria-describedby', p.id); }
    if (p) p.textContent = text;
    if (text) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    return !text;
  };
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) check(e.target); });
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (busy) return;
    const wrong = fields.filter((i) => !check(i)); if (wrong.length) { wrong[0].focus(); return; }
    busy = true; await send(form); busy = false;
    const done = document.createElement('div'); done.className = 'done'; done.tabIndex = -1;
    done.innerHTML = '<h2>It’s up</h2><p>Your idea reached the top of the string. This is still a design, so nothing was sent. To reach Miczon today, write to <a href="mailto:info@miczon.com">info@miczon.com</a>.</p><button class="btn" type="button">Write another</button>';
    form.hidden = true; slot.append(done); done.focus({ preventScroll: true });
    $('button', done).addEventListener('click', () => { done.remove(); form.reset(); form.hidden = false; form.getAnimations().forEach((a) => a.cancel()); fields[0].focus(); });
  });
}
