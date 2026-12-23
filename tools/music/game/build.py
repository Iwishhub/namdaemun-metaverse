#!/usr/bin/env python3
"""Put the place music (bg15-block.js) into a game page, or swap the block that is already there.
Usage: build.py live.html loops.json out.html [version, e.g. 10.201]   (loops.json comes from ../place/loop.py)"""
import json, re, sys
from pathlib import Path
src, loops, out = sys.argv[1:4]
h = Path(src).read_text(encoding='utf-8')
b = (Path(__file__).parent / 'bg15-block.js').read_text(encoding='utf-8')
T = {k: {'len': v['len'], 'bar': v['bar']} for k, v in json.loads(Path(loops).read_text()).items()}
assert len(T) == 12, sorted(T)
b = b.replace('/*BG15T*/{}', json.dumps(T, separators=(',', ':')))
old = re.compile(r'// =+ BG15: .*?// =+ BG15 end =+\n', re.S)
if old.search(h):
    h = old.sub(lambda _: b, h, 1)
else:
    m = '// ---------- loop ----------\n'
    assert h.count(m) == 1
    # the whole game sits in one function inside a block: go in at its end, after everything the block reads or wraps
    end = '\n}\n}\n</script>'
    assert h.count(end) == 1
    i = h.index(end) + 1
    h = h[:i] + b + h[i:]
Path(out).write_text(h, encoding='utf-8')
print('ok', len(b), 'bytes of block')
