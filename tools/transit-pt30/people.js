// ---- 정류장 사람: 앞에 셋(차를 기다림)과 넉넉한 사람 몇 명. 뒷문으로 내린 사람은 보도를 걸어가고, 새 사람은 보이지 않는 곳에서 걸어온다 ----
const PQ=[];PT30.PP=[];
function farWay(S,q){// 정류장에서 q(±1) 쪽으로 보도를 따라가는 길
 const L=[];let o=S.sh?-.95:-.6;for(let a=3;a<=19;a+=1){let b=null;for(const e of[0,.35,-.35,.7,-.7,1.05,1.4]){const p=S.P(a*q,o+e);if(free(p[0],p[1])&&!onAsph(p[0],p[1])){b=o+e;break}}if(b==null)break;o=b;L.push(S.P(a*q,o))}return L}
function people(S){S.w=[];const s0=seed,H=S.sh?[[-.3,-.72],[1.5,-.95],[-1.15,.3],[-2.9,-.75],[3.5,-.7],[-3.9,-.3]]:[[-.9,-.1],[.9,-.25],[-2.1,.2],[2.1,.1],[-3.2,-.2]];S.hm=H.map(([a,o])=>S.P(a,o)).map((p,i)=>free(p[0],p[1])||S.sh&&i===2?p:null);S.wy=[farWay(S,-1),farWay(S,1)];
 const n=S.sh?7:5;for(let k=0;k<n;k++){const i=(S.i30!=null?S.i30:SP.indexOf(S))*7+k,P=person(pick2(pc,i+k*4),pick2(bc,i),.94+HF(i,2)*.1,HF(i,5)<.5);P.g.traverse(o=>o.castShadow=false);if(S.era&&S.era!=='now')try{dress(P,S.era,{i:i%8})}catch(e){}P.ry=Math.atan2(-S.ux+S.uz*.9,-S.uz-S.ux*.9);P.i30=k;S.w.push(P);PT30.PP.push(P);const h=S.hm[k];if(k<n-2&&h){P.h=k;P.st=S.sh&&k===2?'sit':'wait';P.g.position.set(h[0],0,h[1]);P.g.rotation.y=P.st==='sit'?Math.atan2(S.uz,-S.ux):P.ry+(HF(i,7)-.5)*.8}else{P.h=-1;P.st='in';P.g.visible=false}}seed=s0;PT30.n.wait=(PT30.n.wait||0)+n}
{const _t=tfScan;tfScan=function(){_t();for(const P of PT30.PP)if(P.g.visible&&(P.st==='board'||P.st==='off')&&P.g.position.y<.1)TF1.P.push(P.g.position)}}
const cW=(c,a,o)=>{const g=c.g,r=g.rotation.y;return[g.position.x+a*Math.cos(r)+o*Math.sin(r),g.position.z-a*Math.sin(r)+o*Math.cos(r)]};
function onStop(c,S){const now=NOW(),K=c.k30,vis=S.w.length&&!S.off,O=[],W=[];
 if(!vis){for(let k=0;k<2;k++){if(Math.random()<.6)getOut(c);if(Math.random()<.6)sitIn(c,mkL(S.era||'now'))}}
 else{const pool=S.w.filter(P=>P.st==='in');let n=Math.min(pool.length,1+Math.floor(Math.random()*3));for(let k=0;k<n;k++){if(!getOut(c))break;O.push(pool[k])}
  const L=S.w.filter(P=>P.st==='wait'||P.st==='sit');let m=Math.min(L.length,2+Math.floor(Math.random()*2));for(const P of L.sort(()=>Math.random()-.5).slice(0,m))W.push(P);
  // 내리는 사람 먼저, 문이 하나인 옛 차는 다 내린 뒤에 탄다
  O.forEach((P,k)=>{P.st='off';P.bc=c;P.k=0;P.dl=1.3+k*1.25;P.h=-1;P.wq=Math.random()<.5?0:1;if(!S.wy[P.wq].length)P.wq=1-P.wq});W.sort((a,b)=>dst(a,c)-dst(b,c)).forEach((P,k)=>{P.st='board';P.bc=c;P.k=0;P.dl=(K.D?1.6+O.length*1.3:1.1)+k*1.0})}
 S.last=[O.length,W.length];PT30.n.off=(PT30.n.off||0)+O.length;PT30.n.on=(PT30.n.on||0)+W.length;
 const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<22)chime([[79,.12],[76,.2]],.5);if(ride&&ride.pt===c)arrived(c,S)}
