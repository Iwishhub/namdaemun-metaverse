const EAT9=/^(tb|wt|dine|low|bar|cafe)$/;
// ---- 먹고 마시는 곳의 자리 짜기: 벽을 따라 앉는 자리, 창가 자리, 가운데 섬(공용 탁자·쉬는 자리·칸막이)으로 나눈다. 자료가 아니라 연출 ----
// 상 하나(tb): T 상[x,z,폭,깊이,높이,둥근지], S 자리[x,z,높이,보는 쪽,모양], B 긴 의자[x,z,폭,보는 쪽,모양]
const PI9=Math.PI,LN=(n,g)=>Array.from({length:n},(_,i)=>(i-(n-1)/2)*g);
function tbOf(v,c='c',n=3){const H=.74,s=(x,z,f,h=.45,k=c)=>[x,z,h,f,k];
 switch(v){
 case'duo':return{w:.8,d:1.8,T:[[0,0,.72,.72,H,1]],S:[s(0,-.66,0),s(0,.66,PI9)]};
 case'sq2':return{w:.8,d:1.8,T:[[0,0,.66,.66,H]],S:[s(0,-.66,0),s(0,.66,PI9)]};
 case'quad':return{w:1.25,d:1.85,T:[[0,0,1.2,.75,H]],S:[-.32,.32].flatMap(x=>[s(x,-.68,0),s(x,.68,PI9)])};
 case'rd4':return{w:2,d:2,T:[[0,0,1.05,1.05,H,1]],S:[0,1,2,3].map(i=>s(Math.sin(i*PI9/2)*.82,Math.cos(i*PI9/2)*.82,i*PI9/2+PI9))};
 case'rd3':return{w:1.7,d:1.7,T:[[0,0,.8,.8,H,1]],S:[0,1,2].map(i=>s(Math.sin(i*2.0944)*.7,Math.cos(i*2.0944)*.7,i*2.0944+PI9))};
 case'long':return{w:n*.64,d:1.9,T:[[0,0,n*.64,.78,H]],S:LN(n,.64).flatMap(x=>[s(x,-.7,0),s(x,.7,PI9)])};
 case'big':return{w:n*.72,d:2.3,T:[[0,0,n*.72,1.1,H]],S:LN(n,.72).flatMap(x=>[s(x,-.87,0),s(x,.87,PI9)]),lp:n>3?[-.8,.8]:[0]};
 case'plank':return{w:n*.58,d:1.6,T:[[0,0,n*.58,.7,H]],S:LN(n,.56).flatMap(x=>[s(x,-.6,0,.44,'b'),s(x,.6,PI9,.44,'b')]),B:[[0,-.6,n*.58,0,'plank'],[0,.6,n*.58,PI9,'plank']]};
 case'booth':return{w:1.3,d:2.3,T:[[0,0,1.1,.64,H]],S:[-.3,.3].flatMap(x=>[s(x,-.72,0,.44,'b'),s(x,.72,PI9,.44,'b')]),B:[[0,-.8,1.26,0,'booth'],[0,.8,1.26,PI9,'booth']]};
 case'wbooth':return{w:2.3,d:1.3,T:[[0,0,.64,1.1,H]],S:[-.3,.3].flatMap(z=>[s(-.72,z,PI9/2,.44,'b'),s(.72,z,-PI9/2,.44,'b')]),B:[[-.8,0,1.26,PI9/2,'booth'],[.8,0,1.26,-PI9/2,'booth']]};
 case'bq':return{w:1.36,d:1.9,T:[[0,.06,.62,.6,H]],S:[s(0,-.56,0,.44,'b'),s(0,.68,PI9)],B:[[0,-.62,1.36,0,'sofa']]};
 case'bq4':return{w:1.9,d:1.9,T:[[0,.06,1.15,.62,H]],S:[-.3,.3].flatMap(x=>[s(x,-.56,0,.44,'b'),s(x,.7,PI9)]),B:[[0,-.62,1.9,0,'sofa']]};
 case'wquad':return{w:1.85,d:1.25,T:[[0,0,.75,1.2,H]],S:[-.32,.32].flatMap(z=>[s(-.68,z,PI9/2),s(.68,z,-PI9/2)])};
 case'wbar':return{w:n*.68,d:1,T:[[0,-.27,n*.68,.42,.76]],S:LN(n,.68).map(x=>s(x,.25,PI9)),bar:1};
 case'lng':return{w:1.9,d:2.7,T:[[0,-.05,.95,.52,.42]],S:[s(-.4,-.95,0,.42,'b'),s(.4,-.95,0,.42,'b'),s(-.5,.92,PI9-.12,.42,'a'),s(.5,.92,PI9+.12,.42,'a')],B:[[0,-1,1.75,0,'sofa']]};
 case'lngs':return{w:2.7,d:2,T:[[-.35,.2,.95,.52,.42]],S:[s(-.75,-.6,0,.42,'b'),s(.05,-.6,0,.42,'b'),s(.95,.15,-PI9/2,.42,'a')],B:[[-.35,-.65,1.75,0,'sofa']]};
 case'arm2':return{w:2,d:.95,T:[[0,.05,.5,.5,.52,1]],S:[s(-.72,0,PI9/2-.5,.42,'a'),s(.72,0,-PI9/2+.5,.42,'a')]};
 case'arm4':return{w:1.9,d:2.3,T:[[0,0,1,.6,.5]],S:[-.45,.45].flatMap(x=>[s(x,-.82,0,.42,'a'),s(x,.82,PI9,.42,'a')])};
 default:return{w:1.25,d:1.85,T:[[0,0,1.2,.75,.36]],S:[-.35,.35].flatMap(x=>[s(x,-.68,0,.08,'m'),s(x,.68,PI9,.08,'m')])}}}
