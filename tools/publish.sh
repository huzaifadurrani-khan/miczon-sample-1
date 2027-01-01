#!/bin/sh
# Builds, checks and publishes the site. The finished files live on the branch gh-pages, in the folder next to this one.
set -e
cd "$(dirname "$0")/.."; LIVE=../miczon-live
npx vite build; node qa/pages.mjs
if [ ! -d "$LIVE" ]; then git fetch -q origin gh-pages 2>/dev/null && git worktree add "$LIVE" gh-pages || git worktree add --orphan -b gh-pages "$LIVE"; fi
git -C "$LIVE" rm -rq --ignore-unmatch . ; cp -r dist/. "$LIVE"/
git -C "$LIVE" add -A
git -C "$LIVE" diff --cached --quiet && { echo "nothing new to publish"; exit 0; }
git -C "$LIVE" commit -qm "Publish $(git rev-parse --short HEAD)"
# Pushed from here: the path of the other folder can be too long for git on Windows.
git push -u origin gh-pages
