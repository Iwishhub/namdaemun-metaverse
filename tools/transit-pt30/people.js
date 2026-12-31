// ---- 정류장 사람: 앞에 셋(차를 기다림)과 넉넉한 사람 몇 명. 뒷문으로 내린 사람은 보도를 걸어가고, 새 사람은 보이지 않는 곳에서 걸어온다 ----
const PQ=[];PT30.PP=POOL;
function farWay(S,q){// 정류장에서 q(±1) 쪽으로 보도를 따라가는 길
 const L=[];let o=S.sh?-.95:-.6;for(let a=3;a<=19;a+=1){let b=null;for(const e of[0,.35,-.35,.7,-.7,1.05,1.4]){const p=S.P(a*q,o+e);if(free(p[0],p[1])&&!onAsph(p[0],p[1])){b=o+e;break}}if(b==null)break;o=b;L.push(S.P(a*q,o))}return L}
// 기다리는 사람 수: 그 시간대에 버스 한 대에 타는 사람 수(자료)에 맞춰 정한다
const wantN=S=>{const q=S.id&&RD.S[S.id],n=q?q.on[hourK()]*1.5+.9:2.6,m=(S.sh?6:4)-(COARSE?1:0);return Math.max(1,Math.min(m,Math.round(n)))};
function people(S){const H=S.sh?[[-.3,-.72],[1.5,-.95],[-1.15,.3],[-2.9,-.75],[3.5,-.7],[-3.9,-.3]]:[[-.9,-.1],[.9,-.25],[-2.1,.2],[2.1,.1],[-3.2,-.2]];S.hm=H.map(([a,o])=>S.P(a,o)).map((p,i)=>free(p[0],p[1])||S.sh&&i===2?p:null);S.wy=[farWay(S,-1),farWay(S,1)];S.rdy=1}
const homeOf=S=>{const u=new Set(S.w.map(q=>q.h));return S.hm.findIndex((h,i)=>h&&!u.has(i))};
// 일행은 앞사람 옆에 나란히
const hpos=(S,P)=>{const h=S.hm[P.h];return[h[0]+S.ux*P.oa,h[1]+S.uz*P.oa]};
const FACE=S=>Math.atan2(-S.ux+S.uz*.9,-S.uz-S.ux*.9);
function join(S,G,far){const h=homeOf(S);if(h<0)return false;const B=[];for(const L of G){const P=takeB(L);if(!P){for(const q of B)freeB(q);return false}B.push(P)}
 let q=Math.random()<.5?0:1;if(!S.wy[q].length)q=1-q;const e=S.wy[q][S.wy[q].length-1];if(far&&!e){for(const P of B)freeB(P);return false}
 B.forEach((P,k)=>{P.h=h;P.oa=k?(P.L.kd?.42:.6):0;P.ry=FACE(S);P.i30=P.L.id;P.S=S;P.w0=NOW();S.w.push(P);P.k=0;P.dl=0;if(far){P.st='come';P.wq=q;P.wi=S.wy[q].length-1;P.g.position.set(e[0]+S.ux*P.oa*(q?1:-1),0,e[1]+S.uz*P.oa*(q?1:-1));P.g.rotation.y=Math.atan2(S.x-e[0],S.z-e[1])}else{const p=hpos(S,P);P.st=S.sh&&h===2&&!k?'sit':'wait';P.g.position.set(p[0],0,p[1]);P.g.rotation.y=P.st==='sit'?Math.atan2(S.uz,-S.ux):P.ry+(Math.random()-.5)*.8}P.g.visible=true});PT30.n.wait=(PT30.n.wait||0)+B.length;return true}
