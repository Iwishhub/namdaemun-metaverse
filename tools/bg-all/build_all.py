import sys,subprocess,os
# build_all.py <live index.html> <out> "vA:vB" [lv file]  : LV17(blds 줄 바로 뒤) + BG17 + AL17(tick 앞, 이 순서)을 넣는다. 이미 있으면 바꿔 끼운다.
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3];here=os.path.dirname(os.path.abspath(__file__))
lvf=sys.argv[4] if len(sys.argv)>4 else None  # 층수는 도시정보팀이 확정한 값이 올 때만 넣는다
s=open(src,encoding='utf8').read();lv=open(lvf,encoding='utf8').read() if lvf else ''
b0='// ---------- LV17 begin';b1='// ---------- LV17 end ----------\n'
if b0 in s:
    i=s.index(b0);j=s.index(b1)+len(b1);s=s[:i]+lv+s[j:]
elif lv:
    i=s.index('\nconst blds=D.B.trim()');assert s.count('\nconst blds=D.B.trim()')==1;j=s.index('\n',i+1)+1;s=s[:j]+lv+s[j:]
a,b=ver.split(':');tmp=out+'.tmp'
open(tmp,'w',encoding='utf8').write(s)
subprocess.check_call([sys.executable,here+'/build.py',tmp,tmp,a+':'+b+'~'])
subprocess.check_call([sys.executable,here+'/al17/build.py',tmp,out,b+'~:'+b]);os.remove(tmp)
s2=open(out,encoding='utf8').read()
assert s2.index('// ========== BG17:')<s2.index('// ========== AL17:')<s2.index('\nfunction tick(){requestAnimationFrame(tick);')
assert s2.index('// ========== MG16:')<s2.index('// ========== BG17:')
print('ok',len(s2)-len(open(src,encoding='utf8').read()))
