/* SC29 구경꾼 가장자리 (NPC 3단계, 2026-12-28 사용자 카드 선택): a path walker who stops to watch something (N11 watch, or an approacher once it has stopped) first steps to the side
   of the path nearer the happening, walking (up to 2 s), then stands there; afterwards it goes back to its own lane. */
const SC29={on:1,st:{side:0,stay:0,back:0}};window.SC29=SC29;
function sc29Pass(){if(!SC29.on||typeof npcs==='undefined')return;const now=performance.now()/1000;
 for(const n of npcs){if(!n||!n.path||!n.g)continue;const R=n.n11,S=n.sc29;
  if(S){const live=R&&R.ev===S.ev&&n.g.visible;
   if(S.wk){if(!live){if(!S.ap){if(S.l0==null)delete n.lat0;else n.lat0=S.l0}n.sc29=null;continue}{const dt=Math.min(.1,now-(S.lt||now)),d=S.to-n.lat,l=n.lat;n.lat+=Math.sign(d)*Math.min(Math.abs(d),dt*1.3);const[a,b]=walkPos(n);if(!free(a,b))n.lat=l}S.lt=now;if(now>S.wk||Math.abs(n.lat-S.to)<.15){n.stop=Math.max(.6,S.rem-(now-S.t0));S.wk=0}continue}
   if(!live||!(n.stop>0)){if(S.ap){if(R&&R.ev===S.ev&&R.lat!==undefined){if(R.lat==null)delete n.lat0;else n.lat0=R.lat}}else if(S.l0==null)delete n.lat0;else n.lat0=S.l0;n.sc29=null;SC29.st.back++}continue}
  if(!R||!(R.r==='watch'||(R.r==='approach'&&!R.wk))||!n.g.visible||!(n.stop>1.5)||n.cv9||n.dj||n.cd10h)continue;if(R.sc29)continue;R.sc29=1;
  const hw=(n.path.w||3)/2,[px,pz,dx,dz]=walkPos(n),side=Math.sign((R.x-px)*(-dz)+(R.z-pz)*dx)*Math.sign(n.dir)||1,l0=n.lat;let to=null;
  for(const c of[side*(hw-.4),side*(hw-.8),-side*(hw-.4),-side*(hw-.8)]){if(Math.abs(c-l0)<.35){to=null;break}n.lat=c;const[a,b]=walkPos(n),[a2,b2]=walkPos({...n,s:n.s+n.dir*1.2});n.lat=l0;if(free(a,b)&&free(a2,b2)&&!npcAt(a2,b2,n)){to=c;break}}
  if(to==null){SC29.st.stay++;continue}
  n.sc29={ev:R.ev,ap:R.r==='approach',l0:n.lat0,to,rem:n.stop,t0:now,wk:now+2,lt:now};n.lat0=to;n.stop=0;SC29.st.side++}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{sc29Pass()}catch(e){}return _r(s,c)}}