const leaveS=(S,P)=>{const i=S.w.indexOf(P);if(i>=0)S.w.splice(i,1)};
const mkW=S=>setTo(uq(mkG(S.era||'now','out'),S.w.map(P=>P.L)),S);
{const _t=tfScan;tfScan=function(){_t();for(const P of POOL)if(!P.free&&P.g.visible&&(P.st==='board'||P.st==='off')&&P.g.position.y<.1)TF1.P.push(P.g.position)}}
const cW=(c,a,o)=>{const g=c.g,r=g.rotation.y;return[g.position.x+a*Math.cos(r)+o*Math.sin(r),g.position.z-a*Math.sin(r)+o*Math.cos(r)]};
const allL=c=>{const A=[];c.oc.forEach((L,i)=>{if(i&&L&&!L.me)A.push([c.oc,i,L])});c.sd.forEach((L,i)=>{if(L)A.push([c.sd,i,L])});return A};
const capF=c=>seatFree(c).length+c.sd.reduce((n,L)=>n+!L,0);
// 버스 한 대에 탄 사람들: 인원은 그 시간대 차 안 평균 인원(자료), 앞으로 설 정류장마다 평균만큼이 거기서 내릴 사람이다
function load(c){if(ride&&ride.pt===c)return;c.nl=0;for(const[A,i,L]of allL(c)){if(L.bp)freeB(L.bp);A[i]=null}for(let i=MV.length-1;i>=0;i--)if(MV[i].c===c){freeB(MV[i].P);MV.splice(i,1)}c.mvO=0;c.prS=null;
 const e=c.era||'now',h=hourK(),A=ahead(c,6,900).map(q=>q[0]).filter(S=>!S.r||S.r.includes(c.rt)),q0=A.map(S=>S.id&&RD.S[S.id]).find(q=>q&&q.ld[h]),cap=c.oc.length-1+c.sd.length;let n=Math.max(2,Math.min(cap-1,Math.round((q0?q0.ld[h]:8)*(.75+Math.random()*.5))));PT30.n.load=(PT30.n.load||0)+1;
 for(const S of A){const q=S.id&&RD.S[S.id];let k=poi(q?q.of[h]:1.4);while(k>0&&n>0){const G=setFrom(uq(mkG(e,'in'),allL(c).map(q=>q[2])),S);for(const L of G){L.to=S;if(!sitIn(c,L))break;n--;k--}}}
 while(n>0){const G=uq(mkG(e,'by'),allL(c).map(q=>q[2])),S=A[A.length-1]||A[0];if(S&&S.id)setTo(G,S);for(const L of G){L.rts=null;if(!sitIn(c,L))break}n-=G.length}c.fd=1}PT30.load=load;
// ---- 버스 안에서 걷기: 내릴 사람은 정류장에 닿기 전에 일어나 통로로 뒷문까지, 탄 사람은 앞문에서 자리까지 제 발로 걷는다 ----
const MV=PT30.MV=[];
const posOf=(c,A,i)=>{if(A===c.oc){const q=c.g.userData.seats[i];return[q[0]-.08,q[1],'sit']}return[stX(c,i),STAND[i][1],'strap']};
function goOut(c,A,i,L,S,k){let P=L.bp;if(!P)P=takeB(L);if(!P)return false;const[x,z]=posOf(c,A,i),K=c.k30;A[i]=null;c.fd=1;P.st='bus';P.g.visible=true;const s=A===c.oc?1:0;MV.push({c,L,P,S,out:1,x,z,su:s,w:[[x+(s?.3:0),z*.35],[K.o,.12*(L.id%3-1)],[K.o,K.w-.55]],i:0,dl:k*.7+Math.random()*.4});c.mvO=(c.mvO||0)+1;P.su=s;
 if(ride&&ride.pt===c&&k===0&&Math.random()<.6)try{emote(P,TC(L.kd?'다 왔다!':R1(['잠시만요, 내릴게요','저 이번에 내려요'])),2.2,1)}catch(e){}return true}
