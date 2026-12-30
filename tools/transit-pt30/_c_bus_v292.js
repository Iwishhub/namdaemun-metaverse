// ---------- PT30-2 버스정류장·도착 안내판·새 버스·승객으로 타기 ----------
const STOPS=__STOPS__;const SP=PT30.S=[];
{const G=OUT,B=new Box3(),GL=new Box3(),AT=new Atlas(2048,2048),BT=new Atlas(1024,512);
 const AD={};
 // 도착 안내 화면(가장 가까운 정류장 것만 그림)
 PT30.near=null;const scr=BT.cell(1020,508,(g,w,h)=>{const S=PT30.near;g.fillStyle='#0b1220';g.fillRect(0,0,w,h);g.fillStyle='#16335f';g.fillRect(0,0,w,74);TX(g,S?TC(S.n):'',24,38,40,'#fff',{mw:640});const k=new Date(Date.now()+9*36e5).toISOString().slice(11,16);TX(g,k,w-24,38,40,'#ffd23f',{al:'right'});
  const L=S?arrive(S):[];TX(g,TC('도착 예정'),24,104,26,'#8fb0dd');if(!L.length)TX(g,TC('다가오는 버스가 없습니다'),w/2,h/2+20,40,'#c9d6ea',{al:'center',mw:w-60});
  L.slice(0,4).forEach((q,i)=>{const y=162+i*82;RR(g,24,y-32,190,64,12,RT(q.r)[0]);TX(g,q.r,119,y+2,46,'#fff',{al:'center',mw:176});TX(g,q.at?TC('곧 출발'):q.t<25?TC('곧 도착'):q.t<90?TCF('{0}초',Math.round(q.t/10)*10):TCF('{0}분',Math.round(q.t/60)),250,y+2,44,q.t<25?'#ff8a5c':'#fff',{mw:330});TX(g,TCF('{0}m 앞',Math.round(q.d)),w-24,y+2,34,'#8fb0dd',{al:'right'})});
  if(L.length<4&&S)TX(g,TCF('이 정류장 노선 {0}개',S.r.length),24,h-26,26,'#8fb0dd',{mw:w-48})});
 for(const S of STOPS){const p=NET.find(q=>nearOn(q,S.x,S.z)[0]<18&&q.nm===S.nm&&(()=>{const c=cAt(q,nearOn(q,S.x,S.z)[1]);return c[2]*S.ux+c[3]*S.uz>.9&&(S.x-c[0])*-c[3]+(S.z-c[1])*c[2]>0})());if(!p){console.warn('PT30 stop road',S.id);continue}
  const s=nearOn(p,S.x,S.z)[1];S.p=p;S.s=s;S.po=Math.max(0,S.k-1.25-.55-laneOff(p,null));(p.ptS=p.ptS||[]).push(S);p.ptS.sort((a,b)=>a.s-b.s);SP.push(S);
  const u=[S.ux,S.uz],r=[-S.uz,S.ux],P=(a,o)=>[S.x+u[0]*a+r[0]*o,S.z+u[1]*a+r[1]*o],ry=-Math.atan2(u[1],u[0]),bx=(a,y,o,w,h,d,c)=>{const q=P(a,o);B.b(q[0],y,q[1],w,h,d,c,ry)};S.P=P;S.b0=null;
  const R=S.r,sh=S.sh;
  // 표지 기둥: 앞뒤로 이름, 정류장 번호, 노선(간선 파랑·지선 초록·광역 빨강·공항 보라·심야 남색)
  const cell=AT.cell(338,480,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#1e4f9e';g.fillRect(0,0,w,132);TX(g,TC(S.n),w/2,40,34,'#fff',{al:'center',mw:w-24});if(LANG==='ko')TX(g,(I18N.CT[S.n]||[''])[0],w/2,76,20,'#cfe0ff',{al:'center',mw:w-24,wt:600});TX(g,S.id.slice(0,2)+'-'+S.id.slice(2),w/2,108,24,'#ffd23f',{al:'center'});
   const n=R.length,co=n>12?4:3,ro=Math.ceil(n/co),cw=(w-20)/co,ch=Math.min(58,(h-196)/ro);R.forEach((q,i)=>{const x=10+(i%co)*cw,y=146+(i/co|0)*ch;RR(g,x+3,y+3,cw-6,ch-6,8,RT(q)[0]);TX(g,q,x+cw/2,y+ch/2+1,Math.min(30,ch*.6),'#fff',{al:'center',mw:cw-14})});TX(g,TC('서울시 버스 노선 정보 (2026)'),w/2,h-20,17,'#5b6673',{al:'center',mw:w-20,wt:500})});
  const hp=sh?2.75:0,pp=P(hp,sh?-.35:0);B.cy(pp[0],1.45,pp[1],.045,2.9,'#6f7880');bx(hp,2.15,sh?-.35:0,.05,1.36,.96,'#1e4f9e');for(const q of[1,-1])AT.quad(cell,pp[0]+u[0]*.032*q,2.15,pp[1]+u[1]*.032*q,.92,1.31,u[0]*q,u[1]*q);B.cy(pp[0],2.98,pp[1],.13,.14,RT(R[0])[0]);
  hit(pp[0],pp[1],u[0],u[1],.14,.14);
  if(sh){// 유리 쉼터: 뒷벽(길 안쪽), 옆벽, 지붕, 나무 의자, 광고판, 도착 안내판
   for(const a of[-2.2,0,2.2])bx(a,1.25,.62,.09,2.5,.09,'#4b5258');for(const a of[-2.2,2.2])bx(a,1.25,-.62,.07,2.5,.07,'#4b5258');
   bx(0,2.55,0,4.9,.12,1.75,'#3f464c');bx(0,2.63,0,4.7,.05,1.55,'#8b949b');bx(0,2.49,-.84,4.9,.16,.05,'#2b6cc4');bx(0,2.5,0,4.2,.03,.12,'#fff8e2');
   const g=P(0,.64);GL.b(g[0],1.35,g[1],4.3,1.9,.03,'#ffffff',ry);const e=P(-2.2,.05);GL.b(e[0],1.35,e[1],.03,1.9,1.05,'#ffffff',ry);
   for(let k=0;k<3;k++)bx(-.45,.45,.18+k*.15,2.6,.05,.12,'#b98a5a');for(const a of[-1.5,.6])bx(a,.22,.33,.08,.44,.36,'#4b5258');
   const ak=Math.floor(HF(S.s,3)*3),ad=AD[ak]||(AD[ak]=AT.cell(256,480,(g,w,h)=>{const L=[['#c8322a','#ffd9a0','남대문시장','600년 넘게 이어 온 시장'],['#1f6f5c','#d9f2c8','숭례문','걸어서 만나는 국보'],['#2b5aa8','#cfe6ff','서울로 7017','하늘을 걷는 길']][ak],q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,L[0]);q.addColorStop(1,'#1b1b22');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle=L[1];g.beginPath();g.moveTo(24,h*.62);g.quadraticCurveTo(w/2,h*.42,w-24,h*.62);g.lineTo(w-46,h*.64);g.lineTo(w-46,h*.8);g.lineTo(46,h*.8);g.lineTo(46,h*.64);g.fill();g.fillStyle='#1b1b22';g.beginPath();g.arc(w/2,h*.8,34,Math.PI,0);g.fill();TX(g,TC(L[2]),w/2,70,40,'#fff',{al:'center',mw:w-28,wt:900});TX(g,TC(L[3]),w/2,116,22,L[1],{al:'center',mw:w-28})}));
   bx(2.2,1.3,.12,.12,2.0,1.06,'#2b3036');const a=P(2.2,.12);for(const q of[1,-1])AT.quad(ad,a[0]+u[0]*.066*q,1.3,a[1]+u[1]*.066*q,.96,1.8,u[0]*q,u[1]*q);
   bx(.9,2.12,-.3,.1,.56,1.1,'#15181c');const t=P(.9,-.3);for(const q of[1,-1])BT.quad(scr,t[0]+u[0]*.056*q,2.12,t[1]+u[1]*.056*q,1.02,.5,u[0]*q,u[1]*q);
   hit(...P(0,.45),u[0],u[1],2.3,.33);hit(...P(2.2,.12),u[0],u[1],.1,.55);hit(...P(-2.2,.1),u[0],u[1],.08,.5)}
  // 찻길 바닥 정류 구역: 노란 점선 네모와 글자, 턱 앞 점자 발판
  const zf=AD.z||(AD.z=AT.cell(256,64,(g,w,h)=>{TX(g,TC('버스'),w/2,h/2+2,52,'#f4f4ee',{al:'center',wt:900,mw:w-10})})),c=cAt(p,s),ko=S.k-1.6;if(S.po>.2||S.k<8){for(const[a0,o0,w,d]of[[0,ko-1.45,13,.12],[-6.5,ko,.12,2.9],[6.5,ko,.12,2.9]])B.b(c[0]+c[2]*a0-c[3]*o0,.052,c[1]+c[3]*a0+c[2]*o0,w,.012,d,'#e8b422',-Math.atan2(c[3],c[2]),'b');AT.flat(zf,c[0]-c[3]*ko,.078,c[1]+c[2]*ko,2.6,1.9,c[2],c[3])}
  const tb=P(1.6,sh?-1.15:-.75);B.b(tb[0],.045,tb[1],.9,.03,.6,'#e6b322',ry,'b');S.w=[]}
 B.mesh(G,LAMB,true);GL.mesh(G,GLASS);AT.mesh(G,{transparent:true,alphaTest:.3});const bm=BT.mesh(G);PT30.BT=BT;PT30.n.stops=SP.length;
 // 시간제 버스 차로(가로변시간): 남대문로 북쪽 차도 가장자리 파란 줄
 {const L=new Batch(),done=new Set();for(const S of SP)if(S.t==='가로변시간'&&!done.has(S.p)){done.add(S.p);const o=S.p.nL*S.p.lw/2+.9;for(let q=Math.max(1,S.s-70);q<Math.min(S.p.L-1,S.s+70);q+=2){if(CW.some(([a,b])=>{const c=cAt(S.p,q+1);return segDist(c[0],c[1],a,b)[0]<4.6}))continue;const A=cAt(S.p,q),E=cAt(S.p,q+2.02),v=(c,k)=>[c[0]-c[3]*k,.049,c[1]+c[2]*k];if(!onAsph(...((c)=>[c[0],c[2]])(v(A,o))))continue;L.quad(v(A,o-.07),v(E,o-.07),v(E,o+.07),v(A,o+.07),[0,0],[0,0],[0,0],[0,0],true)}}if(L.p.length){const m=L.mesh(new THREE.MeshBasicMaterial({color:'#2f74d0',polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));scene.remove(m);G.add(m)}}
}
// ---- 새 버스: 문·창·범퍼·불빛이 있는 저상버스. 네 덩어리(차체 색 / 나머지 / 유리 / 노선 글자) ----
const BG=(()=>{const T=new Box3(),Q=new Box3(),V=new Box3(),L=5.3,W=1.25;
 // 차체 색(흰색으로 만들고 재질 색을 입힘)
 for(const z of[-1,1])T.b(0,.86,z*(W-.02),10.6,.92,.05,'#fff');T.b(L-.03,.86,0,.06,.92,2.46,'#fff');T.b(-L+.03,.95,0,.06,1.1,2.46,'#fff');T.b(0,2.86,0,10.6,.2,2.5,'#fff');T.b(-L+.2,2.1,0,.4,1.4,2.48,'#fff');
 for(const z of[-1,1])for(const x of[-4.5,-3,-1.5,0,1.5,3.1,4.9])T.b(x,2.05,z*(W-.03),.14,1.5,.05,'#fff');
 // 바닥, 지붕 위 장치, 흰 띠, 범퍼, 바퀴, 등, 거울, 문틀, 안쪽 의자·손잡이 봉
 Q.b(0,.42,0,10.4,.1,2.4,'#4a4f55');Q.b(-1,3.05,0,3.2,.22,1.7,'#dfe3e6');Q.b(2.6,3.02,0,1.4,.14,1.5,'#c9ced2');for(const z of[-1,1])Q.b(0,1.36,z*(W+.005),10.6,.1,.02,'#f4f4f0');
 Q.b(L+.02,.48,0,.12,.3,2.4,'#2b2f33');Q.b(-L-.02,.48,0,.12,.3,2.4,'#2b2f33');for(const z of[-1,1]){Q.b(L+.02,.82,z*.95,.06,.2,.36,'#fff6d8');Q.b(-L-.02,.95,z*1.02,.06,.42,.2,'#d23a30');Q.b(-L-.02,1.3,z*1.02,.06,.14,.2,'#f0a030');Q.b(L+.2,2.2,z*1.38,.1,.46,.2,'#1d2023')}
 for(const x of[-3.1,3.35])for(const z of[-1,1]){Q.cy(x,.5,z*1.12,.5,.3,'#17181a','z',14);Q.cy(x,.5,z*1.275,.27,.02,'#aeb5ba','z',10);Q.b(x,1.0,z*(W+.004),1.2,.1,.02,'#26292c')}
 // 문(오른쪽 = +z): 앞문, 뒷문
 for(const x of[4.25,.75]){const w=x>2?1.1:1.5;Q.b(x,1.35,W+.012,w+.12,2.0,.02,'#2a2e32');for(const s of[-1,1])V.b(x+s*w/4,1.4,W+.03,w/2-.06,1.8,.015,'#fff');Q.b(x,1.4,W+.036,.04,1.86,.012,'#d9dde0')}
 for(const[x,z]of BUS_SEATS.slice(1)){Q.b(x-.05,.86,z,.46,.1,.46,'#33538c');Q.b(x-.28,1.22,z,.09,.66,.46,'#33538c');Q.b(x-.05,.65,z,.1,.34,.1,'#777')}Q.b(4.55,1.0,-.62,.5,.6,.5,'#2b2f33');for(const z of[-.35,.35])Q.b(-.4,2.62,z,7.6,.035,.035,'#e8c23a');for(const x of[-2.2,.05,1.45])Q.cy(x,1.6,.36,.02,2.1,'#e8c23a');
 V.b(L-.01,2.0,0,.03,1.35,2.3,'#fff');for(const z of[-1,1])V.b(0,2.05,z*(W-.05),9.9,1.3,.02,'#fff');V.b(-L+.01,2.1,0,.03,.7,1.6,'#fff');
 return{T:T.geo(),Q:Q.geo(),V:V.geo()}})();
