import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import * as parts from './tools/parts.js';

// height / width of every photo made by tools/photos.py
const RATIO = { hands: 1733 / 2600, grass: 1463 / 2600, k2: 1733 / 2600, k3: 1734 / 2600, shore: .75, walker: 3249 / 2600, hill: 1495 / 2600, hill2: 1495 / 2600, cloth: 1733 / 2600, spool: 3467 / 2600, sky: 2 / 3, wheat: .75, kitephoto: 1733 / 2600 };
const site = {
  name: 'site',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path }) {
      const on = path.split('/').slice(0, -1).pop() || 'home', root = on === 'home' ? './' : '../';
      return html
        .replace(/<!--head (.+?) \| (.+?)-->/, (_, t, d) => parts.head(t, d, ['apps', 'marketing', 'careers', 'life'].includes(on)))
        .replace('<!--header-->', () => parts.header(root, on)).replace(/<!--footer(?: (.+?))?-->/, (_, note) => parts.footer(root, note))
        .replace('<!--ask-->', () => parts.ask(root)).replace('<!--passer-->', parts.passer)
        .replace(/<!--app(?: (\w+))?-->/g, (_, c) => parts.app(c)).replace('<!--final-->', parts.final).replaceAll('<!--dial-->', parts.dial()).replaceAll('<!--mark-->', parts.MARK)
        .replace(/<!--train (\w+)-->/g, (_, n) => parts.train(n)).replace('<!--board-->', parts.board).replace(/data-team="(\w+) (.+?)"/g, (_, n, s) => parts.team(n, s))
        .replace(/<!--art (\w+)-->/g, (_, n) => readFileSync(`src/art/${n}.svg`, 'utf8')).replaceAll('ROOT', root)
        .replace(/data-photo="(\w+)"/g, (_, n) => `src="/p/${n}-1500.webp" srcset="${[800, 1500, 2400].map((w) => `/p/${n}-${w}.webp ${w}w`).join(', ')}" width="1500" height="${Math.round(1500 * RATIO[n])}" decoding="async"`);
    },
  },
};

export default defineConfig({
  appType: 'mpa', base: './', plugins: [site],
  build: { rolldownOptions: { input: ['index.html', 'services/index.html', 'contact/index.html', 'apps/index.html', 'marketing/index.html', 'careers/index.html', 'life/index.html'] } },
});
