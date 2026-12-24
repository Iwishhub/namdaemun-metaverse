// ========== GW24: 숭례문 양옆 비탈 (1950·1970년대)과 1970년대 분수 녹지 ==========
// 좌우 성벽은 1907년에 헐렸고(서울시 2006-11-02 "숭례문 좌ㆍ우측 성벽 되살린다": 그 뒤 '삼각형 경사의 좌우 성벽'만 남음),
// 2013년에 동쪽 53m·서쪽 16m가 복구됐다. 그 사이의 모습을 사진에서 본 대로만 만든다:
//  1963년 준공식 사진(국가기록원) 왼쪽 석축 옆 비탈, 1970년 단청 사진(서울시사편찬위원회) 석축 옆으로 휘어 내려오는 돌벽과 풀 비탈,
//  1978년 주변 전경(국가기록원) 문 양옆의 비탈과 잔디 섬의 둥근 관목.
// 비탈의 길이·높이·관목 자리와 개수는 사진을 보고 어림한 연출이다. 1950년대는 1960년 수리 전 사진에서 나무에 가려 또렷하지 않아 같은 모양으로 추정했다.
// 섬 안(철책 안)은 원래 걸어 들어갈 수 없는 곳이라 비탈의 부딪힘은 따로 두지 않는다. 1970년대에는 문 앞쪽에 둥근 분수 녹지도 둔다(아래). 끄기: #wing=old 또는 localStorage ndm-gw24="off".
const GW24={on:(()=>{try{return !/[#&]wing=old/.test(location.hash)&&localStorage.getItem('ndm-gw24')!=='off'}catch(e){return true}})(),n:{}};window.GW24=GW24;
if(GW24.on)try{(()=>{
 const G=new THREE.Group();G.position.set(GC[0],0,GC[1]);G.rotation.y=GPHI;G.scale.setScalar(GS);G.visible=false;scene.add(G);GW24.G=G;
 // 문 좌표(문 묶음과 같은 자리·방향·크기): x는 문을 지나는 쪽(앞이 −), z는 문의 긴 쪽, 석축은 x ±6, z ±14, 높이 7.5
 const X0=5.5,CP=.55,Z0=13.2,LEN=9.6,H0=6.4,H1=.45,N=9;
 const hz=t=>H1+(H0-H1)*Math.pow(1-t,1.7);
 const SP=[],SU=[],GP=[],GCol=[];
 const quad=(P,U,a,b,c,d,ua,ub,uc,ud,flip)=>{const V=flip?[a,c,b,a,d,c]:[a,b,c,a,c,d],W=flip?[ua,uc,ub,ua,ud,uc]:[ua,ub,uc,ua,uc,ud];for(const v of V)P.push(v[0],v[1],v[2]);if(U)for(const w of W)U.push(w[0],w[1])};
 for(const s of[1,-1]){const f=s<0; // 반대쪽은 z를 뒤집고 면 방향도 뒤집는다
  for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N,z0=s*(Z0+LEN*t0),z1=s*(Z0+LEN*t1),h0=hz(t0),h1=hz(t1),u0=Z0+LEN*t0,u1=Z0+LEN*t1;
   // 앞·뒤 돌벽(세모꼴)
   quad(SP,SU,[-X0,0,z0],[-X0,0,z1],[-X0,h1,z1],[-X0,h0,z0],[u0,0],[u1,0],[u1,h1],[u0,h0],f);
   quad(SP,SU,[X0,0,z1],[X0,0,z0],[X0,h0,z0],[X0,h1,z1],[u1,0],[u0,0],[u0,h0],[u1,h1],f);
   // 위: 양 가장자리 돌 띠, 가운데 풀 비탈
   quad(SP,SU,[-X0,h0,z0],[-X0,h1,z1],[-X0+CP,h1,z1],[-X0+CP,h0,z0],[u0,0],[u1,0],[u1,CP],[u0,CP],f);
   quad(SP,SU,[X0-CP,h0,z0],[X0-CP,h1,z1],[X0,h1,z1],[X0,h0,z0],[u0,0],[u1,0],[u1,CP],[u0,CP],f);
   for(let j=0;j<4;j++){const xa=-X0+CP+(2*X0-2*CP)*j/4,xb=-X0+CP+(2*X0-2*CP)*(j+1)/4,n0=GP.length/3;
    quad(GP,null,[xa,h0,z0],[xa,h1,z1],[xb,h1,z1],[xb,h0,z0],0,0,0,0,f);
    for(let k=n0;k<GP.length/3;k++){const x=GP[k*3],z=GP[k*3+2],c=.8+.09*Math.sin(x*1.9+z*.7)+.07*Math.sin(z*1.3-x*.6+s)+.05*Math.sin(x*4.3+z*3.1);GCol.push(.36*c,.46*c,.2*c)}}}
  // 끝의 낮은 돌벽
  {const z=s*(Z0+LEN);quad(SP,SU,[-X0,0,z],[X0,0,z],[X0,H1,z],[-X0,H1,z],[0,0],[2*X0,0],[2*X0,H1],[0,H1],f)}}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(SP,3));sg.setAttribute('uv',new THREE.Float32BufferAttribute(SU,2));sg.computeVertexNormals();
 const sm=new THREE.Mesh(sg,baseM.material);sm.castShadow=sm.receiveShadow=true;G.add(sm);
 const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(GP,3));gg.setAttribute('color',new THREE.Float32BufferAttribute(GCol,3));gg.computeVertexNormals();
 const gm=new THREE.Mesh(gg,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}));gm.receiveShadow=true;G.add(gm);
 GW24.n.tris=(SP.length+GP.length)/9|0;
 // ---- 1970년대: 잔디 섬의 둥근 관목(1978년 전경). 세계 좌표, 섬 안쪽·문과 비탈 밖에만 ----
 const S=new THREE.Group();S.visible=false;scene.add(S);GW24.S=S;
 {let sd=1978;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
  const isl=islPoly(2.6),bb=isl.reduce((b,p)=>[Math.min(b[0],p[0]),Math.max(b[1],p[0]),Math.min(b[2],p[1]),Math.max(b[3],p[1])],[1e9,-1e9,1e9,-1e9]);
  const c=Math.cos(GPHI),sn=Math.sin(GPHI),L=[];
  for(let k=0;k<400&&L.length<18;k++){const x=bb[0]+rr()*(bb[1]-bb[0]),z=bb[2]+rr()*(bb[3]-bb[2]);if(!pip(x,z,isl))continue;
   const dx=x-GC[0],dz=z-GC[1],lx=(dx*c-dz*sn)/GS,lz=(dx*sn+dz*c)/GS;if(Math.abs(lx)<8.2&&Math.abs(lz)<Z0+LEN+1.6)continue; // 문·비탈 자리
   if(Math.abs(lz)<4.5)continue; // 문 앞뒤 길목은 비움
   if(L.some(p=>Math.hypot(p[0]-x,p[1]-z)<3.2))continue;L.push([x,z,.62+rr()*.4,rr()])}
  if(L.length){const g=new THREE.SphereGeometry(1,9,6);g.translate(0,.55,0);const m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:'#ffffff'}),L.length),o=new THREE.Object3D(),tc=new THREE.Color();
   L.forEach((p,i)=>{o.position.set(p[0],.16,p[1]);o.scale.set(p[2]*1.25,p[2]*.95,p[2]*1.25);o.rotation.y=p[3]*6.28;o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,tc.setHSL(.29+p[3]*.04,.38,.2+p[3]*.05))});
   m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)}
  GW24.n.shrub=L.length}
 // ---- 1970년대: 문 앞쪽 길 건너의 둥근 분수 녹지(1978년 전경 사진: 둥근 못, 가운데 물줄기, 못을 두른 겹겹의 둥근 띠, 잔디와 둥근 관목) ----
 // 사용자 선택(2026-12-24): 분수 녹지만 먼저 만들고 문 앞 광장은 지금처럼 걸어 다닌다. 자리는 문 앞쪽 약 68m의 빈 곳(시작 지점·행인 자리·찻길을 피함),
 // 크기는 광장에 맞춰 줄였다. 분수의 이름·만든 해·정확한 방향은 확인하지 못했다. 못과 생울타리 띠(반지름 7.7m) 안은 걸어 들어갈 수 없다.
 const FT=[-188,2],FR=12.5,FB=7.7,F=new THREE.Group();F.position.set(FT[0],0,FT[1]);F.visible=false;scene.add(F);GW24.F=F;GW24.ft={x:FT[0],z:FT[1],r:FB};let JET=null;
 {const L=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),stone=L('#c9c5bb'),hedge=L('#2f5a30'),add=(g,m,y,sh)=>{const o=new THREE.Mesh(g,m);o.position.y=y||0;o.receiveShadow=true;o.castShadow=!!sh;F.add(o);return o};
  const ring=(r0,r1,h,m,y,sh)=>{const p=new THREE.Shape();p.absarc(0,0,r1,0,Math.PI*2,false);const q=new THREE.Path();q.absarc(0,0,r0,0,Math.PI*2,true);p.holes.push(q);const g=new THREE.ExtrudeGeometry(p,{depth:h,bevelEnabled:false,curveSegments:22});g.rotateX(-Math.PI/2);return add(g,m,y,sh)};
  {const g=new THREE.CircleGeometry(FR-.2,48);g.rotateX(-Math.PI/2);add(g,L('#5f7a3c'),.06)}
  ring(FR-.4,FR,.2,stone,0);                       // 잔디 둘레 경계석
  ring(6.7,7.6,.5,hedge,.06,true);ring(5.3,6.1,.62,hedge,.06,true); // 못을 두른 생울타리 두 겹
  {const g=new THREE.RingGeometry(4.4,5.3,40);g.rotateX(-Math.PI/2);add(g,L('#b9b2a2'),.08);const g2=new THREE.RingGeometry(6.1,6.7,40);g2.rotateX(-Math.PI/2);add(g2,L('#b9b2a2'),.08)}
  ring(3.9,4.4,.62,stone,0,true);                  // 못 둘레 돌
  {const g=new THREE.CircleGeometry(3.9,40);g.rotateX(-Math.PI/2);add(g,L('#5e9db3',{emissive:'#1d3a46',emissiveIntensity:.5}),.44)}
  add(new THREE.CylinderGeometry(.85,1.05,.8,16),stone,.4,true);add(new THREE.CylinderGeometry(1.45,.55,.32,16),stone,.96,true);
  const JW=L('#f4fbff',{transparent:true,opacity:.78,emissive:'#a8c4d4',emissiveIntensity:.45,depthWrite:false});JET=new THREE.Group();JET.position.y=1.1;F.add(JET);
  {const m=new THREE.Mesh(new THREE.ConeGeometry(.6,3.4,12,1,true),JW);m.position.y=1.7;JET.add(m);const c=new THREE.Mesh(new THREE.ConeGeometry(.34,4.1,8),JW);c.position.y=2.05;JET.add(c);
   const g=new THREE.ConeGeometry(.16,1.5,6);g.translate(0,.75,0);const im=new THREE.InstancedMesh(g,JW,10),o=new THREE.Object3D();for(let k=0;k<10;k++){const t=k/10*6.283;o.position.set(Math.cos(t)*2.9,-.55,Math.sin(t)*2.9);o.rotation.set(0,0,0);o.rotateY(-t);o.rotateZ(.42);o.updateMatrix();im.setMatrixAt(k,o.matrix)}im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;JET.add(im)}
  {let sd=78;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646},g=new THREE.SphereGeometry(1,9,6);g.translate(0,.55,0);const n=9,im=new THREE.InstancedMesh(g,L('#ffffff'),n),o=new THREE.Object3D(),tc=new THREE.Color();
   for(let k=0;k<n;k++){const t=(k+rr()*.6)/n*6.283,r=9.1+rr()*2,s=.6+rr()*.35;o.position.set(Math.cos(t)*r,.06,Math.sin(t)*r);o.scale.set(s*1.25,s*.95,s*1.25);o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k,tc.setHSL(.29+rr()*.04,.38,.2+rr()*.05))}
   im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;F.add(im)}
  const inFt=(x,z)=>Math.hypot(x-FT[0],z-FT[1])<FB;GW24.inFt=inFt;
  {const _bl=blocked;blocked=function(x,z){if(_bl(x,z))return true;return window.__era==='1970'&&!window.__in&&inFt(x,z)}}
  setInterval(()=>{if(!F.visible||!JET)return;const t=performance.now()/1000;JET.scale.set(1+.04*Math.sin(t*3.1),1+.07*Math.sin(t*4.7),1+.04*Math.cos(t*2.6))},110)}
 // ---- 비탈 자리에 서 있던 1970년대 섬의 소나무는 치운다(줄기가 비탈 안에 든 나무와 그 잎 뭉치만) ----
 const clearPines=()=>{const g=ERA_G['1970'];if(!g)return false;const c=Math.cos(GPHI),sn=Math.sin(GPHI),M4=new THREE.Matrix4(),p=new THREE.Vector3(),T=[],I=[];
  const inW=(x,z,m)=>{const dx=x-GC[0],dz=z-GC[1],lx=(dx*c-dz*sn)/GS,lz=Math.abs((dx*sn+dz*c)/GS);return Math.abs(lx)<X0+m&&lz>Z0-.5&&lz<Z0+LEN+m};
  g.traverse(o=>{if(o.isInstancedMesh)I.push(o)});
  for(const o of I){if(o.geometry.type!=='CylinderGeometry')continue;for(let k=0;k<o.count;k++){o.getMatrixAt(k,M4);p.setFromMatrixPosition(M4);if(p.y>1&&p.y<2.6&&inW(p.x,p.z,.6))T.push([p.x,p.z])}}
  let n=0;if(T.length)for(const o of I){let ch=0;for(let k=0;k<o.count;k++){o.getMatrixAt(k,M4);p.setFromMatrixPosition(M4);if(p.y<1||p.y>6)continue;if(T.some(t=>Math.hypot(t[0]-p.x,t[1]-p.z)<1.4)){M4.makeScale(0,0,0);M4.setPosition(p.x,-5,p.z);o.setMatrixAt(k,M4);ch++}}if(ch){o.instanceMatrix.needsUpdate=true;n+=ch}}
  GW24.n.pine=T.length;GW24.n.pineParts=n;return true};
 let pinesDone=false;
 const sync=()=>{const out=!window.__in,w=out&&(era==='1950'||era==='1970'),s7=out&&era==='1970';if(G.visible!==w)G.visible=w;if(S.visible!==s7)S.visible=s7;if(F.visible!==s7)F.visible=s7;if(s7&&GW24.inFt(pos.x,pos.z)&&!(typeof drive!=='undefined'&&drive)&&!(typeof ride!=='undefined'&&ride))try{const[x,z]=openSpot(pos.x,pos.z);pos.x=x;pos.z=z}catch(e){}if(!pinesDone&&era==='1970')try{pinesDone=clearPines()}catch(e){pinesDone=true;GW24.errP=String(e&&e.message||e)}};
 sync();setInterval(sync,300);GW24.sync=sync;GW24.ok=1})()}catch(e){console.warn('GW24',e);GW24.err=String(e&&e.message||e)}
// ========== GW24 end ==========
