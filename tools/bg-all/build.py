import sys
# build.py <index.html> <out> "vA:vB" : BG17 블록을 tick 앞(HR14 블록 뒤)에 넣거나, 이미 있으면 바꾼다
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
blk=open(__file__.rsplit('/',1)[0]+'/bg17.js',encoding='utf8').read().rstrip('\n')
k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1
h='// ========== BG17:'
if h in s:
    e="console.warn('BG17',e);BG17.err=String(e&&e.message||e)}";assert blk.endswith(e);i=s.index(h);j=s.index(e,i)+len(e);assert i<j<s.index(k);s=s[:i]+blk+s[j:]
else:
    s=s.replace(k,'\n'+blk+'\n'+k)
a,b=ver.split(':');x='<div id="ver">%s</div>';assert s.count(x%a)==1;s=s.replace(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
