#!/bin/bash
# t.sh port : 새 블록을 살아 있는 판에 끼우고 다시 열기
cd /tmp/w; python3 pt30/swap.py live298.html run/index.html - && python3 cs31/apply.py run/index.html run/index.html && cp block.js b.js && node --check b.js || exit 1; if pgrep -f "daemon.js $1 ">/dev/null; then ./c.sh $1 reload /tmp/w/run/index.html; else ./d.sh $1 /tmp/w/run/index.html; ./c.sh $1 errs; fi; ./c.sh $1 eval 'JSON.stringify({err:PT30.err,n:PT30.n})'