// 카페 분위기 여섯 가지. 건물마다 하나
const CFS=[{n:'wood',tbl:'#b98a5a',seat:'#d9bf98',sofa:'#6f7f66',wall:'#efe8dc',w2:'#a9825a',fl:'plank',fc:'#c9a678',ceil:'#efe9de',bl:['share','rounds','lounge','fours','study'],rug:'#cfd3c0'},
 {n:'indust',tbl:'#6b4a34',seat:'#34393d',sofa:'#8a5a3a',wall:'#c4b9ab',w2:'#3a3d40',wp:'brick',fl:'tile',fc:'#a8a59f',ceil:'#5b5d60',bl:['share','lounge','booths','rounds','fours'],rug:'#6a6f73'},
 {n:'white',tbl:'#f2efe9',seat:'#dfc9a6',sofa:'#b9c3c8',wall:'#f6f5f1',w2:'#d2bd9a',fl:'tile',fc:'#dfdcd5',ceil:'#fafaf7',bl:['rounds','lounge2','share','rounds','fours'],rug:'#e3dccd'},
 {n:'garden',tbl:'#d9c19a',seat:'#4f7a5a',sofa:'#7f9f7c',wall:'#eef0e4',w2:'#4c7a56',fl:'plank',fc:'#b59a78',ceil:'#e9ece0',bl:['tree','lounge','rounds','tree','share'],rug:'#b9c7a8',gr:1},
 {n:'study',tbl:'#5a3b28',seat:'#7a3b2e',sofa:'#2f4256',wall:'#d9cfbd',w2:'#2f4256',wp:'panel',fl:'plank',fc:'#7d5b40',ceil:'#4a4541',bl:['study','share','study','lounge','booths'],rug:'#7a3b2e'},
 {n:'retro',tbl:'#f0e2c8',seat:'#d9784a',sofa:'#c8553d',wall:'#f5e6cf',w2:'#2f7a78',fl:'tile',fc:'#d9c9ae',ceil:'#f3ead9',bl:['booths','rounds','lounge2','fours','share'],rug:'#2f7a78'}];