function prepOff(c,S){let k=0;const D=allL(c).filter(q=>q[2].to===S);for(const[A,i,L]of D){goOut(c,A,i,L,S,k++)}}
const walkIn=(P,c,dt,m)=>{const w=m.w[m.i],dx=w[0]-m.x,dz=w[1]-m.z,l=Math.hypot(dx,dz),q=Math.min(l,(m.L.cl==='s'?.75:1.05)*dt);if(l>1e-4){m.x+=dx/l*q;m.z+=dz/l*q;const r=Math.atan2(dx,dz)-Math.PI/2,d=Math.atan2(Math.sin(r-(m.r||0)),Math.cos(r-(m.r||0)));m.r=(m.r||0)+d*Math.min(1,dt*9)}bpPlace(P,c,m.x,m.z,m.r||0,'stand');P.b.rotation.set(0,0,0);animate(P,q>1e-4?.85:0,dt);return l-q<.06};
function mvTick(dt){const t=NOW();for(let i=MV.length-1;i>=0;i--){const m=MV[i],{c,L,P}=m,drop=()=>{MV.splice(i,1);if(m.out)c.mvO=Math.max(0,(c.mvO||1)-1)};
  if(P.L!==L){drop();continue}if(c.out!=null||!c.g.visible||(c.era||'now')!==era||window.__in){drop();freeB(P);if(!m.out)c.fd=1;continue}P.g.visible=true;const K=c.k30;
  if(m.dl>0){m.dl-=dt;if(m.su){animate(P,0,dt);P.su=1;bpPlace(P,c,m.x,m.z,0,'sit');bpLive(P,'sit',L.id%8,m.z,t,c)}else walkIn(P,c,0,m);continue}
  if(m.su>0){m.su=Math.max(0,m.su-dt*2.2);P.su=m.su;animate(P,0,dt);bpPlace(P,c,m.x,m.z,0,'sit');bpLive(P,'sit',2,m.z,t,c);if(!m.su)rst(P);continue}
  if(m.i<m.w.length-1||!m.out){if(walkIn(P,c,dt,m)){m.i++;if(m.i>=m.w.length){MV.splice(i,1);L.mv=0;P.su=0;P.st='bus';c.fd=1}}continue}
  // 뒷문 앞: 문이 열리면 한 사람씩 내린다. 버스가 그 정류장을 지나쳐 버리면 다시 앉는다
  const S=m.S;if(c.ptS===S&&(c.dr||0)>.9){if(t<(c.exT||0)){walkIn(P,c,0,m);continue}if(walkIn(P,c,dt,m)){c.exT=t+.7;drop();const q=cW(c,m.x,m.z);P.g.position.set(q[0],K.f,q[1]);P.g.rotation.x=P.g.rotation.z=0;P.st='off';P.bc=c;P.k=1;P.S=S;P.wq=wayTo(S,L);P.oa=L.kd?.4:0;S.w.push(P);PT30.n.off=(PT30.n.off||0)+1;
    const d=Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z);if(d<14&&t>(S.sw30s||0)&&Math.random()<.45){const s=lineOf(L,'in');if(s){S.sw30s=t+14;setTimeout(()=>{if(P.L===L)emote(P,s,2.6,1)},1700)}}}continue}
  if(c.ptDone===S&&c.ptS!==S||t>(m.t0||(m.t0=t+70))){drop();L.to=null;if(!putIn(c,[L],[P]))freeB(P);continue}
  if(m.x!==m.w[1][0])walkIn(P,c,0,m);else walkIn(P,c,0,m)}}
// 자리 잡기: 빈자리 먼저(일행은 가까이), 없으면 손잡이. 자리까지 걸어간다
function putIn(c,G,B){const K=c.k30;for(let k=0;k<G.length;k++){const L=G[k],P=B[k],mi=L.grp?c.oc.findIndex(q=>q&&q!==L&&L.grp.includes(q)):-1,near=mi>0?c.g.userData.seats[mi]:null,F=seatFree(c),ST=c.g.userData.seats;let A=null,i=-1;if(F.length){A=c.oc;const d=j=>near?Math.hypot(ST[j][0]-near[0],ST[j][1]-near[1]):L.cl==='s'?-ST[j][0]:Math.random();i=F.reduce((a,b)=>d(b)<d(a)?b:a)}else{const E=c.sd.map((q,j)=>q?-1:j).filter(j=>j>=0);if(!E.length)return false;A=c.sd;i=R1(E)}
  A[i]=L;const[x,z,m]=posOf(c,A,i);L.mv=1;const x0=P.lx!=null?P.lx:K.i,z0=P.lz!=null?P.lz:K.w-.62;P.lx=P.lz=null;P.st='bus';MV.push({c,L,P,out:0,x:x0,z:z0,r:Math.PI*-.5,su:0,w:[[x0,.1],[x+(m==='sit'?.3:0),z*.25],[x,z*(m==='sit'?.82:1)]],i:0,dl:0})}c.fd=1;return true}