const dst=(P,c)=>{const q=cW(c,c.k30.i,c.k30.w);return Math.hypot(P.g.position.x-q[0],P.g.position.z-q[1])};
// 한 점으로 걷기. 닿으면 true
function goTo(P,x,z,y,dt,sp=1.35){const p=P.g.position,dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),m=Math.min(l,sp*dt);if(l>1e-4){p.x+=dx/l*m;p.z+=dz/l*m;const w=Math.atan2(dx,dz),d=Math.atan2(Math.sin(w-P.g.rotation.y),Math.cos(w-P.g.rotation.y));P.g.rotation.y+=d*Math.min(1,dt*10)}p.y+=(y-p.y)*Math.min(1,dt*7);animate(P,sp*.82,dt);return l-m<.08}
function stTick(S,P,dt,t){const c=P.bc;
 if(P.st==='wait'){animate(P,0,dt);P.g.position.y=0;if(P.i30%3===1&&(era==='now')&&!(S.bus))pose(P,'phone',t+P.i30);return}
 if(P.st==='sit'){animate(P,0,dt);pose(P,'phone',t);P.sit8={h:.47};sitPose(P);P.sit8=null;return}
 if(P.st==='in')return;
 if(P.dl>0){P.dl-=dt;if(P.st==='board'){P.b.position.y=0;animate(P,0,dt)}return}
 if(P.st==='board'){const K=c.k30;if(!S.bus||S.bus!==c){if(P.k>1){P.st='in';P.g.visible=false;sitIn(c,Lk(P));return}P.st='come';P.wi=-1;return}
  if(P.k===0){const q=cW(c,K.i,K.w+.75);if(goTo(P,q[0],q[1],0,dt))P.k=1;return}
  if(P.k===1&&(c.dr||0)<.9){animate(P,0,dt);return}
  const q=cW(c,K.i,K.w-.62);if(goTo(P,q[0],q[1],K.f,dt,.95)){P.st='in';P.g.visible=false;P.g.position.y=0;P.nx=t+6+Math.random()*8;sitIn(c,Lk(P))}else P.k=2;return}
 if(P.st==='off'){const K=c&&c.k30;
  if(P.k===0){if((c.dr||0)<.9&&S.bus===c)return;const q=cW(c,K.o,K.w-.5);P.g.position.set(q[0],K.f,q[1]);P.g.rotation.y=c.g.rotation.y;P.g.visible=true;P.k=1;return}
  if(P.k===1){const q=cW(c,K.o,K.w+.85);if(goTo(P,q[0],q[1],0,dt,.95)){P.k=2;P.wi=0}return}
  const L=S.wy[P.wq];if(!L.length){P.st='come';return}if(P.wi>=L.length){animate(P,0,dt);if(unseen(P.g.position.x,P.g.position.z)||Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)>40){P.st='in';P.g.visible=false;P.nx=t+4}else if((P.lg=(P.lg||0)+dt)>9){P.lg=0;P.st='come'}return}
  if(goTo(P,L[P.wi][0],L[P.wi][1],0,dt))P.wi++;return}
 if(P.st==='come'){if(!(P.h>=0)){const u=new Set(S.w.map(q=>q.h));P.h=S.hm.findIndex((h,i)=>h&&!u.has(i));if(P.h<0){P.st='off';P.k=2;P.wi=0;return}}const h=S.hm[P.h],L=S.wy[P.wq||0];
  if(P.wi>=0&&L[P.wi]){if(goTo(P,L[P.wi][0],L[P.wi][1],0,dt))P.wi--;return}if(goTo(P,h[0],h[1],0,dt)){P.st=S.sh&&P.h===2?'sit':'wait';P.g.rotation.y=P.st==='sit'?Math.atan2(S.uz,-S.ux):P.ry}}}
