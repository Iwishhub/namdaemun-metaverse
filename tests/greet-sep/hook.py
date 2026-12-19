import sys
s=open(sys.argv[1]).read();k='// ---------- loop'
s=s.replace(k,"window.__T={era:(id)=>setEra(id),g:(n,t)=>rx9Greet(n,t),A:()=>({npcs,crowd,idlers,plazaWalkers,EWALK})};{const _a=animate;animate=function(p,sp,dt){if(p){p.__sp=sp}return _a(p,sp,dt)}}\n"+k,1)
open(sys.argv[2],'w').write(s)