// 업종별 짜임: ch 의자, win 창가, wall 벽, bl 가운데 섬
const FPL={cafe:{ch:'c',win:['wbar3','arm2','sq2','wbar4','arm2'],wall:['bq','bq','bq','brk','bq4','bq4','brk'],dens:.5},
 dabang:{ch:'a',win:['arm2','brk','wbooth'],wall:['wbooth','wbooth','brk'],bl:['dab','lounge2','dab','aquas','dab'],dens:.55},
 galchi:{ch:'s',win:['wquad'],wall:['wquad','wquad','brk'],bl:['pair','fours','pair'],dens:.66},
 kal:{ch:'s',win:['wbar4','sq2'],wall:['wbar4','brk','wquad'],bl:['bench','fours','bench2'],dens:.66},
 mandu:{ch:'c',win:['wbar3','sq2'],wall:['bq4','bq','brk'],bl:['pair','long','fours'],dens:.64},
 naeng:{ch:'c',win:['wquad','wquad','brk'],wall:['wbooth','wbooth','brk'],bl:['long','pair','long2'],dens:.64},
 bunsik:{ch:'s',win:['wbar4','sq2','sq2'],wall:['sq2','sq2','wbar3','brk'],bl:['rounds','fours','share'],dens:.62},
 han:{ch:'c',win:['wquad','brk'],wall:['wbooth','brk','wquad'],bl:['maru','fours','maru2','round4'],dens:.6},
 guk50:{ch:'s',win:['wbar4'],wall:['wbar4','brk'],bl:['bench2','round4','bench'],dens:.66},
 canteen:{ch:'c',win:['wbar4','wbar4','brk','sq2','sq2'],wall:['bq4','bq4','bq4','brk'],bl:['hall','round4','hall','fours','hall2','lounge2'],dens:.56}};
// 섬 하나: [폭, 깊이, 물건들]. 물건 = ['tb', 모양, x, z, 각도, 사람 수] 또는 [꾸밈, x, z, 각도, 폭, 깊이, 높이]
function isle(nm,ch,r,f){const a=n=>(r(n,191)-.5)*.5,t=(v,x,z,q=0,n=3,c=ch)=>['tb',v,x,z,q,n,c],P=(x,z,q,w)=>['pbox',x,z,q,w,.36,.95],pl=(x,z)=>['plant',x,z,0,.55,.55,1.5];
 switch(nm){
 case'share':return[4.1,2.4,[t('big',.35,0,0,4),P(-1.75,0,PI9/2,2.2)]];
 case'lounge':return[3.4,3,[['rug',0,0,0,3.1,2.9,.02],t('lng',0,0),['lampf',-1.35,-1.05,0,.4,.4,1.6],pl(1.35,-1.05)]];
 case'lounge2':return[3.5,2.4,[['rug',-.1,0,0,3.1,2.2,.02],t('lngs',-.1,0),pl(1.4,-.85)]];
 case'rounds':return[4.9,4.3,[t('duo',-1.6,-1,a(1)+.5,0),t('rd3',1.3,-.95,a(2)*3),t('duo',-.9,1.15,a(3)+PI9/2),t('duo',1.75,1.2,a(4)-.4),pl(0,-.2)]];
 case'round4':return[5,2.5,[t('rd4',-1.45,0,.5+a(1)),t('rd4',1.45,0,a(2)),pl(0,-.95)]];
 case'fours':return[4.3,1.9,[t('quad',-1.45,0),t('quad',1.45,0),P(0,0,PI9/2,1.7)]];
 case'pair':return[3.2,4.4,[t('quad',-.75,-1.2),t('sq2',.95,-1.2),t('quad',.75,1.25),t('sq2',-.95,1.25),['part',0,0,0,3,.1,1.25]]];
 case'booths':return[1.5,4.7,[t('booth',0,-1.17),t('booth',0,1.17)]];
 case'study':return[3,1.75,[['rug',0,.15,0,2.8,1.4,.02],['bks',0,-.68,0,2.8,.34,1.75],t('arm2',0,.35)]];
 case'tree':return[4.6,4.4,[['tree',0,0,0,1.3,1.3,2.5],...[0,1,2].map(i=>t('duo',Math.sin(i*2.0944+.5)*1.75,Math.cos(i*2.0944+.5)*1.6,i*2.0944+.5+PI9/2))]];
 case'dab':return[3,2.4,[['rug',0,0,0,2.3,2.4,.02],t('arm4',-.25,0),P(1.25,0,PI9/2,2)]];
 case'aquas':return[2.4,3.6,[['aqua',0,-1.45,0,1.5,.5,1.4],t('arm4',0,.45)]];
 case'bench':return[2.6,1.7,[t('plank',0,0,0,4)]];
 case'bench2':return[2.6,4.3,[t('plank',0,-1.35,0,4),t('plank',0,1.35,0,4)]];
 case'long':return[3.9,1.95,[t('long',0,0,0,3),P(-1.5,0,PI9/2,1.7),P(1.5,0,PI9/2,1.7)]];
 case'long2':return[2.9,4.9,[t('long',0,-1.4,0,4),t('long',0,1.4,0,4),['part',0,0,0,2.7,.1,1.25]]];
 case'maru':return[3.4,2.3,[['mat',0,0,0,3.4,2.3,.04],t('low4',-.8,0),t('low4',.8,0),['part',0,-1.1,0,3.3,.1,1.2]]];
 case'maru2':return[2,2.3,[['mat',0,0,0,2,2.3,.04],t('low4',0,0),['part',-.95,0,PI9/2,2.2,.1,1.2]]];
 case'hall':return[3.4,4.8,[t('long',0,-1.4,0,5),t('long',0,1.4,0,5)]];
 case'hall2':return[4.9,4.5,[t('long',-.3,-1.2,0,4),t('rd4',-1.2,1.2,.4),t('rd4',1.3,1.2,.1),P(1.8,-1.2,PI9/2,1.7)]]}
 return[1.3,1.9,[t('quad',0,0)]]}
