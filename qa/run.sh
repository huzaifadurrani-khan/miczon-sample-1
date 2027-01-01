#!/bin/sh
# sh qa/run.sh [address]   needs playwright-cli and a running site (npm run preview)
cd "$(dirname "$0")/.."; U=${1:-http://127.0.0.1:9047/}
node qa/pages.mjs
node --test qa/*.test.mjs | grep -E '(pass|fail) [0-9]|^not ok|✖'
one() { sed "s#'URL'#'$U'#g;s#'PART'#$3#" qa/$1.js > qa/.$2.js; playwright-cli -s=mq$2 open >/dev/null 2>&1; echo "$2 $(playwright-cli -s=mq$2 run-code --filename=qa/.$2.js 2>&1 | grep -m1 -E 'passed|rror')"; playwright-cli -s=mq$2 close >/dev/null 2>&1; rm "qa/.$2.js"; }
one page page & one more more & one layout layout1 "'','services/'" & one layout layout2 "'contact/','apps/'" & one layout layout3 "'marketing/','careers/','life/'" & wait