const Lk=P=>{const L=mkL(era);try{L.t='#'+P.tm.color.getHexString();L.b='#'+P.bm.color.getHexString();L.f=!!P.fem}catch(e){}return L};
// 자리가 비면 안 보이는 먼 끝에서 새 사람이 걸어온다
function refill(S,t){if(S.bus||(S.rf||0)>t)return;S.rf=t+1.6;const n=S.w.filter(P=>P.st==='wait'||P.st==='sit'||P.st==='come').length;if(n>=S.w.length-2)return;const P=S.w.find(P=>P.st==='in'&&(P.nx||0)<t);if(!P)return;for(const q of Math.random()<.5?[0,1]:[1,0]){const L=S.wy[q];if(!L.length)continue;const e=L[L.length-1];if(unseen(e[0],e[1])||Math.hypot(e[0]-pos.x,e[1]-pos.z)>32||S.last&&t-(S.at||0)>40&&Math.hypot(e[0]-pos.x,e[1]-pos.z)>12){P.st='come';P.h=-1;P.wq=q;P.wi=L.length-1;P.g.position.set(e[0],0,e[1]);P.g.visible=true;return}}}
function peopleTick(dt){const t=NOW();for(const S of PT30.ALL){const d=Math.hypot(S.x-pos.x,S.z-pos.z),v=d<75&&!window.__in&&(S.era||'now')===era;if(v&&!S.w.length)people(S);S.off=!v;if(!v){for(const P of S.w){if(P.g.visible)P.g.visible=false;if(P.st==='board'||P.st==='off'||P.st==='come'){P.st='in';P.g.position.y=0}}continue}
  for(let k=0;k<S.w.length;k++){const P=S.w[k],s=P.st!=='in'&&!(P.st==='off'&&P.k===0)&&(d<42||k<3||P.st!=='wait');if(P.g.visible!==s)P.g.visible=s;stTick(S,P,dt,t)}refill(S,t)}}
// 버스마다: 문 여닫기, 안에 탄 사람 그리기(가까울 때만)
function busTick(dt){const t=NOW();for(const c of cars){const K=c.k30;if(!K||!c.fk)continue;const g=c.g,on=g.visible&&(c.era||'now')===era&&!window.__in,d=on?Math.hypot(g.position.x-pos.x,g.position.z-pos.z):999,v=d<95;if(c.fk.visible!==v)c.fk.visible=v;if(!!c.driven!==!!c.d30){c.d30=c.driven;c.fd=1}if(v&&c.fd)folkGeo(c);
  const S=c.ptS,o=S&&t>S.at+.5&&(t<c.ptU-1.1||S.w.some(P=>P.bc===c&&(P.st==='board'||P.st==='off'&&P.k<2)))?1:0;c.dr=c.dr||0;if(c.dr!==o){c.dr=o>c.dr?Math.min(1,c.dr+dt*1.6):Math.max(0,c.dr-dt*1.6);if(c.dA){const e=c.dr*c.dr*(3-2*c.dr);c.dA.position.set(-.46*e,0,.09*Math.min(1,e*5));c.dB.position.set(.46*e,0,.09*Math.min(1,e*5))}if(c.dx)c.dx.visible=c.dr>.3}}}