// 자리 짜기. K 도구: {Q,k,o,IT,r,sd,oe,exd,open,small,max}
function seatPlan(K,f){const{Q,o,IT,r,sd,oe,exd}=K,pl=FPL[f.k]||FPL.mandu,o0=o.slice(),{W,D,x0,z0}=Q,A=K.A||Q.A,RS=[],SO=[];
 for(const q of IT)for(const b of q.bx||[q.a])if(b)SO.push(b);
 const ax=a=>Math.abs(Math.sin(a))<.03||Math.abs(Math.cos(a))<.03,wp=(x,z,a,lx,lz)=>[x+lx*Math.cos(a)+lz*Math.sin(a),z-lx*Math.sin(a)+lz*Math.cos(a)];
 const tile=(x,z,a,R)=>{const c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),nx=ax(a)?1:Math.ceil(R[2]/.5),nz=ax(a)?1:Math.ceil(R[3]/.5),O=[];const tw=R[2]/nx,td=R[3]/nz,g=ax(a)?1:.84,hx=(tw*c+td*s)/2*g,hz=(tw*s+td*c)/2*g;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const p=wp(x,z,a,R[0]-R[2]/2+(i+.5)*tw,R[1]-R[3]/2+(j+.5)*td);O.push([p[0]-hx,p[0]+hx,p[1]-hz,p[1]+hz])}return O};
 const hit=(b,L,p)=>{for(const q of L)if(b[0]<q[1]+p&&b[1]>q[0]-p&&b[2]<q[3]+p&&b[3]>q[2]-p)return true;return false};
 // 바닥 안이고, 문·계단 앞처럼 비워 둔 곳이 아닌지
 const floor=(b,rs)=>{const nx=Math.ceil((b[1]-b[0])/.45),nz=Math.ceil((b[3]-b[2])/.45);for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const x=b[0]+.02+(b[1]-b[0]-.04)*i/nx,z=b[2]+.02+(b[3]-b[2]-.04)*j/nz;if(!pip(x,z,Q.P))return false;const v=o0[Math.floor((z-z0)/CS)*W+Math.floor((x-x0)/CS)];if(rs&&v>=2&&v!==4)return false}return true};
 const ok=(bs,p)=>bs.every(b=>!hit(b,SO,p)&&!hit(b,RS,-.02))&&bs.every(b=>floor(b,1)),okR=bs=>bs.every(b=>!hit(b,SO,-.02)&&floor(b,0));
 const put=(t,x,z,a,w,d,h,bx,x1)=>{const q=Object.assign({t,x,z,w,d,ry:a,h,bx,s:sd*3+IT.length},x1);const L=bx.length?bx:tile(x,z,a,[0,0,w,d]);q.a=[Math.min(...L.map(b=>b[0])),Math.max(...L.map(b=>b[1])),Math.min(...L.map(b=>b[2])),Math.max(...L.map(b=>b[3]))];IT.push(q);for(const b of bx){SO.push(b);Q.mark(o,b[0],b[1],b[2],b[3],4)}return q};
 const tbBx=(x,z,a,T)=>[...T.T.map(t=>tile(x,z,a,[t[0],t[1],t[2]*(t[5]?.86:1),t[3]*(t[5]?.86:1)])),...(T.B||[]).map(b=>{const v=Math.abs(Math.cos(b[3]))>.5;return tile(x,z,a,[b[0],b[1],v?b[2]:.66,v?.66:b[2]])}),...T.S.filter(s=>s[4]!=='b').map(s=>{const p=wp(x,z,a,s[0],s[1]),e=s[4]==='a'?.33:.21;return[[p[0]-e,p[0]+e,p[1]-e,p[1]+e]]})].flat();
 const aisle=(x,z,a,R)=>{for(const b of tile(x,z,a,R)){RS.push(b);Q.mark(o,b[0],b[1],b[2],b[3],3)}};
 let seatsN=0,used=0;const big=A>900,mx=K.max||(big?(COARSE?190:280)*(A>2500?1.45:1):COARSE?150:210),tb=(x,z,a,T,v)=>{seatsN+=T.S.length;used+=T.w*T.d;return put('tb',x,z,a,T.w,T.d,T.T[0][4]+.1,tbBx(x,z,a,T),{f,v,tb:T,use:r(IT.length,193)<.62})};
 // 벽을 따라
 const P=Q.P,E9=[];for(let e=0;e<P.length;e++){const a=P[e],b=P[(e+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>1.6&&(!K.edge||K.edge(a,b)))E9.push([e,a,b,l,oe(e)])}
 const wallMax=big?.34:.6;
 for(const[e,a,b,l,win]of E9){const ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,nx=-uz,nz=ux,an=Math.atan2(nx,nz),seq=win?pl.win:pl.wall;let i=Math.floor(r(e,194)*seq.length),s=.12+r(e,195)*.5,miss=0;
  while(s<l-.7&&seatsN<mx*wallMax){const nm=seq[i%seq.length];if(nm==='brk'){/* 쉼: 화분이나 낮은 책장 */const w=win||r(e*7+i,196)<.6?.6:1.1,tp=w<1?'plant':f.k==='cafe'||f.k==='dabang'?'bks':'cabinet',c=[a[0]+ux*(s+w/2)+nx*.32,a[1]+uz*(s+w/2)+nz*.32],B=tile(c[0],c[1],an,[0,0,w,tp==='plant'?.5:.34]);if(s+w<l-.1&&ok(B,.02)){put(tp,c[0],c[1],an,w,tp==='plant'?.5:.34,tp==='plant'?1.5:1.7,B);s+=w+.12}i++;if(++miss>40)break;continue}
   const n=+nm.slice(-1),T=/^wbar/.test(nm)?tbOf('wbar',pl.ch==='a'?'c':pl.ch,n):tbOf(nm,pl.ch),c=[a[0]+ux*(s+T.w/2)+nx*(T.d/2+.08),a[1]+uz*(s+T.w/2)+nz*(T.d/2+.08)];if(s+T.w>l-.08){if(T.w>1.4&&s+1.4<l){i++;if(++miss>40)break;continue}break}
   const R=[0,T.d/2+.5,T.w*.9,.95],BB=tbBx(c[0],c[1],an,T);if(ok(BB,.03)&&okR(tile(c[0],c[1],an,R))){tb(c[0],c[1],an,T,nm);aisle(c[0],c[1],an,R);s+=T.w+(big&&r(e*13+i,207)<.45?1.2+r(e*5+i,208)*3.4:0)+(/^(bq|bq4|wbooth)$/.test(nm)?.02:/wquad/.test(nm)?.55:.45);i++}else{s+=.35;if(++miss>90)break}}}
 // 가운데 섬
 const BL=f.sty?f.sty.bl:pl.bl,want=A*(pl.dens||.55),NB=Math.min(big?(COARSE?30:46):COARSE?24:36,Math.max(1,Math.ceil(A/9))),wide=big?Math.min(1.9,.7+(Math.sqrt(A*.78/NB)-3.8)*.45):A>300?.68:.56,stp=A>1800?1.5:big?1:A>250?.75:.5;
 const WE=E9.filter(e=>e[4]),seg=(x,z,a,b,l)=>{const t=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l/l));return Math.hypot(x-a[0]-(b[0]-a[0])*t,z-a[1]-(b[1]-a[1])*t)},dw=(x,z)=>WE.length?Math.min(...WE.map(e=>seg(x,z,e[1],e[2],e[3]))):6,KT=IT.filter(q=>q.t==='kitchen'),dk=(x,z)=>KT.length?Math.min(...KT.map(q=>Math.hypot(q.x-x,q.z-z))):5;
 const lk={share:(x,z)=>dk(x,z)*.5,lounge:(x,z)=>dw(x,z)-dk(x,z)*.2,lounge2:(x,z)=>dw(x,z)*.8,rounds:(x,z)=>dw(x,z)*.7,study:(x,z)=>-exd(x,z)*.5,tree:(x,z)=>Math.hypot(x-(Q.x0+Q.x1)/2,z-(Q.z0+Q.z1)/2)*.6,maru:(x,z)=>-exd(x,z)*.6,maru2:(x,z)=>-exd(x,z)*.6};
 const DK=['plant','pbox','part','bks','tree','lampf','aqua'];
 const place=(nm,i,pad)=>{const[w,d,L]=isle(nm,pl.ch,(n,b)=>r(n+i*11,b),f);let best=null,bs=1e9;const rot=r(i,197)<.5?0:1;for(const q of[rot,1-rot]){const a=q*PI9/2,hw=(q?d:w)/2,hd=(q?w:d)/2;for(let z=Q.z0+hd+.2+r(i,198)*.4;z<Q.z1-hd;z+=stp)for(let x=Q.x0+hw+.2+r(i,199)*.4;x<Q.x1-hw;x+=stp){const sc=(lk[nm]?lk[nm](x,z):dk(x,z)*.3)*(big?.12:1)+(q===rot?0:.8)+r(Math.floor(x*7+z*13)+(big?i*31:0),200)*(big?9:1.6);if(sc>=bs)continue;const b=[x-hw,x+hw,z-hd,z+hd];if(hit(b,SO,pad)||hit(b,RS,-.02)||!floor(b,1))continue;bs=sc;best=[x,z,a,b]}if(best&&q===rot)break}
  if(!best)return false;const[x,z,a,b]=best;for(const it of L){if(it[0]==='tb'){const[,v,lx,lz,q,n,c]=it,p=wp(x,z,a,lx,lz);tb(p[0],p[1],a+q,tbOf(v,c,n),v)}else{const[t,lx,lz,q,iw,idp,h]=it,p=wp(x,z,a,lx,lz);put(t,p[0],p[1],a+q,iw,idp,h,DK.includes(t)?tile(p[0],p[1],a+q,[0,0,t==='tree'?1:iw,t==='tree'?1:idp]):[],{f,lc:f.sty?f.sty.rug:f.w2})}}
  const g=.95;RS.push([b[0]-g,b[1]+g,b[2]-g,b[3]+g]);Q.mark(o,b[0]-g,b[1]+g,b[2]-g,b[3]+g,3);used+=w*d*.35;return true};
 if(!K.small){let fail=0;for(let i=0,c=0;c<NB&&fail<BL.length+1&&seatsN<mx;i++){if(place(BL[(i+Math.floor(r(0,201)*BL.length))%BL.length],i,wide)){c++;fail=0}else fail++}}
 // 남는 자리에는 둘·넷이 앉는 상을 드문드문
 {const T1=f.low&&0?['low4']:pl.ch==='a'?['arm4','duo']:['quad','duo','sq2'];let c=0;const lim=K.small?4:Math.max(2,Math.min(COARSE?10:18,Math.round((want-used)/9)));for(let i=0;i<lim*2&&c<lim&&seatsN<mx;i++){const v=T1[i%T1.length],T=tbOf(v,pl.ch==='a'&&v==='duo'?'c':pl.ch),a=(r(i,202)<.5?0:PI9/2)+(v==='duo'?(r(i,203)-.5)*.8:0);let best=null,bs=1e9;const R=Math.abs(Math.sin(a))>.7?[T.d/2,T.w/2]:[T.w/2,T.d/2];for(let z=Q.z0+1+r(i,204)*.5;z<Q.z1-.9;z+=stp)for(let x=Q.x0+1+r(i,205)*.5;x<Q.x1-.9;x+=stp){const sc=r(Math.floor(x*5+z*11)+i*17,206)*6+dw(x,z)*.3;if(sc>=bs)continue;const b=[x-R[0],x+R[0],z-R[1],z+R[1]];if(hit(b,SO,K.small?.8:1.05)||!floor(b,1))continue;bs=sc;best=[x,z]}if(best){tb(best[0],best[1],a,T,v);c++}else if(i>T1.length*2)break}}
 return seatsN}
