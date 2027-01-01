// The idea form. This is a design, so a finished form is checked and then goes nowhere.
import { fileProblem, problem } from './checks.js';
import { $, $$ } from './shared.js';

const DONE = { title: 'It’s up', text: 'Your idea reached the top of the string. This is still a design, so nothing was sent. To reach Miczon today, write to <a href="mailto:info@miczon.com">info@miczon.com</a>.', again: 'Write another' };
export function ideaForm(send = async () => {}, words = () => DONE) {
  const form = $('form'), slot = $('.slot'), fields = $$('.field input', form);
  const check = (i) => {
    const text = i.type === 'file' ? fileProblem(i.files[0]) : problem(i.name, i.value); let p = $(`#${i.name}-why`);
    if (text && !p) { p = document.createElement('span'); p.id = `${i.name}-why`; p.className = 'why'; (i.closest('.drop') || i).after(p); i.setAttribute('aria-describedby', p.id); }
    if (p) p.textContent = text;
    if (text) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    return !text;
  };
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) check(e.target); });
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (busy) return;
    const wrong = fields.filter((i) => !i.closest('[hidden]') && !check(i)); if (wrong.length) { wrong[0].focus(); return; }
    busy = true; await send(form); busy = false;
    const done = document.createElement('div'); done.className = 'done'; done.tabIndex = -1;
    const say = words(form); done.innerHTML = `<h2>${say.title}</h2><p>${say.text}</p><button class="btn" type="button">${say.again}</button>`;
    form.hidden = true; slot.append(done); done.focus({ preventScroll: true });
    $('button', done).addEventListener('click', () => { done.remove(); form.reset(); form.hidden = false; form.getAnimations().forEach((a) => a.cancel()); fields[0].focus(); });
  });
}
