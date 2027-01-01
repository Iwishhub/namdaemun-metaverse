// ========== SB36 쇼핑백 정리 (사용자 제보 2027-01-01) ==========
// The player carries no shopping bag any more (bought things stay in the inventory). Only some NPCs keep one: about a quarter of walkers
// and one in ten of those standing about (queue, eating, chatting, fans), current era only. Every held bag hangs by its handles under gravity:
// the hang is set in scene.onBeforeRender, after every arm pose of the frame (the old per-tick hang was undone by later gestures, leaving bags
// sideways or upside down), the swing is kept small, a leg pushes the bag outward instead of passing through it, and someone standing
// still for a while sets the bag down by the foot. Off: localStorage ndm-sb36=off.
const SB36={on:1,tk:0,kW:.25,kI:.1,_q:new THREE.Quaternion(),_q2:new THREE.Quaternion(),_q3:new THREE.Quaternion(),_v:new THREE.Vector3(),_v2:new THREE.Vector3(),_ax:new THREE.Vector3(),_m:new THREE.Matrix4(),_e:new THREE.Euler(),
 drop(e){try{if(e.g.parent)e.g.parent.remove(e.g)}catch(x){}const i=BAGS.indexOf(e);if(i>=0)BAGS.splice(i,1);const P=e.P;
  for(const a of P.acc||[])if(a.userData&&a.userData.bag===e.g)a.userData.bag=null;if(!BAGS.some(b=>b.P===P))P.bagArm=null},
 walker(P){return typeof npcs!=='undefined'&&npcs.includes(P)},
 judge(e){const P=e.P;if(P===player)return 0;const h=((String(P.nc||'')+BAGS.indexOf(e)).split('').reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261)%1000)/1000;
  return h<(SB36.walker(P)?SB36.kW:SB36.kI)?1:0},
 setDown(e,P){const sc=P.g.scale.y||1;e.down=1;e.el.remove(e.g);P.g.add(e.g);e.g.position.set(e.sd*.3/sc,.06+.25*e.sz,.06);e.g.rotation.set(0,Math.PI/2,0);e.g.scale.setScalar(1)},
 pickUp(e,P){e.down=0;P.g.remove(e.g);e.el.add(e.g);e.g.position.copy(e.h);e.g.rotation.set(0,Math.PI/2,0);e.px=null},
 // hang a held bag straight down from the hand, with its swing, turned with the body; a leg it would pass through pushes it outward
 orient(e){const P=e.P,S=SB36;e.el.updateMatrixWorld(true);S._q.setFromRotationMatrix(S._m.extractRotation(e.el.matrixWorld)).invert();
  P.g.getWorldQuaternion(S._q2);S._v.set(0,0,1).applyQuaternion(S._q2);const yaw=Math.atan2(S._v.x,S._v.z);S._ax.set(S._v.x,0,S._v.z).normalize();
  const tx=Math.max(-.3,Math.min(.3,e.tx||0)),tz=Math.max(-.3,Math.min(.3,e.tz||0));
  // leg check in body space: the bag centre must stay one leg radius plus half the bag's thickness away from the nearer leg line
  let push=0;{const sc=P.g.scale.y||1;e.g.getWorldPosition(S._v2);S._v2.y-=.2*sc;P.g.worldToLocal(S._v2);const bx=S._v2.x,by=S._v2.y;
   if(by<.95&&by>0){let gap=1e9;for(const l of P.legs||[]){l.getWorldPosition(S._v);P.g.worldToLocal(S._v);const d=e.sd*(bx-S._v.x);if(d<gap)gap=d}
    const need=.125;if(gap<need)push=Math.min(.5,Math.atan((need-gap)/.2))}}
  S._q3.setFromEuler(S._e.set(tx,0,tz));S._q2.setFromAxisAngle(S._ax,e.sd*push);S._q3.premultiply(S._q2);
  S._q2.setFromEuler(S._e.set(0,yaw+Math.PI/2,0));e.g.quaternion.copy(S._q).multiply(S._q3).multiply(S._q2);e.g.updateMatrixWorld(true)},
 frame(){if(!SB36.on)return;const now=era==='now';for(const e of BAGS){const P=e.P;if(!P.g.visible)continue;
  if(!now){if(e.g.visible){e.g.visible=false;e.sbh=1}continue}if(e.sbh){e.g.visible=true;e.sbh=0}if(!e.down)SB36.orient(e)}}};
window.SB36=SB36;try{if(localStorage.getItem('ndm-sb36')==='off')SB36.on=0}catch(e){}
{const _bt=bagTick;bagTick=function(){if(!SB36.on)return _bt();
 // keep only some bags: the player's go, and most NPC bags, judged once each (new ones included, the player's after every change of outfit)
 for(let i=BAGS.length-1;i>=0;i--){const e=BAGS[i];if(e.P===player){SB36.drop(e);continue}if(e.sb36==null){e.sb36=SB36.judge(e);if(!e.sb36)SB36.drop(e)}}
 for(const e of BAGS){const P=e.P;if(!P.g.visible)continue;const sc=P.g.scale.y||1;let up;
  if(e.down){_bv.copy(e.h);e.el.localToWorld(_bv);up=_bv.y-P.g.position.y>.92*sc}else{e.g.getWorldPosition(_bv);up=_bv.y-P.g.position.y>.92*sc}
  {const g=P.g.position,mv=e.lx==null||Math.abs(g.x-e.lx)+Math.abs(g.z-e.lz)+Math.abs(g.y-(e.ly||0))>.004||(P.ph!==e.lph);e.lx=g.x;e.lz=g.z;e.ly=g.y;e.lph=P.ph;e.still=mv?0:(e.still||0)+1}
  const rest=e.still>=12&&(up||(e.still>90&&!SB36.walker(P)));
  if(rest&&!e.down)SB36.setDown(e,P);else if(!rest&&e.down)SB36.pickUp(e,P);
  if(!e.down){const now=performance.now()/1000,dt=Math.min(.1,Math.max(.008,now-(e.t8||now-.016)));e.t8=now;e.g.getWorldPosition(_bv);
   if(e.px==null){e.px=_bv.x;e.pz=_bv.z;e.vx=e.vz=e.ax=e.az=e.tx=e.tz=e.wx=e.wz=0}
   const vx=(_bv.x-e.px)/dt,vz=(_bv.z-e.pz)/dt;e.px=_bv.x;e.pz=_bv.z;const fa=Math.min(1,dt*12);e.ax+=(((vx-e.vx)/dt)-e.ax)*fa;e.az+=(((vz-e.vz)/dt)-e.az)*fa;e.vx=vx;e.vz=vz;
   const G=9.8,W2=26,D=3.2,eqx=Math.max(-.3,Math.min(.3,e.az/G)),eqz=Math.max(-.3,Math.min(.3,-e.ax/G));
   e.wx+=(-W2*(e.tx-eqx)-D*e.wx)*dt;e.wz+=(-W2*(e.tz-eqz)-D*e.wz)*dt;e.tx=Math.max(-.3,Math.min(.3,e.tx+e.wx*dt));e.tz=Math.max(-.3,Math.min(.3,e.tz+e.wz*dt))}}}}
{const _ob=scene.onBeforeRender;scene.onBeforeRender=function(){if(_ob)_ob.apply(this,arguments);try{SB36.frame()}catch(e){}}}
