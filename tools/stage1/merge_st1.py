import sys
s=open(sys.argv[1],encoding='utf8').read();t=open('/home/user/s1/st1.js',encoding='utf8').read()
i=s.index("// ---------- v10.66 반실사 1단계");j=s.index("function st1Tick(dt){",i);j=s.index("\n",j)+1
s=s[:i]+t.rstrip("\n")+"\n"+s[j:]
a,b=sys.argv[3].split(':');x='<div id="ver">%s</div>';assert s.count(x%a)==1;s=s.replace(x%a,x%b)
open(sys.argv[2],'w',encoding='utf8').write(s)
