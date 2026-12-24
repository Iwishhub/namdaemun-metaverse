// ---- v10.2xx JP21 (user 2026-12-24: "some runners get caught on a wall, stuck, then suddenly dash off"; check team round 7, item 11: "a person walking 9-11 m ahead moves 1.8-3.1 m at once", three times) ----
// The way-out code for path walkers who get stuck (unstick: 1.5-12 m further on or onto another lane; after 3 tries 14 m on) also
// ran right in front of the player, so someone in plain view jumped. Now a jump like that near the player (40 m) where either spot
// is on screen is undone: the walker stays where they were and turns back the way they came (a short pause first). Out of sight the
// way-out works as before; a walker undone four times in 20 s is only let go once both spots are off screen.
const JP21={W:new WeakMap(),st:{undo:0,let:0,max:0}};window.JP21=JP21;
function jp21Pass(){if(!player||typeof npcs==='undefined')return;const now=performance.now()/1000,R=40;
 for(const n of npcs){if(!n||!n.g||!n.path)continue;const g=n.g.position;let q=JP21.W.get(n);
  const near=n.g.visible&&Math.abs(g.x-pos.x)<R&&Math.abs(g.z-pos.z)<R;
  if(!near||n.dj||n.cd10h||(typeof TK19!=='undefined'&&TK19.P.has(n))){if(q)JP21.W.delete(n);continue}
  if(q&&q.path===n.path&&q.era===era){const d=Math.hypot(g.x-q.x,g.z-q.z);
   if(d>.9){if(d>JP21.st.max)JP21.st.max=d;q.u=q.u.filter(t=>now-t<20);
    const seen=e9InView(q.x,q.z)||e9InView(g.x,g.z);
    if(seen){n.s=q.s;n.lat=q.lat;if(q.lat0!=null)n.lat0=q.lat0;n.dir=-q.dir;n.stk=0;n.pw8=0;n.pwn=0;n.pwx=q.x;n.pwz=q.z;n.px=q.x;n.pz=q.z;
     g.x=q.x;g.z=q.z;n.stop=Math.max(n.stop||0,q.u.length>=3?1.2:.5);q.u.push(now);JP21.st.undo++}
    else JP21.st.let++}}
  // grinding: the walk code's own stuck clock (n.stk, game time) rises while someone treads against a wall, a stall or a shelf;
  // at 1.6 s they were thrown elsewhere. Turn them back after half a second instead.
  if(!(n.stop>0)&&(n.stk||0)>.5){n.dir*=-1;n.stk=0;n.pw8=0;n.wt8=0;n.stop=Math.max(n.stop||0,.3);JP21.st.turn=(JP21.st.turn||0)+1}
  // backing off: when the spot ahead is not free the walk code pushes them back along the path at 1.5x their pace, still facing the
  // way they were going (they ran backwards). Turn them round instead, so they walk away facing where they go.
  if(q&&q.path===n.path&&q.dir===n.dir&&!(n.stop>0)&&(n.s-q.s)*n.dir<-.004){n.dir*=-1;n.stk=0;n.wt8=0;JP21.st.back=(JP21.st.back||0)+1}
  if(!q){q={u:[]};JP21.W.set(n,q)}q.x=g.x;q.z=g.z;q.s=n.s;q.lat=n.lat;q.lat0=n.lat0;q.dir=n.dir;q.path=n.path;q.era=era}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{jp21Pass()}catch(e){}return _r(s,c)}}
JP21.sum=()=>({...JP21.st,max:+JP21.st.max.toFixed(2)});