// 내린 사람이 갈 쪽: 장 보러 온 사람은 시장, 관광객은 숭례문, 출근은 북쪽 사무실 거리, 집은 회현동
const TGT={tour:[-160,-36],work:[-190,-150],biz:[-150,-150],sch:[-60,-190],home:[40,250],errand:[-40,-180]},tgO=L=>TGT[L&&L.ty]||[60,-60];
function wayTo(S,L){const T=tgO(L),d=S.wy.map(w=>w.length?Math.hypot(w[w.length-1][0]-T[0],w[w.length-1][1]-T[1]):1e9);return d[0]<d[1]?0:1}
function onStop(c,S){const now=NOW(),vis=S.rdy&&!S.off,h=hourK(),q=S.id&&RD.S[S.id],D=allL(c).filter(q=>q[2].to===S);let on=0;
 if(!vis){for(const[A,i,L]of D){if(L.bp){for(let j=MV.length-1;j>=0;j--)if(MV[j].L===L)MV.splice(j,1);freeB(L.bp)}A[i]=null}for(let k=poi(q?q.on[h]:1.3);k>0;){const G=mkW(S);if(capF(c)<G.length)break;for(const L of G)sitIn(c,L);k-=G.length;on+=G.length}c.fd=1}
 else{const n0=c.mvO||0;D.forEach(([A,i,L],k)=>goOut(c,A,i,L,S,n0+k));
  // 이 버스가 자기 가는 곳으로 가는 사람만 탄다(오래 기다린 사람은 갈아탈 생각으로 아무거나 탄다)
  const W=[];let cap=capF(c);for(const P of S.w){if(P.st!=='wait'&&P.st!=='sit'||P.h<0)continue;const L=P.L;if(!L||L.par||L.grp&&L.grp[0]!==L)continue;if(L.rts&&!L.rts.includes(c.rt)&&now-P.w0<160)continue;const G=(L.grp||[L]).map(l=>l.bp).filter(p=>p&&S.w.includes(p)&&p.st!=='board');if(G.length>cap)continue;cap-=G.length;W.push(G)}
  let k=0;const K=c.k30,nO=c.mvO||0;W.sort((a,b)=>dst(a[0],c)-dst(b[0],c)).forEach(G=>G.forEach(P=>{P.st='board';P.bc=c;P.k=0;P.dl=(K.D?1.4+nO*1.4:1.1)+k++*.95;P.G=G}));on=k}
 S.last=[D.length,on];PT30.n.on=(PT30.n.on||0)+on;S.at=now;
 const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<22)chime([[79,.12],[76,.2]],.5);if(ride&&ride.pt===c)arrived(c,S)}
