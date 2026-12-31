const stX=(c,i)=>c.k30===KND.bus50&&STAND[i][0]>2?-3.2:STAND[i][0];
// ---- 이용자가 탄 버스(없으면 바로 옆 버스)에는 진짜 사람 몸이 앉는다 (사용자 제보 12-30 "나무인형 같음"). 몸은 정류장 사람과 함께 돌려 쓰고, 먼 버스는 가벼운 모습 그대로 ----
const BP={get L(){return POOL},c:null,t:0,max:COARSE?9:14,n:0};PT30.BP=BP;
const bpList=c=>{const k=c.k30,ST=c.g.userData.seats,tr=c.g.userData.tram,A=[];c.oc.forEach((L,i)=>{if(L&&!L.me&&!L.mv&&!(i===0&&c.driven))A.push([L,ST[i][0]-(tr&&!i?0:.08),ST[i][1],0,i?'sit':tr?'stand':'drive',i])});c.sd.forEach((L,i)=>{if(L&&!L.mv)A.push([L,stX(c,i),STAND[i][1],STAND[i][2]>0?-Math.PI/2:Math.PI/2,'strap',30+i])});if(k.D&&c.cd)A.push([c.cd,k.i-.75,.55,-Math.PI/2,'stand',40]);return A};
// 몸짓: 휴대폰 보기, 창밖 보기, 옆 사람과 이야기, 졸기, 가만히. 버스가 서고 달릴 때 몸이 앞뒤로 조금 쏠린다
const bpLive=(P,m,k,z,t,c)=>{const a=c.bpA||0,H=P.head.rotation,A=P.arms,s=Math.sin,w=Math.min(1,(c.v||0)/6),el=(i,x)=>{if(A[i].el)A[i].el.rotation.set(x,0,0)};const su=P.su==null?1:P.su;let lean=0,act=m==='sit'?P.L&&P.L.act||'lap':m;k=P.L&&m!=='drive'?P.L.id%97:k;
 if(act==='phone'){pose(P,'phone',t+k);H.x=.34+.03*s(t*.6+k);const u=s(t*.23+k*2);H.y=u>.8?(u-.8)*3.4*Math.sign(z||1):0}
 else{A.forEach((q,i)=>q.rotation.set(-.34,0,i?-.24:.24));el(0,-1.12);el(1,-1.12);
  if(act==='win'){const o=s(t*.17+k*1.7);H.y=(z>0?-1:1)*(.62+.28*o);H.x=.04*s(t*.5+k)}
  else if(act==='chat'){const o=s(t*.42+k*2.3);H.y=(z>0?1:-1)*(o>-.35?.72:.1);H.x=o>.2?.07*s(t*4.6):0;if(o>.45){A[1].rotation.z=0;A[1].rotation.x=-.95-.22*s(t*3.1);el(1,-.9)}}
  else if(act==='kid'){const o=s(t*.5+k);H.y=(z>0?-1:1)*(o>-.2?.75:-.35);H.x=-.06+.05*s(t*1.7);if(o>.55){A[0].rotation.x=-1.15;el(0,-.5)}}
  else if(act==='doze'){H.x=.3+.16*Math.max(0,s(t*.55+k))+.02*s(t*1.9);H.z=.12*s(t*.21+k);lean=.03}
  else if(act==='drive'){A[0].rotation.x=A[1].rotation.x=-1.02;const o=(c.jy||0)*.6+.05*s(t*.8);A[0].rotation.z=o;A[1].rotation.z=o;const u=s(t*.31);H.y=u>.75?-.6*(u-.75)*4:.08*s(t*.7)}
  else if(act==='strap'){const o=k&1;A[o].rotation.set(-2.72,0,(o?-1:1)*.1);el(o,-.25);A[1-o].rotation.set(-.05,0,0);el(1-o,-.15);H.y=.5*s(t*.27+k*1.9);H.x=.05+.05*s(t*.4)}
  else if(act==='stand'){A.forEach(q=>q.rotation.set(k?-.12:-.85,0,0));el(0,k?-.2:-.5);el(1,k?-.2:-.5);H.y=.5*s(t*.3+k)}
  else{H.y=.34*s(t*.24+k*1.3);H.x=.05+.05*s(t*.5+k)}}
 const st=m==='strap'||m==='stand';P.b.rotation.x=lean+a*(m==='drive'?.35:1)*(st?0:1);P.b.rotation.z=(st?a:0)+.013*w*s(t*1.6+k);if(!st)P.legs.forEach((l,i)=>{l.rotation.x=-1.48*su;if(l.kn)l.kn.rotation.x=(P.L&&P.L.kd?1.05+.3*s(t*4.2+(i?3.1:0)):1.42+(i?.05:-.04)*s(k*3))*su});else P.legs.forEach((l,i)=>{l.rotation.x=0;if(l.kn)l.kn.rotation.x=0})};
