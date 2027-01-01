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
 T.b(0,.86,-(W-.02),10.6,.92,.05,'#fff');for(const[a,b]of[[-5.3,0],[1.5,3.8],[4.8,5.3]])T.b((a+b)/2,.86,W-.02,b-a,.92,.05,'#fff');T.b(L-.03,.86,0,.06,.92,2.46,'#fff');T.b(-L+.03,.95,0,.06,1.1,2.46,'#fff');T.b(0,2.86,0,10.6,.2,2.5,'#fff');T.b(-L+.2,2.1,0,.4,1.4,2.48,'#fff');
 for(const z of[-1,1])for(const x of[-4.5,-3,-1.5,-.04,1.54,3.1,3.76,4.86])T.b(x,2.05,z*(W-.03),.14,1.5,.05,'#fff');
 // 바닥, 지붕 위 장치, 흰 띠, 범퍼, 바퀴, 등, 거울, 문틀, 안쪽 의자·손잡이 봉
 Q.b(0,.42,0,10.4,.1,2.4,'#4a4f55');const LC=new THREE.Color(1.66,1.95,1.5),LW=new THREE.Color(1.28,1.3,.98),LL=new THREE.Color(2.3,2.4,1.9);Q.b(-.8,.476,0,8.6,.012,.5,'#8b8f86');for(const z of[-.27,.27])Q.b(-.8,.482,z,8.6,.01,.03,'#e8b422');Q.b(0,2.735,0,10.3,.03,2.36,LC);for(const z of[-.72,.72]){Q.b(-.2,2.71,z,8.8,.03,.16,LL);Q.b(0,2.6,z*1.5,10.1,.2,.14,LW)}Q.b(-L+.415,1.6,0,.02,2.2,2.36,LW);{let k=0;const g=(y,z,h,w,c)=>Q.b(-L+.435+.012*k++,y,z,.02,h,w,c);g(1.75,0,.9,1.5,'#5a3b22');g(1.75,0,.82,1.42,new THREE.Color(1.1,1.35,1.4));g(1.5,0,.24,.9,new THREE.Color(1.2,1.1,.8));g(1.7,0,.14,.7,'#c8432f');g(1.8,0,.07,1.0,'#39434a');g(1.89,0,.1,.56,'#c8432f');g(1.97,0,.07,.84,'#39434a');g(1.46,0,.16,.16,'#2a221a')}for(let i=0;i<9;i++)for(const z of[-1,1])Q.b(-4.2+i*.95,2.6,z*1.005,.7,.13,.012,['#e8b422','#2b8fd0','#d9546a','#2f9a5a'][(i+(z>0?2:0))%4]);for(const z of[-1,1])for(const x of[-4.5,-3,-1.5,-.04,1.54,3.1,3.76,4.86])Q.b(x,2.05,z*(W-.06),.15,1.5,.012,LW);Q.b(0,.86,-(W-.055),10.4,.84,.02,LW);for(const[a,b]of[[-5.2,0],[1.5,3.8]])Q.b((a+b)/2,.86,W-.055,b-a,.84,.02,LW);Q.b(-1,3.05,0,3.2,.22,1.7,'#dfe3e6');Q.b(2.6,3.02,0,1.4,.14,1.5,'#c9ced2');Q.b(0,1.36,-(W+.005),10.6,.1,.02,'#f4f4f0');for(const[a,b]of[[-5.3,0],[1.5,3.8],[4.8,5.3]])Q.b((a+b)/2,1.36,W+.005,b-a,.1,.02,'#f4f4f0');
 Q.b(L+.02,.48,0,.12,.3,2.4,'#2b2f33');Q.b(-L-.02,.48,0,.12,.3,2.4,'#2b2f33');for(const z of[-1,1]){Q.b(L+.02,.82,z*.95,.06,.2,.36,'#fff6d8');Q.b(-L-.02,.95,z*1.02,.06,.42,.2,'#d23a30');Q.b(-L-.02,1.3,z*1.02,.06,.14,.2,'#f0a030');Q.b(L+.2,2.2,z*1.38,.1,.46,.2,'#1d2023')}
 for(const x of[-3.1,3.35])for(const z of[-1,1]){Q.cy(x,.5,z*1.12,.5,.3,'#17181a','z',14);Q.cy(x,.5,z*1.275,.27,.02,'#aeb5ba','z',10);Q.b(x,1.0,z*(W+.004),1.2,.1,.02,'#26292c')}
 // 문(오른쪽 = +z): 앞문, 뒷문
 const SEATC=(x,z)=>x>2?'#d9a520':x>1&&z<0?'#d9708f':'#33538c',DA=new Box3(),DB=new Box3();for(const[x,w]of[[4.3,1.0],[.75,1.5]]){Q.b(x,2.4,W,w+.1,.1,.06,'#2a2e32');Q.b(x,.42,W-.1,w,.06,.3,'#e8b422');for(const o of[-1,1])Q.cy(x+o*(w/2-.06),1.5,W-.16,.018,1.5,'#e8c23a');for(const o of[-1,1]){const D=o<0?DA:DB,m=x+o*w/4,h=w/2-.02;for(const e of[-1,1])D.b(m+e*(h/2-.03),1.4,W+.01,.06,1.92,.04,'#2a2e32');D.b(m,2.33,W+.01,h,.07,.04,'#2a2e32');D.b(m,.5,W+.01,h,.1,.04,'#2a2e32');D.b(m,1.42,W+.012,h-.1,1.74,.012,'#8fb3c4')}}
 for(const[x,z]of BUS_SEATS.slice(1)){{const C=SEATC(x,z);Q.b(x-.05,.86,z,.46,.1,.46,C);Q.b(x-.33,1.22,z,.09,.66,.46,C);Q.b(x-.33,1.5,z,.1,.14,.44,'#f2efe8')}Q.b(x-.05,.65,z,.1,.34,.1,'#777')}Q.b(3.8,.86,-.62,.5,.12,.5,'#2b2f33');Q.b(3.55,1.3,-.62,.1,.8,.48,'#2b2f33');Q.b(4.85,1.05,-.62,.4,.7,.9,'#2b2f33');Q.cy(4.5,1.36,-.62,.025,.3,'#17181a');Q.cy(4.38,1.5,-.62,.2,.03,'#17181a','y',12);Q.b(3.35,1.3,-.62,.03,1.6,1.1,'#7f8a92');Q.b(3.62,1.1,.15,.22,1.0,.2,'#e8c23a');for(const z of[-.35,.35]){Q.b(-.4,2.62,z,7.6,.035,.035,'#e8c23a');for(let x=-3.4;x<3.3;x+=.74){Q.b(x,2.5,z,.035,.22,.012,'#d9d2c0');for(const e of[-1,1]){Q.b(x+e*.055,2.33,z,.018,.13,.018,'#f2efe6');Q.b(x,2.33+e*.06,z,.12,.018,.018,'#f2efe6')}}}for(const x of[-2.2,.05,1.45])Q.cy(x,1.6,.36,.02,2.1,'#e8c23a');
 V.b(L-.01,2.0,0,.03,1.35,2.3,'#fff');V.b(0,2.05,-(W-.05),9.9,1.3,.02,'#fff');for(const[a,b]of[[-4.95,0],[1.5,3.8],[4.8,4.95]])V.b((a+b)/2,2.05,W-.05,b-a,1.3,.02,'#fff');V.b(-L+.01,2.1,0,.03,.7,1.6,'#fff');
 return{T:T.geo(),Q:Q.geo(),V:V.geo(),A:DA.geo(),B:DB.geo()}})();
