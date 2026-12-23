import sys
# build.py <live index.html> <out> "vA:vB" : 라이브에 이미 있는 HR14 블록을 이 폴더의 hr14.js 로 바꾸고(없으면 tick 앞에 넣고) 판 번호를 올린다
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
blk=open(__file__.rsplit('/',1)[0]+'/hr14.js',encoding='utf8').read()
k='\nfunction tick(){requestAnimationFrame(tick);'
assert s.count(k)==1
h='// ========== HR14:'
if h in s:
    assert s.count(h)==1
    i=s.index(h);j=s.index(k);assert i<j and j-i<60000,(i,j)
    assert s[i:j].rstrip().endswith('HR14.err=String(e&&e.message||e)}')
    s=s[:i]+blk.rstrip('\n')+s[j:]
else:
    s=s.replace(k,'\n'+blk+k)
a,b=ver.split(':');x='<div id="ver">%s</div>'
assert s.count(x%a)==1;s=s.replace(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