// ---- 옛 시대 정류장(자리는 추정): 1970 버스, 1950 버스와 전차 ----
const ERS=[['1970','남대문시장','남대문로',-46,-112,0,1],['1950','남대문시장','남대문로',-46,-112,0,1],['1970','남대문','세종대로',-202,-4,0,1],['1970','남대문시장','남대문로',-38,-136,0,1],['1970','퇴계로','퇴계로',67,179,0,1],['1970','퇴계로','퇴계로',49,148,0,1],['1950','남대문시장','남대문로',-38,-136,0,1],['1950','퇴계로','퇴계로',67,179,0,1],['1950','남대문','T0',406,0,1,1],['1950','남대문','T0',376,0,1,-1],['1950','남대문','T1',430,0,1,1],['1950','남대문','T1',478,0,1,-1]];
PT30.ALL=SP;let erD=0;const OG={};
function eraStops(){erD=1;const L=[];for(const[e,n,r,x,z,tr,dir]of ERS){let p,s,k;const q0={ln:null};if(tr){p=tramPaths()[+r[1]];s=x}else{let b=null,bd=16;for(const q of carPaths){if(q.tram||q.nm!==r||!q.nx)continue;const[d,ss]=nearOn(q,x,z);if(d>=bd)continue;const c=onPath({path:q,s:ss,dir,ln:null});if((x-c[0])*-c[3]+(z-c[1])*c[2]<0)continue;bd=d;b=[q,ss]}if(!b){console.warn('PT30 era stop',e,n);continue}[p,s]=b}
  const c=onPath({path:p,s,dir,ln:null});k=null;for(let o=1.3;o<8;o+=.15){const a=c[0]-c[3]*o,b=c[1]+c[2]*o;if(free(a,b)&&!onAsph(a,b)){k=o;break}}if(k==null){k=tr?3:4}
  const S={era:e,n,tram:!!tr,p,s,dir,x:c[0]-c[3]*(k+.75),z:c[1]+c[2]*(k+.75),ux:c[2],uz:c[3],sh:0,w:[],po:tr?0:Math.max(0,k-1.2-.4),i30:40+L.length};const u=[S.ux,S.uz],v=[-S.uz,S.ux];S.P=(a,o)=>[S.x+u[0]*a+v[0]*o,S.z+u[1]*a+v[1]*o];(p.ptE=p.ptE||[]).push(S);L.push(S)}
 PT30.E=L;PT30.ALL=SP.concat(L);
 for(const e of['1970','1950']){const G=OG[e]=new THREE.Group();scene.add(G);const B=new Box3(),AT=new Atlas(1024,512),C={};for(const S of L){if(S.era!==e)continue;const ry=-Math.atan2(S.uz,S.ux),p=S.P(4.6,-.25);B.cy(p[0],1.0,p[1],.045,2.0,e==='1970'?'#d8d8d0':'#5a4636');B.cy(p[0],.06,p[1],.22,.12,'#8a867c');const k=S.n+S.tram,c=C[k]||(C[k]=AT.cell(300,200,(g,w,h)=>{const a=S.tram?'#2f5a44':e==='1970'?'#1f4fa8':'#e8e0c8',f=!S.tram&&e==='1950'?'#2a1a10':'#fff';g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=f;g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);TX(g,TC(S.tram?'전차 정류장':'버스 정류장'),w/2,66,44,f,{al:'center',mw:w-34});TX(g,TC(S.n),w/2,134,52,f,{al:'center',mw:w-34,wt:900})}));B.b(p[0],2.35,p[1],.04,.72,1.04,'#3a3a36',ry);for(const s of[1,-1])AT.quad(c,p[0]+u0(S)*.028*s,2.35,p[1]+u1(S)*.028*s,1.0,.67,u0(S)*s,u1(S)*s);hit(p[0],p[1],S.ux,S.uz,.12,.12,[e]);
   const c0=onPath({path:S.p,s:S.s,dir:S.dir,ln:null}),kk=(S.x-c0[0])*-c0[3]+(S.z-c0[1])*c0[2]-.75;if(S.tram&&kk>2.2)for(let a=-3;a<=5;a+=1)B.b(c0[0]+c0[2]*a-c0[3]*(kk-.7),.05,c0[1]+c0[3]*a+c0[2]*(kk-.7),.4,.012,1.1,'#e8e4d8',ry,'b')}
  B.mesh(G,LAMB,true);AT.mesh(G)}}
const u0=S=>S.ux,u1=S=>S.uz;
const DKM=new THREE.MeshBasicMaterial({color:'#17191c'});
function eraCars(){for(const c of cars){if(c.k30||!c.era||c.era==='now')continue;const k=KND[c.g.userData.kind];if(!k)continue;c.k30=k;const ud=c.g.userData;ud.seats=ud.seats.map((q,i)=>i||ud.tram?q:[q[0],-.6]);folk(c);const m=c.dx=new THREE.Mesh(new THREE.BoxGeometry(.95,1.9,.05),DKM);m.position.set(k.i,k.f+.95,k.w+.01);m.visible=false;c.g.add(m)}}
PT30.TICK.push(()=>{if(era!=='1970'&&era!=='1950'){for(const e in OG)if(OG[e].visible)OG[e].visible=false;return}if(!erD)eraStops();eraCars();for(const e in OG){const v=e===era&&!window.__in;if(OG[e].visible!==v)OG[e].visible=v}});
// 이용자가 서 있는 정류장에 한참 차가 안 오면, 안 보이는 먼 곳의 빈 버스를 그 정류장으로 오는 길에서 다시 들여보낸다
// 정류장에서 80~170m 앞, 이용자에게 안 보이는 찻길 위에 바로 놓는다(없으면 지도 끝에서 들어온다)
function nearIn(c,n){const D=n.dir||1;for(const dist of[110,140,170,90]){const q=tfBack(n.p,n.s,D,dist);if(!q||!q.p||q.p.tram||!q.p.nx||q.s<2||q.s>q.p.L-2||q.p.ow&&q.dir<0)continue;const[x,z,dx,dz]=onPath({path:q.p,s:q.s,dir:q.dir,ln:null}),d=Math.hypot(x-pos.x,z-pos.z);if(d<60||!(unseen(x,z)||d>120)||bIn(x,z)<12)continue;if(cars.some(o=>o!==c&&o.g.visible&&o.out==null&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<13))continue;
 c.path=q.p;c.s=q.s;c.dir=q.dir;c.ln=null;c.nxt=null;c.jo=null;c.jy=0;c.jr=0;c.jw=0;c.v=c.sp*.6;c.stall=0;c.out=null;c.ext=null;c.ptDone=null;c.ptS=null;c.q30=null;c.net=1;c.pl=new Map();for(let i=0;i<q.R.length;i++)c.pl.set(q.R[i+1]?q.R[i+1].p:q.p,q.R[i]);
 const A=ahead(c,6,400);if(!A.some(q=>q[0]===n)){c.pl=null;c.out=.05;return false}c.g.position.set(x,0,z);c.g.rotation.y=Math.atan2(dx,dz)-Math.PI/2;c.g.visible=true;if(c.ptb)pickRoute(c);PT30.n.near=(PT30.n.near||0)+1;return true}return false}
