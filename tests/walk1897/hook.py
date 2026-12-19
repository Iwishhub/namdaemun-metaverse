import sys
s=open(sys.argv[1]).read();k='// ---------- loop'
s=s.replace(k,"window.__T={tour:()=>{localStorage.setItem('ndm-follow','true');startTour(TOURS.find(t=>t.id==='e1897'))},era:(id)=>setEra(id),A:()=>({EWALK,plazaWalkers,npcs,idlers,crowd}),GC:()=>[GC,GU,GV],pc:()=>{const gv=[Math.sin(GPHI),Math.cos(GPHI)],gu=[-27/42,32/42];return{c:[GC[0]+gu[0]*34+gv[0]*24,GC[1]+gu[1]*34+gv[1]*24],gv,gu}}};{const _a=animate;animate=function(p,sp,dt){if(p){p.__sp=sp;p.__n=(p.__n||0)+1}return _a(p,sp,dt)}}\n"+k,1)
open(sys.argv[2],'w').write(s)
