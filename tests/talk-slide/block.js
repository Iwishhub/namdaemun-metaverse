// ---- v10.2xx TK19 (user 2026-12-24: "a passer-by I talk to looks at me but keeps sliding on the way they were going while answering") ----
// Measured every 0.1 s: about 1 in 7 stopped walkers in every era drifted 0.2-2.6 m with their legs still (1 in 3 of those spoken to).
// Causes: a halted path walker still ran its "step aside for the one ahead" line change and the "two standing people part along the path"
// push (sepTick); a waiting era walker still stepped off the line for passers (w97o / w97sep) and was eased back without walking;
// standing people near you were nudged apart (sp12). Also the halted walker's body snapped sideways to the path, the face turned
// only by the reaction blend, and the friends of a group walked on alone.
// Now a walker who reacts to the player (anything rx10Do does except a glance) is pinned: same spot, same place on the path, the
// body turns smoothly to face the player, legs standing; friends of the same group within 4 m wait and look at them. When it ends the
// walker turns back the way they were going over a moment and walks on from where they stood. Vendors and seated people are not touched.
const TK19={P:new Map(),A:new Map(),st:{pin:0,mate:0,fix:0,max:0},on:1,t:0};window.TK19=TK19;
function tk19Walker(n){return !!n&&n!==player&&!!n.g&&!n.sit8&&((n.dir!=null&&n.s!=null&&!!n.path)||!!n.w8||(typeof plazaWalkers!=='undefined'&&n.c&&n.r!=null&&plazaWalkers.includes(n)))}
function tk19Pin(n,u,who){if(!TK19.on||!tk19Walker(n))return;let p=TK19.P.get(n);const g=n.g.position;
 if(!p){p={x:g.x,z:g.z,s:n.s,lat:n.lat,lat0:n.lat0,dir:n.dir,ry:n.g.rotation.y,u:0,who:who||null};TK19.P.set(n,p);TK19.A.delete(n);if(who)TK19.st.mate++;else TK19.st.pin++}
 p.u=Math.max(p.u,u);if(!who)p.who=null;
 if(n.dir!=null&&n.s!=null)n.stop=Math.max(n.stop||0,u-rx10Now());if(n.w8)n.w8.wait=Math.max(n.w8.wait||0,u-rx10Now());n.rx12h=Math.max(n.rx12h||0,u)}
{const _rd=rx10Do;rx10Do=function(n,k,dur,d,o){_rd(n,k,dur,d,o);try{if(k==='look'||!tk19Walker(n))return;const u=rx10Now()+(d||0)+(dur||1.6)+.4;tk19Pin(n,u);
  if(n.g9!=null)for(const L of[npcs,EWALK,plazaWalkers])for(const m of L)if(m!==n&&m.g9===n.g9&&m.g&&m.g.visible&&Math.hypot(m.g.position.x-n.g.position.x,m.g.position.z-n.g.position.z)<4)tk19Pin(m,u,n)}catch(e){}}}
// N11 "I saw you there" talk holds a walker with stop=4: pin that too
function tk19Scan(now){for(const n of npcs){const R=n.n11;if(R&&R.r==='talk'&&n.g.visible&&now<R.until+.3&&!TK19.P.has(n))tk19Pin(n,R.until+.3)}}
function tk19Apply(){const now=rx10Now(),dt=Math.min(.1,Math.max(0,now-(TK19.t||now)));TK19.t=now;if(!player)return;
 if((TK19.sc=(TK19.sc||0)+dt)>.25){TK19.sc=0;try{tk19Scan(now)}catch(e){}}
 for(const[n,p]of TK19.P){const g=n.g.position;
  /* the walker's own hold runs on game time, which falls behind the clock when frames are slow: release only when both have ended */const own=(n.dir!=null&&n.s!=null&&n.stop>.1)||(n.w8&&n.w8.wait>.1);if((now>p.u&&!(own&&now<p.u+8))||!n.g.visible||!n.g.parent){TK19.P.delete(n);if(n.g.visible)TK19.A.set(n,{ry:p.ry,t:now});continue}
  const e=Math.hypot(g.x-p.x,g.z-p.z);if(e>.004){TK19.st.fix++;if(e>TK19.st.max)TK19.st.max=e;g.x=p.x;g.z=p.z;
   // the walk code may have put a walking stride on them this frame: back to standing
   if(n.w8||n.c){try{animate(n,0,0);if(n.carry8&&typeof headCarryPose==='function')headCarryPose(n)}catch(x){}}}
  if(n.dir!=null&&p.s!=null){n.s=p.s;n.lat=p.lat;if(p.lat0!=null)n.lat0=p.lat0;n.dir=p.dir;n.px=p.x;n.pz=p.z;if(now<p.u)n.stop=Math.max(n.stop||0,.05)}
  if(n.w8&&now<p.u)n.w8.wait=Math.max(n.w8.wait||0,.05);
  const tx=p.who&&p.who.g?p.who.g.position.x:pos.x,tz=p.who&&p.who.g?p.who.g.position.z:pos.z,want=Math.atan2(tx-p.x,tz-p.z);
  p.ry+=Math.atan2(Math.sin(want-p.ry),Math.cos(want-p.ry))*Math.min(1,dt*(p.who?4:6));n.g.rotation.y=p.ry}
 // anyone else standing (browsing, watching, letting someone by, resting at the end of a line) who is still pushed a little by the
 // keep-apart and step-aside code takes steps for it instead of gliding with the legs still
 {const W=TK19.W||(TK19.W=new WeakMap()),R=40;for(const L of[npcs,EWALK,plazaWalkers])for(const n of L){if(!n||!n.g||!n.g.visible||TK19.P.has(n)||!n.legs||!n.legs[0])continue;const g=n.g.position;if(Math.abs(g.x-pos.x)>R||Math.abs(g.z-pos.z)>R){W.delete(n);continue}
  const held=(n.dir!=null&&n.s!=null&&n.stop>0)||(n.w8&&n.w8.wait>0)||((n.rx12h||0)>now);let q=W.get(n);if(!q){W.set(n,{x:g.x,z:g.z,k:0,mine:0,v:0});continue}const mv=Math.hypot(g.x-q.x,g.z-q.z);q.x=g.x;q.z=g.z;
  if(!held||dt<=0){q.k=0;q.mine=0;continue}const v=mv/dt;if(v>.08){q.k=now+.3;q.v=v}
  if(now>=q.k){if(q.mine){try{animate(n,0,dt)}catch(x){}q.mine=0}continue}
  if(!q.mine&&Math.abs(n.legs[0].rotation.x)+Math.abs(n.legs[1].rotation.x)>.06)continue;// their own code is already stepping
  try{animate(n,Math.max(.45,Math.min(.9,q.v)),dt);if(n.carry8&&typeof headCarryPose==='function')headCarryPose(n);q.mine=1;TK19.st.step=(TK19.st.step||0)+1}catch(x){}}}
 // after: turn back to the way they go over about half a second instead of snapping
 for(const[n,a]of TK19.A){if(now-a.t>.7||!n.g.visible){TK19.A.delete(n);continue}const tg=n.g.rotation.y;a.ry+=Math.atan2(Math.sin(tg-a.ry),Math.cos(tg-a.ry))*Math.min(1,dt*7);n.g.rotation.y=a.ry}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{tk19Apply()}catch(e){}return _r(s,c)}}
TK19.__a=tk19Apply;TK19.sum=()=>({pinned:TK19.P.size,...TK19.st,max:+TK19.st.max.toFixed(2)});