const BGL=new THREE.MeshLambertMaterial({color:'#7fa3b5',transparent:true,opacity:.42,depthWrite:false}),BQ=new THREE.MeshLambertMaterial({color:'#fff',vertexColors:true});
const LEDT=new Map(),ledG=(()=>{const g=new THREE.BufferGeometry(),P=[],U=[],q=(a,b,c,d,v0,v1)=>{P.push(...a,...b,...c,...a,...c,...d);U.push(0,v0,1,v0,1,v1,0,v0,1,v1,0,v1)};q([5.34,2.62,1.02],[5.34,2.62,-1.02],[5.34,2.98,-1.02],[5.34,2.98,1.02],.5,1);q([-5.34,2.6,-.7],[-5.34,2.6,.7],[-5.34,2.94,.7],[-5.34,2.94,-.7],.5,1);q([2,2.62,1.262],[3.6,2.62,1.262],[3.6,2.92,1.262],[2,2.92,1.262],0,.5);q([-2.4,2.62,-1.262],[-4,2.62,-1.262],[-4,2.92,-1.262],[-2.4,2.92,-1.262],0,.5);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g})();
function led(r){let m=LEDT.get(r);if(!m){m=new THREE.MeshBasicMaterial({map:canvasTex(256,96,(g,w,h)=>{g.fillStyle='#0d0f12';g.fillRect(0,0,w,h);TX(g,r,w/2,25,42,'#ffb52e',{al:'center',wt:900,mw:w-14});TX(g,r,w/2,73,40,'#ffb52e',{al:'center',wt:900,mw:w-14})})});LEDT.set(r,m)}return m}
function dressBus(c){const g=c.g;for(const o of g.children.slice())g.remove(o);const pm=new THREE.MeshLambertMaterial({color:'#2b6cc4',side:THREE.DoubleSide}),b=new THREE.Mesh(BG.T,pm),q=new THREE.Mesh(BG.Q,BQ),v=new THREE.Mesh(BG.V,BGL),l=new THREE.Mesh(ledG,led('472'));b.castShadow=q.castShadow=true;b.receiveShadow=true;g.add(b,q,v,l);Object.assign(g.userData,{len:10.6,seats:BUS_SEATS.slice(0,8),seatY:1.34,glassI:2});c.ptb={pm,l};setRoute(c,'472')}
function setRoute(c,r){c.rt=r;c.ptb.pm.color.set(RT(r)[0]);const m=led(r);if(c.fadeM){const f=c.fadeM.find(x=>x[0]===c.ptb.l);if(f)f[1]=m;else c.ptb.l.material=m;const h=c.fadeM.find(x=>x[2]===c.ptb.l.material);if(h)h[2].map=m.map}else c.ptb.l.material=m;c.g.userData.kind=RT(r)[1]==='지선'?'busG':'bus'}
// 이 길로 들어온 버스가 앞으로 만날 정류장들(버스는 갈림길에서 곧은 쪽으로만 간다)
function ahead(c,max=6,lim=700){const out=[];let p=c.path,s=c.s,dir=c.dir,base=0;for(let k=0;k<max&&p&&base<lim;k++){for(const S of p.ptS||[])if(S.s>=s-.6&&dir>0)out.push([S,base+S.s-s]);const e=dir>0?1:0;base+=dir>0?p.L-s:s;const o=p.nx&&p.nx[e];if(!o||!o.length)break;const q=(k===0&&c.nxt&&o.includes(c.nxt))?c.nxt:netStraight(null,o);p=q.p;s=q.s;dir=q.dir}return out}
function pickRoute(c){const A=ahead(c),N={};for(const[S]of A)for(const r of S.r)if(!/^N/.test(r)||nightH())N[r]=(N[r]||0)+1;const L=Object.entries(N);if(!L.length){setRoute(c,['472','7011','100','402'][Math.floor(Math.random()*4)]);return}const used=new Set(BUSES.filter(b=>b!==c&&b.out==null).map(b=>b.rt));let t=0;const w=L.map(([r,n])=>{const v=n*n*(used.has(r)?.15:1)*(c.want&&c.want.r.includes(r)?1e5:1);t+=v;return v});let q=Math.random()*t;for(let i=0;i<L.length;i++){q-=w[i];if(q<=0){setRoute(c,L[i][0]);return}}}
const nightH=()=>{const h=((Date.now()/36e5+9)%24+24)%24;return h>=0&&h<4};
const BUSES=PT30.B=[];{const s0=seed;for(const c of cars)if(/^bus/.test(c.g.userData.kind||'')&&c.era==='now'){dressBus(c);BUSES.push(c)}
 for(let i=0;i<5;i++){const g=new THREE.Group();g.userData={kind:'bus'};scene.add(g);g.visible=false;const c={g,path:SP[i%SP.length].p,s:1,dir:1,sp:7,era:'now',kind:'bus',net:1,ln:null,out:1+i*3,k8:'pb'+i,v:0};dressBus(c);cars.push(c);BUSES.push(c)}seed=s0;for(const c of BUSES)if(c.out==null&&c.path&&c.path.nx)pickRoute(c)}
