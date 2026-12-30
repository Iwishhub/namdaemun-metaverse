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
open(out,'w').write(s)
sc=re.findall(r'<script(?![^>]*src)[^>]*>([\s\S]*?)</script>',s);bad=0
for c in sc:
  if 'importmap' in c[:50]:continue
  open('/tmp/sc.js','w').write(c);r=subprocess.run(['node','-e','new Function(require("fs").readFileSync("/tmp/sc.js","utf8"))'],capture_output=True,text=True)
  if r.returncode:bad+=1;print(r.stderr[-300:])
print('bad',bad,'ps34',s.count('window.PS34='),'sw',s.count('I.nmD=1'))