// 그리기
function drawTb(G,q,r,rug){const f=q.f,T=q.tb,st=f.sty,cl=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString(),sf=st?st.sofa:f.k==='dabang'?f.seat:f.w2,mt=st&&/indust|white/.test(st.n)?'#3b3f44':f.k==='guk50'?'#6a5236':'#5a5f63',lt=/cafe|dabang/.test(f.k);
 for(const t of T.T){const[x,z,w,d,H,rd]=t;if(rd){G.cy(x,0,z,w*.3,w*.3,.03,mt,9);G.cy(x,0,z,.035,.035,H-.03,mt,6);G.cy(x,H-.035,z,w/2,w/2,.035,f.tbl,14)}else{G.b(x,H-.025,z,w,.05,d,f.tbl);if(T.bar){for(const s of[-1,1])G.b(x+s*(w/2-.08),H/2-.03,z,.05,H-.05,d-.06,mt)}else if(w<.9&&d<.9){G.b(x,H/2,z,.06,H-.05,.06,mt);G.b(x,.015,z,.42,.03,.42,mt)}else for(const a of[-1,1])for(const b of[-1,1])G.b(x+a*(w/2-.07),H/2-.03,z+b*(d/2-.07),.05,H-.05,.05,mt)}
  if(f.k==='dabang')G.b(x,H+.004,z,w*.72,.006,d*.72,'#f6f1e4',PI9/4*(rd?1:0));
  if(w>1.8&&!T.bar&&lt){/* 공용 탁자 가운데: 책·화분 */G.cy(x,H,z,.07,.09,.12,'#d9d2c3',8);for(let i=0;i<4;i++)G.b(x+Math.cos(i*1.6)*.06,H+.2,z+Math.sin(i*1.6)*.06,.05,.2,.05,'#4f8a4e',i,.3);for(let i=0;i<3;i++)G.b(x+.55,H+.02+i*.03,z,.24,.028,.17,pk(['#c8553d','#3d6f9c','#e2b04a'],r(i+40)),r(i+44))}
  if(!lt&&!T.bar){/* 수저통·양념 */G.b(x+(w>1?w*.1:0),H+.06,z,.1,.12,.12,'#9aa0a4');G.cy(x+(w>1?w*.1:0)+.13,H,z,.035,.035,.12,'#b8322a',7)}}
 for(const b of T.B||[]){const a=b[3],s=Math.sin(a),c=Math.cos(a),w=b[2],X=b[0],Z=b[1];if(b[4]==='plank'){G.b(X,.41,Z,w,.06,.3,f.seat,a);for(const e of[-1,1])G.b(X+e*(w/2-.15)*c,.2,Z-e*(w/2-.15)*s,.06,.4,.26,mt,a)}else{const hi=b[4]==='booth',h=hi?1.12:.84;G.b(X+s*.04,.22,Z+c*.04,w-.02,.36,.56,cl(sf,.86),a);G.b(X+s*.06,.415,Z+c*.06,w-.05,.07,.52,sf,a);G.b(X-s*.25,.2+h/2,Z-c*.25,w-.01,h-.1,.13,sf,a);if(hi)G.b(X-s*.25,h+.16,Z-c*.25,w,.05,.15,f.tbl,a)}}
 const ca=pk(['c','c2'],hs(q.s,31));T.S.forEach((s,i)=>{const[x,z,h,fa,k]=s;if(k==='c'){if(lt&&ca==='c2'||f.k==='canteen'){/* 등이 낮고 둥근 의자 */const S=Math.sin(fa),C=Math.cos(fa),c=f.k==='canteen'&&i%2?f.w3||'#e2a04a':f.seat;G.cy(x,.4,z,.2,.21,.05,c,9);G.b(x-S*.19,.66,z-C*.19,.36,.24,.04,c,fa);for(const e of[-1,1])G.b(x-S*.17+e*.14*C,.33,z-C*.17-e*.14*S,.03,.66,.03,mt,fa);for(const e of[-1,1])G.b(x+S*.14+e*.13*C,.2,z+C*.14-e*.13*S,.03,.4,.03,mt,fa)}else chair(G,x,z,fa,f.seat)}else if(k==='s')stool(G,x,z,f.seat);else if(k==='m'){G.b(x,.05,z,.46,.08,.46,i%2?f.seat:cl(f.w2,1.15),fa)}else if(k==='a'){const S=Math.sin(fa),C=Math.cos(fa);G.b(x,.24,z,.54,.34,.54,cl(sf,.9),fa);G.b(x+S*.03,.42,z+C*.03,.44,.07,.48,sf,fa);G.b(x-S*.25,.58,z-C*.25,.6,.52,.12,sf,fa);for(const e of[-1,1])G.b(x+e*.28*C,.44,z-e*.28*S,.1,.32,.5,cl(sf,.8),fa)}
  // 사람이 쓰는 상에만 잔과 그릇
  if(q.use&&r(i+60)<.7){const p=dishAt(q,s),H=p[2];if(lt){const ic=q.f.k==='cafe'&&r(i+70)<.5;G.cy(p[0],H,p[1],.065,.07,.012,'#f4f1ea',9);if(ic){G.cy(p[0],H+.012,p[1],.032,.042,.13,'#b98a5c',8);G.b(p[0]+.015,H+.17,p[1],.008,.1,.008,'#2f6f5a',0,.2)}else{G.cy(p[0],H+.01,p[1],.034,.044,.075,f.k==='cafe'?'#ffffff':'#f0e6d0',8);G.cy(p[0],H+.082,p[1],.036,.036,.006,'#4f301c',8)}}else{G.cy(p[0],H,p[1],.07,.115,.07,f.k==='naeng'?'#d9dde0':f.k==='galchi'||f.k==='han'?f.pot:'#f4f1ea',9);G.cy(p[0],H+.06,p[1],.1,.1,.012,f.dish,9)}}});
 if(q.use&&!lt&&!T.bar){const t=T.T[0];if(f.k==='galchi'||f.k==='han'){G.cy(t[0]-.15,t[4],t[1],.15,.19,.09,f.pot,9);G.cy(t[0]-.15,t[4]+.075,t[1],.16,.16,.02,f.dish,9)}else if(f.k==='mandu'){G.cy(t[0]-.12,t[4],t[1],.16,.16,.08,'#c69a62',10);for(let i=0;i<5;i++)G.cy(t[0]-.12+Math.cos(i*1.26)*.09,t[4]+.08,t[1]+Math.sin(i*1.26)*.09,.045,.02,.05,'#f7f1e2',6)}else for(let i=0;i<2;i++)G.cy(t[0]-.1-i*.13,t[4],t[1],.045,.055,.025,'#f4f1ea',7)}}
// 자리 앞 상 위의 점(자기 좌표)과 높이
function dishAt(q,s){const T=q.tb;let b=null,bd=1e9;for(const t of T.T){const e=.15,hw=Math.max(.02,t[2]/2-e),hd=Math.max(.02,t[3]/2-e),x=Math.max(t[0]-hw,Math.min(t[0]+hw,s[0]+(t[2]>1?.06:0))),z=Math.max(t[1]-hd,Math.min(t[1]+hd,s[1])),d=Math.hypot(x-s[0],z-s[1]);if(d<bd){bd=d;b=[x,z,t[4]]}}return b}