// 버스는 정류장이 있는 길로 들어온다. 사람이 정류장 가까이 있으면 그 정류장을 지나는 길을 먼저 고른다
const gateS=new Map(),gS=e=>{let a=gateS.get(e);if(!a){a=e.dir>0||e.p.nx?ahead({path:e.p,s:e.s,dir:e.dir},8,800).map(q=>q[0]):[];gateS.set(e,a)}return a};PT30.gates=()=>GIN.map(e=>[e.p.nm,e.dir,!!e.soft,gS(e).map(S=>S.id).join()]);
{const _s=netSpawn;netSpawn=function(c){if(c.ptb&&era==='now'){const K=GIN.slice();let n=null,bd=60;for(const S of SP){const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<bd){bd=d;n=S}}c.want=n&&!BUSES.some(b=>b!==c&&b.want===n&&b.out==null&&b.ptL!==n)?n:null;let F=c.want?K.filter(e=>gS(e).includes(n)):[];if(!F.length)F=K.filter(e=>gS(e).length);if(F.length){GIN.length=0;GIN.push(...F)}_s(c);GIN.length=0;GIN.push(...K)}else _s(c);if(c.ptb&&c.out==null){c.ptDone=null;c.ptS=null;pickRoute(c)}}}
// 정류장 앞에서 오른쪽 턱으로 붙었다가 나간다
const pull=c=>{let k=0,d=0,po=0;for(const S of c.path.ptS){if(!S.po||!S.r.includes(c.rt)&&c.ptS!==S)continue;const R=12+S.po*2.6,x=S.s-c.s,a=x>1?(x-1):x<-1.5?(-x-1.5):0;if(a>=R)continue;const u=1-a/R,v=u*u*(3-2*u);if(v*S.po>k*po){k=v;po=S.po;d=(x>1?1:x<-1.5?-1:0)*6*u*(1-u)/R*S.po}}return[k*po,d]};
{const _o=onPath;onPath=function(c){const r=_o(c);if(!c.ptb||!c.path.ptS||c.dir<0||era!=='now')return r;const[o,d]=pull(c);if(!o&&!d)return r;const x=r[0]-r[3]*o,z=r[1]+r[2]*o,dx=r[2]-r[3]*d,dz=r[3]+r[2]*d,l=Math.hypot(dx,dz);return[x,z,dx/l,dz/l]}}
const STAY=9;
{const _n=netTgt;netTgt=function(c,hl,x,z,dx,dz){let t=_n(c,hl,x,z,dx,dz);if(!c.ptb||era!=='now'||!c.path||!c.path.ptS)return t;const now=NOW();
  if(c.ptS){if(now<c.ptU)return 0;c.ptDone=c.ptS;c.ptS.bus=null;c.ptL=c.ptS;c.ptS=null;return t}
  for(const S of c.path.ptS){if(S===c.ptDone||!S.r.includes(c.rt)&&!(ride&&ride.pt===c))continue;const d=S.s-c.s;if(d<-1.2||d>45)continue;if(d<.35&&(c.v||0)<1){c.ptS=S;c.ptU=now+STAY;S.bus=c;S.at=now;onStop(c,S);return 0}return Math.min(t,Math.max(.7,d*.75))}return t}}
{const _x=netStep;netStep=function(o,pick){const p=o.path,r=_x(o,pick);if(o.ptb&&o.path!==p)o.ptDone=null;return r}}
// 도착 예정: 게임 안에서 실제로 달리는 버스의 남은 거리와 속도
function arrive(S){const L=[];for(const c of BUSES){if(c.out!=null||c.driven||c.parked||!c.g.visible||c.ptDone===S||!S.r.includes(c.rt))continue;const a=ahead(c).find(q=>q[0]===S);if(!a)continue;const n=ahead(c).filter(q=>q[1]<a[1]&&q[0].r.includes(c.rt)).length;L.push({r:c.rt,d:Math.max(0,a[1]),t:c.ptS===S?0:a[1]/5.2+n*STAY+a[1]*.03,at:c.ptS===S,c})}return L.sort((a,b)=>a.t-b.t)}PT30.arrive=arrive;PT30.ahead=ahead;
// ---- 기다리는 사람: 쉼터마다 2명, 버스가 서면 한 명이 타고 한 명이 내린다 ----
function people(S){S.w=[];const s0=seed;for(let k=0;k<2;k++){const i=SP.indexOf(S)*3+k,P=person(pick2(pc,i+k*4),pick2(bc,i),.94+HF(i,2)*.1,HF(i,5)<.5);P.g.traverse(o=>o.castShadow=false);P.home=S.P(k?1.5:-.3,k?-.95:-.72);P.g.position.set(P.home[0],0,P.home[1]);P.ry=Math.atan2(-S.ux+S.uz*.9,-S.uz-S.ux*.9);P.g.rotation.y=P.ry+(HF(i,7)-.5)*.8;P.st='wait';S.w.push(P);PT30.PP.push(P)}seed=s0;PT30.n.wait=(PT30.n.wait||0)+2}
PT30.PP=[];
{const _t=tfScan;tfScan=function(){_t();for(const P of PT30.PP)if(P.g.visible&&P.st!=='wait')TF1.P.push(P.g.position)}}
function onStop(c,S){if(S.w.length&&S.w[0].g.visible){const a=S.w[0],b=S.w[1];if(a.st==='wait'){a.st='board';a.go=S.P(4.25-1.6*0,-1.55);a.dl=1.2}if(b.st==='wait'&&HF(NOW()|0,3)<.5){b.st='board';b.go=S.P(4.05,-1.5);b.dl=2.4}}
 const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<22)chime([[79,.12],[76,.2]],.5);if(ride&&ride.pt===c)arrived(c,S)}
