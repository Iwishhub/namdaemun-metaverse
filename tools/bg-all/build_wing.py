import sys
# build_wing.py <index.html> <out> [ver] : 숭례문 양옆 비탈 블록(GW24)을 tick 바로 앞(TR24 뒤)에 넣거나 바꿔 끼움
src,out=sys.argv[1],sys.argv[2];ver=sys.argv[3] if len(sys.argv)>3 else None;d=__file__.rsplit('/',1)[0]
import re
s=open(src,encoding='utf8').read();js=open(d+'/gw24.js',encoding='utf8').read()
a='// ========== GW24: ';b='// ========== GW24 end ==========\n';assert js.count(b)==1
if a in s:
    i=s.index(a);j=s.index(b)+len(b);s=s[:i]+js+s[j:]
else:
    k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1;s=s.replace(k,'\n'+js+k)
if ver:
    m=re.search(r'(id="ver">)(v[\d.]+)(</div>)',s);assert m;s=s[:m.start(2)]+ver+s[m.end(2):]
open(out,'w',encoding='utf8').write(s);print('ok',len(s),len(js))
