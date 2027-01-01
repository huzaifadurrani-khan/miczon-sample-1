# Miczon site

Three pages (Home, Services, Contact), plain HTML, CSS and JavaScript, built with Vite. Design by Huzaifa Khan.

- `npm install`, then `npm run dev` (http://127.0.0.1:9046/) or `npm run build` and `npm run preview` (http://127.0.0.1:9047/).
- `sh qa/run.sh` runs the tests; it needs `playwright-cli` and the preview running.
- `tools/parts.js` holds the shared header, footer and drawings. `tools/photos.py` makes the web photos from `../miczon-design/photos`.
- `src/string.js` draws the string through every `.pin`; `src/flutter.js` moves the kite; `src/game.js` is the game; `src/places.js` works out the office times.

Nothing is configured and there are no keys. The forms check what is typed and send nothing.

Live: https://huzaifadurrani-khan.github.io/miczon-sample-1/. `sh tools/publish.sh` builds, checks and publishes it from the branch `gh-pages`.

This is a sample. Every page asks search engines not to list it, so it does not compete with miczon.com; to change that, take the `robots` line out of `tools/parts.js`. The reply and project times in the texts are examples.
