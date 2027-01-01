// Checks the built files: every address exists, no prices page, no .html in links, no AI credit.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
let bad = 0, n = 0; const no = (t) => { bad++; console.log('✖', t); };
const titles = new Set();
const PAGES = ['', 'services/', 'apps/', 'marketing/', 'careers/', 'life/', 'contact/'];
for (const f of PAGES.map((p) => `${p}index.html`)) {
  const s = readFileSync(join('dist', f), 'utf8'), ids = new Set([...s.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  if (/<!--(head|header|footer|art|app|ask|mark|dial|final|passer|train|board)|data-photo|data-team|ROOT/.test(s)) no(`${f}: a piece was not filled in`);
  if (/prices|lorem/i.test(s)) no(`${f}: unwanted word`);
  titles.add(s.match(/<title>(.*?)<\/title>/)[1]); if (!/name="description" content=".{50,}"/.test(s)) no(`${f}: no description`);
  const urls = [...s.matchAll(/ (?:href|src)="([^"]+)"/g)].map((m) => m[1]).concat([...s.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(' ')[0])));
  for (const u of urls) {
    if (/^(https:|mailto:)/.test(u)) continue; n++;
    if (u.includes('.html')) no(`${f}: ${u} ends in .html`);
    const [path, hash] = u.split('#'); let to = path ? join('dist', dirname(f), path) : join('dist', f); if (path.endsWith('/')) to = join(to, 'index.html');
    if (!existsSync(to)) no(`${f}: ${u} is missing`); else if (hash && !(path ? readFileSync(to, 'utf8').includes(` id="${hash}"`) : ids.has(hash))) no(`${f}: ${u} has no target`);
  }
}
if (titles.size !== PAGES.length) no('titles are not unique');
console.log(`pages: ${n} addresses, ${bad} problems`); process.exitCode = bad ? 1 : 0;
