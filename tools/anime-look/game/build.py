import sys,re
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
D='/home/user/an1/'
s=open(src,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a));s=s.replace(a,b)
t='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
rep(t,t+'\n<script>\n'+open(D+'an1chunk.js',encoding='utf8').read()+'</script>')
rep("\nfunction tick(){requestAnimationFrame(tick);","\n"+open(D+'an1.js',encoding='utf8').read()+"\nfunction tick(){requestAnimationFrame(tick);")
rep("SAFE(()=>r2Tick(dt));","SAFE(()=>r2Tick(dt));SAFE(()=>an1Tick(dt));")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
