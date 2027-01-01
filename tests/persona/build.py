# build: base html + SW30 (replace) + PS34 (insert or replace) -> out ; version label N
import sys,re,subprocess
base,out,N=sys.argv[1],sys.argv[2],int(sys.argv[3])
s=open(base).read()
B='/home/user/namdaemun-metaverse/blocks/'
sw=open(B+'sw30.js').read().strip().replace('v10.2xx SW30','v10.294 SW30 (v10.303: one "not my bus" per bus)')
i=s.find('// ---- v10.294 SW30');j=s.find('SW30.tick=sw_sw30Tick;}',i)+len('SW30.tick=sw_sw30Tick;}');assert i>0 and j>i;s=s[:i]+sw+s[j:]
ps=open(B+'ps34.js').read().strip().replace('v10.3xx PS34','v10.%d PS34'%N)
i=s.find('// ---- v10.30')
k=s.find('PS34 ',i) if i>0 else -1
if 'window.PS34=' in s:
  i=s.rfind('// ---- v10.',0,s.find('window.PS34='));e="err:PS34.err||''});}";j=s.find(e,i)+len(e);s=s[:i]+ps+s[j:]
else:
  a='\n}\n}\n</script>\n<div id="hitFx" hidden></div>';assert s.count(a)==1;s=s.replace(a,'\n'+ps+a,1)

gf=open(B+'gf35.js').read().strip().replace('v10.3xx GF35','v10.%d GF35'%N)
if 'window.GF35=' in s:
  i=s.rfind('// ---- v10.',0,s.find('window.GF35='));e="err:GF35.err||''});}";j=s.find(e,i)+len(e);s=s[:i]+gf+s[j:]
else:
  a='\n}\n}\n</script>\n<div id="hitFx" hidden></div>';assert s.count(a)==1;s=s.replace(a,'\n'+gf+a,1)
# group kinds at spawn (GF35): tag each unit, and turn 12 lone shoppers into 2 pairs of women shopping, 2 elderly couples, 1 lunch group of coworkers
R=[("p.lead=o.flag&&k===0;","p.lead=o.flag&&k===0;p.gt9=o.gt||null;"),
 ("for(let i=0;i<40;i++)unit(1,'kr',{talk:'kr',","for(let i=0;i<28;i++)unit(1,'kr',{talk:'kr',"),
 ("for(let i=0;i<12;i++)unit(2,'kr',{talk:'kr',fem:k=>k===0,","for(let i=0;i<12;i++)unit(2,'kr',{gt:'couple',talk:'kr',fem:k=>k===0,"),
 ("for(let i=0;i<5;i++)unit(3,'kr',{talk:'kr',","for(let i=0;i<5;i++)unit(3,'kr',{gt:'friends',talk:'kr',"),
 ("unit(9,'kr',{talk:k=>k?'kr':'tour',","unit(9,'kr',{gt:'tour',talk:k=>k?'kr':'tour',"),
 ("for(let i=0;i<5;i++)unit(i<3?3:2,'kr',{talk:","for(let i=0;i<5;i++)unit(i<3?3:2,'kr',{gt:'family',talk:"),
 ("unit(6,'kr',{talk:'kr',sc:.9,","unit(6,'kr',{gt:'school',talk:'kr',sc:.9,"),
 ("unit(6,'fx',{nat:'CN',flag:1,","unit(6,'fx',{gt:'tour',nat:'CN',flag:1,"),
 (" // v10.25 families:"," // v10.3xx GF35 more kinds of company: two women shopping arm in arm, elderly couples, coworkers out for lunch\n for(let i=0;i<2;i++)unit(2,'kr',{gt:'shop2',talk:'kr',fem:true,sp:.78+rnd()*.1,acc:p=>acc(p,'shop')});\n for(let i=0;i<2;i++)unit(2,'kr',{gt:'elder',talk:'kr',old:1,sp:.62+rnd()*.08,fem:k=>k===0,acc:(p,k)=>{if(k===0)acc(p,'shop')}});\n unit(4,'kr',{gt:'cowork',talk:'kr',sp:1.0,fem:k=>k===1,top:()=>pick(['#2f3440','#3b4452','#e8e6e0','#4a5568']),bot:()=>pick(['#2b2b30','#3a3f4a']),acc:()=>{}});\n // v10.25 families:")]
if 'p.gt9=' not in s:
  for a,b in R:
    assert s.count(a)==1,a;s=s.replace(a,b,1)
open(out,'w').write(s)
sc=re.findall(r'<script(?![^>]*src)[^>]*>([\s\S]*?)</script>',s);bad=0
for c in sc:
  if 'importmap' in c[:50]:continue
  open('/tmp/sc.js','w').write(c);r=subprocess.run(['node','-e','new Function(require("fs").readFileSync("/tmp/sc.js","utf8"))'],capture_output=True,text=True)
  if r.returncode:bad+=1;print(r.stderr[-300:])
print('bad',bad,'gf',s.count('window.GF35='),'gt',s.count('p.gt9='),'ps34',s.count('window.PS34='),'sw',s.count('I.nmD=1'))
