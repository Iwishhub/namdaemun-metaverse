// ---- v10.125 EAT11 (user: "the hand and the dumpling are in odd places, make the dumpling bigger, it is hard to see; close up so the eating shows") ----
// hand food is a bigger, shaped piece held at the fingertips (not swallowed by the fist), and the arm is solved once per meal so the food
// really meets the lips; while eating the camera comes in close on the face, for every kind of food
const EAT11={v:new THREE.Vector3(),m:new THREE.Vector3(),h:new THREE.Vector3(),f:new THREE.Vector3()};
function eat11Hand(n,fc){const G=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 if(/만두|찐빵/.test(n)){const fried=/군만두/.test(n),c=fried?0xdcae6a:/찐빵/.test(n)?0xf4ede0:0xf1e4c6,s=fried?0xb9873f:0xd9c59c;
  const b=new THREE.Mesh(new THREE.SphereGeometry(.062,16,12),L(c));b.scale.set(1,.74,1);G.add(b);
  const t=new THREE.Mesh(new THREE.ConeGeometry(.034,.036,9,1,true),new THREE.MeshLambertMaterial({color:s,flatShading:true,side:THREE.DoubleSide}));t.position.y=.052;G.add(t);
  const k=new THREE.Mesh(new THREE.SphereGeometry(.012,8,6),L(s));k.position.y=.07;G.add(k);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,r=new THREE.Mesh(new THREE.BoxGeometry(.004,.026,.01),L(s));r.position.set(Math.cos(a)*.031,.04,Math.sin(a)*.031);r.rotation.set(0,-a,0);r.rotateZ(.75);G.add(r)}
  G.userData.r=.062;return G}
 if(/호떡|전|빈대떡|토스트/.test(n)){const m=new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.022,16),L(fc));m.rotation.x=1.35;G.add(m);G.userData.r=.06;return G}
 if(/붕어빵/.test(n)){const m=new THREE.Mesh(new THREE.SphereGeometry(.06,12,8),L(fc));m.scale.set(1.25,.75,.4);G.add(m);G.userData.r=.06;return G}
 const m=new THREE.Mesh(new THREE.SphereGeometry(.06,12,9),L(fc));G.add(m);G.userData.r=.06;return G}
function eat11Mouth(P,out){const mo=P.head&&P.head.userData.mouth;P.head.getWorldPosition(EAT11.h);if(mo)mo.getWorldPosition(out);else out.copy(EAT11.h).add(new THREE.Vector3(Math.sin(P.g.rotation.y)*.1,-.05,Math.cos(P.g.rotation.y)*.1));
 const F=out.clone().sub(EAT11.h);F.y=0;if(F.lengthSq()<1e-6)F.set(Math.sin(P.g.rotation.y),0,Math.cos(P.g.rotation.y));return F.normalize()}