const bpPlace=(P,c,x,z,r,m)=>{const g=c.g,ry=g.rotation.y,sc=P.g.scale.y,st=m==='strap'||m==='stand';P.g.position.set(g.position.x+x*Math.cos(ry)+z*Math.sin(ry),g.position.y+c.k30.f+(st?0:(.5-P.legs[0].position.y*sc)*(P.su==null?1:P.su)),g.position.z-x*Math.sin(ry)+z*Math.cos(ry));P.g.rotation.y=ry+Math.PI/2+r};
// 옛 버스와 전차는 겉만 있는 통상자라 안에서 보면 창턱 높이까지 막혀 있었다. 이용자 가까이 온 한 대만 속이 빈 차체(바닥, 옆판, 창기둥, 의자, 손잡이)로 바꿔 보여 준다
const CBG=new Map(),cabin=(c,on)=>{const g=c.g,k=c.k30;if(k===KND.bus)return;let H=c.cbH;if(!H){H=c.cbH={hide:[],m:null};let b=null,w=null;for(const m of g.children){const p=m.geometry&&m.geometry.parameters;if(!p||m.geometry.type!=='BoxGeometry'||p.width<g.userData.len*.75||m.position.y<.6||m.position.y>2.4)continue;H.hide.push(m);if(Array.isArray(m.material))w=m;else if(p.height>.8)b=m}if(!b||!w){H.hide=[];return}
  const P=b.geometry.parameters,C='#'+b.material.color.getHexString(),key=g.userData.kind+C;let G=CBG.get(key);if(!G){const B=new Box3(),L=P.width,D=P.depth,X=b.position.x,y0=b.position.y-P.height/2,y1=b.position.y+P.height/2,y2=w.position.y+w.geometry.parameters.height/2,tr=g.userData.tram,cr='#e6dcc4',wd='#7a5c3e';
   B.b(X,k.f-.03,0,L,.06,D-.02,wd);B.b(X,y2+.03,0,L,.05,D,cr);
   for(const z of[-1,1]){B.b(X,(y0+y1)/2,z*(D/2-.03),L,y1-y0,.06,C);B.b(X,(k.f+y1)/2,z*(D/2-.075),L-.1,y1-k.f-.02,.03,cr);B.b(X,y1+.03,z*(D/2-.03),L,.07,.09,cr);B.b(X,y2-.05,z*(D/2-.03),L,.12,.07,C);const n=Math.round(L/1.15);for(let i=0;i<=n;i++)B.b(X-L/2+.05+(L-.1)*i/n,(y1+y2)/2,z*(D/2-.03),.09,y2-y1,.06,C)}
   for(const e of[-1,1]){const x=X+e*(L/2-.03);B.b(x,(y0+y1)/2,0,.06,y1-y0,D-.1,C);B.b(x-e*.045,(k.f+y1)/2,0,.03,y1-k.f-.02,D-.2,cr);B.b(x,y2-.05,0,.07,.12,D-.1,C);for(const z of[-.36,.36])B.b(x,(y1+y2)/2,z,.05,y2-y1,.05,C)}
   g.userData.seats.forEach(([x,z],i)=>{if(tr&&!i){B.b(x+.48,k.f+.45,z,.16,.9,.34,'#3a3f3c');B.cy(x+.48,k.f+.95,z,.14,.04,'#b08a3c','y',12);return}const cl=tr?'#8a5a34':'#5b3b2e';B.b(x-.05,k.f+.38,z,.46,.1,.56,cl);B.b(x-.29,k.f+.72,z,.07,.6,.56,cl);B.b(x-.05,k.f+.17,z,.08,.34,.5,'#4a4a48');if(!i){B.cy(x+.56,k.f+1.03,z,.21,.035,'#1d1d1f','y',14);B.cy(x+.6,k.f+.52,z,.03,1,'#1d1d1f')}});
   for(const z of[-.35,.35]){B.b(X-.3,y2-.12,z,L*.72,.03,.03,'#b9b4a4');for(let x=X-L*.34;x<X+L*.3;x+=.8){B.b(x,y2-.25,z,.03,.22,.012,'#6b4a30');for(const e of[-1,1]){B.b(x+e*.055,y2-.42,z,.018,.13,.018,'#e9e2cf');B.b(x,y2-.42+e*.06,z,.12,.018,.018,'#e9e2cf')}}}
   G=B.geo();CBG.set(key,G)}
  H.m=new THREE.Mesh(G,BQ);H.m.visible=false;g.add(H.m)}
 if(!H.m)return;H.m.visible=on;for(const m of H.hide)m.visible=!on};
