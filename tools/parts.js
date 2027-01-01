import { readFileSync } from 'node:fs';
import { APPS, LINES, lean, measure, place, spot } from '../src/line.js';
import { BOARD, FIRST, label, shape } from '../src/puzzle.js';

// The pieces the pages share. vite.config.js puts them in place of <!--name--> while building.
export const MARK = '<svg class="mark" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 0l9 9-9 15L1 9z"/></svg>';
const here = (yes) => (yes ? ' aria-current="page"' : '');

export const head = (title, text, more) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${text}">
<meta name="author" content="Huzaifa Khan">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f6f9fa">
<link rel="icon" href="/icon.webp" type="image/webp">
<link rel="preload" href="/fonts/disp.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/style.css">${more ? '\n<link rel="stylesheet" href="/src/pages.css">' : ''}
<script>document.documentElement.classList.add('js');try{if(sessionStorage.flying){delete sessionStorage.flying;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('arriving')}}catch(e){}</script>`;

const PAGES = [['services', 'Services'], ['apps', 'Apps'], ['marketing', 'Marketing'], ['careers', 'Careers'], ['life', 'Life here']];
const links = (root, on) => PAGES.map(([to, name]) => `<a href="${root}${to}/"${here(on === to)}>${name}</a>`).join('');
const tell = (root, on, c = 'btn dark') => `<a class="${c}" href="${root}contact/"${here(on === 'contact')}>Tell us your idea</a>`;
const logo = (root, on) => `<a class="lg" href="${root}"${here(on === 'home')}><img src="/mic.png" alt="Miczon" width="214" height="33"></a>`;

export const header = (root, on) => `<a class="skip" href="#content">Skip to the content</a>
<header class="top${on === 'home' ? '' : ' solid'}">
  ${logo(root, on)}
  <nav aria-label="Main">${links(root, on)}${tell(root, on)}</nav>
  <button class="menu-open" type="button" aria-haspopup="dialog">Menu</button>
</header>
<dialog class="menu" aria-label="Menu">
  <button class="menu-close" type="button">Close</button>
  <nav aria-label="Menu"><a href="${root}"${here(on === 'home')}>Home</a>${links(root, on)}${tell(root, on, '')}</nav>
</dialog>`;

export const ask = (root) => `<section class="ask"><h2>Not sure<br>which one?</h2><div><p>Most people aren’t. Tell us the idea in a sentence, and we’ll tell you what it needs.</p><a class="btn" href="${root}contact/">Tell us your idea</a></div><i class="pin a"></i><i class="pin b"></i></section>`;
export const footer = (root, note = '') => `<footer class="ft"><div>${logo(root, '')}<p><a href="mailto:info@miczon.com">info@miczon.com</a></p></div><p>USA<br>United Kingdom<br>United Arab Emirates<br>Islamabad, Pakistan</p><nav aria-label="Footer">${links(root, '')}<a href="${root}contact/">Contact</a></nav><small>${note ? `${note} ` : ''}Design by Huzaifa Khan.</small></footer>`;
export const passer = () => '<div class="passer" aria-hidden="true"><div><svg viewBox="0 0 100 300" preserveAspectRatio="none"><path fill="#c31d3b" d="M50 0L100 46V230L50 300 0 230V46z"/><path fill="#d5213f" d="M50 0V300L0 230V46z"/></svg></div></div>';

export const dial = () => '<svg class="dial" viewBox="0 0 280 168" aria-hidden="true"><path d="M20 150A120 120 0 0 1 260 150" fill="none" stroke="#ffffff66" stroke-width="3"/><path d="M62 65A120 120 0 0 1 200 47" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g class="needle"><path d="M140 150L160 52" stroke="#fff" stroke-width="3"/><g transform="translate(163 38) rotate(12)"><path d="M0-22L15-4 0 24-15-4z" fill="#d5213f"/></g></g><circle cx="140" cy="150" r="8" fill="#fff"/></svg>';
const HOURS = [22, 30, 44, 63, 78, 84, 80, 66, 40, 26];
export const app = (cls = '') => `<div class="app ${cls}" aria-hidden="true"><div class="ah"><span>North Beach</span><span>2:10</span></div><b class="go">Go now</b><div>11 mph from the west.<br>It holds until 4:40.</div>${dial()}<div class="hrs">${HOURS.map((h, i) => `<i style="height:${h}%;--i:${i}"${h > 60 ? ' class="ok"' : ''}></i>`).join('')}</div><div class="hl"><span>11 am</span><span>4 pm</span><span>8 pm</span></div><div class="tip"><b>Take the Skylark</b><span>The Long Tail wants a bit more wind.</span></div></div>`;
export const final = () => `<div class="scr fin"><div class="fh"><b>${MARK}Kestrel</b><i></i></div><div class="fp"><img data-photo="grass" alt="" sizes="300px" style="object-position:44% 40%" loading="lazy"></div><strong>Three kites.<br>One wind.</strong><div>Sewn in a shed by the sea, and tested outside the door.</div><div class="f2"><span><img data-photo="k2" alt="" sizes="200px" style="object-position:66% 52%" loading="lazy"></span><span><img data-photo="k3" alt="" sizes="200px" style="object-position:34% 42%" loading="lazy"></span></div><u>See the kites</u></div>`;

// the kite with every app on its string, and the small puzzle
export const train = (name) => {
  const line = LINES[name], run = measure(line.curves), pc = (v, of) => `${(v / of * 100).toFixed(3)}%`;
  const icons = APPS.map((app, k) => { const p = spot(run, run.length * place(line, k)); return `<img src="/ic/${app}.webp" alt="" width="148" height="148" style="left:${pc(p.x - line.size / 2, line.w)};top:${pc(p.y - line.size / 2, line.h)};width:${pc(line.size, line.w)};transform:rotate(${lean(p.angle, k).toFixed(1)}deg)">`; }).join('');
  const d = line.curves.map((c, i) => `${i ? '' : `M${c[0].join(' ')}`}C${c.slice(1).flat().join(' ')}`).join('');
  return `<div class="tr ${name}" data-line="${name}" aria-hidden="true"><img class="kt" src="/p/kite-800.webp" srcset="/p/kite-800.webp 800w, /p/kite-1590.webp 1590w" sizes="(min-width:1000px) 44vw, 240px" alt="" width="1590" height="630"><svg viewBox="0 0 ${line.w} ${line.h}"><path d="${d}"/></svg>${icons}</div>`;
};
export const board = () => `<svg class="bd" viewBox="-10 -10 500 380" role="group" aria-label="Arrow puzzle board">${Array.from({ length: 36 }, (_, i) => `<circle cx="${i % 6 * 60 + 30}" cy="${Math.floor(i / 6) * 60 + 30}" r="3"/>`).join('')}${BOARD.map((a, k) => { const s = shape(a); return `<g class="ar${k === FIRST ? ' first' : ''}" role="button" tabindex="0" aria-label="${label(k)}"><polyline class="hit" points="${s.line}"/><polyline class="ln" points="${s.line}"/><polygon points="${s.head}"/></g>`; }).join('')}</svg>`;
const TEAM = JSON.parse(readFileSync('tools/team.json', 'utf8')); // widths and height / width, written by tools/team.py
export const team = (name, sizes) => { const [widths, ratio] = TEAM[name], w = widths[Math.min(1, widths.length - 1)]; return `src="/ev/${name}-${w}.webp" srcset="${widths.map((n) => `/ev/${name}-${n}.webp ${n}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${Math.round(w * ratio)}" decoding="async"`; };