const BGL=new THREE.MeshLambertMaterial({color:'#7fa3b5',transparent:true,opacity:.42,depthWrite:false}),BQ=new THREE.MeshLambertMaterial({color:'#fff',vertexColors:true});BQ.onBeforeCompile=nearCut(.42,.74);
const LEDT=new Map(),ledG=(()=>{const g=new THREE.BufferGeometry(),P=[],U=[],q=(a,b,c,d,v0,v1)=>{P.push(...a,...b,...c,...a,...c,...d);U.push(0,v0,1,v0,1,v1,0,v0,1,v1,0,v1)};q([5.34,2.62,1.02],[5.34,2.62,-1.02],[5.34,2.98,-1.02],[5.34,2.98,1.02],.5,1);q([-5.34,2.6,-.7],[-5.34,2.6,.7],[-5.34,2.94,.7],[-5.34,2.94,-.7],.5,1);q([2,2.62,1.262],[3.6,2.62,1.262],[3.6,2.92,1.262],[2,2.92,1.262],0,.5);q([-2.4,2.62,-1.262],[-4,2.62,-1.262],[-4,2.92,-1.262],[-2.4,2.92,-1.262],0,.5);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g})();
function led(r){let m=LEDT.get(r);if(!m){m=new THREE.MeshBasicMaterial({map:canvasTex(256,96,(g,w,h)=>{g.fillStyle='#0d0f12';g.fillRect(0,0,w,h);TX(g,r,w/2,25,42,'#ffb52e',{al:'center',wt:900,mw:w-14});TX(g,r,w/2,73,40,'#ffb52e',{al:'center',wt:900,mw:w-14})})});LEDT.set(r,m)}return m}
// ---- 탈것마다 문 자리와 바닥 높이, 자리 목록. 0번은 운전석(이용자는 앉을 수 없음) ----
const SEATN=[[3.8,-.62],...BUS_SEATS.slice(1)],STAND=[[2.0,.3,1],[.9,-.32,-1],[-.8,.3,1],[-2.2,-.32,-1],[3.0,-.1,1]];
const KND={bus:{i:4.3,o:.75,w:1.25,f:.47},bus70:{i:.6,o:.6,w:1.2,f:.35,D:1},bus50:{i:1.9,o:1.9,w:1.15,f:.3,D:1},tram:{i:3.4,o:-3.4,w:1.1,f:.58}};
const drvL=(L,k)=>{const f=k[1]==='f';return Object.assign(L,{id:++rN,cl:k[0],f,v:pickV(k),sc:f?.95:.99,act:'lap',bag:'',di:3,ty:'drv',h:'#1b1716'})};
// 안에 탄 사람: 한 대에 그리기 한 번. 타고 내리면 다시 만든다
function folk(c){const n=c.g.userData.seats.length,e=c.era||'now';c.oc=[];c.sd=[];c.oc[0]=Object.assign(mkL(e),{t:e==='now'?'#2f4a7a':'#3a4636',cap:e==='now'?null:'#2a2f3a',z:false,f:false});for(let i=1;i<n;i++)c.oc[i]=null;for(let i=0;i<STAND.length;i++)c.sd[i]=null;c.nl=1;drvL(c.oc[0],'mm');c.fk=new THREE.Mesh(new THREE.BufferGeometry(),BQ);c.fk.visible=false;c.g.add(c.fk);c.fd=1}
function folkGeo(c){c.fd=0;const B=new Box3(),k=c.k30,ST=c.g.userData.seats,tr=c.g.userData.tram;c.oc.forEach((L,i)=>{if(!L||L.me||L.bp||i===0&&c.driven)return;fig(B,ST[i][0]-(tr&&!i?0:.08),k.f,ST[i][1],0,L,i?'sit':tr?'stand':'drive')});c.sd.forEach((L,i)=>{if(!L||L.bp)return;const q=[stX(c,i),STAND[i][1],STAND[i][2]];fig(B,q[0],k.f,q[1],q[2]>0?-Math.PI/2:Math.PI/2,L,'strap')});
 if(k.D){const L=c.cd||(c.cd=Object.assign(drvL(mkL(c.era),k===KND.bus70?'yf':'ym'),{f:k===KND.bus70,t:'#3f5f8a',b:'#2a3550',cap:'#3f5f8a',h:'#1b1716',a:'lap',z:false}));if(!L.bp)fig(B,k.i-.75,k.f,.55,-Math.PI/2,L,'stand')}
 c.fk.geometry.dispose();c.fk.geometry=B.geo();c.fk.geometry.computeBoundingSphere()}