const PRE=(COARSE?['f4','m1','m5','f1','f6','m4','gk','m8','f7','m6','bk','f10','m10','f3']:['f4','m1','m5','f1','f6','m4','gk','m8','f7','m6','bk','f10','m10','f3','m7','f9','m2','f5','f8','m3']);
// 버스가 멀어지면 앉은 사람 몸을 돌려준다(같은 옷·머리 색의 가벼운 모습이 이어받는다)
const relB=c=>{if(!c||!c.oc)return;for(const L of[...c.oc,...c.sd,c.cd])if(L&&L.bp&&!L.mv&&!MV.some(m=>m.L===L))freeB(L.bp);c.fd=1};
let rlT=0;PT30.TICK.push((dt,t)=>{if(t<rlT)return;rlT=t+.5;for(const c of cars){if(!c.k30||!c.oc||c===BP.c)continue;if(window.__in||c.out!=null||!c.g.visible||(c.era||'now')!==era||!c.ptS&&Math.hypot(c.g.position.x-pos.x,c.g.position.z-pos.z)>16)relB(c)}});
function riders(dt){const t=NOW();let N=null;if(!window.__in&&!crash){if(ride&&ride.pt)N=ride.pt;else{let bd=13;for(const c of cars){if(!c.k30||!c.oc||!c.g.visible||c.out!=null||(c.era||'now')!==era)continue;const d=Math.hypot(c.g.position.x-pos.x,c.g.position.z-pos.z)-(c===BP.c?3:0);if(d<bd+(BP.c===c?3:0)){bd=d;N=c}}}}
 // 정류장 가까이 가면 여러 나이·모습의 몸을 한 번에 하나씩 미리 만들어 둔다
 if((N||PT30.near2)&&!window.__in&&POOL.length<PRE.length&&t>(BP.pt||0)){BP.pt=t+.12;if(mkF<1){const v=PRE.find(v=>!POOL.some(P=>P.vid===v));if(v){mkF++;mkB(v)}}}
 mvTick(dt);
 if(N!==BP.c){if(BP.c){BP.c.fd=1;cabin(BP.c,false)}relB(BP.c);BP.c=N;BP.t=0;if(N){N.fd=1;N.bpA=0;cabin(N,true)}}
 if(!N)return;const v=N.v||0,ac=dt>0?(v-(N.bpV==null?v:N.bpV))/dt:0;N.bpV=v;N.bpA=(N.bpA||0)+(Math.max(-.12,Math.min(.1,-ac*.026))-(N.bpA||0))*Math.min(1,dt*3);
 const A=bpList(N),q0=ride&&ride.pt===N?N.g.userData.seats[ride.seat]||[0,0]:null;
 if((BP.t-=dt)<0){BP.t=.25;
  const w=q=>(q[0].bp?-9:0)+(q0?Math.hypot(q[1]-q0[0],q[2]-q0[1])-(q[1]>q0[0]?3:0):q[5]);let used=A.filter(q=>q[0].bp).length;for(const q of A.slice().sort((a,b)=>w(a)-w(b))){const L=q[0];if(L.bp||used>=BP.max)continue;const P=takeB(L);if(!P)continue;P.st='bus';P.su=q[4]==='sit'||q[4]==='drive'?1:0;prop(P,P.su?'':L.bag);used++;N.fd=1}BP.n=used}
 for(const q of A){const P=q[0].bp;if(!P)continue;P.g.visible=true;if(q[4]==='sit'||q[4]==='drive')P.su=Math.min(1,(P.su||0)+dt*2.4);animate(P,0,dt);bpPlace(P,N,q[1],q[2],q[3],q[4]);bpLive(P,q[4],q[5],q[2],t,N)}}
// 차가 움직인 다음에 이용자를 자리에 앉힌다. 이전에는 움직이기 전 자리에 앉혀서 매 프레임 한 걸음씩 뒤처지며 떨렸다
{const _c=carsTick;carsTick=function(dt){_c.apply(this,arguments);try{const c=ride&&ride.pt;if(!c&&BP.me&&player){player.b.rotation.x=0;player.arms.forEach(q=>{q.rotation.set(0,0,0);if(q.el)q.el.rotation.set(0,0,0)});player.head.rotation.set(0,0,0)}if(c&&player&&player.g){const g=c.g;if(c.k30&&!c.g.userData.seatY)c.g.userData.seatY=c.k30.f+.5;pos.x=g.position.x;pos.z=g.position.z;ride.lp=[pos.x,pos.z];heading=g.rotation.y+Math.PI/2;seatPlayer();const q=c.g.userData.seats[ride.seat]||[0,0],b=c.bpA||0,t=NOW(),s=Math.sin;player.b.rotation.x=b;player.head.rotation.set(.04*s(t*.5),.4*s(t*.21),0);player.arms.forEach((q,i)=>{q.rotation.set(-.34,0,i?-.24:.24);if(q.el)q.el.rotation.set(-1.12,0,0)})}BP.me=!!c;riders(dt)}catch(e){if(!BP.err){BP.err=String(e&&e.stack||e);console.error('PT30 riders',e)}}}}
