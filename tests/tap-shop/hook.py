import sys
s=open(sys.argv[1]).read();k='// ---------- loop'
s=s.replace(k,"window.__T={cam:()=>camera,shops:()=>shops,mk:()=>markers,V:THREE.Vector3,era:id=>setEra(id)};\n"+k,1)
open(sys.argv[2],'w').write(s)