const seatFree=c=>{const L=[];for(let i=1;i<c.oc.length;i++)if(!c.oc[i])L.push(i);return L},sitIn=(c,L)=>{const F=seatFree(c);if(F.length){const ST=c.g.userData.seats,m=L.grp?c.oc.findIndex(q=>q&&q!==L&&L.grp.includes(q)):-1;c.oc[m>0?F.reduce((a,b)=>Math.hypot(ST[b][0]-ST[m][0],ST[b][1]-ST[m][1])<Math.hypot(ST[a][0]-ST[m][0],ST[a][1]-ST[m][1])?b:a):R1(F)]=L}else{const G=[0,1,2,3,4].filter(i=>!c.sd[i]);if(!G.length)return false;c.sd[R1(G)]=L}c.fd=1;return true};
const TRN=c=>!!(c&&c.g&&(c.k30||/^bus|^tram/.test(c.g.userData.kind||'')||c.g.userData.tram));PT30.isTransit=TRN;
function dressBus(c){const g=c.g;for(const o of g.children.slice())g.remove(o);const pm=new THREE.MeshLambertMaterial({color:'#2b6cc4',side:THREE.DoubleSide});pm.onBeforeCompile=BQ.onBeforeCompile;const b=new THREE.Mesh(BG.T,pm),q=new THREE.Mesh(BG.Q,BQ),v=new THREE.Mesh(BG.V,BGL),l=new THREE.Mesh(ledG,led('472'));b.castShadow=q.castShadow=true;b.receiveShadow=true;g.add(b,q,v,l);Object.assign(g.userData,{len:10.6,seats:SEATN,seatY:1.34,glassI:2});c.ptb={pm,l};c.k30=KND.bus;c.dA=new THREE.Mesh(BG.A,BQ);c.dB=new THREE.Mesh(BG.B,BQ);g.add(c.dA,c.dB);folk(c);setRoute(c,'472')}
function setRoute(c,r){c.rt=r;c.ptb.pm.color.set(RT(r)[0]);const m=led(r);if(c.fadeM){const f=c.fadeM.find(x=>x[0]===c.ptb.l);if(f)f[1]=m;else c.ptb.l.material=m;const h=c.fadeM.find(x=>x[2]===c.ptb.l.material);if(h)h[2].map=m.map}else c.ptb.l.material=m;c.g.userData.kind=RT(r)[1]==='지선'?'busG':'bus'}
// 이 길로 들어온 버스가 앞으로 만날 정류장들(버스는 갈림길에서 곧은 쪽으로만 간다)
const NOL=[],svL=(p,c,dir)=>{if(!c||!c.era||c.era==='now')return dir>0?p.ptS||NOL:NOL;const L=p.ptE;return L?L.filter(S=>S.era===c.era&&S.dir===dir&&S.tram===!!(c.g&&c.g.userData.tram)):NOL};
function ahead(c,max=6,lim=700){const out=[];let p=c.path,s=c.s,dir=c.dir,base=0;for(let k=0;k<max&&p&&base<lim;k++){for(const S of svL(p,c,dir))if((S.s-s)*dir>=-.6)out.push([S,base+(S.s-s)*dir]);const e=dir>0?1:0;base+=dir>0?p.L-s:s;if(p.tram){s=dir>0?p.L:0;dir=-dir;continue}const o=p.nx&&p.nx[e];if(!o||!o.length)break;const q=(k===0&&c.nxt&&o.includes(c.nxt))?c.nxt:c.pl&&o.includes(c.pl.get(p))?c.pl.get(p):netStraight(null,o);p=q.p;s=q.s;dir=q.dir}return out}
function pickRoute(c){const A=ahead(c),N={};for(const[S]of A)for(const r of S.r)if(!/^N/.test(r)||nightH())N[r]=(N[r]||0)+1;const L=Object.entries(N);if(!L.length){setRoute(c,['472','7011','100','402'][Math.floor(Math.random()*4)]);return}const used=new Set(BUSES.filter(b=>b!==c&&b.out==null).map(b=>b.rt));let t=0;const w=L.map(([r,n])=>{const v=n*n*(used.has(r)?.15:1)*(1+(c.want?c.want.w.filter(P=>P.L&&P.L.rts&&P.L.rts.includes(r)).length*.8:0))*(c.want&&c.want.r.includes(r)?1e5:1);t+=v;return v});let q=Math.random()*t;for(let i=0;i<L.length;i++){q-=w[i];if(q<=0){setRoute(c,L[i][0]);return}}}
const nightH=()=>{const h=((Date.now()/36e5+9)%24+24)%24;return h>=0&&h<4};
const BUSES=PT30.B=[];{const s0=seed;for(const c of cars)if(/^bus/.test(c.g.userData.kind||'')&&c.era==='now'){dressBus(c);BUSES.push(c)}
 for(let i=0;i<5;i++){const g=new THREE.Group();g.userData={kind:'bus'};scene.add(g);g.visible=false;const c={g,path:SP[i%SP.length].p,s:1,dir:1,sp:7,era:'now',kind:'bus',net:1,ln:null,out:1+i*3,k8:'pb'+i,v:0};dressBus(c);cars.push(c);BUSES.push(c)}seed=s0;for(const c of BUSES)if(c.out==null&&c.path&&c.path.nx)pickRoute(c)}
