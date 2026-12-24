import sys,re
# build_trees.py <index.html> <out> : 가로수 블록(TR24)을 tick 바로 앞(NW18 뒤)에 넣거나 바꿔 끼움. trees.txt 는 mk_trees.py 가 만든다.
src,out=sys.argv[1],sys.argv[2];d=__file__.rsplit('/',1)[0]
s=open(src,encoding='utf8').read();js=open(d+'/tr24.js',encoding='utf8').read().replace('__TREES__',open(d+'/trees.txt').read().strip())
assert js.count('// ========== TR24 end ==========')==1
a='// ========== TR24: ';b='// ========== TR24 end ==========\n'
if a in s:
    i=s.index(a);j=s.index(b)+len(b);s=s[:i]+js+s[j:]
else:
    k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1;s=s.replace(k,'\n'+js+k)
open(out,'w',encoding='utf8').write(s);print('ok',len(s),len(js))
