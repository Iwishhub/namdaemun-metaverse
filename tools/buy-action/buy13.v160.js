// ---- v10.160 BUY13 (user: "when buying, a front shot of the character if possible, and an event or action tied to the thing is a must") ----
// every bought (or newly put on) thing: the camera comes round to the front, framed on where the thing is, and the character does something
// with it: settles a hat, pushes up glasses, straightens a scarf, looks down at new clothes and shows both sides, tries the shoes with a toe tap,
// shows the bag over the shoulder, looks at a ring, touches an earring, smells flowers, takes a picture with a new camera; the seller reacts
const BUY13={t:0};
function buy13Env(t,d){const a=Math.min(1,Math.max(0,t/.55)),b=Math.min(1,Math.max(0,(d-t)/.6));return a*a*(3-2*a)*b*b*(3-2*b)}
function buy13Plan(P,k,sub,n){const M=new THREE.Vector3();P.g.updateMatrixWorld(true);const F=eat11Mouth(P,M),a0=new THREE.Vector3(),a1=new THREE.Vector3();P.arms[0].getWorldPosition(a0);P.arms[1].getWorldPosition(a1);
 const S=a1.clone().sub(a0);S.y=0;S.normalize();const up=new THREE.Vector3(0,1,0),T=(f,s,u)=>M.clone().addScaledVector(F,f).addScaledVector(S,s).addScaledVector(up,u);
 const pl={k,sub,n,arm:[null,null]},solve=(i,Tg)=>{const mk=eat12Mark(P,i),A=P.arms[i],r0=[A.rotation.x,A.rotation.y,A.rotation.z,A.el?A.el.rotation.x:0,A.el?A.el.rotation.z:0],
   p0=i?[-1.2,-.4,.1,-1.9,-.3]:[-1.2,.4,-.1,-1.9,.3],r=eat12Solve(P,i,mk,Tg,p0);A.rotation.set(r0[0],r0[1],r0[2]);if(A.el)A.el.rotation.set(r0[3],0,r0[4]);mk.parent.remove(mk);pl.arm[i]=r.p};
 // where the camera frames (height above the feet as a share of the eye height) and how far it stands
 const eye=M.y-P.g.position.y;let fy=.92,d=1.35,say='✨';
 if(k==='hat'){solve(0,T(.02,-.1,.17));solve(1,T(.02,.1,.17));say=TC('딱 맞아요!')}
 else if(k==='glasses'){solve(1,T(.1,.015,.065));say=sub==='sun'?'😎':TC('잘 보여요!')}
 else if(k==='scarf'){solve(0,T(.07,-.05,-.13));solve(1,T(.07,.05,-.13));fy=.85;say=TC('따뜻해요')}
 else if(k==='ear'){solve(1,T(-.02,.085,.02));say=TC('반짝반짝')}
 else if(k==='ring'){solve(1,T(.27,.03,-.2));fy=.82;say='💍'}
 else if(k==='top'||k==='bottom'){solve(0,T(.02,-.17,-.68));solve(1,T(.02,.17,-.68));fy=k==='top'?.7:.5;d=2.5;say=TC('잘 어울려요?')}
 else if(k==='shoes'){fy=.45;d=2.6;say=TC('발이 편해요!')}
 else if(k==='bag'){solve(1,T(.05,.1,-.22));fy=.72;d=2.1;say=TC('넉넉하게 들어가요')}
 else if(k==='cam'){solve(0,T(.14,-.05,.06));solve(1,T(.14,.05,.06));pl.ct=T(.12,0,.07);say=TC('찰칵!')}
 else if(k==='hand'&&sub==='flower'){solve(0,T(.11,-.02,-.17));pl.lvl=-.45;fy=.88;say=TC('향긋해요')}
 else if(k==='hand'&&sub==='umbrella'){solve(0,T(.17,-.06,-.42));pl.lvl=0;say='☂';fy=1.02;d=2.4}
 else if(k==='hand'&&sub==='pot'){solve(0,T(.28,-.03,-.3));pl.lvl=0;fy=.88;d=1.7;say=TC('잘 키울게요')}
 else if(k==='hand'){solve(0,T(.3,-.06,-.3));fy=.78;d=1.6;say=TC('마음에 들어요')}
 pl.ct=pl.ct||null;if(k==='hand'&&(sub==='flower'||sub==='pot'||sub==='umbrella')){pl.hg=null;P.arms[0].traverse(o=>{if(!pl.hg&&o!==P.arms[0]&&o.isGroup&&o.userData.wear&&!o.userData.shopBag&&o.children.length)pl.hg=o});if(pl.hg){pl.hp=pl.hg.position.clone();pl.hq=pl.hg.quaternion.clone();pl.hm=eat12Mark(P,0)}}pl.fy=fy*eye;pl.d=d*(P.age8==='child'?.8:1);pl.say=say;return pl}
{const _s=showcase;showcase=function(kind,name){_s(kind,name);if(!SHOW||kind==='eat'||!player)return;
  try{const kd=itemKind(String(name||'')),P=player;SHOW.b13=buy13Plan(P,kind==='cam'?'cam':kd[0],kd[1],name);SHOW.dur=Math.max(SHOW.dur,4.8);h50Face(P,'happy');
   // the seller nearby answers the purchase
   const recent=performance.now()-BUY13.t<2500,sh=near&&near.s,v=recent&&sh&&typeof rx9VendorOnly==='function'?rx9VendorOnly(sh):null;
   if(v){const wearK=/hat|glasses|scarf|top|bottom|shoes|ear|ring|bag/.test(SHOW.b13.k);setTimeout(()=>{try{rx10Do(v,'face',3,0);rx10Do(v,'nod',1.2,.4);emote(v,TC(wearK?'아이고, 잘 어울리네요!':'잘 쓰세요!'),2.2,1)}catch(e){}},1400)}}catch(e){console.warn('buy13',e)}}}
{const _e=endShow;endShow=function(){const B=SHOW&&SHOW.b13,P=player;_e();if(B&&P){try{h50Face(P,null);P.head.rotation.set(0,0,0);for(const A of P.arms){A.rotation.set(0,0,0);if(A.el)A.el.rotation.set(0,0,0)}if(B.cb&&B.cp)B.cb.position.copy(B.cp);if(B.hg){B.hg.position.copy(B.hp);B.hg.quaternion.copy(B.hq)}if(B.hm&&B.hm.parent)B.hm.parent.remove(B.hm);for(const L of P.legs||[]){L.rotation.x=0;if(L.kn)L.kn.rotation.x=0}}catch(e){}}}}
{const _a=buyNow;buyNow=function(){BUY13.t=performance.now();return _a.apply(this,arguments)}}
{const _a=buyCart;buyCart=function(){BUY13.t=performance.now();return _a.apply(this,arguments)}}
if(typeof h50Buy==='function'){const _a=h50Buy;h50Buy=function(){BUY13.t=performance.now();return _a.apply(this,arguments)}}
{const _c=showCam;showCam=function(dt){_c(dt);const S=SHOW,P=player;if(!S||!S.b13||!P)return;const B=S.b13,t=S.t,w=buy13Env(t,S.dur),h=S.h;
  // the front shot: straight on, a little to the side, at the height of the thing
  const e0=Math.min(1,t/.7),e=e0*e0*(3-2*e0),d=2.4+(B.d-2.4)*e,ch=h+.35+(.12-.35)*e,gy=P.g.position.y,ty=gy+B.fy;
  camera.position.set(pos.x+Math.sin(ch)*d,pos.y+1.55+(ty+.08-pos.y-1.55)*e,pos.z+Math.cos(ch)*d);camera.lookAt(pos.x,pos.y+1.2+(ty-pos.y-1.2)*e,pos.z);
  // no full spin: face the camera, show the sides with a gentle turn where it suits the thing
  let yaw=0;if(B.k==='top'||B.k==='bottom')yaw=.6*Math.sin(t*2.1)*w;else if(B.k==='bag')yaw=2.3*Math.max(0,Math.sin(Math.min(1,Math.max(0,(t-1)/2.6))*Math.PI))*w;else if(B.k==='ear')yaw=-.35*w;P.g.rotation.y=h+yaw;
  for(let i=0;i<2;i++){const p=B.arm[i];if(!p)continue;const A=P.arms[i];let k=w;
   if(B.k==='glasses')k=w*(.88+.12*Math.sin(t*7));if(B.k==='hat')k=w*(t<2.6?1:.97+.03*Math.sin(t*9));
   const c=[A.rotation.x,A.rotation.y,A.rotation.z,A.el?A.el.rotation.x:0,A.el?A.el.rotation.z:0],L=j=>c[j]+(p[j]-c[j])*k;A.rotation.set(L(0),L(1),L(2));if(A.el)A.el.rotation.set(L(3),0,L(4))}
  const H=P.head;if(B.k==='top'||B.k==='bottom'){H.rotation.x=(t<1.8?.38:.05)*w}else if(B.k==='shoes'){H.rotation.x=.42*w}else if(B.k==='ring'||(B.k==='hand'&&B.sub!=='flower'&&B.sub!=='umbrella')){H.rotation.x=.12*w}else if(B.k==='ear'){H.rotation.z=.16*w}else if(B.k==='scarf'){H.rotation.x=-.08*w}
  if(B.k==='shoes'&&P.legs&&P.legs[1]){const tap=Math.max(0,Math.sin((t-.8)*4.2))*(t>.8&&t<3.8?1:0)*w,L=P.legs[1];L.rotation.x=-.45*tap;if(L.kn)L.kn.rotation.x=.75*tap}
  // the old showcase raised the right arm for hand things and cameras; here the hand that holds the thing moves, the other rests
  if((B.k==='hand'||B.k==='cam')&&!B.arm[1]){const A=P.arms[1];A.rotation.set(A.rotation.x*(1-w),A.rotation.y*(1-w),A.rotation.z*(1-w));if(A.el)A.el.rotation.set(A.el.rotation.x*(1-w),0,A.el.rotation.z*(1-w))}
  if(B.hg&&B.hm&&B.hg.parent){B.hm.getWorldPosition(EAT11.f);const L=B.hg.parent.worldToLocal(EAT11.f.clone());B.hg.position.copy(B.hp).lerp(L,w);if(w>.02){eat10Level(B.hg,(B.lvl||0)*w)}else B.hg.quaternion.copy(B.hq)}
  // the camera comes off the chest to the eyes
  if(B.k==='cam'&&P.wear){if(!B.cb){P.wear.traverse(o=>{const g=o.geometry;if(!B.cb&&g&&g.type==='BoxGeometry'&&g.parameters.width===.14&&g.parameters.height===.09)B.cb=o});if(B.cb)B.cp=B.cb.position.clone()}
   if(B.cb&&B.ct){const L=B.cb.parent.worldToLocal(B.ct.clone());B.cb.position.copy(B.cp).lerp(L,w)}}
  // the moment of the action: a word, a sparkle, the camera's flash and shutter
  const at=B.k==='cam'?1.6:1.3;if(!B.said&&t>at){B.said=1;emote(P,B.say,1.8);if(B.k==='cam'){try{shutter()}catch(e){}const f=document.createElement('div');f.style.cssText='position:fixed;inset:0;background:#fff;z-index:40;pointer-events:none;opacity:.85;transition:opacity .5s';document.body.appendChild(f);requestAnimationFrame(()=>requestAnimationFrame(()=>f.style.opacity='0'));setTimeout(()=>f.remove(),700)}}
  if(t>S.dur-1.1&&!B.smile){B.smile=1;try{h50Face(P,'star')}catch(e){}}}}
