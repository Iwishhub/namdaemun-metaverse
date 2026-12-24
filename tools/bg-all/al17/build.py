import sys
# build.py <index.html> <out> "vA:vB" : AL17 블록을 tick 앞(HR14·MG16 뒤)에 넣거나, 이미 있으면 바꾼다
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
blk=open(__file__.rsplit('/',1)[0]+'/al17.js',encoding='utf8').read().rstrip('\n')
k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1
h='// ========== AL17:';e="AL17.errF=String(e&&e.message||e)}AL17.soft()},0);";e0="AL17.errF=String(e&&e.message||e)}},0);"
assert blk.endswith(e)
if h in s:
    i=s.index(h);ee=e if e in s else e0;j=s.index(ee,i)+len(ee);assert i<j<s.index(k);s=s[:i]+blk+s[j:]
else:
    s=s.replace(k,'\n'+blk+'\n'+k)
a,b=ver.split(':');x='<div id="ver">%s</div>';assert s.count(x%a)==1;s=s.replace(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