function peopleTick(dt){for(const S of SP){if(!S.sh)continue;const d=Math.abs(S.x-pos.x)+Math.abs(S.z-pos.z),v=d<75&&!window.__in;if(v&&!S.w.length)people(S);for(const P of S.w){if(P.g.visible!==(v&&P.st!=='in'))P.g.visible=v&&P.st!=='in';if(!v)continue;
   if(P.st==='wait'){animate(P,0,dt);continue}
   if(P.st==='in'){if((P.t-=dt)<0){P.st='home';P.g.position.set(...(()=>{const q=S.P(-7.5,-.9);return free(q[0],q[1])?[q[0],0,q[1]]:[P.home[0],0,P.home[1]]})())}continue}
   if(P.dl>0){P.dl-=dt;animate(P,0,dt);continue}
   const T=P.st==='board'?P.go:P.home,dx=T[0]-P.g.position.x,dz=T[1]-P.g.position.z,l=Math.hypot(dx,dz);if(P.st==='board'&&!S.bus){P.st='home';continue}
   if(l<.12){if(P.st==='board'){P.st='in';P.t=14+HF(NOW()|0,1)*16;P.g.visible=false}else{P.st='wait';P.g.rotation.y=P.ry}continue}
   const m=Math.min(l,1.25*dt);P.g.position.x+=dx/l*m;P.g.position.z+=dz/l*m;P.g.rotation.y=Math.atan2(dx,dz);animate(P,1.1,dt)}}}
