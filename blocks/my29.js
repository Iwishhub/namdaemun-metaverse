/* MY29 기분의 이유 (NPC 3단계, 2026-12-29 사용자 카드 선택): when the market mood has a place behind it (a street show, a sale), someone near you
   turns to it and points while saying why (MD18 lines, all four languages); a line with no place gets a matching small gesture (laugh, chin, look).
   Also once soon after a new show/sale starts. Standing people with a 'point' pose in their activity, else a path walker who stops for 2.6 s. */
const MY29={on:1,st:{point:0,mood:0,say:0,walker:0,skip:0},A:new Set(),k:'',due:0};window.MY29=MY29;
function my29Face(P,x,z){const g=P.g.position;return Math.atan2(x-g.x,z-g.z)}
function my29Show(P,why){if(!MY29.on||!P||!P.g)return;const now=(window.EMO9&&EMO9.t)||performance.now()/1000,S=MD18.src,walker=P.dir!=null&&P.s!=null&&P.path;
 if(S&&(why==='busk'||why==='sale')&&Math.hypot(P.g.position.x-S.x,P.g.position.z-S.z)>2){
  if(walker){P.stop=Math.max(P.stop||0,2.6);P.pk8='point';if(!isFinite(P.ph8)){if(P.ph8&&P.ph8.isMesh)P.ph8.visible=false;P.ph8=rnd()*6}MY29.st.walker++}
  else{P.pk='point';P.pt=2.4}
  P.my29={x:S.x,z:S.z,t0:now,t1:now+2.4,ry0:P.g.rotation.y,w:!!walker};MY29.A.add(P);MY29.st.point++;return}
 if(walker)return;const M=MODES[P.act]||[];const k=why==='up'||why==='busk'?'laugh':why==='down'?(M.includes('chin')?'chin':'look'):why==='rush'||why==='sale'?'look':why==='calm'?'stretch':'';
 if(k&&M.includes(k)){P.pk=k;P.pt=2.2;MY29.st.mood++}}
function my29Pick(S){const C=[];const ok=P=>P&&P.g&&P.g.visible&&!P.ev9&&!P.n12&&!P.cv9&&!P.my29&&!P.dg10;
 for(const P of (MD18.L||[])){if(!ok(P))continue;const d=P.g.position.distanceTo(pos);if(d<2.5||d>18)continue;if(typeof e9InView==='function'&&!e9InView(P.g.position.x,P.g.position.z))continue;
  if(Math.hypot(P.g.position.x-S.x,P.g.position.z-S.z)>S.r)continue;
  if(!P.w8&&P.act&&P.act!=='vend'&&P.act!=='cook'&&P.act!=='staff'&&(MODES[P.act]||[]).includes('point'))C.push([0,P]);
  else if(P.dir!=null&&P.s!=null&&P.path&&!(P.stop>0)&&!P.n11)C.push([1,P])}
 C.sort((a,b)=>a[0]-b[0]);const best=C.filter(c=>c[0]===(C[0]&&C[0][0]));return best.length?best[Math.floor(rnd()*best.length)][1]:null}
function my29Pass(){if(!MY29.on||typeof MD18==='undefined'||!player)return;const now=(window.EMO9&&EMO9.t)||performance.now()/1000,dt=Math.min(.1,now-(MY29.lt||now));MY29.lt=now;
 // a new place to talk about: someone says why, once, a moment after it starts
 const S=MD18.src,k=S&&(MD18.why==='busk'||MD18.why==='sale')?Math.round(S.x)+','+Math.round(S.z):'';
 if(k&&k!==MY29.k){MY29.k=k;MY29.due=now+1.2+rnd()*1.5}else if(!k)MY29.k='';
 if(MY29.due&&now>MY29.due){MY29.due=0;const P=my29Pick(S);if(P){const Ls=mdLines()[MD18.why];if(Ls){emote(P,Ls[Math.floor(rnd()*Ls.length)],2,0);MY29.st.say++}my29Show(P,MD18.why)}else MY29.st.skip++}
 // turn the pointer to the place, then back
 for(const P of MY29.A){const R=P.my29;if(!R||!P.g.visible){if(R)P.g.rotation.y=R.ry0;P.my29=null;MY29.A.delete(P);continue}
  const back=now>R.t1,want=back?(R.w?P.g.rotation.y:R.ry0):my29Face(P,R.x,R.z);R.ry=R.ry??P.g.rotation.y;
  let d=want-R.ry;d=Math.atan2(Math.sin(d),Math.cos(d));R.ry+=Math.sign(d)*Math.min(Math.abs(d),dt*6);P.g.rotation.y=R.ry;if(R.w)P.ry9=R.ry;
  // the free arm points (a person eating keeps the food hand): the activity pose may not have a point, so the arm is set last, faded in and out
  if(!R.w&&P.arms&&P.arms.length>1){const k=Math.max(0,Math.min(1,Math.min((now-R.t0)/.3,(R.t1-now)/.3)));if(R.h==null){const a0=P.arms[0],a1=P.arms[1],b0=Math.abs(a0.rotation.x)+(a0.el?Math.abs(a0.el.rotation.x):0),b1=Math.abs(a1.rotation.x)+(a1.el?Math.abs(a1.el.rotation.x):0);R.h=b1<=b0?1:0}
   if(k>0){const A=P.arms[R.h],sg=R.h===(P.nc?0:1)?-1:1;A.rotation.x+=(-1.8-A.rotation.x)*k;A.rotation.z+=(sg*.3-A.rotation.z)*k;if(A.el)A.el.rotation.x+=(-.05-A.el.rotation.x)*k}}
  if(back&&(R.w||Math.abs(d)<.05)){P.my29=null;MY29.A.delete(P)}}}
window.my29Show=my29Show;window.my29Pass=my29Pass;
// the arm must be set after every other pose step and just before the new bodies copy the pose, so this hook stays the outermost one
function my29Wrap(){MY29.wr=(MY29.wr||0)+1;const _r=renderer.render;const f=function(s,c){if(s===scene&&renderer.render===f)try{my29Pass()}catch(e){}return _r.apply(this,arguments)};f.my29=1;renderer.render=f}
my29Wrap();setInterval(()=>{if(!renderer.render.my29)my29Wrap()},1500);