// 버스는 정류장이 있는 길로 들어온다. 사람이 정류장 가까이 있으면 그 정류장을 지나는 길을 먼저 고른다
const gateS=new Map(),gS=e=>{let a=gateS.get(e);if(!a){a=e.dir>0||e.p.nx?ahead({path:e.p,s:e.s,dir:e.dir},8,800).map(q=>q[0]):[];gateS.set(e,a)}return a};PT30.gates=()=>GIN.map(e=>[e.p.nm,e.dir,!!e.soft,gS(e).map(S=>S.id).join()]);
{const _p=netPick;netPick=function(o,opts){const z=o.pl&&o.pl.get(o.path);return z&&opts.includes(z)?z:_p.apply(this,arguments)}}
// 어느 들머리에서 어떤 길로 돌아야 그 정류장에 닿는지(한 번만 셈)
const planTo=n=>{if(n.pln)return n.pln;n.pln=[];const D=n.dir||1;for(const e of GIN){if(e.p.tram||!e.p.nx)continue;const Q=[[e.p,e.dir,new Map()]],V=new Set([e.p.nm+e.p.L+e.dir]);let f=null;while(Q.length&&!f){const[p,d,m]=Q.shift();if(p===n.p&&d===D){f=m;break}if(m.size>8)continue;for(const o of p.nx[d>0?1:0]||[]){const k=o.p.nm+o.p.L+o.dir;if(V.has(k))continue;V.add(k);const m2=new Map(m);m2.set(p,o);Q.push([o.p,o.dir,m2])}}if(f)n.pln.push([e,f])}return n.pln};
{const _s=netSpawn;netSpawn=function(c){if(!c.k30||c.g.userData.tram||(c.era||'now')!==era)return _s(c);const K=GIN.slice(),n=PT30.near2;c.pl=null;c.want=n&&!n.tram&&!cars.some(b=>b!==c&&b.k30&&b.want===n&&b.out==null&&b.ptL!==n)?n:null;let F=[],PL=null;if(c.want){F=era==='now'?K.filter(e=>gS(e).includes(n)):[];if(!F.length){PL=planTo(n);const m=Math.min(...PL.map(q=>q[1].size));PL=PL.filter(q=>q[1].size<=m+1);F=PL.map(q=>q[0])}if(!F.length){n.nog=1;c.want=null}}if(!F.length&&era==='now')F=K.filter(e=>gS(e).length);if(F.length){GIN.length=0;GIN.push(...F)}_s(c);GIN.length=0;GIN.push(...K);if(c.out==null){if(PL){const q=PL.find(q=>q[0].p===c.path&&q[0].dir===c.dir);c.pl=q?q[1]:null}c.ptDone=null;c.ptS=null;if(c.ptb)pickRoute(c);load(c)}}}
// 정류장 앞에서 오른쪽 턱으로 붙었다가 나간다
const pull=c=>{let k=0,d=0,po=0;for(const S of svL(c.path,c,c.dir)){if(!S.po||S.r&&!S.r.includes(c.rt)&&c.ptS!==S)continue;const R=12+S.po*2.6,x=(S.s-c.s)*c.dir,a=x>1?(x-1):x<-1.5?(-x-1.5):0;if(a>=R)continue;const u=1-a/R,v=u*u*(3-2*u);if(v*S.po>k*po){k=v;po=S.po;d=(x>1?1:x<-1.5?-1:0)*6*u*(1-u)/R*S.po}}return[k*po,d]};
{const _o=onPath;onPath=function(c){const r=_o(c);if(!c.k30||(c.era||'now')!==era||!svL(c.path,c,c.dir).length)return r;const[o,d]=pull(c);if(!o&&!d)return r;const x=r[0]-r[3]*o,z=r[1]+r[2]*o,dx=r[2]-r[3]*d,dz=r[3]+r[2]*d,l=Math.hypot(dx,dz);return[x,z,dx/l,dz/l]}}
const STAY=11;
{const _n=netTgt;netTgt=function(c,hl,x,z,dx,dz){let t=_n(c,hl,x,z,dx,dz);if(!c.k30||(c.era||'now')!==era||!c.path)return t;const L=svL(c.path,c,c.dir);if(!L.length&&!c.ptS)return t;const now=NOW();
  if(c.ptS){const S=c.ptS;if(now<c.ptU||now<S.at+STAY+18&&busyD(c,S))return 0;c.ptDone=S;S.bus=null;c.ptL=S;c.ptS=null;if(c.era==='1970'&&Math.hypot(S.x-pos.x,S.z-pos.z)<24)try{say(TC('오라이!'),LANG,1.15)}catch(e){}return t}
  for(const S of L){if(S===c.ptDone||S.bus&&S.bus!==c||S.r&&!S.r.includes(c.rt)&&!(ride&&ride.pt===c))continue;const d=(S.s-c.s)*c.dir;if(d<-1.2||d>45)continue;if(d<24&&c.prS!==S&&S.rdy&&!S.off){c.prS=S;prepOff(c,S)}if(d<.35&&(c.v||0)<1){c.ptS=S;c.ptU=now+STAY;S.bus=c;S.at=now;onStop(c,S);return 0}c.ptN=d<18?.95:0;return Math.min(t,Math.max(.7,d*.75))}c.ptN=0;return t}}
{const _x=netStep;netStep=function(o,pick){const p=o.path,r=_x(o,pick);if(o.k30&&o.path!==p)o.ptDone=null;return r}}
// 도착 예정: 게임 안에서 실제로 달리는 버스의 남은 거리와 속도
function arrive(S){const L=[];for(const c of BUSES){if(c.out!=null||c.driven||c.parked||!c.g.visible||c.ptDone===S||!S.r.includes(c.rt))continue;const a=ahead(c).find(q=>q[0]===S);if(!a)continue;const n=ahead(c).filter(q=>q[1]<a[1]&&q[0].r.includes(c.rt)).length;L.push({r:c.rt,d:Math.max(0,a[1]),t:c.ptS===S?0:a[1]/5.2+n*STAY+a[1]*.03,at:c.ptS===S,c})}return L.sort((a,b)=>a.t-b.t)}PT30.arrive=arrive;PT30.ahead=ahead;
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
 const hitO=c=>{const q=tfPose(c,.35);return q&&tfHit(c,q[0],q[1],q[2])||c.hw};let jT=0;
 // 신호·정류장·횡단보도에서 기다리는 차에 비스듬히 다가가는 차: 닿을 때까지 가서 물러났다 다시 받는 것을 되풀이했다(사용자 제보 01-01). 0.9m 앞에서 서서 같이 기다린다
 const waitV=o=>!!(o.ptS||o.cwH||o.stall>0||o.hw||redA(o)),_g=tfGo;PT30.waitV=waitV;
 tfGo=function(c,d,dt){c.hw=null;if(!c.path||c.path.tram||c.bk1>0||c.driven||d<=0)return _g(c,d,dt);const v=c.v||0,q=tfPose(c,d+.9+v*v/15),o=q&&tfHit(c,q[0],q[1],q[2]);if(o&&(o.v||0)<.6&&o.path&&waitV(o)&&!(o.hw&&o.hw===c)){const n=tfPose(c,d+.9);if(v<.5||n&&tfHit(c,n[0],n[1],n[2])===o){c.v=0;c.gt=0;c.hw=o;return false}c.v=Math.max(.4,v-9*dt);d=c.v*dt}return _g(c,d,dt)};PT30.freed=[];
 PT30.TICK.push((dt,t)=>{if(t<jT)return;jT=t+1;const V=[...cars,EMV.amb,EMV.pol];for(const c of V){if(!c.path||c.path.tram||!c.g.visible||c.out!=null||c.ext||c.driven||c.parked||c.mpHid||c.cyc||c.ptS||c.stall>0||c.call){c.jq=null;continue}const g=c.g.position,q=c.jq;if(!q||Math.hypot(g.x-q[0],g.z-q[1])>1){c.jq=[g.x,g.z,t];continue}
   const w=t-q[2];if(w<(ride&&ride.pt===c?7:c.k30?9:13))continue;if(redA(c)||c.cwH)continue;let a=c,seen=new Set(),o=null,ok=0;for(let i=0;i<14;i++){seen.add(a);o=hitO(a)||a.bk;if(!o)break;if(o.driven||o.parked||o.ptS||o.stall>0||(o.v||0)>.5||!o.path){ok=1;break}if(seen.has(o))break;if(redA(o)||o.cwH){ok=1;break}a=o}
   if(ok)continue;if(!o){if(w>24&&tfPed(a,a.g.position.x,a.g.position.z,a.g.rotation.y+Math.PI/2,5)>90){a.bk1=0;a.gt=0;a.wt=99;a.gho=V.filter(v=>v!==a&&Math.hypot(v.g.position.x-a.g.position.x,v.g.position.z-a.g.position.z)<16);a.ghT=t+5;a.jq=null;PT30.n.free=(PT30.n.free||0)+1}continue}
   for(const[u,v]of[[a,o],[o,a]]){u.gho=[v];u.ghT=t+6;u.bk1=0;u.gt=0;u.jq=null;u.mt=0}PT30.n.free=(PT30.n.free||0)+1}})}
