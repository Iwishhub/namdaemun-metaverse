// ---- v10.2xx SS28 (user pick 2026-12-26 '골목 남은 막힘 + 이유 있는 멈춤') ----
// (1) in JP21 (inline): at most one back-turn per walker every 2 s. tests/stand-spot/trace.js showed the walkers standing 30-50 s in
//     the market alley (70,-94 in 1950 and 1897) flipping direction every frame: pressed from both sides, each step counted as
//     'pushed back' and JP21 turned them round again (90 flips in 90 frames).
// (2) here: a walker on screen who still has not got 0.4 m anywhere in 3 s (and is not already pausing) gets a reason for it: one of
//     the N12 'imperfect' moments, a look around (1897: always; elsewhere 40%) or a small fidget (watch, pocket, look up, chin...),
//     at most once per 8 s per walker. Off screen nothing happens.
const SS28={st:{why:0,pause:0,fidget:0,err:0}};window.SS28=SS28;
function ss28Pass(){if(typeof npcs==='undefined'||typeof n12Imperfect!=='function')return;const now=performance.now()/1000,t=(window.EMO9&&EMO9.t)||now;
 for(const n of npcs){if(!n||!n.path||!n.g||!n.g.visible||n.dj||n.cd10h)continue;const g=n.g.position;
  if(n.stop>0||n.n12||(typeof TK19!=='undefined'&&TK19.P.has(n))){n.ss28=null;continue}
  const h=n.ss28;if(!h||Math.hypot(g.x-h.x,g.z-h.z)>.4){n.ss28={x:g.x,z:g.z,t:now};continue}
  if(now-h.t<3||(n.ss28c||0)>now||!e9InView(g.x,g.z))continue;
  const k=era==='1897'||rnd()<.4?'pause':'fidget';n.ss28c=now+8;n.ss28={x:g.x,z:g.z,t:now};
  try{n12Imperfect(n,t,k);SS28.st.why++;SS28.st[k]++}catch(e){SS28.st.err++}}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{ss28Pass()}catch(e){}return _r(s,c)}}