PT30.TICK.push((dt,t)=>{if(era!=='now')return;peopleTick(dt);if((PT30.bt=(PT30.bt||0)-dt)<0){PT30.bt=1;let b=null,bd=32;for(const S of SP){if(!S.sh)continue;const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<bd){bd=d;b=S}}if(b||PT30.near){PT30.near=b;PT30.BT.draw()}}});
// ---- 승객으로 타기: 정류장에 선 버스 옆에서 F(탭). 다음 정류장에서 내린다. 요금은 없다 ----
let boardC=null;
function boardable(){if(drive||ride||crash||race||window.__in||era!=='now'||pos.y>.5)return null;let b=null,bd=5.2;for(const c of BUSES){if(!c.ptS||c.driven||!c.g.visible||NOW()>c.ptU-.6)continue;const l=toCarLocal(c.g,pos.x,pos.z);const d=Math.max(0,Math.abs(l[0])-5)+Math.abs(l[1])-1.25;if(d<bd&&d>-1){bd=d;b=c}}return b}
function board(c){ride={id:'',seat:5,pt:c,want:0};c.ptU=Math.max(c.ptU,NOW()+1.5);pos.x=c.g.position.x;pos.z=c.g.position.z;pos.y=0;vy=0;if(tour)tour.follow=false;closeCard();const n=nextS(c);toast(TCF('{0}번 버스에 탔어요. 내리려면 하차벨(F)을 누르세요',c.rt));chime([[72,.1],[76,.1],[79,.2]],.6);PT30.n.board=(PT30.n.board||0)+1;try{mpSend(true)}catch(e){}if(n)ride.say=NOW()+4}
const nextS=c=>{const a=ahead(c,6,900).filter(q=>q[0]!==c.ptS&&q[0]!==c.ptDone&&bIn(q[0].x,q[0].z)>4);return a.length?a[0]:null};
function alight(msg){const c=ride&&ride.pt;if(!c)return;const g=c.g,ry=g.rotation.y,fx=Math.cos(ry),fz=-Math.sin(ry),rx=-fz,rz=fx;ride=null;let ok=null;for(let o=1.9;o<11&&!ok;o+=.35)for(const a of[.75,3,-2,4.6]){const x=g.position.x+fx*a+rx*o,z=g.position.z+fz*a+rz*o;if(free(x,z)&&!onAsph(x,z)){ok=[x,z];break}}if(!ok)ok=openSpot(g.position.x+rx*4,g.position.z+rz*4);pos.x=ok[0];pos.z=ok[1];pos.y=0;player.legs.forEach(l=>{l.rotation.x=0;if(l.kn)l.kn.rotation.x=0});player.arms.forEach(a=>a.rotation.x=0);if(msg)toast(msg);try{mpSend(true)}catch(e){}}
function arrived(c,S){if(ride.want||!nextS(c)){alight(TCF('{0} 정류장에 내렸어요',TC(S.n)));ride=null}else{toast(TCF('이번 정류장은 {0}입니다',TC(S.n)));c.ptU=NOW()+STAY}}
function bell(){const c=ride.pt;if(c.ptS){alight(TCF('{0} 정류장에 내렸어요',TC(c.ptS.n)));return}if(!ride.want){ride.want=1;chime([[81,.25],[77,.4]],.8);const n=nextS(c);if(n)toast(TCF('하차벨을 눌렀어요. 다음 정류장 {0}에서 내립니다',TC(n[0].n)));else{toast(TC('앞에 정류장이 없어 길가에 세웁니다'));c.stall=4;ride.off=NOW()+3}}}
{const _r=rideCar;rideCar=function(){return ride&&ride.pt?ride.pt.g:_r()}}
{const _r=rideTick;rideTick=function(dt){if(!ride.pt)return _r(dt);const c=ride.pt,g=c.g;if(era!=='now'||c.out!=null||!g.visible){alight(TC('버스에서 내렸어요'));return}if(ride.lp&&Math.hypot(pos.x-ride.lp[0],pos.z-ride.lp[1])>1.5){tfLeave(true);return}
  pos.x=g.position.x;pos.z=g.position.z;ride.lp=[pos.x,pos.z];pos.y=0;vy=0;heading=g.rotation.y+Math.PI/2;if(!drag){const cy=heading+Math.PI-yaw;yaw+=Math.atan2(Math.sin(cy),Math.cos(cy))*Math.min(1,dt*1.6)}
  const n=NOW();if(ride.off&&n>ride.off&&(c.v||0)<.4){alight(TC('버스에서 내렸어요'));return}
  if(!c.ptS&&bIn(g.position.x,g.position.z)<16&&!nextS(c)&&!ride.off){toast(TC('지도 끝이라 여기서 내립니다'));ride.off=n+2;c.stall=5}
  if(ride.say&&n>ride.say){ride.say=0;const q=nextS(c);if(q){toast(TCF('다음 정류장은 {0}입니다',TC(q[0].n)));say(TCF('다음 정류장은 {0}입니다',TC(q[0].n)),LANG)}}
  if(c.ptS)ride.sl=1;else if(ride.sl){ride.sl=0;ride.say=n+4}}}
{const _e=exitRide;exitRide=function(){if(ride&&ride.pt)alight(TC('버스에서 내렸어요'));else _e()}}
{const _h=driveHintTick;driveHintTick=function(){boardC=boardable();if(boardC){driveHint=null;rideHint=null;if(bDrive.hidden)bDrive.hidden=false;const t='🚌 '+TCF('{0}번 버스 타기',boardC.rt)+(COARSE?'':' (F)');if(bDrive.textContent!==t)bDrive.textContent=t;return}_h();if(ride&&ride.pt){const t=(ride.want?'🔔 '+TC('다음에 내려요'):'🔔 '+TC(ride.pt.ptS?'내리기':'하차벨'))+(COARSE?'':' (F)');if(bDrive.textContent!==t)bDrive.textContent=t}}}
{const _d=toggleDrive;toggleDrive=function(){if(!drive&&!ride&&boardC){board(boardC);boardC=null}else if(ride&&ride.pt)bell();else _d()}}
// 정류장 카드: E(탭)로 노선과 도착 예정 보기. 방문 기록에는 들어가지 않는다(in_ 이름)
PT30.stopCard=S=>{const f=S.f||(S.f={id:'in_pt'+S.id,name:'',cat:'교통',ph:[],tips:[],px:S.x,pz:S.z,x:S.x,z:S.z});const L=arrive(S);f.name=TC(S.n)+' ('+S.id.slice(0,2)+'-'+S.id.slice(2)+')';f.desc=TCF('실제 버스정류장입니다. 서는 노선: {0}.',S.r.join(', '))+' '+(L.length?TCF('지금 오는 버스: {0}.',L.slice(0,3).map(q=>TCF('{0}번',q.r)+' '+(q.at?TC('곧 출발'):q.t<25?TC('곧 도착'):TCF('약 {0}초',Math.round(q.t/10)*10))).join(', ')):TC('지금 다가오는 버스가 없습니다.'));f.tips=[['버스가 서면 옆에서 F(탭)를 눌러 승객으로 탈 수 있습니다. 요금은 없습니다.','ptb'],['손님이 탄 버스는 지나는 정류장마다 섭니다(연출).','ptb'],['번호와 노선은 서울시 자료이고, 도착 시각은 이 게임 안에서 달리는 버스를 셈한 것입니다. 실제 도착 정보가 아닙니다.','ptb']];return f};
SRC.ptb=['서울 열린데이터광장, 「서울시 버스정류소 위치정보」·「서울시 버스 노선 정보」(2026)','https://data.seoul.go.kr/dataList/OA-15067/S/1/datasetView.do'];