let sT=0;PT30.TICK.push((dt,t)=>{if(t<sT)return;sT=t+1;for(const c of cars){if(!c.path||c.path.tram||(c.era?c.era!==era:era!=='now'&&era!=='1970')||c.out!=null||c.ext||c.driven||c.parked||c.mpHid||c.ptS||ride&&ride.pt===c||c.cyc){c.q30=null;continue}const g=c.g.position,q=c.q30;if(!q||Math.hypot(g.x-q[0],g.z-q[1])>1.2){c.q30=[g.x,g.z,t];continue}const w=t-q[2];if(w<40)continue;const d=Math.hypot(g.x-pos.x,g.z-pos.z);if(d>85||d>14&&unseen(g.x,g.z)){c.q30=null;c.out=2+Math.random()*7;c.g.visible=false;PT30.n.unjam=(PT30.n.unjam||0)+1}}});
PT30.TICK.push((dt,t)=>{busTick(dt);peopleTick(dt);if(era!=='now')return;if((PT30.bt=(PT30.bt||0)-dt)<0){PT30.bt=1;let b=null,bd=32;for(const S of SP){if(!S.sh)continue;const d=Math.hypot(S.x-pos.x,S.z-pos.z);if(d<bd){bd=d;b=S}}if(b||PT30.near){PT30.near=b;PT30.BT.draw()}}});
// ---- 승객으로 타기: 정류장에 선 버스 옆에서 F(탭). 다음 정류장에서 내린다. 요금은 없다 ----
let boardC=null;
function boardable(){if(drive||ride||crash||race||window.__in||pos.y>.5)return null;let b=null,bd=5.2;for(const c of cars){if(!c.k30||!c.ptS||c.driven||!c.g.visible||NOW()>c.ptU-.6&&!c.ptS.w.some(P=>P.bc===c&&P.st==='board'))continue;const l=toCarLocal(c.g,pos.x,pos.z),d=Math.max(0,Math.abs(l[0])-c.g.userData.len/2)+Math.abs(l[1])-1.25;if(d<bd&&d>-1){bd=d;b=c}}return b}
const vname=c=>c.g.userData.tram?TC('전차'):c.rt?TCF('{0}번 버스',c.rt):TC('버스');
function board(c){let F=seatFree(c);if(!F.length){const i=1+Math.floor(Math.random()*(c.oc.length-1)),L=c.oc[i];c.oc[i]=null;const k=[0,1,2,3,4].find(k=>!c.sd[k]);if(k!=null)c.sd[k]=L;else if(L&&L.bp)freeB(L.bp);F=[i]}const seat=R1(F);c.oc[seat]={me:1};c.fd=1;ride={id:'',seat,pt:c,want:0};c.ptU=Math.max(c.ptU,NOW()+1.5);pos.x=c.g.position.x;pos.z=c.g.position.z;pos.y=0;vy=0;if(tour)tour.follow=false;closeCard();const n=nextS(c);toast(TCF(COARSE?'{0}에 승객으로 타서 빈자리에 앉았어요. 내리려면 하차벨을 누르세요':'{0}에 승객으로 타서 빈자리에 앉았어요. 내리려면 하차벨(F)을 누르세요',vname(c)));chime([[72,.1],[76,.1],[79,.2]],.6);PT30.n.board=(PT30.n.board||0)+1;try{mpSend(true)}catch(e){}if(n)ride.say=NOW()+4}
const nextS=c=>{const a=ahead(c,6,900).filter(q=>q[0]!==c.ptS&&q[0]!==c.ptDone&&bIn(q[0].x,q[0].z)>4);return a.length?a[0]:null};
function alight(msg){const c=ride&&ride.pt;if(!c)return;c.oc[ride.seat]=null;c.fd=1;const g=c.g,ry=g.rotation.y,fx=Math.cos(ry),fz=-Math.sin(ry),rx=-fz,rz=fx;ride=null;let ok=null;for(let o=1.9;o<11&&!ok;o+=.35)for(const a of[.75,3,-2,4.6]){const x=g.position.x+fx*a+rx*o,z=g.position.z+fz*a+rz*o;if(free(x,z)&&!onAsph(x,z)){ok=[x,z];break}}if(!ok)ok=openSpot(g.position.x+rx*4,g.position.z+rz*4);pos.x=ok[0];pos.z=ok[1];pos.y=0;player.legs.forEach(l=>{l.rotation.x=0;if(l.kn)l.kn.rotation.x=0});player.arms.forEach(a=>a.rotation.x=0);if(msg)toast(msg);try{mpSend(true)}catch(e){}}
function arrived(c,S){if(c.era&&c.era!=='now'&&!ride.want){toast(TCF('이번 정류장은 {0}입니다',TC(S.n)));return}if(ride.want||!nextS(c)){alight(TCF('{0} 정류장에 내렸어요',TC(S.n)));ride=null}else{toast(TCF('이번 정류장은 {0}입니다',TC(S.n)));c.ptU=NOW()+STAY}}
function bell(){const c=ride.pt;if(c.ptS){alight(TCF('{0} 정류장에 내렸어요',TC(c.ptS.n)));return}if(!ride.want){ride.want=1;chime([[81,.25],[77,.4]],.8);const n=nextS(c);if(n)toast(TCF('하차벨을 눌렀어요. 다음 정류장 {0}에서 내립니다',TC(n[0].n)));else{toast(TC('앞에 정류장이 없어 길가에 세웁니다'));c.stall=4;ride.off=NOW()+3}}}
{const _r=rideCar;rideCar=function(){return ride&&ride.pt?ride.pt.g:_r()}}
{const _r=rideTick;rideTick=function(dt){if(!ride.pt)return _r(dt);const c=ride.pt,g=c.g;if((c.era||'now')!==era||c.out!=null||!g.visible){alight(TC('버스에서 내렸어요'));return}if(ride.lp&&Math.hypot(pos.x-ride.lp[0],pos.z-ride.lp[1])>1.5){tfLeave(true);return}
  pos.x=g.position.x;pos.z=g.position.z;ride.lp=[pos.x,pos.z];pos.y=0;vy=0;heading=g.rotation.y+Math.PI/2;{const b=heading+Math.PI;if(ride.yo==null){ride.yo=inV?rideYo():0;yaw=b+ride.yo;pitch=inV?.3:.16}if(drag)ride.yo=Math.atan2(Math.sin(yaw-b),Math.cos(yaw-b));else yaw=b+ride.yo}
  const n=NOW();if(ride.off&&n>ride.off&&(c.v||0)<.4){alight(TC('버스에서 내렸어요'));return}
  if(!c.ptS&&bIn(g.position.x,g.position.z)<16&&!nextS(c)&&!ride.off){toast(TC('지도 끝이라 여기서 내립니다'));ride.off=n+2;c.stall=5}
  if(ride.say&&n>ride.say){ride.say=0;const q=nextS(c);if(q){toast(TCF('다음 정류장은 {0}입니다',TC(q[0].n)));say(TCF('다음 정류장은 {0}입니다',TC(q[0].n)),LANG)}}
  if(c.ptS)ride.sl=1;else if(ride.sl){ride.sl=0;ride.say=n+4}}}
