import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read();blk=open('/home/user/r1/r2.js',encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep("\nfunction tick(){requestAnimationFrame(tick);","\n"+blk+"\nfunction tick(){requestAnimationFrame(tick);")
rep("SAFE(()=>st1Tick(dt));","SAFE(()=>st1Tick(dt));SAFE(()=>r2Tick(dt));")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