const dst=(P,c)=>{const q=cW(c,c.k30.i,c.k30.w);return Math.hypot(P.g.position.x-q[0],P.g.position.z-q[1])};
// 한 점으로 걷기. 닿으면 true
function goTo(P,x,z,y,dt,sp=1.35){const p=P.g.position,dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),m=Math.min(l,sp*dt);if(l>1e-4){p.x+=dx/l*m;p.z+=dz/l*m;const w=Math.atan2(dx,dz),d=Math.atan2(Math.sin(w-P.g.rotation.y),Math.cos(w-P.g.rotation.y));P.g.rotation.y+=d*Math.min(1,dt*10)}p.y+=(y-p.y)*Math.min(1,dt*7);animate(P,sp*.82,dt);return l-m<.08}
// 보도 끝에서부터는 가까운 걷는 길(시장 골목·보도)을 따라 갈 곳 쪽으로 간다
const onP=(p,s)=>{let i=0;s=Math.max(0,Math.min(p.L-.01,s));while(i<p.seg.length-1&&s>p.seg[i])s-=p.seg[i++];const a=p.P[i],b=p.P[i+1],k=s/(p.seg[i]||1);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
function pathFrom(x,z,T){let b=null,bs=1e9;for(const p of walkPaths){let s0=0;for(let i=0;i<p.seg.length;i++){const[d,,,k]=segDist(x,z,p.P[i],p.P[i+1]);if(d<9){const s=s0+k*p.seg[i],q=onP(p,s);let ok=1;for(let u=.25;u<1;u+=.25){const X=x+(q[0]-x)*u,Z=z+(q[1]-z)*u;if(onAsph(X,Z)||!free(X,Z)){ok=0;break}}if(ok)for(const D of[1,-1]){const r=D>0?p.L-s:s;if(r<12)continue;const e=onP(p,s+D*Math.min(r,45)),w=Math.hypot(e[0]-T[0],e[1]-T[1])+d;if(w<bs){bs=w;b={p,s,D}}}}s0+=p.seg[i]}}return b}
function stTick(S,P,dt,t){const c=P.bc,L=P.L;
 if(P.st==='wait'){animate(P,0,dt);P.g.position.y=0;if(L.a==='phone'&&era==='now'&&!S.bus)pose(P,'phone',t+P.i30);return}
 if(P.st==='sit'){animate(P,0,dt);if(L.a==='phone')pose(P,'phone',t);P.sit8={h:.47};sitPose(P);P.sit8=null;return}
 if(P.dl>0){P.dl-=dt;if(P.st==='board'){P.b.position.y=0;animate(P,0,dt)}return}
 if(P.st==='board'){const K=c.k30;if(!S.bus||S.bus!==c){if(P.k<2){P.st='come';P.wi=-1;return}}
  if(P.k===0){const q=cW(c,K.i,K.w+.75);if(goTo(P,q[0],q[1],0,dt))P.k=1;return}
  if(P.k===1&&((c.dr||0)<.9||t<(c.inT||0))){animate(P,0,dt);return}if(P.k===1)c.inT=t+.8;
  P.k=2;const q=cW(c,K.i,K.w-.62);if(goTo(P,q[0],q[1],K.f,dt,.95)){leaveS(S,P);L.dr='out';L.to=null;P.lx=K.i;P.lz=K.w-.62;
    if(!L.dq){const A=ahead(c,6,900).map(q=>q[0]).filter(q=>q!==S&&(!q.r||q.r.includes(c.rt)));const to=A.length&&(c.era&&c.era!=='now'?Math.random()<.6:Math.random()<.16)?R1(A):null;for(const l of L.grp||[L]){l.dq=1;l.to=to}}
    if(!putIn(c,[L],[P]))freeB(P)}return}
 if(P.st==='off'){const K=c&&c.k30;
  if(P.k===1){const q=cW(c,K.o,K.w+.85);if(goTo(P,q[0],q[1],0,dt,.95)){P.k=2;P.wi=0;P.g.position.y=0}return}
  const W=S.wy[P.wq]||[];if(P.wi<W.length){if(goTo(P,W[P.wi][0],W[P.wi][1]+P.oa,0,dt))P.wi++;return}P.st='go';P.pt=null;return}
 if(P.st==='go'){const g=P.g.position,d=Math.hypot(g.x-pos.x,g.z-pos.z);if(d>16&&unseen(g.x,g.z)||d>48){leaveS(S,P);freeB(P);return}
  if(!P.pt){P.pt=pathFrom(g.x,g.z,tgO(L));if(!P.pt){animate(P,0,dt);pose(P,'phone',t);P.lg=(P.lg||0)+dt;if(P.lg>25){P.lg=0;P.wq=1-P.wq;P.st='back';P.wi=(S.wy[1-P.wq]||[]).length-1}return}}
  const q=P.pt,e=onP(q.p,q.s);if(goTo(P,e[0]+P.oa,e[1],0,dt,L.cl==='s'?1:1.3)){q.s+=q.D*.5;if(q.s<=0||q.s>=q.p.L){const n=pathFrom(g.x,g.z,tgO(L));P.pt=n&&n.p!==q.p?n:{p:q.p,s:q.s<=0?.5:q.p.L-.5,D:-q.D}}}return}
 // 갈 길을 못 찾은 드문 자리: 정류장을 지나 반대쪽 보도로 걸어간다
 if(P.st==='back'){const W=S.wy[1-P.wq]||[];if(P.wi>=0&&W[P.wi]){if(goTo(P,W[P.wi][0],W[P.wi][1],0,dt))P.wi--;return}P.st='off';P.k=2;P.wi=0;return}
 if(P.st==='come'){if(!(P.h>=0)||!S.hm[P.h]){leaveS(S,P);freeB(P);return}const h=hpos(S,P),W=S.wy[P.wq||0];
  if(P.wi>=0&&W[P.wi]){if(goTo(P,W[P.wi][0]+S.ux*P.oa,W[P.wi][1]+S.uz*P.oa,0,dt))P.wi--;return}if(goTo(P,h[0],h[1],0,dt)){P.st=S.sh&&P.h===2&&!P.oa?'sit':'wait';P.g.rotation.y=P.st==='sit'?Math.atan2(S.uz,-S.ux):P.ry}}}
// 자리가 비면 안 보이는 먼 끝에서 새 사람이 걸어온다
function refill(S,t){if(S.bus||(S.rf||0)>t)return;S.rf=t+1.8+Math.random()*2;const n=S.w.filter(P=>P.st==='wait'||P.st==='sit'||P.st==='come').length;if(n>=wantN(S))return;let ok=0;for(const L of S.wy){if(!L.length)continue;const e=L[L.length-1],d=Math.hypot(e[0]-pos.x,e[1]-pos.z);if(unseen(e[0],e[1])||d>30||t-(S.at||0)>25&&d>11)ok=1}if(ok)join(S,mkW(S),1)}
function peopleTick(dt){const t=NOW();let wt=0;for(const S of PT30.ALL){const d=Math.hypot(S.x-pos.x,S.z-pos.z),v=d<(COARSE?55:75)&&!window.__in&&(S.era||'now')===era;if(v&&!S.rdy)people(S);S.off=!v;if(!v){if(S.w.length){for(const P of S.w)freeB(P);S.w.length=0}S.f0=0;continue}
  // 처음 다가갈 때는 이미 기다리고 있던 사람을 세워 둔다
  if(!S.f0){S.fg=S.fg||mkW(S);if(S.w.length>=wantN(S)||homeOf(S)<0){S.f0=1;S.fg=null}else if(wt<1){wt++;if(join(S,S.fg,0))S.fg=null;else if(POOL.length>=PCAP&&!POOL.some(P=>P.free))S.f0=1}}
  for(const P of S.w.slice()){const s=!(COARSE&&d>42&&P.h>3);if(P.g.visible!==s)P.g.visible=s;stTick(S,P,dt,t)}refill(S,t);
  if(d<13&&era==='now'&&t>(S.sw30s||0)&&t>(S.tkT||0)){S.tkT=t+9+Math.random()*9;const W=S.w.filter(P=>P.st==='wait'&&P.L&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)<13);if(W.length){const P=R1(W),s=lineOf(P.L,'out');if(s){S.sw30s=t+12;emote(P,s,3,1)}}}}}
