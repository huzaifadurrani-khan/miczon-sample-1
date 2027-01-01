import { $, calm, start } from './shared.js';
import './string.js';
import './flutter.js';
import './game.js';
import { ideaForm } from './form.js';

start(); ideaForm();

// the search types itself once
const look = $('.look'), typed = $('.typed'), words = typed.textContent;
look.addEventListener('seen', () => {
  if (calm.matches) { look.classList.add('found-it'); return; }
  let n = 0; typed.textContent = '';
  const next = () => { typed.textContent = words.slice(0, ++n); if (n < words.length) setTimeout(next, 45 + (words[n] === ' ' ? 70 : Math.random() * 50)); else look.classList.add('found-it'); };
  setTimeout(next, 250);
});
