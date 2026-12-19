import sys
src,dst,ver,old=sys.argv[1:5]
s=open(src).read()
def rep(a,b):
    global s
    assert s.count(a)==1,a[:60];s=s.replace(a,b)
# v10.139 RX12 (user: greeted walkers kept walking their way backwards while bowing): whoever is greeted or spoken to stops for the whole reaction
rep("if(n!==player&&n.s!=null)n.stop=Math.max(n.stop||0,(d||0)+(dur||1.6)+.4)}",
"if(n!==player&&n.s!=null)n.stop=Math.max(n.stop||0,(d||0)+(dur||1.6)+.4);/* v10.139 (user: a greeted passer-by kept walking their way backwards while bowing): plaza strollers and 1897 line walkers stop for the reaction too */if(n!==player&&k!=='look'&&!n.sit8){const T=(d||0)+(dur||1.6)+.4;n.rx12h=Math.max(n.rx12h||0,rx10Now()+T);if(n.w8)n.w8.wait=Math.max(n.w8.wait||0,T)}}")
rep("for(const p of plazaWalkers){if(p.sh10)continue;","for(const p of plazaWalkers){if(p.sh10)continue;if(p.rx12h&&p.rx12h>performance.now()/1000){animate(p,0,dt);continue}")
rep("if(!free(x,z)){n.s-=n.dir*n.sp*dt*1.5;","if(!free(x,z)&&!halt){n.s-=n.dir*n.sp*dt*1.5;")

# v10.139 SP12 (user: "NPCs overlap too much and look strange"): people who stop together kept standing inside one another
rep("const d=Math.hypot(dx,dz);if(d<.55){const push=Math.min(.6,(.55-d)*2)*dt*3;a.lat+=(a.lat>=b.lat?1:-1)*push;b.lat+=(a.lat>=b.lat?-1:1)*push;",
"const d=Math.hypot(dx,dz);if(d<.55){const push=Math.min(.6,(.55-d)*2)*dt*3,sa=a.lat>=b.lat?1:-1;a.lat+=sa*push;b.lat-=sa*push;/* v10.139 the spot they were drawn to moves with them, and two who stand still also part along the way (side room alone could not part two at the path's edge) */if(a.lat0!=null)a.lat0+=sa*push;if(b.lat0!=null)b.lat0-=sa*push;if(a.stop>0||b.stop>0){const ss=a.s>=b.s?1:-1;if(a.stop>0)a.s+=ss*push;if(b.stop>0)b.s-=ss*push};")
rep("try{sepTick(dt)}catch(e){}","try{sepTick(dt);sp12(dt)}catch(e){}")
rep("function sepTick(dt){","""// v10.139 SP12: standing people (onlookers, people eating, chatting, waiting) and plaza strollers near you keep a body's width apart; seated people,
// sellers at their stalls and anyone in a photo with you stay put and the others step off them. Path walkers are kept apart by sepTick.
const SP12={t:0,n:0};function sp12(dt){if((SP12.t+=dt)<.05)return;const h=SP12.t;SP12.t=0;const L=[],R=30;
 const add=(q,fix)=>{if(!q||!q.g||!q.g.visible||q===player||q.g.parent!==scene)return;const g=q.g.position;if(Math.abs(g.x-pos.x)>R||Math.abs(g.z-pos.z)>R)return;L.push([q,fix])};
 for(const q of idlers)add(q,!!(q.sit8||q.act==='vend'||q.act==='cook'||q.act==='staff'||q.w8||q.pg10));for(const q of plazaWalkers)add(q,false);for(const q of npcs)add(q,true);
 for(let i=0;i<L.length;i++){const[a,fa]=L[i];for(let j=i+1;j<L.length;j++){const[b,fb]=L[j];if(fa&&fb)continue;const A=a.g.position,B=b.g.position,dx=A.x-B.x,dz=A.z-B.z;if(Math.abs(dx)>.62||Math.abs(dz)>.62)continue;
  const m=(a.sit8||b.sit8)?.62:.5,d=Math.hypot(dx,dz);if(d>=m)continue;const ux=d>1e-3?dx/d:Math.cos(i),uz=d>1e-3?dz/d:Math.sin(i),k=Math.min(m-d,1.2*h);SP12.n++;
  if(fa){B.x-=ux*k;B.z-=uz*k}else if(fb){A.x+=ux*k;A.z+=uz*k}else{A.x+=ux*k/2;A.z+=uz*k/2;B.x-=ux*k/2;B.z-=uz*k/2}}}}
function sepTick(dt){""")
rep('<div id="ver">'+old+'</div>','<div id="ver">'+ver+'</div>')
open(dst,'w').write(s);print('ok')