// find the arm pose (shoulder x,y,z, elbow x,z) that brings point o to target T, starting from the old pose
function eat11Solve(P,o,T,p0){const A=P.arms[1],set=p=>{A.rotation.set(p[0],p[1],p[2]);if(A.el)A.el.rotation.set(p[3],0,p[4]);A.updateMatrixWorld(true)},
 cost=p=>{set(p);o.getWorldPosition(EAT11.f);let c=EAT11.f.distanceToSquared(T);for(let i=0;i<5;i++)c+=.0004*(p[i]-p0[i])*(p[i]-p0[i]);return c};
 const p=p0.slice();let c=cost(p),st=.25;for(let it=0;it<60&&st>.004;it++){let got=false;for(let i=0;i<5;i++)for(const s of[st,-st]){const q=p.slice();q[i]+=s;if(i===3)q[3]=Math.max(-2.7,Math.min(0,q[3]));const cq=cost(q);if(cq<c){c=cq;p[i]=q[i];got=true}}if(!got)st*=.5}
 set(p);return{p,d:Math.sqrt(c)}}
{const _s=eat10Start;eat10Start=function(n){
  // a second food started before the first was finished left the first one's props in the hands: clear them by our own record
  const L=EAT11.last;if(L){for(const o of[L.box,L.ut,L.cup,L.sk,L.hf])if(o&&o.parent)o.parent.remove(o);EAT11.last=null}
  _s(n);if(eating&&eating.e10)EAT11.last=eating.e10;const R=eating&&eating.e10,P=player;if(!R||!P)return;
  try{if(R.hf){const h=R.hf.parent,old=R.hf;h.remove(old);const G=eat11Hand(n,typeof FOODC==='function'?FOODC(n):'#e9c46a'),H=eat10HandPos(P,1);
    // at the fingertips: past the hand along the forearm, and a little to the front of the palm
    const e=H.p.clone(),l=e.length()||1;G.position.copy(e).multiplyScalar((l+G.userData.r*.55)/l);G.position.z+=G.userData.r*.5;H.par.add(G);R.hf=G}
   if(R.hf||R.sk||R.cup){const o=R.hf||R.sk||R.cup,E=EATP[P.fem?'f':'m'],hr=P.head.rotation.x;P.head.rotation.x=-.06;P.g.updateMatrixWorld(true);
    const M=new THREE.Vector3(),F=eat11Mouth(P,M),r=R.hf?R.hf.userData.r:R.cup?.03:.02;const T=M.clone().addScaledVector(F,R.sk?.12:r*.6+.004);T.y-=R.hf?r*.3:R.cup?.04:R.sk?.13:0;
    const S=eat11Solve(P,o,T,[E[0][0],E[0][1],E[0][2],E[0][3],E[0][4]]);R.pose=S.p;R.pd=S.d;
    // and the resting hold between bites: in front of the chest, where the food stays in the close-up (not down at the waist)
    if(R.hf){P.head.rotation.x=0;const Tb=M.clone().addScaledVector(F,.2);Tb.y-=.27;const S2=eat11Solve(P,o,Tb,[E[1][0],E[1][1],E[1][2],E[1][3],E[1][4]]);R.rest=S2.p;R.rd=S2.d}P.head.rotation.x=hr}}catch(e){console.warn('eat11',e)}
  try{if(!(SHOW&&SHOW.kind==='eat'&&SHOW.t<.3))showcase('eat',n)}catch(e){}}}
{const _w=showcase;showcase=function(kind,name){_w(kind,name);const s=document.getElementById('show');if(s)s.classList.toggle('eat11',kind==='eat'&&!!SHOW)}}
{const st=document.createElement('style');st.textContent='#show.eat11 .showc{bottom:84px;padding:8px 14px;width:auto;max-width:calc(100vw - 32px);display:flex;align-items:center;gap:12px}#show.eat11 #showT{font-size:16px;white-space:nowrap}#show.eat11 #showD{display:none}#show.eat11 .mrow{margin:0}';document.head.appendChild(st)}
{const _t=eatTick;eatTick=function(dt,t){_t(dt,t);const R=eating&&eating.e10,P=player;if(!R||!P||!R.pose||R.box)return;
  const E=EATP[P.fem?'f':'m'],b=R.rest||E[1],a=R.pose,k=biteK(eating.t*2.6),L=i=>b[i]+(a[i]-b[i])*k,A=P.arms[1];A.rotation.set(L(0),L(1),L(2));if(A.el)A.el.rotation.set(L(3),0,L(4));
  // a skewer: the hand stays low in front of the chin and the stick tips toward the lips, so the arm does not cover the face
  if(R.sk&&R.sk.parent){P.g.updateMatrixWorld(true);eat10Level(R.sk,-.5);const e=Math.min(1,Math.max(0,(k-.2)/.7)),w=e*e*(3-2*e);if(w>0){const M=EAT11.m;eat11Mouth(P,M);R.sk.getWorldPosition(EAT11.f);
   const d=M.clone().sub(EAT11.f).normalize(),qa=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d),qc=new THREE.Quaternion(),pq=new THREE.Quaternion();R.sk.getWorldQuaternion(qc);qc.slerp(qa,w);R.sk.parent.getWorldQuaternion(pq);R.sk.quaternion.copy(pq.invert().multiply(qc))}}}}
// close-up while eating: the camera comes in to the face from a little to the side, framing the mouth and the food (or the bowl at the chest)
{const _c=showCam;showCam=function(dt){_c(dt);if(!SHOW||SHOW.kind!=='eat'||!player||!player.head)return;const P=player,R=eating&&eating.e10;
  P.head.getWorldPosition(EAT11.h);const box=!!(R&&R.box),port=innerHeight>innerWidth,e0=Math.min(1,SHOW.t/.9),e=e0*e0*(3-2*e0),out=SHOW.t>SHOW.dur-.5?Math.max(0,(SHOW.dur-SHOW.t)/.5):1,w=e*out;
  const near=(box?1.45:1.25)*(port?1.12:1)*(P.age8==='child'?.85:1),d=2.2+(near-2.2)*w,h=SHOW.h+.42+(.1-.42)*w,ly=EAT11.h.y-(box?.3:.2);
  camera.position.set(pos.x+Math.sin(h)*d,pos.y+1.55+(EAT11.h.y-.02-pos.y-1.55)*w,pos.z+Math.cos(h)*d);camera.lookAt(pos.x,pos.y+1.2+(ly-pos.y-1.2)*w,pos.z)}}