// no "one more turn" text any more: the card says what the character does with the thing
{const W={'새로 착용했어요. 한 바퀴 돌아볼게요!':'새로 착용했어요. 어때요?'};SHOWTXT.wear[1]=W[SHOWTXT.wear[1]]||SHOWTXT.wear[1];try{I18N.CT['새로 착용했어요. 어때요?']=['Put on something new. How does it look?','新しく身につけました。どうですか?','新穿戴上了,怎么样?']}catch(e){}}
try{Object.assign(I18N.CT,{'딱 맞아요!':['Fits just right!','ぴったり!','正合适!'],'잘 보여요!':['I can see clearly!','よく見える!','看得好清楚!'],'따뜻해요':['So warm','あったかい','好暖和'],'반짝반짝':['Sparkly','キラキラ','闪闪发亮'],'잘 어울려요?':['Does it suit me?','似合う?','合适吗?'],'발이 편해요!':['So comfy!','足が楽!','脚好舒服!'],'넉넉하게 들어가요':['Lots of room','たっぷり入る','能装好多'],'찰칵!':['Click!','カシャ!','咔嚓!'],'향긋해요':['Smells lovely','いい香り','好香'],'마음에 들어요':['I love it','気に入った','我很喜欢'],'아이고, 잘 어울리네요!':['Oh, that really suits you!','あら、よく似合うね!','哎呀,真合适!'],'잘 쓰세요!':['Enjoy it!','大事に使ってね!','好好用吧!']})}catch(e){}
// a ring was drawn 6 cm across, like a bangle: now about 2.5 cm
function buy13Ring(P){try{if(P&&P.arms&&P.arms[1])P.arms[1].traverse(o=>{if(o.userData.wear&&o.geometry&&o.geometry.type==='TorusGeometry'&&o.geometry.parameters.radius===.03)o.scale.setScalar(.42)})}catch(e){}}
{const _w=applyWear;applyWear=function(P){const r=_w.apply(this,arguments);buy13Ring(P);setTimeout(()=>buy13Ring(P),0);return r}}
try{Object.assign(I18N.CT,{'잘 키울게요':['I will look after it','大事に育てます','我会好好养的']})}catch(e){}
