// The pieces the pages share. vite.config.js puts them in place of <!--name--> while building.
export const MARK = '<svg class="mark" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 0l9 9-9 15L1 9z"/></svg>';
const here = (yes) => (yes ? ' aria-current="page"' : '');

export const head = (title, text) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${text}">
<meta name="author" content="Huzaifa Khan">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f6f9fa">
<link rel="icon" href="/icon.webp" type="image/webp">
<link rel="preload" href="/fonts/disp.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/style.css">
<script>document.documentElement.classList.add('js');try{if(sessionStorage.flying){delete sessionStorage.flying;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('arriving')}}catch(e){}</script>`;

const links = (root, on) => `<a href="${root}services/"${here(on === 'services')}>Services</a><a href="${root}#how">How it goes</a>`;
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
export const footer = (root) => `<footer class="ft"><div>${logo(root, '')}<p><a href="mailto:info@miczon.com">info@miczon.com</a></p></div><p>USA<br>United Kingdom<br>United Arab Emirates<br>Islamabad, Pakistan</p><nav aria-label="Footer"><a href="${root}services/">Services</a><a href="${root}contact/">Contact</a><a href="https://miczon.com/careers">Careers</a></nav><small>Design by Huzaifa Khan.</small></footer>`;
export const passer = () => '<div class="passer" aria-hidden="true"><div><svg viewBox="0 0 100 300" preserveAspectRatio="none"><path fill="#c31d3b" d="M50 0L100 46V230L50 300 0 230V46z"/><path fill="#d5213f" d="M50 0V300L0 230V46z"/></svg></div></div>';

export const dial = () => '<svg class="dial" viewBox="0 0 280 168" aria-hidden="true"><path d="M20 150A120 120 0 0 1 260 150" fill="none" stroke="#ffffff66" stroke-width="3"/><path d="M62 65A120 120 0 0 1 200 47" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g class="needle"><path d="M140 150L160 52" stroke="#fff" stroke-width="3"/><g transform="translate(163 38) rotate(12)"><path d="M0-22L15-4 0 24-15-4z" fill="#d5213f"/></g></g><circle cx="140" cy="150" r="8" fill="#fff"/></svg>';
const HOURS = [22, 30, 44, 63, 78, 84, 80, 66, 40, 26];
export const app = (cls = '') => `<div class="app ${cls}" aria-hidden="true"><div class="ah"><span>North Beach</span><span>2:10</span></div><b class="go">Go now</b><div>11 mph from the west.<br>It holds until 4:40.</div>${dial()}<div class="hrs">${HOURS.map((h, i) => `<i style="height:${h}%;--i:${i}"${h > 60 ? ' class="ok"' : ''}></i>`).join('')}</div><div class="hl"><span>11 am</span><span>4 pm</span><span>8 pm</span></div><div class="tip"><b>Take the Skylark</b><span>The Long Tail wants a bit more wind.</span></div></div>`;
export const final = () => `<div class="scr fin"><div class="fh"><b>${MARK}Kestrel</b><i></i></div><div class="fp"><img data-photo="grass" alt="" sizes="300px" style="object-position:44% 40%" loading="lazy"></div><strong>Three kites.<br>One wind.</strong><div>Sewn in a shed by the sea, and tested outside the door.</div><div class="f2"><span><img data-photo="k2" alt="" sizes="200px" style="object-position:66% 52%" loading="lazy"></span><span><img data-photo="k3" alt="" sizes="200px" style="object-position:34% 42%" loading="lazy"></span></div><u>See the kites</u></div>`;
