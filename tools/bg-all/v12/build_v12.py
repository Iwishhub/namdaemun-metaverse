import sys,re,subprocess,os
# build_v12.py <index.html> <out> [ver] : v12.0 배경팀 몫을 넣는다(있으면 바꿔 끼움).
#  1) BG17 구간 손질(patch_bg17.py)  2) NL25(nl25.js)와 PK25(pk25.js, 있으면)를 tick 바로 앞·GW24 뒤에  3) 판 번호
src,out=sys.argv[1],sys.argv[2];ver=sys.argv[3] if len(sys.argv)>3 else None;d=os.path.dirname(os.path.abspath(__file__))
tmp=out+'.tmp';subprocess.check_call([sys.executable,d+'/patch_bg17.py',src,tmp]);s=open(tmp,encoding='utf8').read();os.remove(tmp)
k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1
for name,f in(('NL25','nl25.js'),('PK25','pk25.js')):
    if not os.path.exists(d+'/'+f):continue
    js=open(d+'/'+f,encoding='utf8').read();a='// ========== %s: '%name;b='// ========== %s end ==========\n'%name;assert js.count(b)==1 and js.startswith(a)
    if a in s:
        i=s.index(a);j=s.index(b)+len(b);s=s[:i]+js+s[j:]
    else:s=s.replace(k,'\n'+js.rstrip('\n')+k) if False else s.replace(k,'\n'+js+k)
assert s.index('// ========== GW24 end')<s.index('// ========== NL25: ')<s.index(k)
if ver:
    m=re.search(r'(id="ver">)(v[\d.]+)(</div>)',s);assert m;s=s[:m.start(2)]+ver+s[m.end(2):]
open(out,'w',encoding='utf8').write(s);print('ok',len(s)-len(open(src,encoding='utf8').read()))