// 버스마다: 문 여닫기, 안에 탄 사람 그리기(가까울 때만)
const busyD=(c,S)=>c.mvO>0&&NOW()<S.at+STAY+16||S.w.some(P=>P.bc===c&&(P.st==='board'||P.st==='off'&&P.k<2));
function busTick(dt){const t=NOW();for(const c of cars){const K=c.k30;if(!K||!c.fk)continue;if(c.nl&&c.out==null&&c.path)load(c);const g=c.g,on=g.visible&&(c.era||'now')===era&&!window.__in,d=on?Math.hypot(g.position.x-pos.x,g.position.z-pos.z):999,v=d<95;if(c.fk.visible!==v)c.fk.visible=v;if(!!c.driven!==!!c.d30){c.d30=c.driven;c.fd=1}if(v&&c.fd)folkGeo(c);
  // 몸이 모자라 아직 못 일어난 사람이 있으면 다시 해 본다. 끝내 몸이 없으면(아주 드묾) 내린 것으로 친다
  if(c.ptS&&!c.ptS.off&&t>(c.rtT||0)){c.rtT=t+.4;const S=c.ptS;for(const[A,i,L]of allL(c))if(L.to===S&&!L.mv&&t<c.ptU+4&&!goOut(c,A,i,L,S,0)&&t>c.ptU){A[i]=null;c.fd=1}}
  const S=c.ptS,o=S&&t>S.at+.5&&(t<c.ptU-1.1||busyD(c,S))?1:0;c.dr=c.dr||0;if(c.dr!==o){c.dr=o>c.dr?Math.min(1,c.dr+dt*1.6):Math.max(0,c.dr-dt*1.6);if(c.dA){const e=c.dr*c.dr*(3-2*c.dr);c.dA.position.set(-.46*e,0,.09*Math.min(1,e*5));c.dB.position.set(.46*e,0,.09*Math.min(1,e*5))}if(c.dx)c.dx.visible=c.dr>.3}}}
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
 const A=ahead(c,6,400);if(!A.some(q=>q[0]===n)){c.pl=null;c.out=.05;return false}c.g.position.set(x,0,z);c.g.rotation.y=Math.atan2(dx,dz)-Math.PI/2;c.g.visible=true;if(c.ptb)pickRoute(c);load(c);PT30.n.near=(PT30.n.near||0)+1;return true}return false}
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
