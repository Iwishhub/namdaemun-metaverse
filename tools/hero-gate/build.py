import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
blk=open(__file__.rsplit('/',1)[0]+'/hr14.js',encoding='utf8').read()
k='\nfunction tick(){requestAnimationFrame(tick);'
rep(k,'\n'+blk+k)
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
