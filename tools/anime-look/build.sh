#!/bin/bash
cd /home/user/work && rm -rf vA && cp -r vF vA && python3 - <<'PY'
p='/home/user/work/vA/index.html';s=open(p,encoding='utf8').read()
import re
m=re.search(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/three\.min\.js"[^>]*></script>',s);assert m
s=s[:m.end()]+'<script>'+open('/home/user/ani/chunk.js',encoding='utf8').read()+'</script>'+s[m.end():]
k="\nfunction tick(){requestAnimationFrame(tick);";assert s.count(k)==1
s=s.replace(k,"\n"+open('/home/user/ani/ani.js',encoding='utf8').read()+k)
k2="SAFE(()=>r2Tick(dt));";assert s.count(k2)==1;s=s.replace(k2,k2+"SAFE(()=>aniTick(dt));")
open(p,'w',encoding='utf8').write(s)
PY