// 이용자도 다른 승객과 같은 높이로 의자에 앉힌다(운전석용 높이를 쓰면 28cm쯤 떠 보였다. 사용자 제보 01-01)
{const _s=seatPlayer;seatPlayer=function(){_s();const c=ride&&ride.pt;if(c&&c.k30)bpPlace(player,c,((c.g.userData.seats[ride.seat]||[0,0])[0])-.08,(c.g.userData.seats[ride.seat]||[0,0])[1],0,'sit')}}
{const _e=exitRide;exitRide=function(){if(ride&&ride.pt)alight(TC('버스에서 내렸어요'));else _e()}}
// 버스와 전차는 운전할 수 없다: 운전할 차를 찾을 때 뺀다(전차 정시 운행 놀이는 놀이 안에서만 따로 부른다)
{const _c=carAt;carAt=function(){const n=PT30.near2;const L=[];if(n&&Math.hypot(n.x-pos.x,n.z-pos.z)<5)for(const c of cars)if(!c.parked&&!c.driven&&c.g.visible&&!TRN(c)){L.push(c);c.g.visible=false}for(const c of cars)if(TRN(c)&&c.g.visible){L.push(c);c.g.visible=false}try{return _c.apply(this,arguments)}finally{for(const c of L)c.g.visible=true}}}
let shT=0;function stopHint(){if(NOW()<shT||pos.y>.5||window.__in||crash||race)return;for(const c of cars){if(!c.k30||!c.g.visible||c.out!=null||c.ptS)continue;const l=toCarLocal(c.g,pos.x,pos.z);if(Math.abs(l[0])<6&&Math.abs(l[1])<3.4&&(c.v||0)<1.5){shT=NOW()+45;toast(TC(c.g.userData.tram?'전차는 전차 정류장에서만 탈 수 있어요':'버스는 정류장에서만 탈 수 있어요'));return}}}
{const _h=driveHintTick;driveHintTick=function(){boardC=boardable();if(boardC){driveHint=null;rideHint=null;if(bDrive.hidden)bDrive.hidden=false;const t=(boardC.g.userData.tram?'🚋 ':'🚌 ')+(boardC.rt?TCF('{0}번 버스 타기',boardC.rt):TC(boardC.g.userData.tram?'전차 타기':'버스 타기'))+(COARSE?'':' (F)');if(bDrive.textContent!==t)bDrive.textContent=t;return}_h();if(!drive&&!ride&&!rideHint&&!driveHint)stopHint();if(ride&&ride.pt){const t=(ride.want?'🔔 '+TC('다음에 내려요'):'🔔 '+TC(ride.pt.ptS?'내리기':'하차벨'))+(COARSE?'':' (F)');if(bDrive.textContent!==t)bDrive.textContent=t}}}
{const _d=toggleDrive;toggleDrive=function(){if(!drive&&!ride&&boardC){board(boardC);boardC=null}else if(ride&&ride.pt)bell();else _d()}}
// ---- 앉은 자리에서 보기: 승객으로 타면 차 안에서 다른 승객과 창밖이 보인다. 단추로 밖에서 보기와 바꾼다 ----
let inV=1;const rideYo=()=>{const c=ride&&ride.pt,q=c&&(c.g.userData.seats[ride.seat]||[0,1]);return c?(q[1]>0?-1:1)*1.05:0};// 처음에는 앉은 쪽 창밖을 비스듬히 본다
const vB=document.createElement('button');vB.id='ptView';vB.hidden=true;vB.style.cssText='position:fixed;z-index:21;border:0;border-radius:999px;padding:9px 14px;background:#fffd;color:#1b2a3a;font:700 13px/1.2 system-ui,sans-serif;box-shadow:0 2px 8px #0004;cursor:pointer';document.body.appendChild(vB);
vB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();inV=1-inV;if(ride){ride.yo=inV?rideYo():0;ride.va=ride.vz=null;pitch=inV?.3:.16}if(!inV&&player)player.g.visible=true;vTxt()});
const vTxt=()=>{const t=(inV?'🚌 ':'💺 ')+TC(inV?'밖에서 보기':'자리에서 보기');if(vB.textContent!==t)vB.textContent=t;const r=bDrive.getBoundingClientRect();vB.style.left=Math.max(8,Math.min(innerWidth-130,r.left+r.width/2-56))+'px';vB.style.top=Math.max(8,r.top-46)+'px'};
{const _f=focusCam;focusCam=function(dt){const r=_f.apply(this,arguments);const c=ride&&ride.pt;if(vB.hidden!==!c){vB.hidden=!c;vTxt()}if(BGL.opacity<.2)BGL.opacity=.42;if(!c)return r;if((ride.vt=(ride.vt||0)-dt)<0){ride.vt=.5;vTxt()}if(!inV||FOCUS)return r;
  // 보는 쪽 창가로 몸을 기울인다: 앞을 보면 통로 쪽, 옆을 보면 유리창 바로 앞이라 기둥과 사람에 덜 가린다
  BGL.opacity=.1;
  const g=c.g,ud=g.userData,q=ud.seats[ride.seat]||[0,0],o=Math.sin(yaw-g.rotation.y-Math.PI*1.5),z1=Math.max(-1,Math.min(1,-o*2.2)),a1=Math.min(1,Math.abs(o)*1.5),z0=ride.vz==null?z1:ride.vz,a0=ride.va==null?a1:ride.va,e=Math.min(1,dt*4),vz=ride.vz=z0+(z1-z0)*e,va=ride.va=a0+(a1-a0)*e;
  const p=cW(c,q[0]-(ud.tram?.75:.95)*(1-va)+.12*va,q[1]*.45*(1-va)+(c.k30.w-.56)*vz*va),y=c.k30.f+1.62-.12*va;camera.position.set(p[0],y,p[1]);const cp=Math.max(-.5,Math.min(.75,(pitch-.32)*1.15)),l=tgt;l.set(p[0]-Math.sin(yaw)*Math.cos(cp),y-Math.sin(cp),p[1]-Math.cos(yaw)*Math.cos(cp));camera.lookAt(l);
  if(window.TS31){ride.fv=(ride.fv||0)+(12-(ride.fv||0))*e;TS31.f=ride.fv}
  // 카메라에 너무 붙은 사람은 잠깐 감춘다
  const nr=P=>{const G=P.g.position;return Math.hypot(G.x-p[0],G.z-p[1])<.62};if(player)player.g.visible=!nr(player);for(const P of POOL)if(P.st==="bus"&&nr(P))P.g.visible=false;return r}}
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
// 정류장 카드: E(탭)로 노선과 도착 예정 보기. 방문 기록에는 들어가지 않는다(in_ 이름)
PT30.stopCard=S=>{const f=S.f||(S.f={id:'in_pt'+S.id,name:'',cat:'교통',ph:[],tips:[],px:S.x,pz:S.z,x:S.x,z:S.z});const L=arrive(S);f.name=TC(S.n)+' ('+S.id.slice(0,2)+'-'+S.id.slice(2)+')';f.desc=TCF('실제 버스정류장입니다. 서는 노선: {0}.',S.r.join(', '))+' '+(L.length?TCF('지금 오는 버스: {0}.',L.slice(0,3).map(q=>TCF('{0}번',q.r)+' '+(q.at?TC('곧 출발'):q.t<25?TC('곧 도착'):TCF('약 {0}초',Math.round(q.t/10)*10))).join(', ')):TC('지금 다가오는 버스가 없습니다.'));f.tips=[['버스가 서면 옆에서 F(탭)를 눌러 승객으로 탈 수 있습니다. 요금은 없습니다.','ptb'],['손님이 탄 버스는 지나는 정류장마다 섭니다(연출).','ptb'],['번호와 노선은 서울시 자료이고, 도착 시각은 이 게임 안에서 달리는 버스를 셈한 것입니다. 실제 도착 정보가 아닙니다.','ptb']];return f};
SRC.ptb=['서울 열린데이터광장, 「서울시 버스정류소 위치정보」·「서울시 버스 노선 정보」, 「버스노선별 정류장별 시간대별 승하차 인원」(2026), 승객 목적은 「생활이동」 자료(출처: 서울특별시·KT, 서울시 통신데이터)를 시간대별로 정리해 참고','https://data.seoul.go.kr/dataList/OA-15067/S/1/datasetView.do'];
