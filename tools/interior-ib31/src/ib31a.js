// ---------- IB31 begin: 모든 건축물 내부 (2026-12-30, 건축물 내부 스레드) ----------
// 네 시대의 모든 건물에 들어갈 수 있다. 실제 건물 바닥 모양과 층수를 그대로 쓰고, 안의 배치는 건물 크기·쓰임·시대에 맞춰 그 자리에서 만든다(연출).
// 속도: 들어간 건물 하나, 그것도 지금 층과 위아래 층만 만들고 나오면 지운다. 한 층은 몇 덩어리로 합쳐 그린다. 밖의 풍경은 안에서 그리지 않는다. 사람은 12명(폰 8명)을 돌려 쓴다.
// 끄기: #ib=off 또는 localStorage ndm-ib31=off. 층 이동은 LV31(공용 도구)만 쓴다.
// __I18N__
const IB31=window.IB31={on:(()=>{try{return localStorage.getItem('ndm-ib31')!=='off'&&!/[#&]ib=off/.test(location.hash)}catch(e){return true}})(),cur:null,n:{enter:0,built:0,ms:0},T:{}};
if(IB31.on)(()=>{try{
const L=LV31,OX=-3000,OZ=0,CS=.5,hs=(a,b=0)=>hash((a*31+7)%9973,(b*17+3)%9973),pk=(a,r)=>a[Math.floor(r*a.length)%a.length];
const MAT=new THREE.MeshBasicMaterial({vertexColors:true}),GLS=new THREE.MeshBasicMaterial({color:'#bfe0ec',transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false});
IB31.OX=OX;
// ---- 문: 건물마다 밖에서 닿을 수 있는 벽에 하나, 큰 건물은 둘이나 셋 ----
const DR={},areaOf=P=>{let A=0;for(let k=0;k<P.length;k++){const p=P[k],q=P[(k+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]}return A/2};
function heightOf(b,i,E){const lv=b.lv||(2+Math.floor(hash(b.cx|0,b.cz|0)*4)),inM=pip(b.cx,b.cz,market),A=Math.abs(areaOf(b.p)),r=hash(i,57);
 if(E==='now')return[Math.max(1,Math.round(b.h/3.3)),3.3];if(E==='1897')return[1,A>700?3.8:2.9];
 if(E==='1950'){if(inM)return r<.3?[2,2.6]:[1,2.7];return b.ruin50?null:[Math.min(Math.max(lv,1),4),3.3]}
 return[inM?Math.min(Math.max(lv,2),4):Math.min(Math.max(lv,1),8),3.3]}
// SP33: ms를 주면 그 시간만큼만 하고 다음에 이어서 한다(다 되기 전엔 null). 시대를 바꾼 첫 장면이 멈추지 않게
const DRJ={};function doorsOf(E,ms){if(DR[E])return DR[E];if(ms&&E!==era)return null;const J=DRJ[E]||(DRJ[E]={i:0,out:[],ms:0}),t0=performance.now(),out=J.out;const c7=E==='1970'&&FP.e70_central;let b7=null;if(c7){let bd=1e9;for(const b of blds){let d=1e9;for(let k=0;k<b.p.length;k++)d=Math.min(d,segDist(c7.px,c7.pz,b.p[k],b.p[(k+1)%b.p.length])[0]);if(d<bd){bd=d;b7=b}}}
 const one=(b,i)=>{const h=heightOf(b,i,E);if(!h)return;const P=b.p,A=Math.abs(areaOf(P)),want=A>2500?3:A>900?2:1,C=[];
  for(let k=0;k<P.length;k++){const a=P[k],c=P[(k+1)%P.length],len=Math.hypot(c[0]-a[0],c[1]-a[1]);if(len<1.7)continue;const d=[(c[0]-a[0])/len,(c[1]-a[1])/len];let n=[d[1],-d[0]];const m=[(a[0]+c[0])/2,(a[1]+c[1])/2];if(pip(m[0]+n[0]*.3,m[1]+n[1]*.3,P))n=[-n[0],-n[1]];
   const st=Math.max(.5,Math.min(1,len/10));for(let t=Math.min(.95,len/2);t<=len-Math.min(.95,len/2)+.01;t+=st){const x=a[0]+d[0]*t,z=a[1]+d[1]*t;let q=0;for(const o of[.55,1,1.6,2.4,3.2,4]){if(!free(x+n[0]*o,z+n[1]*o))break;q++}if(q<3)continue;
    const wide=free(x+n[0]*1.1+d[0]*.8,z+n[1]*1.1+d[1]*.8)+free(x+n[0]*1.1-d[0]*.8,z+n[1]*1.1-d[1]*.8);let dp=0;/* 문 안쪽이 얕거나 모서리면 피한다 */for(const o of[.3,.7,1.1,1.6,2.2])if([-.5,0,.5].every(s=>pip(x-n[0]*o+d[0]*s,z-n[1]*o+d[1]*s,P)))dp++;else break;C.push({b,i,x,z,nx:n[0],nz:n[1],k,len,sc:(dp<4?-60+dp*8:0)+q*2+wide*2+Math.min(len,14)*.35-Math.abs(t/len-.5)*3})}}
  C.sort((a,b)=>b.sc-a.sc);const got=[];for(const c of C){if(got.length>=want)break;if(got.some(g=>Math.hypot(g.x-c.x,g.z-c.z)<Math.sqrt(A)*.55))continue;got.push(c)}
  got.forEach((c,j)=>{c.j=j;c.all=got;c.fl=h[0];c.H=h[1];if(b===b7)c.old7=1;out.push(c)})};
 while(J.i<blds.length){one(blds[J.i],J.i);J.i++;if(ms&&performance.now()-t0>ms){J.ms+=performance.now()-t0;return null}}
 IB31.n['door'+E]=out.length;IB31.n['doorms'+E]=Math.round(J.ms+performance.now()-t0);out.set=new Set(out.map(d=>d.b));IB31.n['bld'+E]=out.set.size;return DR[E]=out}
IB31.doors=doorsOf;
// 밖에서 보이는 문: 시대마다 한 가지 모양을 한 번에 그린다
const DOORG={},DOORM=new THREE.MeshLambertMaterial({vertexColors:true}),OUT=new THREE.Group();OUT.visible=false;scene.add(OUT);const DM={};
function doorShape(E){const G=new L.Geo(false);// x=벽을 따라, z=바깥쪽
 if(E==='1897'){G.b(0,1.05,.05,1.5,2.1,.1,'#2a211a');for(const s of[-1,1]){G.b(s*.8,1.1,.1,.14,2.2,.2,'#5a4330');G.b(s*.62,1.02,.16,.34,1.9,.05,'#8a6a48');for(let y=0;y<4;y++)G.b(s*.62,.35+y*.45,.19,.32,.04,.03,'#5a4330')}G.b(0,2.2,.1,1.8,.16,.22,'#5a4330');G.b(0,.12,.32,1.5,.24,.5,'#8d8a82');G.b(-.98,1.85,.2,.2,.3,.2,'#f3dc9a');G.b(-.98,2.03,.2,.24,.05,.24,'#5a3b26')}
 else if(E==='1950'){G.b(0,1.0,.05,1.3,2.0,.1,'#2b251f');for(const s of[-1,1])G.b(s*.72,1.05,.09,.12,2.1,.18,'#6b5638');G.b(0,2.1,.09,1.6,.14,.2,'#6b5638');G.b(.42,.95,.16,.42,1.85,.05,'#8a7150');G.b(.42,1.25,.19,.4,.06,.03,'#5e4a30');G.b(.42,.6,.19,.4,.06,.03,'#5e4a30');G.b(0,.05,.3,1.3,.1,.45,'#7a6248');G.b(-.25,1.6,.12,.5,.5,.02,'#d9b66a')}
 else{const f=E==='1970'?'#6d747a':'#3b434a',l=E==='1970'?'#e9d6a0':'#ffeec2';G.b(0,1.15,.1,1.7,2.3,.2,l);for(const s of[-1,1]){G.b(s*.92,1.2,.17,.14,2.4,.38,f);G.b(s*.8,1.1,.42,.05,2.1,.7,'#9fb4bd');G.b(s*.8,1.05,.72,.06,.5,.05,'#d8dde0')}G.b(0,2.4,.17,1.98,.16,.38,f);if(E==='now'){G.b(0,2.62,.45,2.1,.08,.95,'#59636b');G.b(0,2.84,.86,2.1,.36,.08,'#59636b');G.b(0,2.56,.45,1.8,.03,.7,'#fff4d0')}G.b(0,.03,.45,1.7,.06,.8,'#8f8b82')}return G.geo()}
// 열린 문 안으로 보이는 모습: 쓰임마다 한 장(안쪽으로 이어지는 통로·식탁·로비). 시장 가게 앞 진열이 벽보다 앞으로 나와 있어 문 안 그림도 그보다 앞에 둔다
const DV={mall:'상가 입구',shop:'어서 오세요',food:'영업 중',lobby:'입구'};
function doorPic(E,v){return canvasTex(256,384,(g,W,H)=>{const r=n=>hs(v.length*31+E.length,n),h0=346,X0=76,X1=180,Y0=118,Y1=226,wm=E==='now',C={now:['#fbf3e0','#d9cbb2','#fff6dc','#e8dcc4'],'1970':['#ead9b0','#a8977a','#f6e7bd','#d2bf96'],'1950':['#8f7a55','#6e5c42','#a8905f','#7d6a48'],'1897':['#8a6f4c','#6b553a','#b0946a','#77603f']}[E],Q4=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill()};
 Q4(C[0],[0,0],[W,0],[X1,Y0],[X0,Y0]);Q4(C[1],[0,h0],[W,h0],[X1,Y1],[X0,Y1]);Q4(C[3],[0,0],[X0,Y0],[X0,Y1],[0,h0]);Q4(C[3],[W,0],[X1,Y0],[X1,Y1],[W,h0]);g.fillStyle=C[2];g.fillRect(X0,Y0,X1-X0,Y1-Y0);
 const P=(s,t,y)=>{/* 옆벽: t 0 앞 1 안, y 0 바닥 1 천장 */const k=1-Math.pow(1-t,1.7),x=s<0?X0*k:W-(W-X1)*k,a=h0+(Y1-h0)*k,b=Y0*k;return[x,a+(b-a)*y]};
 g.strokeStyle='rgba(0,0,0,.10)';g.lineWidth=2;for(let i=0;i<=6;i++){g.beginPath();g.moveTo(W*i/6,h0);g.lineTo(X0+(X1-X0)*i/6,Y1);g.stroke()}for(const t of[.2,.42,.62,.8]){const a=P(-1,t,0),b=P(1,t,0);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
 const COL=COLS[E];
 if(v==='mall'||v==='shop')for(const s of[-1,1])for(let i=0;i<5;i++){const a=i/5+.02,b=(i+1)/5-.02;Q4(wm?['#c8553d','#3d6f9c','#3f8a6a','#c98a2c','#8a5aa0'][(i+(s>0?2:0))%5]:'#7a5c3e',P(s,a,.82),P(s,b,.82),P(s,b,.7),P(s,a,.7));Q4(wm?'#f6f1e6':'#a88e64',P(s,a,.68),P(s,b,.68),P(s,b,0),P(s,a,0));for(let j=0;j<3;j++)for(let m=0;m<5;m++){const u=a+(b-a)*(m+.12)/5,w=a+(b-a)*(m+.88)/5,y=.06+j*.21;Q4(pk(COL,r(i*31+j*7+m+(s>0?200:0))),P(s,u,y+.1+r(i+j*5+m*3)*.07),P(s,w,y+.1+r(i+j*5+m*3)*.07),P(s,w,y),P(s,u,y))}}
 else for(const s of[-1,1])for(let i=0;i<3;i++)Q4(v==='food'?'#c58a4e':'#9fb4bd',P(s,i/3+.05,.8),P(s,i/3+.26,.8),P(s,i/3+.26,.42),P(s,i/3+.05,.42));
 if(v==='food')for(const[x,y,k]of[[64,268,1],[190,262,.95],[96,236,.6],[160,234,.6]]){g.fillStyle='#8a5f3e';g.fillRect(x-30*k,y,60*k,7*k);g.fillRect(x-3*k,y,6*k,34*k);g.fillStyle='#e9edf0';for(const a of[-14,12]){g.beginPath();g.ellipse(x+a*k,y-2*k,9*k,4*k,0,0,7);g.fill()}g.fillStyle='#4a6f8a';g.fillRect(x-44*k,y-6*k,10*k,40*k);g.fillRect(x+34*k,y-6*k,10*k,40*k)}
 if(v==='lobby'){g.fillStyle='#8f6b4a';g.fillRect(100,196,56,26);g.fillStyle='#e9e2d3';g.fillRect(97,192,62,5);g.fillStyle='#7f8a92';g.fillRect(84,140,16,70);g.fillRect(156,140,16,70)}
 // 안쪽 사람 둘
 for(const[x,y,k,c]of[[118,228,1,'#3d5a78'],[144,221,.8,'#a34a3c']]){g.fillStyle='#3a342e';g.fillRect(x-5*k,y-22*k,10*k,24*k);g.fillStyle=c;g.fillRect(x-8*k,y-46*k,16*k,27*k);g.fillStyle='#e2b996';g.beginPath();g.arc(x,y-53*k,6.5*k,0,7);g.fill();g.fillStyle='#2b211c';g.beginPath();g.arc(x,y-55*k,6.5*k,Math.PI,0);g.fill()}
 // 등
 if(E==='now'||E==='1970')for(const t of[.12,.4,.62,.8]){const k=1-Math.pow(1-t,1.7),y=Y0*k,w=46*(1-k*.6);g.fillStyle='#fffef4';g.fillRect(128-w/2,y+2,w,6*(1-k*.5))}else{g.fillStyle='#ffdc8a';g.beginPath();g.arc(128,Y0-14,8,0,7);g.fill()}
 const e=g.createLinearGradient(0,0,W,0);e.addColorStop(0,'rgba(30,20,10,.34)');e.addColorStop(.16,'rgba(30,20,10,0)');e.addColorStop(.84,'rgba(30,20,10,0)');e.addColorStop(1,'rgba(30,20,10,.34)');g.fillStyle=e;g.fillRect(0,0,W,h0);
 g.fillStyle=v==='mall'?'#b8322a':v==='food'?'#c65a1e':v==='shop'?'#2f6b52':'#2f4a63';g.fillRect(0,h0,W,H-h0);g.fillStyle='#fff';g.font='800 27px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(E==='now'||E==='1970'?DV[v]:'',W/2,h0+20)})}
const doorPane=E=>{const G=new THREE.BufferGeometry(),p=[],u=[],n=[],q=(x,y0,y1,z,v0,v1)=>{p.push(-x,y0,z,x,y0,z,x,y1,z,-x,y0,z,x,y1,z,-x,y1,z);u.push(0,v0,1,v0,1,v1,0,v0,1,v1,0,v1);for(let i=0;i<6;i++)n.push(0,0,1)},s=38/384;if(E==='now'||E==='1970')q(.85,.02,2.32,.235,s,1);else q(E==='1897'?.46:.6,.12,E==='1897'?2.1:1.98,E==='1897'?.115:.115,s,1);if(E==='now')q(1.0,2.69,2.99,.905,0,s);G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return G};
const doorKind=d=>{if(d.dk)return d.dk;const k=kindOf(d,Math.abs(areaOf(d.b.p)))[0];return d.dk=d.old7?'mall':/food|cafe|dabang/.test(k)?'food':k==='mall'?'mall':/lobby|bank|office|hotel|home/.test(k)?'lobby':'shop'};
function doorMesh(E){if(DM[E])return DM[E];const D=doorsOf(E),g=new THREE.Group(),o=new THREE.Object3D(),im=(G,M)=>{const m=new THREE.InstancedMesh(G,M,D.length);m.frustumCulled=false;m.castShadow=false;m.count=0;g.add(m);return m},m=im(DOORG[E]||(DOORG[E]=doorShape(E)),DOORM),pg=doorPane(E),PM={};
 /* 가까운 문만 그린다 */g.near=()=>{let n=0;for(const v in PM)PM[v].count=0;for(const d of D){if(Math.abs(d.x-pos.x)+Math.abs(d.z-pos.z)>(COARSE?60:90))continue;const v=doorKind(d);o.position.set(d.x,0,d.z);o.rotation.set(0,Math.atan2(d.nx,d.nz),0);o.scale.set(E==='now'&&v==='mall'&&d.len>4?1.35:1,1,1);o.updateMatrix();m.setMatrixAt(n++,o.matrix);const q=PM[v]||(PM[v]=im(pg,new THREE.MeshBasicMaterial({map:doorPic(E,v)})));q.setMatrixAt(q.count++,o.matrix)}m.count=n;m.instanceMatrix.needsUpdate=true;for(const v in PM){PM[v].visible=PM[v].count>0;PM[v].instanceMatrix.needsUpdate=true}};g.near();OUT.add(g);return DM[E]=g}
// ---- 이름과 쓰임 ----
const NMS={now:['남문사','보배상회','한아름','은하상사','미래패션','청솔상회','다정사','새롬상사','금빛상회','하나로','우정상회','별빛사','동아상사','참좋은집','나래패션','초록상회'],'1970':['서울상회','대성상회','삼일사','형제상회','미도사','한일상회','동양사','신진상회','영광사','태양상회','평화상회','남산상회','부흥사','청구상회'],'1950':['중앙상회','서울사','대동상회','광복상회','신흥상회','동화상회','평안상회','삼천리사','한양상회','제일사'],'1897':['어물전','싸전','면포전','지전','담뱃가게','유기전','잡화전','약재전']};
const GOOD={now:[['의류','의류','rack'],['숙녀복','숙녀복','rack'],['아동복','kids','rack'],['액세서리','액세서리','tray'],['그릇·주방','bowl','tower'],['수입식품','import','box'],['꽃·조화','flower','flower'],['안경','glasses','tray'],['가방','가방','bag'],['모자','모자','hat'],['양말·잡화','양말·잡화','tray'],['신발','신발','box'],['문구·포장','문구','roll'],['인삼·건강','ginseng','jar']],
 '1970':[['아동복','','rack'],['숙녀복','','rack'],['작업복','','rack'],['포목·한복감','','roll'],['이불','','quilt'],['그릇','','tower'],['신발','','box'],['모자·양말','','hat'],['건어물','','sack']],
 '1950':[['군복·구제 옷','','rack'],['수입 통조림','','box'],['고무신','','box'],['포목','','roll'],['곡식','','sack'],['그릇','','tower'],['담배·성냥','','tray']],
 '1897':[['어물','','jar'],['쌀·잡곡','','sack'],['면포','','roll'],['종이','','roll'],['담배','','tray'],['유기그릇','','tower'],['약재','','jar'],['짚신·미투리','','bag']]};
// 곰냉면: 지도 업종만으로는 칼국수 메뉴가 붙어 있었다. 실제 메뉴판(다이닝코드, 2026-12-31 확인)으로 바꾼다. 새 번호라 이용자의 다른 기록은 그대로다
if(!CAT.r_gom){CAT.r_gom=['물냉면|12000|전통 수제 함흥냉면|R','회냉면|13000|전통 수제 함흥냉면|R','비빔냉면|12000|전통 수제 함흥냉면','통갈비탕|16000|','찐만두 4개|7000|'];CATNAME.r_gom='곰냉면';SRC.dng=['다이닝코드, 「곰냉면」 메뉴','https://www.diningcode.com/profile.php?rid=MSEv91BaxfJC'];CATSRC.r_gom=['dng','2026년 12월 확인'];for(const s of shops)if(s.n==='곰냉면')s.cat='r_gom'}
const COLS={now:['#d95f5f','#4d79c7','#f0c75e','#57a48a','#e8e4dc','#3d4350','#c98bb5','#8f6f56','#f2a65a','#7fa7c9'],'1970':['#c46a3a','#3a6ac4','#e0d0b0','#6a8a4a','#c9a23a','#7a4b8c','#a8433a','#d8d2c4'],'1950':['#5b5a3e','#6b604f','#cfc6b0','#4a4a42','#8a7150','#7a6e5e','#e9e4d6'],'1897':['#efeadf','#2f3f63','#c9a86a','#8a2f2a','#7a5a3a','#a9b8c4','#3b5a4a']};
const BN=d=>{const b=d.b,E=era;if(E==='now'){if(b.n)return b.n;const e=edges.find(e=>e.b===b&&e.txt);return TCF('{0} 건물',e?e.txt:TC('이름 없는'))}const k=d.i;return E==='1897'?TC(pk(['기와집 가게','초가 가게','장터 살림집','객주집'],hs(k,3))):E==='1950'?TC(pk(['판자 점포','벽돌 건물','시장 점포','천막골 상점'],pip(b.cx,b.cz,market)?hs(k,3)*.49+(hs(k,4)<.5?0:.5):.3)):TC(pk(['상가 건물','시장 빌딩','연쇄 상가','양장점 건물'],hs(k,3)))};
// 건물 쓰임 → 층마다 쓰임
function kindOf(d,A){const b=d.b,E=era,n=d.fl,inM=pip(b.cx,b.cz,market),nm=b.n||'',r=hs(d.i,71);
 if(E==='1897')return A>700?['store97']:[inM||r<.45?'shop97':'home97'];
 if(E==='1950'){if(d.H<3)return n>1?['shop','loft']:[r<.2?'food':'shop'];const L2=['shop'];for(let k=1;k<n;k++)L2.push(k===n-1&&n>2?'home':r<.4&&A<420?'dabang':'office');return L2}
 const BKK=E==='now'&&/은행|생명|손해보험|증권/.test(nm)||E==='now'&&/^NH농협/.test(nm);const F=[],tower=n>=9||(!inM||/빌딩|타워|은행/.test(nm))&&A>600&&n>=6;const hotel=/호텔|플레이스|보코|코트야드|L'ESCAPE/.test(nm),dept=/백화점|상가|패션|아동복|종합|MESA/.test(nm)||inM&&A>330&&!/빌딩|타워|은행/.test(nm);if(E==='now'&&/파출소|경찰|주민센터|우체국/.test(nm))return Array(n).fill('office');
 if(E==='1970'){for(let k=0;k<n;k++)F.push(inM?(k===n-1&&n>2&&r<.6?'stock':'mall'):k===0?(A>420?'lobby':'shop'):k===1&&r<.6&&A<420?'dabang':'office');return F}
 const e=edges.find(e=>e.b===b&&e.kind),food=e&&e.kind==='restaurant';
 for(let k=0;k<n;k++){if(hotel)F.push(k===0?'lobby':k===1?'cafe':'hotel');else if(dept)F.push(k===n-1&&n>3?'food':n>12&&k>8?'office':'mall');else if(tower)F.push(k===0?(BKK?'bank':'lobby'):k===1?'cafe':k===n-1?'food':'office');
  else F.push(k===0?(food?'food':'shop'):k===1?(food?'food':r<.4?'cafe':r<.7?'shop':'office'):k===n-1?(inM?'stock':r<.5?'home':'office'):'office')}return F}
// 은행·보험사 1층: 이름과 색(간판 그림은 쓰지 않고 글자만). 창구 배치는 연출
const bankOf=Q=>{if(Q.bk)return Q.bk;const n=Q.d.b.n||'',f=/신한/.test(n)?['신한은행','#1f4fb0','#dfe8f6']:/농협/.test(n)?['NH농협은행','#1f8a4c','#fbe9a8']:/롯데/.test(n)?['롯데손해보험','#b8322a','#f2ded8',1]:/한화/.test(n)?['한화생명','#d9702a','#f6e4d4',1]:[n.replace(/빌딩|본점|사옥/g,'').trim(),'#2f5f8f','#e0e8ee',/은행/.test(n)?0:1];return Q.bk={n:f[0],ac:f[1],pale:f[2],ins:f[3]?1:0,N:0}};
const KN={mall:'매장',shop:'가게',food:'식당',cafe:'카페',office:'사무실',stock:'창고',lobby:'로비',bank:'영업점',hotel:'객실',home:'살림집',dabang:'다방',loft:'다락',shop97:'가게와 온돌방',home97:'살림집',store97:'큰 창고'};
// ---- 평면 짜기: 문을 원점으로, 안쪽이 +z인 좌표로 바꿔 계단·엘리베이터·에스컬레이터 자리를 찾는다 ----
function plan(d){let Q=null;for(let v=0;v<5;v++){Q=plan1(d,v);if(!Q.cutoff)break}return Q}
// v: 막히면 차례로 뺀다(1=에스컬레이터, 2=엘리베이터도, 3=가장 작은 계단, 4=위층은 닫힘)
function plan1(d,v){const b=d.b,Zx=-d.nx,Zz=-d.nz,Xx=Zz,Xz=-Zx,A=Math.abs(areaOf(b.p)),E=era;const loc=(x,z)=>[(x-d.x)*Xx+(z-d.z)*Xz,(x-d.x)*Zx+(z-d.z)*Zz],wld=(x,z)=>[d.x+Xx*x+Zx*z,d.z+Xz*x+Zz*z];
 let P=b.p.map(p=>loc(p[0],p[1]));if(areaOf(P)<0)P=P.reverse();const Q={d,E,A,P,loc,wld,wdir:(x,z)=>[Xx*x+Zx*z,Xz*x+Zz*z],n:d.fl,H:d.H,kinds:kindOf(d,A),st:null,es:null,li:[],holes:[],seed:d.i*7+({now:0,'1897':1,'1950':2,'1970':3})[E]};
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}Object.assign(Q,{x0,x1,z0,z1});
 const W=Q.W=Math.ceil((x1-x0)/CS),D=Q.D=Math.ceil((z1-z0)/CS),cx=i=>x0+(i+.5)*CS,cz=j=>z0+(j+.5)*CS;Q.cx=cx;Q.cz=cz;
 const base=Q.base=new Uint8Array(W*D),ins=Q.ins=new Uint8Array(W*D);const m=.27;for(let j=0;j<D;j++)for(let i=0;i<W;i++){const x=cx(i),z=cz(j);const a=pip(x-m,z-m,P)&&pip(x+m,z-m,P)&&pip(x-m,z+m,P)&&pip(x+m,z+m,P);base[j*W+i]=a?0:1;ins[j*W+i]=a&&pip(x-.44,z,P)&&pip(x+.44,z,P)&&pip(x,z-.44,P)&&pip(x,z+.44,P)?1:0}
 Q.mark=(o,a0,a1,b0,b1,v)=>{for(let j=Math.max(0,Math.floor((b0-z0)/CS));j<Math.min(D,Math.ceil((b1-z0)/CS-1e-6));j++)for(let i=Math.max(0,Math.floor((a0-x0)/CS));i<Math.min(W,Math.ceil((a1-x0)/CS-1e-6));i++)if(!o[j*W+i])o[j*W+i]=v};
 Q.exits=d.all.map(e=>{const p=loc(e.x,e.z),nx=e.nx*Xx+e.nz*Xz,nz=e.nx*Zx+e.nz*Zz;return{x:p[0],z:p[1],nx,nz,d:e}});
 // 문에서 걸어 닿는 자리만 쓴다
 const flood=bl=>{const o=new Uint8Array(W*D);let s=-1,bd=9;for(let j=0;j<D;j++)for(let i=0;i<W;i++)if(ins[j*W+i]&&!(bl&&bl[j*W+i])){const q=Math.hypot(cx(i),cz(j)-.9);if(q<bd){bd=q;s=j*W+i}}if(s<0)return o;const q=[s];o[s]=1;for(let h=0;h<q.length;h++){const i=q[h],X=i%W;for(const m of[X?i-1:-1,X<W-1?i+1:-1,i-W,i+W])if(m>=0&&m<W*D&&!o[m]&&ins[m]&&!(bl&&bl[m])){o[m]=1;q.push(m)}}return o};const near1=(o,x,z,r)=>{for(let j=Math.max(0,Math.floor((z-z0-r)/CS));j<Math.min(D,(z-z0+r)/CS);j++)for(let i=Math.max(0,Math.floor((x-x0-r)/CS));i<Math.min(W,(x-x0+r)/CS);i++)if(o[j*W+i]&&Math.hypot(cx(i)-x,cz(j)-z)<=r)return true;return false};
 const A1=flood();Q.exits=Q.exits.filter(e=>e.d===d||near1(A1,e.x-e.nx*.9,e.z-e.nz*.9,.9));
 const core=new Uint8Array(base);{/* 떨어진 칸은 못 쓰게 */const g=new Uint8Array(W*D);for(let i=0;i<W*D;i++)if(A1[i]){const X=i%W;for(const m of[i,X?i-1:i,X<W-1?i+1:i,i-W,i+W])if(m>=0&&m<W*D)g[m]=1}for(let i=0;i<W*D;i++)if(!g[i])core[i]=1}for(const e of Q.exits){const cxe=e.x-e.nx*1.1,cze=e.z-e.nz*1.1;Q.mark(core,cxe-1.1,cxe+1.1,cze-1.1,cze+1.1,2)}
 let sat;const mk=()=>{sat=new Int32Array((W+1)*(D+1));for(let j=0;j<D;j++){let r=0;for(let i=0;i<W;i++){r+=core[j*W+i]?1:0;sat[(j+1)*(W+1)+i+1]=sat[j*(W+1)+i+1]+r}}};mk();
 const cnt=(i0,i1,j0,j1)=>sat[j1*(W+1)+i1]-sat[j0*(W+1)+i1]-sat[j1*(W+1)+i0]+sat[j0*(W+1)+i0];
 // 네모 w×dp(열린 쪽에서 안쪽으로), 앞에 app만큼 빈 자리(both면 뒤에도). 벽에 붙을수록, 가운데를 덜 막을수록 점수가 높다
 const put=(w,dp,app,both,far)=>{let best=null,bs=-1e9;const step=W*D>12000?2:1,nw=Math.ceil(w/CS-1e-6),nd=Math.ceil(dp/CS-1e-6),na=Math.ceil(app/CS-1e-6);
  for(const[ux,uz]of[[0,1],[0,-1],[1,0],[-1,0]]){const fx=uz?nw:nd,fz=uz?nd:nw,ax=ux?na:0,az=uz?na:0;const xa=ux>0?ax:0,xb=ux<0?ax:0,za=uz>0?az:0,zb=uz<0?az:0;
   for(let j=0;j+fz<=D;j+=step)for(let i=0;i+fx<=W;i+=step){const i0=i-xa-(both&&ux<0?ax:0),i1=i+fx+xb+(both&&ux>0?ax:0),j0=j-za-(both&&uz<0?az:0),j1=j+fz+zb+(both&&uz>0?az:0);if(i0<0||j0<0||i1>W||j1>D)continue;if(cnt(i0,i1,j0,j1))continue;
    let wall=0;const T=(a,b,c,e)=>{a=Math.max(0,a);b=Math.min(W,b);c=Math.max(0,c);e=Math.min(D,e);if(a>=b||c>=e)return 1;return cnt(a,b,c,e)/((b-a)*(e-c))};const lf=T(i-1,i,j,j+fz),rt=T(i+fx,i+fx+1,j,j+fz),tp=T(i,i+fx,j-1,j),bt=T(i,i+fx,j+fz,j+fz+1);wall=lf+rt+tp+bt+(uz>0?bt:uz<0?tp:ux>0?rt:lf);
    const mx=cx(i)+fx*CS/2,mz=cz(j)+fz*CS/2,ds=Math.hypot(mx,mz);const s=wall*(both?1.2:3)-Math.abs(ds-far)*.12-(Math.abs(mx)<fx*CS/2+1&&mz<7?4:0);if(s>bs){bs=s;best={i,j,fx,fz,ux,uz}}}}
  if(!best)return null;const q=best,X0=x0+q.i*CS,Z0=z0+q.j*CS,X1=X0+q.fx*CS,Z1=Z0+q.fz*CS,mx=(X0+X1)/2,mz=(Z0+Z1)/2;const o={ux:q.ux,uz:q.uz,x:q.ux>0?X0:q.ux<0?X1:mx,z:q.uz>0?Z0:q.uz<0?Z1:mz,r:[X0,X1,Z0,Z1]};
  Q.mark(core,X0-(q.ux>0||both&&q.ux<0?app:0),X1+(q.ux<0||both&&q.ux>0?app:0),Z0-(q.uz>0||both&&q.uz<0?app:0),Z1+(q.uz<0||both&&q.uz>0?app:0),3);mk();return o};
 const n=d.fl,H=d.H;if(n>1){
  // 에스컬레이터(현재의 큰 상가·로비, 두 줄)
  const mall=v<1&&E==='now'&&A>420&&(Q.kinds[1]==='mall'||/lobby|bank/.test(Q.kinds[0]));if(mall){const run=H/.577,o=put(3.1,run+2.0,1.5,true,Math.min(16,Math.sqrt(A)*.35));if(o)Q.es=Object.assign(o,{run,top:Q.kinds[1]==='mall'?Math.min(n-1,4):1})}
  const S=v===4?[]:v===3?[[.85,2.05,.9],[.8,1.75,.8]]:A>420?[[1.55,2.9,1.5],[1.2,2.5,1.2],[.95,2.2,1]]:A>110?[[1.2,2.5,1.2],[.95,2.2,1],[.85,2.05,.9]]:[[.95,2.2,1],[.85,2.05,.9],[.8,1.85,.85]];
  for(const[w,run0,ld]of S){const run=run0*(H/3.3),o=put(w*2+.12,run+ld,A>110?1.3:1,false,Math.sqrt(A)*.75);if(o){Q.st=Object.assign(o,{w,run,ld});break}}
  if(Q.st){const NL=v>1?0:E==='now'?(n>=12?2:n>=4&&A>95?1:0):E==='1970'?(n>=6&&A>200?1:0):0;for(let k=0;k<NL;k++){const o=put(2.1,2.1,1.4,false,9);if(o)Q.li.push(o)}}
  if(!Q.st&&!Q.es){Q.n=1;Q.locked=d.fl}}
 // 놓은 뒤에도 문·계단·탈것 앞이 모두 이어지는지
 if(v<4&&Q.n>1){const bl=new Uint8Array(W*D),bx=(r,p)=>{for(let j=0;j<D;j++)for(let i=0;i<W;i++){const x=cx(i),z=cz(j);if(x>r[0]-p&&x<r[1]+p&&z>r[2]-p&&z<r[3]+p)bl[j*W+i]=1}};const T=[];for(const o of[Q.st,Q.es,...Q.li])if(o){bx(o.r,.32);T.push(L.P(o,-.75,0))}if(Q.es)T.push(L.P(Q.es,Q.es.run+2.7,0));const f=flood(bl);for(const e of Q.exits)T.push([e.x-e.nx*1,e.z-e.nz*1]);if(T.some(t=>!near1(f,t[0],t[1],.8)))Q.cutoff=1}
 Q.core=core;return Q}
IB31.plan=plan;
// 계단·엘리베이터·에스컬레이터를 LV31 구역으로
function space(Q){const S=new L.Space({ox:OX,oz:OZ}),H=Q.H,n=Q.n,ok=(x,z)=>pip(x,z,Q.P);Q.S=S;Q.F=[];for(let k=0;k<n;k++)Q.F.push(S.floor(k*H,ok,{k}));Q.sol=[];
 S.hit=(x,z,y)=>{const k=Math.floor((y+.5)/H),h=y-k*H;const G=Q.sol[k];if(!G||h>1)return false;const c=G.get(Math.floor(x)*4096+Math.floor(z));if(c)for(const q of c)if(x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])return true;return false};
 const R=(o,a0,a1,b0,b1)=>{const p=L.P(o,a0,b0),q=L.P(o,a1,b1);return[Math.min(p[0],q[0]),Math.max(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[1],q[1])]};Q.R=R;
 const s=Q.st;if(s){const W=s.w*2+.12,o=s.w/2+.06;s.fl=[];const D=s.run+s.ld;s.hole=R(s,0,D,-W/2,W/2);for(const f of Q.F)f.holes.push(s.hole);Q.holes.push({r:s.hole,from:1});
  const Ld=R(s,s.run,D,-W/2,W/2);for(let k=0;k<n-1;k++){const y=k*H,m=y+H/2;S.floor(m,(x,z)=>x>=Ld[0]&&x<=Ld[1]&&z>=Ld[2]&&z<=Ld[3]&&ok(x,z),{land:1});const p=L.P(s,0,-o),q=L.P(s,s.run,o);s.fl.push([S.ramp({x:p[0],z:p[1],ux:s.ux,uz:s.uz,run:s.run,w:s.w,y0:y,y1:m,fk:k}),S.ramp({x:q[0],z:q[1],ux:-s.ux,uz:-s.uz,run:s.run,w:s.w,y0:m,y1:y+H,fk:k})])}}
 const e=Q.es;if(e){e.L=[];const x=L.P(e,1,0);e.hole=R(e,1.6,1+e.run,-1.45,1.45);Q.holes.push({r:e.hole,from:1,to:e.top});for(let k=1;k<=e.top;k++)Q.F[k].holes.push(e.hole);for(let k=0;k<e.top;k++){const mk=(b,v)=>{const p=L.P(e,1,b);return S.ramp({x:p[0],z:p[1],ux:e.ux,uz:e.uz,run:e.run,w:1,y0:k*H,y1:(k+1)*H,kind:'esc',v,fk:k})};e.L.push([mk(-.75,.62),mk(.75,-.62)])}}
 for(const l of Q.li){const c=L.P(l,1.1,0);l.c=S.lift({x:c[0],z:c[1],ux:-l.ux,uz:-l.uz,w:1.7,d:1.7,stops:Q.F.map((f,k)=>({y:f.y,n:flN(k)}))});l.hole=R(l,.12,2.05,-1,1);Q.holes.push({r:l.hole,from:0,lift:1})}
 return S}
const flN=k=>LANG==='en'?(k+1)+'F':k+1+TC('층');IB31.flN=flN;