let nT=0;PT30.near2=null;PT30.TICK.push((dt,t)=>{if(t<nT)return;nT=t+2;let n=null,bd=45;if(!window.__in&&!ride)for(const S of PT30.ALL){if((S.era||'now')!==era)continue;const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<bd){bd=d;n=S}}if(n!==PT30.near2){PT30.near2=n;if(n)n.n0=t}if(!n||n.nog||n.tram||n.bus||t<(n.ca||0)||t-Math.max(n.at||0,n.n0+6)<30&&n.at)return;let b=null,bm=0;for(const c of cars){if(!c.k30||c.g.userData.tram||(c.era||'now')!==era||c.driven||c.parked||c.ptS)continue;if(c.want===n&&(c.out!=null||c.ext))return;if(c.out==null){if(ahead(c,5,320).some(q=>q[0]===n&&q[1]>0)&&(!n.r||n.r.includes(c.rt)))return;const g=c.g.position,d=Math.hypot(g.x-pos.x,g.z-pos.z);if(d>70&&d>bm&&unseen(g.x,g.z)){bm=d;b=c}}else if(!b){b=c;bm=60}}if(b){n.ca=t+38;PT30.n.call=(PT30.n.call||0)+1;b.want=n;b.ext=null;b.g.visible=false;if(!nearIn(b,n))b.out=.05}});
PT30.goStop=S=>{const p=S.P(-1,-.9);return free(p[0],p[1])?p:openSpot(p[0],p[1])};
// 갈림길에서 서로 막혀 꼼짝 못 하는 차: 40초 넘게 그 자리면, 안 보이는 곳이거나 멀 때 치웠다가 지도 끝에서 다시 들여보낸다
// 정류장에 들어오는 버스: 인도 끝에 바짝 선 사람(기다리는 이용자) 때문에 정류장 앞에서 멈추지 않게, 옆 여유만 좁히고 이용자는 한 걸음 물러나게 한다
{const _p=tfPed;tfPed=function(c,x,z,h,reach){if(!c.k30||!c.path)return _p(c,x,z,h,reach);let S=null;for(const q of PT30.S)if(q.p===c.path&&Math.abs(q.s-c.s)<15&&(!q.era||q.era===era)){S=q;break}if(!S)return _p(c,x,z,h,reach);
const w=vDims(c)[1],dx=Math.sin(h),dz=Math.cos(h),sg=Math.sign((S.x-x)*-dz+(S.z-z)*dx)||1,P=TF1.P;TF1.P=P.filter(q=>{const l=((q.x-x)*-dz+(q.z-z)*dx)*sg;return l<w-.25||l>w+.6});try{return _p(c,x,z,h,reach)}finally{TF1.P=P}};
PT30.TICK.push(dt=>{if(ride||drive||window.__in||pos.y>.3)return;for(const c of cars){if(!c.k30||!c.g.visible||c.out!=null||c.driven||(c.v||0)<.05)continue;const g=c.g.position,h=c.g.rotation.y+Math.PI/2,X=pos.x-g.x,Z=pos.z-g.z;if(Math.abs(X)+Math.abs(Z)>16)continue;const S=PT30.near2;if(!S||S.p!==c.path||Math.abs(S.s-c.s)>15)continue;const w=vDims(c)[1],dx=Math.sin(h),dz=Math.cos(h),f=X*dx+Z*dz,l=X*-dz+Z*dx,sg=Math.sign((S.x-g.x)*-dz+(S.z-g.z)*dx)||1,a=l*sg;if(f<-6||f>11||a<w-.3||a>w+.55)continue;const m=Math.min(w+.56-a,dt*1.3)*sg,x=pos.x-dz*m,z=pos.z+dx*m;if(free(x,z)){pos.x=x;pos.z=z}return}})}
// 서로 막아 영영 안 풀리는 줄(구급차·순찰차 포함): 막은 차를 따라 맨 앞까지 가 본다. 맨 앞이 빨간불·정류장·보행자 때문에 선 것이면 그대로 두고,
// 서로 맞물렸거나 이유 없이 섰으면 맨 앞 두 차가 5초 동안 서로를 지나가게 한다. 사용자 제보(12-30): 타고 있던 버스가 숭례문 앞에서 멈춤
{const _h=tfHit;tfHit=function(c,x,z,h,m){const g=c.gho;if(!g)return _h(c,x,z,h,m);if(NOW()>c.ghT){c.gho=null;return _h(c,x,z,h,m)}const V=TF1.V;TF1.V=V.filter(o=>!g.includes(o));try{return _h(c,x,z,h,m)}finally{TF1.V=V}}
 const _n=netTgt;netTgt=function(c,hl,x,z,dx,dz){const g=c.gho;if(!g||NOW()>c.ghT)return _n(c,hl,x,z,dx,dz);const V=TF1.V;TF1.V=V.filter(o=>!g.includes(o));try{return _n(c,hl,x,z,dx,dz)}finally{TF1.V=V}};
 const redA=c=>{if(c.cwH===1)return true;const p=c.path,hl=vDims(c)[0];for(const q of p.sg||[]){const a=(q.s-c.s)*c.dir-hl;if(q.dir===c.dir&&a>-.6&&a<12&&sigOn()&&sigState(q.J,q.g))return true}for(const st of(era==='1970'&&p.stops70)||p.stops||[]){const a=(st-c.s)*c.dir;if(a>0&&a<9&&cwR[cwOf(p,st)])return true}return false};
 const hitO=c=>{const q=tfPose(c,.35);return q&&tfHit(c,q[0],q[1],q[2])};let jT=0;PT30.freed=[];
 PT30.TICK.push((dt,t)=>{if(t<jT)return;jT=t+1;const V=[...cars,EMV.amb,EMV.pol];for(const c of V){if(!c.path||c.path.tram||!c.g.visible||c.out!=null||c.ext||c.driven||c.parked||c.mpHid||c.cyc||c.ptS||c.stall>0||c.call){c.jq=null;continue}const g=c.g.position,q=c.jq;if(!q||Math.hypot(g.x-q[0],g.z-q[1])>1){c.jq=[g.x,g.z,t];continue}
   const w=t-q[2];if(w<(ride&&ride.pt===c?7:c.k30?9:13))continue;if(redA(c))continue;let a=c,seen=new Set(),o=null,ok=0;for(let i=0;i<14;i++){seen.add(a);o=hitO(a)||a.bk;if(!o)break;if(o.driven||o.parked||o.ptS||o.stall>0||(o.v||0)>.5||!o.path){ok=1;break}if(seen.has(o))break;if(redA(o)){ok=1;break}a=o}
   if(ok)continue;if(!o){if(w>24&&tfPed(a,a.g.position.x,a.g.position.z,a.g.rotation.y+Math.PI/2,5)>90){a.bk1=0;a.gt=0;a.wt=99;a.gho=V.filter(v=>v!==a&&Math.hypot(v.g.position.x-a.g.position.x,v.g.position.z-a.g.position.z)<16);a.ghT=t+5;a.jq=null;PT30.n.free=(PT30.n.free||0)+1}continue}
   for(const[u,v]of[[a,o],[o,a]]){u.gho=[v];u.ghT=t+6;u.bk1=0;u.gt=0;u.jq=null;u.mt=0}PT30.n.free=(PT30.n.free||0)+1}})}
let sT=0;PT30.TICK.push((dt,t)=>{if(t<sT)return;sT=t+1;for(const c of cars){if(!c.path||c.path.tram||(c.era?c.era!==era:era!=='now'&&era!=='1970')||c.out!=null||c.ext||c.driven||c.parked||c.mpHid||c.ptS||ride&&ride.pt===c||c.cyc){c.q30=null;continue}const g=c.g.position,q=c.q30;if(!q||Math.hypot(g.x-q[0],g.z-q[1])>1.2){c.q30=[g.x,g.z,t];continue}const w=t-q[2];if(w<40)continue;const d=Math.hypot(g.x-pos.x,g.z-pos.z);if(d>85||d>14&&unseen(g.x,g.z)){c.q30=null;c.out=2+Math.random()*7;c.g.visible=false;PT30.n.unjam=(PT30.n.unjam||0)+1}}});
