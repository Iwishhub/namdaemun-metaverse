// ---- v10.2xx UG26 (v12 plan, check team round 7 item 11: walkers still move 1.4-3.1 m at once) ----
// The cause is the old way-out for stuck path walkers (unstick: 1.5-12 m on and/or onto another lane, up to 4.6 m sideways). JP21
// undoes such a jump only within 40 m of the player, but in the market about half of them (19 of 39 a minute) were on screen at
// 43-61 m. Now unstick itself checks: when the walker is drawn and either the old or the new spot is on screen at any distance, the
// move is undone and the walker turns back after a short pause. Someone undone twice within 8 s is stuck both ways: a move of up to
// 3 m is then kept but walked (drawn sliding from the old spot over d/1.3 s while the legs keep walking); a longer one stays undone.
// Out of sight it works as before (that is what frees real dead ends).
const UG26={st:{n:0,undo:0,off:0,walk:0,max:0},W:new WeakMap(),A:new Set()};window.UG26=UG26;
{const _u=unstick;unstick=function(n){if(!n||!n.path||!n.g||n.dj)return _u(n);const g=n.g.position,ax=g.x,az=g.z,s0=n.s,l0=n.lat,lz=n.lat0,d0=n.dir;
  _u(n);UG26.st.n++;const[bx,bz]=walkPos(n),d=Math.hypot(bx-ax,bz-az);if(d<=.9)return;
  if(n.g.visible&&(e9InView(ax,az)||e9InView(bx,bz))){const now=performance.now()/1000;let u=(UG26.W.get(n)||[]).filter(t=>now-t<8);
   if(u.length>=2&&d<=3){n.ug26={x:ax,z:az,t0:now,T:Math.max(.6,d/1.3)};UG26.A.add(n);UG26.W.set(n,[]);UG26.st.walk++;return}
   n.s=s0;n.lat=l0;n.lat0=lz;
   // the 6 s no-progress check moves them 14 m on just before calling unstick: take that back too
   {const[cx,cz]=walkPos(n);if(Math.hypot(cx-ax,cz-az)>3){const s1=Math.max(0,Math.min(n.path.L,s0-d0*14)),k=n.s;n.s=s1;const[ex,ez]=walkPos(n);if(Math.hypot(ex-ax,ez-az)>3)n.s=k}}
   n.dir=-d0;n.stk=0;n.wt8=0;n.stop=Math.max(n.stop||0,.4+rnd()*.4);u.push(now);UG26.W.set(n,u);UG26.st.undo++}
  else{UG26.st.off++;if(d>UG26.st.max)UG26.st.max=+d.toFixed(2)}}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene&&UG26.A.size)try{const now=performance.now()/1000;for(const n of UG26.A){const w=n.ug26;if(!w||!n.g){UG26.A.delete(n);continue}const k=Math.min(1,(now-w.t0)/w.T),g=n.g.position;if(k>=1){n.ug26=null;UG26.A.delete(n);continue}g.x=w.x+(g.x-w.x)*k;g.z=w.z+(g.z-w.z)*k}}catch(e){}return _r(s,c)}}
