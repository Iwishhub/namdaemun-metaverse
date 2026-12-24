// ========== TR24: 가로수 (배경팀, 2026-12-24) ==========
// 사용자 선택(2026-12-24, "자전거 대여소 주변에 무엇을 채울까요?"): "가로수와 빠진 건물 모두".
// 자리와 나무 종류: 서울 열린데이터광장 OA-22904 「2026 서울시 가로수 위치정보」(교통팀이 게임 좌표로 바꾼 가로수-2026.json, 지도 안 442그루).
// 검토(tools/bg-all/mk_trees.py): 빈 값 0, 나무가 아닌 줄 '공분' 5개 뺌, 1m 안에 겹친 점 1개 뺌 → 436그루. 길마다 이웃 나무 간격 가운데값 3~9m로 고름.
// 게임에 맞추기: 게임 찻길 폭은 어림값이라 실제 보도의 나무가 찻길 위에 찍히기도 한다 → 가장 가까운 찻길 가장자리 밖 1m로 옮긴다(4m 넘게 옮겨야 하면 뺀다).
//   건물 안, 교차로 안, 숭례문 자리, 바닥 좌판 자리, 자전거 대여소 5곳 둘레 4.5m, 다른 나무와 2.4m 안은 뺀다. 걷는 길 한가운데면 옆으로 비킨다.
// 모양은 종류별 어림(은행나무·소나무·이팝나무·느티나무류·작은 꽃나무·단풍나무), 키와 굵기는 자료에 없어 연출. 현재 시대에만 보인다. 부딪힘 없음.
// 그리기: 80m 칸마다 한 덩어리(꼭짓점 색, 재질 1개). 가까운 칸만 자세한 모양이고 먼 칸은 나무마다 잎 덩어리 하나. 끄기 #tree=old 또는 localStorage ndm-tr24="off"
const TR24={on:!/[#&]tree=old/.test(location.hash),n:{}};window.TR24=TR24;
try{if(localStorage.getItem('ndm-tr24')==='off')TR24.on=false}catch(e){}
try{if(TR24.on)(()=>{
 const SRC='__TREES__';
 const BK=[[322.1,-211.9],[-255.5,-50.6],[272.1,16.4],[269.7,-13.6],[-202.8,-116.9]];   // 따릉이 대여소 5곳(교통팀)
 const n=TR24.n;for(const k of['in','moved','far','road','bld','box','gate','stall','bike','near','path','out','kept'])n[k]=0;
 const hasA=typeof ASPX!=='undefined'&&typeof onAspF==='function';
 const edge=(x,z)=>{let bd=1e9,B=null;if(!hasA)return null;for(const a of ASPX){if(pvFar(a,x,z,a.w+Math.min(bd,30)))continue;for(let i=0;i<a.p.length-1;i++){const p=a.p[i],q=a.p[i+1],ux=q[0]-p[0],uz=q[1]-p[1],L2=ux*ux+uz*uz||1;let t=((x-p[0])*ux+(z-p[1])*uz)/L2;t=Math.max(0,Math.min(1,t));const cx=p[0]+ux*t,cz=p[1]+uz*t,d=Math.hypot(x-cx,z-cz)-a.w;if(d<bd){bd=d;B=[d,cx,cz,a.w]}}}return B};
 const inBox=(x,z)=>{if(typeof JBOX==='undefined')return false;for(const H of JBOX)if(pip(x,z,H))return true;return false};
 const bad=(x,z)=>bldAt(x,z)?'bld':hasA&&onAspF(x,z,.55)?'road':inBox(x,z)?'box':pip(x,z,gateFoot)?'gate':(window.NOWALK&&NOWALK.hit&&NOWALK.hit(x,z,'now'))?'stall':x<BOUND[0]-6||x>BOUND[1]+6||z<BOUND[2]-6||z>BOUND[3]+6?'out':'';
 const WP=typeof walkPaths!=='undefined'?walkPaths:[];
 const pathD=(x,z)=>{let bd=9,B=null;for(const w of WP)for(let i=0;i<w.P.length-1;i++){const p=w.P[i],q=w.P[i+1];if(Math.min(p[0],q[0])-2>x||Math.max(p[0],q[0])+2<x||Math.min(p[1],q[1])-2>z||Math.max(p[1],q[1])+2<z)continue;const ux=q[0]-p[0],uz=q[1]-p[1],L2=ux*ux+uz*uz||1;let t=((x-p[0])*ux+(z-p[1])*uz)/L2;t=Math.max(0,Math.min(1,t));const cx=p[0]+ux*t,cz=p[1]+uz*t,d=Math.hypot(x-cx,z-cz);if(d<bd){bd=d;B=[d,cx,cz]}}return B};
 const T=[];
 for(const s of SRC.split(';')){const k=s[0],c=s.slice(1).split(',');let x=c[0]/10,z=c[1]/10;if(!isFinite(x+z))continue;n.in++;
  // 찻길 위거나 가장자리에 붙었으면 가장자리 밖 1m로
  const e=edge(x,z);if(e&&e[0]<.9){const mv=1-e[0];if(mv>4){n.far++;continue}let ux=x-e[1],uz=z-e[2];const l=Math.hypot(ux,uz);if(l<.05){n.far++;continue}ux/=l;uz/=l;x=e[1]+ux*(e[3]+1);z=e[2]+uz*(e[3]+1);n.moved++}
  // 건물 안이면 3m 안에서 빈 자리를 찾음
  let b=bad(x,z);if(b==='bld'){let f=null;for(let r=.6;r<=3&&!f;r+=.6)for(let a=0;a<12;a++){const px=x+Math.cos(a*.5236)*r,pz=z+Math.sin(a*.5236)*r;if(!bad(px,pz)&&!bldAt(px+Math.cos(a*.5236)*.6,pz+Math.sin(a*.5236)*.6)){f=[px,pz];break}}if(f){x=f[0];z=f[1];b='';n.moved++}}
  if(b){n[b]++;continue}
  if(BK.some(q=>Math.hypot(q[0]-x,q[1]-z)<4.5)){n.bike++;continue}
  // 걷는 길 한가운데면 옆으로 1.2m까지 비킴
  const w=pathD(x,z);if(w&&w[0]<.9){let ux=x-w[1],uz=z-w[2];const l=Math.hypot(ux,uz);if(l>.05){ux/=l;uz/=l}else{ux=1;uz=0}let ok=0;for(const sgn of[1,-1]){const px=w[1]+ux*sgn*1.2,pz=w[2]+uz*sgn*1.2;if(!bad(px,pz)){x=px;z=pz;ok=1;break}}if(ok)n.path++}
  if(T.some(q=>Math.hypot(q[0]-x,q[1]-z)<2.4)){n.near++;continue}
  T.push([x,z,k])}
 n.kept=T.length;TR24.T=T;if(!T.length)return;
 // ---- 모양 ----
 const hs=(i,j)=>{let h=Math.imul(i*73856093^j*19349663,2654435761)>>>0;return h/4294967296};
 const C=new Map(),cell=(x,z)=>{const k=Math.floor(x/80)+','+Math.floor(z/80);let c=C.get(k);if(!c){c={P:[],N:[],K:[],I:[],lo:{P:[],N:[],K:[],I:[],far:1}};C.set(k,c)}return c};
 const hex=h=>{const v=parseInt(h.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
 // 줄기: 뿌리 쪽이 퍼진 6각 기둥 3단 (bx,bz는 꼭대기가 기운 정도, 가운데에서 휘어 올라감)
 const trunk=(c,x,z,h,r0,r1,col,bx,bz)=>{const b=c.P.length/3,S=c.far?4:6;for(let r=0;r<3;r++){const t=r/2,y=r===0?0:r===1?h*.16:h,rad=r===0?r0*1.5:r===1?r0:r1,ox=bx*t*t,oz=bz*t*t,k=.7+.3*t;for(let s=0;s<S;s++){const a=s/S*6.283,nx=Math.cos(a),nz=Math.sin(a);c.P.push(x+ox+nx*rad,y,z+oz+nz*rad);c.N.push(nx,.2,nz);c.K.push(col[0]*k,col[1]*k,col[2]*k)}}
  for(let r=0;r<2;r++)for(let s=0;s<S;s++){const a=b+r*S+s,d=b+r*S+(s+1)%S;c.I.push(a,a+S,d,d,a+S,d+S)}};
 // 잎 덩어리: 8각×3단 공을 눌러 펴고 조금 울퉁불퉁하게. 아래는 어둡고 위는 밝게(꼭짓점 색).
 const blob=(c,x,y,z,rx,ry,col,sd)=>{const b=c.P.length/3,S=c.far?6:8,R=c.far?2:3;c.P.push(x,y+ry,z);c.N.push(0,1,0);c.K.push(col[0]*1.0,col[1]*1.0,col[2]*.98);
  for(let r=1;r<=R;r++){const ph=r/(R+1)*3.1416,sy=Math.cos(ph),sr=Math.sin(ph);for(let s=0;s<S;s++){const a=(s+(r%2)*.5)/S*6.283,w=1+.2*(hs(sd+r*7,s)-.5),nx=Math.cos(a)*sr,nz=Math.sin(a)*sr;c.P.push(x+nx*rx*w,y+sy*ry*(sy<0?.75:1),z+nz*rx*w);c.N.push(nx*.7,sy*.7+.55,nz*.7);const k=.56+.42*(sy+1)/2+.05*(hs(sd+r,s+40)-.5);c.K.push(col[0]*k,col[1]*k,col[2]*k*.97)}}
  c.P.push(x,y-ry*.75,z);c.N.push(0,-1,0);c.K.push(col[0]*.48,col[1]*.48,col[2]*.48);const top=b,bot=b+1+S*R;
  for(let s=0;s<S;s++){c.I.push(top,b+1+(s+1)%S,b+1+s);const l=b+1+S*(R-1);c.I.push(bot,l+s,l+(s+1)%S)}
  for(let r=0;r<R-1;r++)for(let s=0;s<S;s++){const a=b+1+r*S+s,e=a+S,o=(r+1)%2?0:1,d=b+1+r*S+(s+1)%S,f=d+S;if(o)c.I.push(a,d,e,d,f,e);else c.I.push(a,d,f,a,f,e)}};
 // 나무 밑 흙 자리(보도 위일 때만)
 const pit=(c,x,z,ry)=>{const b=c.P.length/3,h=.6,cs=Math.cos(ry),sn=Math.sin(ry);for(const[a,d]of[[-h,-h],[h,-h],[h,h],[-h,h]]){c.P.push(x+a*cs-d*sn,.05,z+a*sn+d*cs);c.N.push(0,1,0);c.K.push(.34,.29,.24)}c.I.push(b,b+2,b+1,b,b+3,b+2)};
 const BARK=hex('#6a5646'),PBARK=hex('#8a5a48'),SP={g:hex('#5f8f3e'),p:hex('#345f3b'),i:hex('#558a48'),z:hex('#487c40'),s:hex('#5c904a'),m:hex('#6e8c40')};
 T.forEach(([x,z,k],i)=>{const c=cell(x,z),v=hs(i,3),u=hs(i,5),ry=hs(i,7)*6.283,t=.9+hs(i,11)*.2,col=SP[k].map((q,j)=>q*(j===1?t:t*.97+.02)),cs=Math.cos(ry),sn=Math.sin(ry);
  // 길 쪽 방향(찻길 가장자리와 나란히 흙 자리를 놓음)
  let py=ry;if(hasA){const e=edge(x,z);if(e)py=Math.atan2(z-e[2],x-e[1])}
  if(hasA&&onSw(x,z))pit(c,x,z,py);
  if(k==='g'){const H=8.5+v*3;trunk(c,x,z,H*.42,.21,.12,BARK,cs*.15,sn*.15);blob(c,x+cs*.5,H*.44,z+sn*.5,1.7+u*.3,H*.13,col,i);blob(c,x-cs*.6,H*.5,z-sn*.5,1.6+u*.3,H*.14,col,i+300);blob(c,x+sn*.4,H*.63,z-cs*.4,1.55+u*.3,H*.15,col,i+900);blob(c,x-sn*.2,H*.82,z+cs*.2,1.15+u*.2,H*.17,col,i+1800)}
  else if(k==='p'){const H=4.6+v*1.4,bx=cs*(.6+u*.5),bz=sn*(.6+u*.5);trunk(c,x,z,H,.25,.13,PBARK,bx,bz);blob(c,x+bx,H+.3,z+bz,2.2+u*.3,.75,col,i);blob(c,x+bx-cs*1.5,H-.5,z+bz+sn*1.0,1.7,.62,col,i+900);blob(c,x+bx+sn*1.4,H-.35,z+bz-cs*1.1,1.6,.6,col,i+1800);blob(c,x+bx+cs*1.1,H+1.05,z+bz+sn*.4,1.3,.6,col,i+2700);blob(c,x+bx*.5-sn*1.2,H-1.1,z+bz*.5+cs*1.2,1.1,.5,col,i+3600)}
  else if(k==='z'){const H=9.5+v*3;trunk(c,x,z,H*.36,.3,.2,BARK,0,0);blob(c,x+cs*1.6,H*.55,z+sn*1.6,2.4+u*.4,H*.15,col,i);blob(c,x-cs*1.5,H*.6,z-sn*1.4,2.3+u*.4,H*.15,col,i+900);blob(c,x+sn*1.4,H*.66,z-cs*1.4,2.1,H*.15,col,i+1800);blob(c,x-sn*.6,H*.8,z+cs*.7,2.2,H*.17,col,i+2700)}
  else if(k==='i'){const H=5.8+v*1.5;trunk(c,x,z,H*.4,.16,.1,BARK,0,0);blob(c,x-cs*.7,H*.56,z-sn*.6,1.5+u*.3,H*.18,col,i);blob(c,x+cs*.7,H*.6,z+sn*.6,1.45+u*.2,H*.18,col,i+900);blob(c,x+sn*.5,H*.72,z-cs*.5,1.3,H*.17,col,i+1800);blob(c,x,H*.86,z,1.05,H*.15,col,i+2700)}
  else if(k==='m'){const H=5+v;trunk(c,x,z,H*.38,.13,.09,BARK,0,0);blob(c,x+cs*.5,H*.58,z+sn*.5,1.4+u*.2,H*.2,col,i);blob(c,x-cs*.6,H*.66,z-sn*.5,1.25,H*.19,col,i+900);blob(c,x,H*.82,z,1.0,H*.17,col,i+1800)}
  else{const H=3.4+v;trunk(c,x,z,H*.4,.1,.07,BARK,0,0);blob(c,x+cs*.4,H*.6,z+sn*.4,1.05+u*.2,H*.2,col,i);blob(c,x-cs*.45,H*.68,z-sn*.4,.95,H*.2,col,i+900);blob(c,x,H*.84,z,.75,H*.17,col,i+1800)}
  // 먼 곳용: 줄기와 잎 덩어리 하나(같은 키·너비)
  const f=c.lo;
  if(k==='g'){const H=8.5+v*3;trunk(f,x,z,H*.42,.21,.12,BARK,0,0);blob(f,x,H*.66,z,2.1+u*.3,H*.33,col,i)}
  else if(k==='p'){const H=4.6+v*1.4,bx=cs*(.6+u*.5),bz=sn*(.6+u*.5);trunk(f,x,z,H,.25,.13,PBARK,bx,bz);blob(f,x+bx,H+.25,z+bz,3.0+u*.3,1.1,col,i)}
  else if(k==='z'){const H=9.5+v*3;trunk(f,x,z,H*.36,.3,.2,BARK,0,0);blob(f,x,H*.68,z,3.6+u*.4,H*.28,col,i)}
  else if(k==='i'){const H=5.8+v*1.5;trunk(f,x,z,H*.4,.16,.1,BARK,0,0);blob(f,x,H*.7,z,2.1+u*.3,H*.3,col,i)}
  else if(k==='m'){const H=5+v;trunk(f,x,z,H*.38,.13,.09,BARK,0,0);blob(f,x,H*.7,z,1.8+u*.2,H*.3,col,i)}
  else{const H=3.4+v;trunk(f,x,z,H*.4,.1,.07,BARK,0,0);blob(f,x,H*.7,z,1.4+u*.2,H*.3,col,i)}});
 const mat=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),G=new THREE.Group();G.name='TR24';let tris=0;
 // 잎 무늬: 세계 좌표로 밝은 잎 무리와 그늘진 틈을 재질 안에서 칠한다(그리기 호출·삼각형 그대로)
 mat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTw=(modelMatrix*vec4(transformed,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;\nfloat trH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float trN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(trH(i),trH(i+vec2(1.,0.)),f.x),mix(trH(i+vec2(0.,1.)),trH(i+vec2(1.,1.)),f.x),f.y);}')
   .replace('#include <map_fragment>','#include <map_fragment>\n{float a=trN(vTw.xz*1.25+vTw.y*1.6)+.5*trN(vTw.xz*3.1+vTw.y*3.7)+.25*trN(vTw.xz*7.3-vTw.y*6.1);diffuseColor.rgb*=mix(vec3(.66,.76,.78),vec3(1.16,1.13,.9),smoothstep(.55,1.2,a));}')};
 mat.customProgramCacheKey=()=>'tr24leaf';
 const mk=(c,sh)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(c.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(c.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c.K,3));g.setIndex(c.I);g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.castShadow=sh;m.receiveShadow=false;m.matrixAutoUpdate=false;G.add(m);return m};
 const L=[];let trisF=0;for(const c of C.values()){const hi=mk(c,true),lo=mk(c.lo,false),bs=hi.geometry.boundingSphere;hi.visible=false;L.push({hi,lo,x:bs.center.x,z:bs.center.z,r:bs.radius});tris+=c.I.length/3;trisF+=c.lo.I.length/3}
 scene.add(G);TR24.G=G;n.chunks=C.size;n.tris=tris;n.trisFar=trisF;
 // 가까운 칸(가장자리까지 60m 안)만 자세한 모양, 나머지는 간단한 모양. 드나들 때 깜빡이지 않게 15m 여유.
 const sync=()=>{try{const v=era==='now'&&!window.__in;if(G.visible!==v)G.visible=v;if(!v)return;for(const q of L){const d=Math.hypot(pos.x-q.x,pos.z-q.z)-q.r,h=q.hi.visible?d<75:d<60;if(q.hi.visible!==h){q.hi.visible=h;q.lo.visible=!h}}}catch(e){}};sync();setInterval(sync,300);
 TR24.ok=1})()}catch(e){console.warn('TR24',e);TR24.err=String(e&&e.message||e)}
// ========== TR24 end ==========
