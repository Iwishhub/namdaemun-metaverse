#!/usr/bin/env python3
# build_r3.py <index.html> <out.html> [판 이름] : EG30 구간을 tick 바로 앞(PS28 뒤)에 넣음. 이미 있으면 바꿔 끼움.
import sys,os
src,out=sys.argv[1],sys.argv[2];ver=sys.argv[3] if len(sys.argv)>3 else None
s=open(src,encoding='utf8').read();blk=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'eg30.js'),encoding='utf8').read().rstrip('\n')+'\n'
A='// ========== EG30: ';B='// ========== EG30 end ==========\n'
if A in s:
    a=s.index(A);b=s.index(B,a)+len(B);s=s[:a]+s[b:]
T='\nfunction tick(){requestAnimationFrame(tick);'
assert s.count(T)==1
t=s.index(T);s=s[:t]+'\n'+blk.rstrip('\n')+s[t:]
assert s.index('// ========== PS28 end')<s.index(A)<s.index(T)
if ver:
    import re
    i=s.index('<div id="ver">');j=s.index('</div>',i);s=s[:i]+'<div id="ver">'+ver+s[j:]
assert s.count('NB3 begin')==1 and s.count('RG2.start()')==1
open(out,'w',encoding='utf8').write(s);print('ok',len(blk))
