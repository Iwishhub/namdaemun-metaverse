import sys
# nw18_build.py <index.html> <out> : NW18 블록을 tick 바로 앞(AL17 뒤)에 넣거나, 이미 있으면 바꾼다
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf8').read()
blk=open(__file__.rsplit('/',1)[0]+'/nw18.js',encoding='utf8').read().rstrip('\n')
k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1
h='// ========== NW18:';e='// ========== NW18 end =========='
if h in s:
    i=s.index(h);j=s.index(e,i)+len(e);assert i<j<s.index(k);s=s[:i]+blk+s[j:]
else:
    assert s.index('// ========== AL17:')<s.index(k);s=s.replace(k,'\n'+blk+'\n'+k)
open(out,'w',encoding='utf8').write(s)
