// ========== HR14: 숭례문 광장 대표 장면 (1회차) ==========
// 2013년 10월 정면 사진(Wikimedia Commons, "Sungnyemun Gate, front, 2013", CC BY-SA 3.0)에서 확인한 것만 넣는다:
//  옛 돌과 새 돌이 섞인 육축, 대부분 새 돌인 복원 성곽과 위쪽 여장, 계단처럼 내려오는 성곽 끝과 그 위 잔디,
//  육축 위 여장, 넓은 돌(박석) 바닥, 잔디 가장자리의 낮은 생울타리와 풀 화단, 잔디 위 바닥 조명 기구.
// 놓은 자리와 개수는 연출이다(사람이 다니는 길을 피해 성벽 발치에 둠). 끄기: #hero=old 또는 localStorage ndm-hr14="off".
// 2회차(R2): 게임에 실린 실제 사진 img/gate.jpg(Wikimedia Commons)에서 확인한 것 — 문 앞으로 이어지는 밝은 흙길, 길 옆 낮은 관목 띠와 키 큰 풀 무리,
//  보도와 잔디 사이의 낮은 검은 울타리와 그 안쪽 화단·조경석, 잔디 가장자리 소나무. 자리와 길이는 사진 한 장으로 어림한 연출이다.
//  옛 돌은 낱개로 흩지 않고 무리로, 박석과 새 돌은 한 단 어둡게. 2회차만 끄기: #hero=r1 또는 localStorage ndm-hr15="off".
// 3회차(R3): 돌 표면. 그늘진 면이 검푸르게 죽지 않게 하늘빛을 조금 받게 하고, 넓은 붓 자국(따뜻한 곳·찬 곳)과 땅에 닿는 곳의 때,
//  여장 아래 물 자국을 재질 안에서 칠한다. 관목·풀·소나무 잎에도 붓 자국. 그리기 호출은 늘지 않는다. 3회차만 끄기: #hero=r2 또는 localStorage ndm-hr16="off".
const HR14={on:(()=>{try{return !/[#&]hero=old/.test(location.hash)&&localStorage.getItem('ndm-hr14')!=='off'}catch(e){return true}})(),n:{}};window.HR14=HR14;
if(HR14.on)try{(()=>{
 const R2=(()=>{try{return !/[#&]hero=r1/.test(location.hash)&&localStorage.getItem('ndm-hr15')!=='off'}catch(e){return true}})();HR14.r2=R2;
 const R3=R2&&(()=>{try{return !/[#&]hero=r2/.test(location.hash)&&localStorage.getItem('ndm-hr16')!=='off'}catch(e){return true}})();HR14.r3=R3;
 // 3회차 공통: 세계 좌표를 조각 셰이더로 넘겨 재질 안에서 붓 자국을 칠한다
 const WV='varying vec3 vHw;',WVS='#include <begin_vertex>\n{vec4 hw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nhw=instanceMatrix*hw;\n#endif\nvHw=(modelMatrix*hw).xyz;}',
  NZ='float hsH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hsN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsH(i),hsH(i+vec2(1.,0.)),f.x),mix(hsH(i+vec2(0.,1.)),hsH(i+vec2(1.,1.)),f.x),f.y);}';
 const paint=(mt,key,frag)=>{if(!R3)return mt;const prev=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+WV).replace('#include <begin_vertex>',WVS);
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+WV+'\n'+NZ).replace('#include <map_fragment>','#include <map_fragment>\n{'+frag+'}')};mt.customProgramCacheKey=()=>key;mt.needsUpdate=true;return mt};
 const stoneF=top=>'vec2 q=vec2(vHw.x+vHw.z*.6,vHw.y*1.4+vHw.z*.3);float w=hsN(q*.16)+.5*hsN(q*.41+3.7);vec3 k=mix(vec3(.90,.92,.96),vec3(1.05,1.03,.96),smoothstep(.45,1.05,w));float gr=1.-smoothstep(.15,1.25,vHw.y+(hsN(vHw.xz*1.1)-.5)*.7);k=mix(k,k*vec3(.70,.74,.64),gr*.6);float st=smoothstep(.6,.9,hsN(vec2((vHw.x+vHw.z)*1.7,2.)))*smoothstep('+(top-1.9).toFixed(2)+','+top.toFixed(2)+',vHw.y)*(1.-step('+(top+.03).toFixed(2)+',vHw.y));k*=1.-.15*st;diffuseColor.rgb*=k;',
  leafF='float a=hsN(vHw.xz*1.5+vHw.y*1.9)+.5*hsN(vHw.xz*3.7+vHw.y*4.1);diffuseColor.rgb*=mix(vec3(.74,.83,.82),vec3(1.17,1.12,.86),smoothstep(.55,.92,a));',leaf=m=>paint(m,'hr16leaf',leafF);
 let sd=1398;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const tx=(c,rx,ry)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=maxAniso;return t};
 const rgb=a=>`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`;
 // ---- 돌 쌓기 그림: 줄마다 너비가 다른 돌, 위는 밝고 아래는 어두운 붓 자국, 옛 돌은 무리 지어 ----
 const stone=(W,H,rows,pOld,cl,newV,pt)=>{const c=cv(W,H),g=c.getContext('2d');g.fillStyle='#6e675b';g.fillRect(0,0,W,H);const bh=H/rows,seeds=[];
  for(let i=0;i<cl;i++)seeds.push([rr()*W,rr()*H,(.14+rr()*.2)*W]);
  const fld=(x,y)=>{let v=0;for(const s of seeds){let dx=Math.abs(x-s[0]);dx=Math.min(dx,W-dx);let dy=Math.abs(y-s[1]);dy=Math.min(dy,H-dy);v=Math.max(v,1-Math.hypot(dx,dy)/s[2])}return v};
  let f2=null;if(pt&&pOld<1){const wv=[];while(wv.length<7){const kx=rr()*4|0,ky=(rr()*5|0)-2;if(kx||ky)wv.push([kx,ky,rr()*6.283,1/Math.hypot(kx,ky)])}const f=(x,y)=>{let v=0;for(const w of wv)v+=w[3]*Math.cos(6.283*(w[0]*x/W+w[1]*y/H)+w[2]);return v},sm=[];for(let i=0;i<900;i++)sm.push(f(rr()*W,rr()*H));sm.sort((a,b)=>a-b);const th=sm[Math.min(899,(1-pOld)*900|0)],sp=sm[899]-sm[0];f2=(x,y)=>(f(x,y)-th)/sp}
  for(let r=0;r<rows;r++){const ws=[];let sum=0;while(sum<W){const w=bh*(.95+rr()*1.5);ws.push(w);sum+=w}const k=W/sum;let x=-rr()*ws[0]*k;
   for(const w0 of ws){const bw=w0*k,y0=r*bh,cx=((x+bw/2)%W+W)%W,old=f2?f2(cx,y0+bh/2)+(rr()-.5)*.13>0:rr()<pOld*(.3+1.7*fld(cx,y0+bh/2));let col;
    if(old){const q=rr();col=pt?(q<.55?[166+rr()*12,155+rr()*11,134+rr()*11]:q<.9?[150+rr()*12,141+rr()*11,123+rr()*11]:[134+rr()*10,127+rr()*10,112+rr()*10]):q<.5?[160+rr()*14,146+rr()*12,118+rr()*12]:q<.85?[138+rr()*14,126+rr()*12,104+rr()*12]:[116+rr()*12,108+rr()*10,94+rr()*10]}
    else{const v=newV+rr()*16;col=[v,v-1-rr()*2,v-4-rr()*5]}
    for(const ox of[0,W]){const X=x+ox+2.5,Y=y0+2.5,w=bw-5,h=bh-5;if(X>W||X+w<0)continue;g.fillStyle=rgb(col);g.fillRect(X,Y,w,h);
     const gr=g.createLinearGradient(0,Y,0,Y+h);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(.35,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(40,30,20,.16)');g.fillStyle=gr;g.fillRect(X,Y,w,h);
     // 넓은 붓 자국 두세 번
     const n=2+(rr()*2|0);for(let i=0;i<n;i++){g.fillStyle=rr()<.5?`rgba(255,250,240,${.05+rr()*.07})`:`rgba(60,48,34,${.04+rr()*(old?.1:.05)})`;const sw=w*(.3+rr()*.5),sh2=h*(.18+rr()*.3);g.fillRect(X+rr()*(w-sw),Y+rr()*(h-sh2),sw,sh2)}
     g.fillStyle='rgba(255,255,255,.30)';g.fillRect(X,Y,w,2);g.fillStyle='rgba(30,24,16,.22)';g.fillRect(X,Y+h-2,w,2);g.fillRect(X+w-2,Y,2,h)}
    x+=bw}}
  return c};
 const baseTex=tx(stone(1024,1024,8,R2?.5:.6,7,R2?174:180,R2),1/5,1/5),wallTex=tx(stone(2048,1024,9,R2?.1:.12,9,R2?176:180,R2),1/12,1/6),TINT=R3?'#cfd2d1':R2?'#dcdfde':'#e6eaea';
 const baseMat=new THREE.MeshStandardMaterial({color:TINT,map:baseTex,roughness:.95,metalness:0,emissive:'#ffb866',emissiveMap:baseTex,emissiveIntensity:0});
 const wallMat=new THREE.MeshStandardMaterial({color:TINT,map:wallTex,roughness:.95,metalness:0,emissive:'#ffb866',emissiveMap:wallTex,emissiveIntensity:0});
 const wallVC=new THREE.MeshStandardMaterial({color:TINT,map:wallTex,roughness:.95,metalness:0,vertexColors:true,emissive:'#ffb866',emissiveMap:wallTex,emissiveIntensity:0});
 paint(baseMat,'hr16sB',stoneF(7.9));paint(wallMat,'hr16sW',stoneF(5));paint(wallVC,'hr16sV',stoneF(5));
 baseM.material=baseMat;
 // ---- 상자 여러 개를 한 덩어리로(색과 미터 단위 무늬 좌표 포함) ----
 const merge=parts=>{const P=[],N=[],U=[],C=[];for(const[w,h,d,x,y,z,col,ry,u0]of parts){const b=new THREE.BoxGeometry(w,h,d).toNonIndexed(),p=b.attributes.position,n=b.attributes.normal,cs=Math.cos(ry||0),sn=Math.sin(ry||0),cc=col||[1,1,1];
   for(let i=0;i<p.count;i++){const px=p.getX(i),py=p.getY(i),pz=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);P.push(px*cs+pz*sn+x,py+y,-px*sn+pz*cs+z);N.push(nx*cs+nz*sn,ny,-nx*sn+nz*cs);
    let u,v;if(Math.abs(ny)>.5){u=pz;v=px}else if(Math.abs(nx)>.5){u=pz;v=py+y}else{u=px;v=py+y}U.push(u+(u0||0),v);C.push(cc[0],cc[1],cc[2])}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g};
 const sphere=(g,list)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of list){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}g.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0)/2+8)};
 const inst=(geo,mat,arr,fn,shadow)=>{const m=new THREE.InstancedMesh(geo,mat,arr.length),o=new THREE.Object3D(),tc=new THREE.Color();arr.forEach((p,k)=>{o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);tc.set('#ffffff');fn(o,p,tc);o.updateMatrix();m.setMatrixAt(k,o.matrix);m.setColorAt(k,tc)});
   m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=!!shadow;m.receiveShadow=true;sphere(geo,arr.map(p=>[p[0],p[1]]));scene.add(m);return m};
 const paveP=gateFoot.map(([x,z])=>[GC[0]+(x-GC[0])*1.9,GC[1]+(z-GC[1])*1.9]);
 const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 const wallD=(x,z)=>{let d=1e9;for(const w of walls)for(let i=0;i<w.length-1;i++)d=Math.min(d,segD(x,z,w[i],w[i+1]));return d};
 const paveD=(x,z)=>{let d=1e9;for(let i=0;i<paveP.length;i++)d=Math.min(d,segD(x,z,paveP[i],paveP[(i+1)%paveP.length]));return d};
 const inLawn=(x,z,mw,mp)=>pip(x,z,plaza)&&!pip(x,z,paveP)&&wallD(x,z)>2.2+mw&&paveD(x,z)>mp&&!bldAt(x,z);
 const LREF=[-170,-5]; // 잔디 쪽(성 밖)
 // ---- 성곽: 미터 단위 무늬, 여장(성가퀴), 계단처럼 끝나는 성곽 끝 ----
 const segs=EO.walls.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.height===5),teeth=EO.walls.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.height===.9);
 teeth.forEach(m=>{m.visible=false});EO.walls=EO.walls.filter(m=>!teeth.includes(m));
 const boxUV=(m,u0)=>{const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i));let u,v;if(ay>.5){u=p.getZ(i);v=p.getX(i)}else if(ax>.5){u=p.getZ(i);v=p.getY(i)+2.5}else{u=p.getX(i);v=p.getY(i)+2.5}uv.setXY(i,u+u0,v)}uv.needsUpdate=true};
 const PU=2.4,PG=.28,parN=[],par97=[],nowParts=[],capParts=[],e97=[];let si=0,run=0;
 walls.forEach((w,wi)=>{for(let i=0;i<w.length-1;i++){const m=segs[si++];if(!m)return;const a=w[i],b=w[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,ry=m.rotation.y;
   let nx=dz,nz=-dx;const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(nx*(LREF[0]-mx)+nz*(LREF[1]-mz)<0){nx=-nx;nz=-nz}
   m.material=wallMat;boxUV(m,run);
   // 끝이 열린 쪽(문에 붙지 않은 쪽)은 계단처럼 내려온다
   const freeA=wi===0&&i===0,freeB=wi===1&&i===w.length-2;let cutA=0,cutB=0;const nS=L>8?3:2,sl=L>8?2:1.5;
   if(freeA)cutA=nS*sl;if(freeB)cutB=nS*sl;
   if(cutA||cutB){ // 지금 시대: 짧아진 몸통과 계단. 1897년에는 성곽이 이어지므로 원래 몸통을 쓴다
    const s0=-.3+cutA,s1=L+.3-cutB,cl=(s0+s1)/2;nowParts.push([4.4,5,s1-s0,a[0]+dx*cl,2.5,a[1]+dz*cl,null,ry,run+cl]);
    for(let k=0;k<nS;k++){const h=5*(1-(k+1)/(nS+1)),sc=cutA?(s0-(k+.5)*sl):(s1+(k+.5)*sl);nowParts.push([4.4,h,sl,a[0]+dx*sc,h/2,a[1]+dz*sc,null,ry,run+sc]);capParts.push([4.1,.14,sl-.25,a[0]+dx*sc,h+.07,a[1]+dz*sc,null,ry,0])}
    e97.push(m);EO.walls=EO.walls.filter(q=>q!==m);
    for(let s=s0+.2+PU/2;s<s1-PU/2;s+=PU+PG)parN.push([a[0]+dx*s+nx*1.8,a[1]+dz*s+nz*1.8,ry]);
    for(let s=(cutA?-.3:s1)+PU/2+.1;s<(cutA?s0:L+.3)-PU/2;s+=PU+PG)par97.push([a[0]+dx*s+nx*1.8,a[1]+dz*s+nz*1.8,ry])}
   else for(let s=-.1+PU/2;s<L+.1-PU/2+.4;s+=PU+PG)parN.push([a[0]+dx*s+nx*1.8,a[1]+dz*s+nz*1.8,ry]);
   run+=L}});
 // 여장 한 칸: 몸통 + 지붕돌 + 바깥 면의 총안 셋(어두운 색)
 const unit=merge([[.8,1,PU,0,.5,0],[1.04,.16,PU+.06,0,1.08,0,[1.06,1.06,1.06]],[.06,.26,.2,0,.5,-.75,[.22,.2,.18]],[.06,.26,.2,0,.5,0,[.22,.2,.18]],[.06,.26,.2,0,.5,.75,[.22,.2,.18]]].map((p,k)=>k<2?p:[p[0],p[1],p[2],-.4,p[4],p[5],p[6]]).concat([[.06,.26,.2,.4,.5,-.75,[.22,.2,.18]],[.06,.26,.2,.4,.5,0,[.22,.2,.18]],[.06,.26,.2,.4,.5,.75,[.22,.2,.18]]]));
 const parFn=(o,p)=>{o.position.set(p[0],5,p[1]);o.rotation.y=p[2]};
 const parM=inst(unit,wallVC,parN,parFn,true);EO.walls.push(parM);
 const par97M=par97.length?inst(unit.clone(),wallVC,par97,parFn,true):null;if(par97M)e97.push(par97M);
 const nowG=new THREE.Group();scene.add(nowG);EO.mgates.push(nowG);
 if(nowParts.length){const m=new THREE.Mesh(merge(nowParts),wallMat);m.castShadow=m.receiveShadow=true;nowG.add(m);
  const cm=new THREE.Mesh(merge(capParts),new THREE.MeshLambertMaterial({color:'#6f9a4c'}));cm.receiveShadow=true;nowG.add(cm)}
 // ---- 육축 위 여장(문루 둘레의 낮은 담) ----
 {const g=merge([[.5,.9,26.6,-5.75,7.95,0],[.5,.9,26.6,5.75,7.95,0],[11,.9,.5,0,7.95,-13.05],[11,.9,.5,0,7.95,13.05],[.62,.12,26.7,-5.75,8.46,0,[1.06,1.06,1.06]],[.62,.12,26.7,5.75,8.46,0,[1.06,1.06,1.06]],[11.1,.12,.62,0,8.46,-13.05,[1.06,1.06,1.06]],[11.1,.12,.62,0,8.46,13.05,[1.06,1.06,1.06]]]);
  const m=new THREE.Mesh(g,wallVC);m.castShadow=m.receiveShadow=true;gate.add(m)}
 // ---- 박석: 문 둘레의 넓고 고르지 않은 돌 바닥 ----
 {const gF=EO.fills[2],mt=gF&&(gF.userData.m0||gF.material);if(mt&&mt.map){const W=1024,c=cv(W,W),g=c.getContext('2d');g.fillStyle='#8f887a';g.fillRect(0,0,W,W);let y=0;
   while(y<W){let bh=64+rr()*56;if(W-y-bh<50)bh=W-y;const ws=[];let sum=0;while(sum<W){const w=70+rr()*110;ws.push(w);sum+=w}const k=W/sum;let x=-rr()*ws[0]*k;
    for(const w0 of ws){const bw=w0*k,dk=R2&&rr()<.14,v=R2?(dk?150+rr()*22:178+rr()*50):196+rr()*40,t=rr(),col=[v+(t<.3?4:0),v-5-(t>.6?5:0),v-20-rr()*10];for(const ox of[0,W]){const X=x+ox+2,Y=y+2,w=bw-4,h=bh-4;if(X>W||X+w<0)continue;g.fillStyle=rgb(col);g.fillRect(X,Y,w,h);
      const n=2+(rr()*2|0);for(let i=0;i<n;i++){g.fillStyle=rr()<.5?`rgba(255,252,244,${.06+rr()*.08})`:`rgba(70,58,40,${.04+rr()*.06})`;const sw=w*(.3+rr()*.5),sh2=h*(.2+rr()*.4);g.fillRect(X+rr()*(w-sw),Y+rr()*(h-sh2),sw,sh2)}
      g.fillStyle='rgba(255,255,255,.22)';g.fillRect(X,Y,w,1.5);g.fillRect(X,Y,1.5,h)}x+=bw}y+=bh}
   mt.map=tx(c,.5,.5);mt.normalMap=null;mt.color.set(R2?'#a9a193':'#d6cebf');mt.needsUpdate=true}}
 // ---- 2회차: 문 앞 박석에서 서쪽 보도로 이어지는 흙길(잔디 재질 안에서 칠해 그리기 호출을 늘리지 않는다) ----
 let s2=2718;const r2=()=>{s2=s2*16807%2147483647;return(s2-1)/2147483646};
 const path=[];if(R2){const FU=[-27/42,32/42],ct=[[GC[0]+FU[0]*11.5,GC[1]+FU[1]*11.5],[GC[0]+FU[0]*24,GC[1]+FU[1]*24],[-173,-31.5],[-185,-35],[-197,-37.5]],cr=(a,b,c,d,t)=>[0,1].map(i=>.5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(3*b[i]-a[i]-3*c[i]+d[i])*t*t*t));
  for(let i=0;i<4;i++)for(let k=0;k<2;k++)path.push(cr(ct[Math.max(0,i-1)],ct[i],ct[i+1],ct[Math.min(4,i+2)],k/2));path.push(ct[4]);HR14.path=path}
 // ---- 잔디: 넓은 색 얼룩 세 단(그림처럼 경계가 부드러운 띠) ----
 {const pl=EO.fills[1],mt=pl&&(pl.userData.m0||pl.material);if(mt){const prev=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);if(R2)sh.uniforms.hrP={value:path.map(p=>new THREE.Vector2(p[0],p[1]))};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vHrW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHrW=(modelMatrix*vec4(transformed,1.0)).xz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vHrW;\n'+(R2?'uniform vec2 hrP[9];\n':'')+'float hrH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat hrN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hrH(i),hrH(i+vec2(1.,0.)),f.x),mix(hrH(i+vec2(0.,1.)),hrH(i+vec2(1.,1.)),f.x),f.y);}')
     .replace('#include <map_fragment>','#include <map_fragment>\n{float a=(hrN(vHrW*.06)+.5*hrN(vHrW*.17+7.3))/1.5;float t1=smoothstep(.40,.47,a),t2=smoothstep(.58,.66,a);vec3 k=mix(vec3(.80,.90,.78),vec3(1.),t1);k=mix(k,vec3(1.10,1.10,.90),t2);k*=mix(.955,1.04,smoothstep(.36,.64,hrN(vHrW*.75+3.1)));diffuseColor.rgb*=k;'+(R2?'float d=1e3;for(int i=0;i<8;i++){vec2 pa=hrP[i],ab=hrP[i+1]-pa;float t=clamp(dot(vHrW-pa,ab)/dot(ab,ab),0.,1.);d=min(d,length(vHrW-pa-ab*t));}d+=(hrN(vHrW*.9)-.5)*.5+(hrN(vHrW*.22+11.)-.5)*.7;float pm=1.-smoothstep(1.45,1.72,d);float rim=(1.-smoothstep(1.7,3.0,d))*(1.-pm);vec3 sand=vec3(.70,.62,.47)*mix(.93,1.05,hrN(vHrW*1.7+5.))*mix(1.,.92,smoothstep(.55,.75,hrN(vHrW*.5+2.)));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,1.02,.74),rim*.65);diffuseColor.rgb=mix(diffuseColor.rgb,sand,pm);':'')+'}')};
   mt.customProgramCacheKey=()=>R2?'hr14lawn2':'hr14lawn';mt.needsUpdate=true}}
 // ---- 잔디 가장자리: 경계석, 성벽 발치 생울타리, 풀 화단, 바닥 조명 기구 ----
 const edgeParts=[],hedge=[],bed=[],lamp=[];
 for(let i=0;i<paveP.length;i++){const a=paveP[i],b=paveP[(i+1)%paveP.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;let nx=dz,nz=-dx;if(nx*(GC[0]-a[0])+nz*(GC[1]-a[1])>0){nx=-nx;nz=-nz}
  let s0=null;for(let s=0;s<=L+.01;s+=.5){const x=a[0]+dx*s+nx*.5,z=a[1]+dz*s+nz*.5,ok=s<=L&&pip(x,z,plaza)&&wallD(x,z)>2.4&&!bldAt(x,z);
   if(ok&&s0===null)s0=s;if((!ok||s+.5>L)&&s0!==null){const s1=ok?s:s-.5;if(s1-s0>1){const c=(s0+s1)/2;edgeParts.push([.3,.07,s1-s0,a[0]+dx*c+nx*.12,.045,a[1]+dz*c+nz*.12,[1,1,1],Math.atan2(dx,dz),c]);
      for(let q=s0+3;q<s1-2;q+=7+rr()*3){const lx=a[0]+dx*q+nx*1.6,lz=a[1]+dz*q+nz*1.6;if(inLawn(lx,lz,.5,.8))lamp.push([lx,lz,Math.atan2(GC[0]-lx,GC[1]-lz)])}}s0=null}}}
 walls.forEach(w=>{for(let i=0;i<w.length-1;i++){const a=w[i],b=w[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;let nx=dz,nz=-dx;if(nx*(LREF[0]-(a[0]+b[0])/2)+nz*(LREF[1]-(a[1]+b[1])/2)<0){nx=-nx;nz=-nz}
   let k=0;for(let s=1;s<L-1;s+=1.75){k++;if(k%6===0)continue;const x=a[0]+dx*s+nx*3.0,z=a[1]+dz*s+nz*3.0;if(inLawn(x,z,.3,1.2))hedge.push([x,z,Math.atan2(dx,dz)])}
   for(let s=.5;s<L-.5;s+=.42){for(let j=0;j<2;j++){const o=3.9+j*.5+rr()*.25,x=a[0]+dx*(s+rr()*.3)+nx*o,z=a[1]+dz*(s+rr()*.3)+nz*o;if(inLawn(x,z,1.2,1.6)&&rr()<.45)bed.push([x,z,rr()])}}}});
 if(edgeParts.length){const m=new THREE.Mesh(merge(edgeParts),new THREE.MeshLambertMaterial({color:'#d9d4c8'}));m.receiveShadow=true;nowG.add(m)}
 const add=m=>{scene.remove(m);nowG.add(m);return m};
 if(hedge.length){const g=new THREE.BoxGeometry(1,1,1,3,2,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new THREE.Vector3(p.getX(i),p.getY(i),p.getZ(i)),s=v.clone().normalize().multiplyScalar(.62);v.lerp(s,.45);p.setXYZ(i,v.x,v.y+.5,v.z)}g.computeVertexNormals();
  add(inst(g,leaf(new THREE.MeshLambertMaterial({color:'#ffffff'})),hedge,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2];o.scale.set(.85+rr()*.12,.5+rr()*.12,1.72);c.setHSL(.30+rr()*.03,.42,.24+rr()*.05)},true));HR14.n.hedge=hedge.length}
 if(bed.length){const g=new THREE.SphereGeometry(.24,6,4).toNonIndexed();g.scale(1,.75,1);g.translate(0,.13,0);g.computeVertexNormals();const p=g.attributes.position,C=[];for(let i=0;i<p.count;i++){const t=Math.max(0,Math.min(1,p.getY(i)/.3));C.push(.7+.3*t,.78+.22*t,.66+.34*t)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  add(inst(g,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),bed,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]*6.28;if(rr()<.14){const s=.32+rr()*.12;o.scale.set(s,s,s);o.position.y=.2;c.setHSL(.93,.45,.72)}else{const s=.8+p[2]*.5;o.scale.set(s,s*(.9+rr()*.3),s);c.setHSL(.27+rr()*.04,.4,.3+rr()*.08)}},false));HR14.n.bed=bed.length}
 if(lamp.length){const g=merge([[.34,.2,.3,0,.1,0,[.16,.16,.18]],[.26,.18,.06,0,.2,.14,[.9,.82,.6]]]);
  HR14.lampM=add(inst(g,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,emissive:'#ffcf8a',emissiveIntensity:0}),lamp,(o,p)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]},false));HR14.n.lamp=lamp.length}
 // ========== 2회차(R2): 흙길 옆 관목 띠와 키 큰 풀, 보도 쪽 낮은 울타리와 화단·조경석, 소나무 ==========
 if(R2){
  const pathD=(x,z)=>{let d=1e9;for(let i=0;i<path.length-1;i++)d=Math.min(d,segD(x,z,path[i],path[i+1]));return d};
  const shrub=[],tall=[],rock=[],fence=[];
  const FUx=-27/42,FUz=32/42,fa=(x,z)=>(x-GC[0])*FUx+(z-GC[1])*FUz,FVx=Math.sin(.827),FVz=Math.cos(.827);
  // 밤 야장(축제)이 서는 자리 안의 것은 따로 묶어, 야장이 열리면 숨긴다(천막과 겹치지 않게)
  const inFest=(x,z)=>{const a=fa(x,z),c=(x-GC[0])*FVx+(z-GC[1])*FVz;return a>32&&a<86&&Math.abs(c)<26};
  const festG=new THREE.Group();nowG.add(festG);HR14.festG=festG;
  const inst2=(geo,mat,arr,fn,shadow)=>{const A=arr.filter(p=>!inFest(p[0],p[1])),B=arr.filter(p=>inFest(p[0],p[1]));if(A.length)add(inst(geo,mat,A,fn,shadow));if(B.length){const m=inst(geo.clone(),mat,B,fn,shadow);scene.remove(m);festG.add(m)}};
  // 길 남쪽(넓은 잔디 쪽)을 따라 낮은 관목 띠: 몇 미터마다 끊어 드나들 수 있게
  {let acc=0,hue=0;for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;let nx=dz,nz=-dx;if(nx*(LREF[0]-a[0])+nz*(LREF[1]-a[1])<0){nx=-nx;nz=-nz}
    for(let s=0;s<L;s+=.7){const q=acc+s,cyc=q%10.5;if(q<4||cyc>7.8)continue;if(cyc<.6)hue=r2()<.3?1:0;
     for(let j=0;j<2;j++){const o=2.5+j*.7+r2()*.3,x=a[0]+dx*(s+j*.35)+nx*o,z=a[1]+dz*(s+j*.29)+nz*o;if(inLawn(x,z,.4,1.2))shrub.push([x,z,hue,r2()])}}acc+=L}}
  // 길 북쪽 굽이 안쪽에 키 큰 풀 무리
  {const c=[-180.5,-41.5],ux=.96,uz=-.28;for(let i=0;i<600&&tall.length<110;i++){const u=(r2()*2-1),v=(r2()*2-1);if(u*u+v*v>1)continue;const x=c[0]+ux*u*6.5-uz*v*3,z=c[1]+uz*u*6.5+ux*v*3;
    if(!inLawn(x,z,.6,1)||pathD(x,z)<2.6||fa(x,z)>33.5)continue;if(tall.some(t=>Math.hypot(t[0]-x,t[1]-z)<.42))continue;tall.push([x,z,r2()])}}
  // 보도 쪽 가장자리: 낮은 검은 울타리 + 안쪽 화단, 끝에 조경석. 길이 닿는 곳과 중간중간은 비워 둔다
  const rim=[[[-195.4,-30],[-196,-24],[-205,13],[-208,26]],[[-202,30],[-157,57]]];
  rim.forEach((pl,ri)=>{let q=ri?3:0;for(let i=0;i<pl.length-1;i++){const a=pl[i],b=pl[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;let nx=dz,nz=-dx;if(nx*(LREF[0]-a[0])+nz*(LREF[1]-a[1])<0){nx=-nx;nz=-nz}
    let run=null;const RUN=12.5,GAP=5.5;
    for(let s=0;s<=L+.01;s+=.5,q+=.5){const cyc=q%(RUN+GAP),x=a[0]+dx*s+nx*.8,z=a[1]+dz*s+nz*.8,ok=s<L&&cyc<RUN&&pip(x,z,plaza)&&!bldAt(x,z)&&pathD(x,z)>4.5;
     if(ok&&run===null)run=s;
     if(!ok&&run!==null){const s0=run,s1=s-.5;run=null;if(s1-s0<3)continue;fence.push([a[0]+dx*s0+nx*.8,a[1]+dz*s0+nz*.8,dx,dz,s1-s0]);
      for(let t=s0+.3;t<s1-.2;t+=.72)for(let j=0;j<2;j++){const o=1.45+j*.7+r2()*.1,px=a[0]+dx*(t+j*.3)+nx*o,pz=a[1]+dz*(t+j*.3)+nz*o;if(pip(px,pz,plaza))shrub.push([px,pz,r2()<.16?2:0,r2()])}
      for(const e of[s0-.9,s1+.9]){const px=a[0]+dx*e+nx*1.5,pz=a[1]+dz*e+nz*1.5;if(pip(px,pz,plaza)){rock.push([px,pz,r2(),.75+r2()*.4]);if(r2()<.6)rock.push([px+nx*.8+dx*(r2()-.5),pz+nz*.8+dz*(r2()-.5),r2(),.4+r2()*.25])}}}}}});
  if(shrub.length){const g=new THREE.IcosahedronGeometry(.42,1);g.scale(1,.8,1);g.translate(0,.27,0);const p=g.attributes.position,C=[],N=[];for(let i=0;i<p.count;i++){const y=p.getY(i),t=Math.max(0,Math.min(1,y/.6)),l=Math.hypot(p.getX(i),(y-.27)*1.3,p.getZ(i))||1;N.push(p.getX(i)/l,(y-.27)*1.3/l,p.getZ(i)/l);C.push(.62+.42*t,.66+.4*t,.6+.4*t)}
   g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
   inst2(g,leaf(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true})),shrub,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[3]*6.28;const s=.9+p[3]*.55;
     if(p[2]===2){const f=.36+p[3]*.12;o.scale.set(f,f,f);o.position.y=.42;c.setHSL(p[3]<.5?.93:.13,.55,.74)}else{o.scale.set(s*1.2,s*(.7+r2()*.22),s*1.2);if(p[2]===1)c.setHSL(.265+r2()*.03,.42,.29+r2()*.05);else c.setHSL(.29+r2()*.04,.44,.25+r2()*.06)}},true);HR14.n.shrub=shrub.length}
  if(tall.length){const g=new THREE.IcosahedronGeometry(.5,1);g.scale(1,2.1,1);g.translate(0,.9,0);const p=g.attributes.position,C=[],N=[];for(let i=0;i<p.count;i++){const y=p.getY(i),t=Math.max(0,Math.min(1,y/1.95)),k=1.12-.8*t*t;p.setX(i,p.getX(i)*k+.22*t*t);p.setZ(i,p.getZ(i)*k);const l=Math.hypot(p.getX(i),.25,p.getZ(i))||1;N.push(p.getX(i)/l,.25/l,p.getZ(i)/l);C.push(.62+.55*t,.66+.5*t,.5+.3*t)}
   g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
   inst2(g,leaf(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true})),tall,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]*6.28;const s=.5+p[2]*.3;o.scale.set(s,s*(.75+r2()*.4),s);c.setHSL(.21+r2()*.05,.3+r2()*.08,.3+r2()*.07)},false);HR14.n.tall=tall.length}
  if(rock.length){const g=new THREE.IcosahedronGeometry(.5,1);const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+.16*Math.sin(p.getX(i)*7.1+p.getY(i)*5.3)+.1*Math.sin(p.getZ(i)*9.7);p.setXYZ(i,p.getX(i)*k,Math.max(-.12,p.getY(i)*k*.72)+.12,p.getZ(i)*k)}g.computeVertexNormals();
   inst2(g,new THREE.MeshLambertMaterial({color:'#ffffff'}),rock,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]*6.28;o.scale.set(p[3]*1.25,p[3]*.9,p[3]);c.setHSL(.1,.08,.5+p[2]*.08)},false);HR14.n.rock=rock.length}
  if(fence.length){const pA=[],pB=[],K=[.2,.21,.24];for(const[x,z,dx,dz,L]of fence){const ry=Math.atan2(dx,dz),cx=x+dx*L/2,cz=z+dz*L/2,parts=inFest(cx,cz)?pB:pA;parts.push([.045,.045,L,cx,.78,cz,K,ry],[.035,.035,L,cx,.16,cz,K,ry]);
     const n=Math.max(2,Math.round(L/1.56));for(let k=0;k<=n;k++){const s=L*k/n;parts.push([.06,.86,.06,x+dx*s,.43,z+dz*s,K,ry])}for(let s=.26;s<L-.1;s+=.26)parts.push([.022,.62,.022,x+dx*s,.47,z+dz*s,K,ry])}
   const fm=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true});if(pA.length)nowG.add(new THREE.Mesh(merge(pA),fm));if(pB.length)festG.add(new THREE.Mesh(merge(pB),fm));HR14.n.fence=fence.length}
  // 소나무: 잔디 둘레의 둥근 나무를 붉은 줄기가 휘고 잎이 층층이 납작한 소나무로(그리기 호출은 그대로)
  {const pine=v=>{const H=4.7+v*1.1,bend=.7+v*.8,ax=t=>[bend*t*t*(1.25-.5*t),H*t],P=[],N=[],I=[],seg=7,rings=6;
    for(let r=0;r<=rings;r++){const t=r/rings,[cx,cy]=ax(t),rad=.24*(1-t*.5)+(r===0?.07:0);for(let s=0;s<seg;s++){const a=s/seg*6.283,nx=Math.cos(a),nz=Math.sin(a);P.push(cx+nx*rad,cy,nz*rad);N.push(nx,0,nz)}}
    for(let r=0;r<rings;r++)for(let s=0;s<seg;s++){const a=r*seg+s,b=r*seg+(s+1)%seg,c=a+seg,d=b+seg;I.push(a,c,b,b,c,d)}
    const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));tg.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));tg.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));tg.setIndex(I);
    const tx0=ax(1)[0],m=ax(.68),pads=[[tx0,H+.2,0,1.7,.72],[tx0-1.3,H-.55,.6,1.3,.62],[tx0+1.15,H-.4,-.75,1.25,.62],[tx0+.3,H+1.05,.1,1.15,.7],[tx0-.35,H-1.2,-1.0,1.0,.55],[tx0+.9,H-.9,.95,.9,.55],[m[0]+.55,m[1]+.1,.75,.8,.5],[tx0-.9,H+.55,-.6,.95,.62]];
    const P2=[],N2=[],C2=[];for(const[x,y,z,r,f]of pads){const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){const yy=p[i+1],bot=yy<0?.55:1,l=Math.hypot(p[i],yy*1.8,p[i+2])||1;const w=1+.13*Math.sin(p[i]*5.1+x*3.)+.1*Math.sin(p[i+2]*6.3+z*2.);P2.push(x+p[i]*r*w,y+yy*r*f*bot,z+p[i+2]*r*w);N2.push(p[i]/l,yy*1.8/l,p[i+2]/l);const t=(yy+1)/2,k=.58+.52*t;C2.push(k*.96,k,k*.94)}g.dispose()}
    const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));cg.setAttribute('normal',new THREE.Float32BufferAttribute(N2,3));cg.setAttribute('color',new THREE.Float32BufferAttribute(C2,3));cg.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P2.length/3*2),2));return[tg,cg]};
   const G=[pine(0),pine(.5),pine(1)],tM=new THREE.MeshLambertMaterial({color:'#7b5142'}),cM=leaf(new THREE.MeshLambertMaterial({color:'#3f7446',vertexColors:true}));
   HR14.pineG=G;HR14.pineM=[tM,cM];
   const tm=EO.trees.filter(o=>o.isMesh&&o.geometry),tr=tm.filter(o=>o.geometry.type==='CylinderGeometry');let n=0;
   for(const t of tr){const c=tm.find(o=>o!==t&&o.geometry.type!=='CylinderGeometry'&&Math.abs(o.position.x-t.position.x)<.01&&Math.abs(o.position.z-t.position.z)<.01);if(!c)continue;const g=G[n%3],ry=r2()*6.283,s=.95+r2()*.3;
    t.geometry=g[0];t.material=tM;c.geometry=g[1];c.material=cM;for(const o of[t,c]){o.position.y=0;o.rotation.y=ry;o.scale.setScalar(s);o.castShadow=true}n++}
   HR14.n.pine=n}
 }
 // ---- 시대와 밤에 맞춰 보이기 ----
 let oldB=null,oldW=null,eraWas='now';
 const sync=()=>{const e7=era==='1897',nw=era==='now';if(era!==eraWas){eraWas=era;if(!nw&&!oldB){const c=stone(1024,1024,8,9,6,180);oldB=tx(c,1/5,1/5);oldW=tx(c,1/6,1/6)}baseMat.map=baseMat.emissiveMap=nw?baseTex:oldB;wallMat.map=wallMat.emissiveMap=wallVC.map=wallVC.emissiveMap=nw?wallTex:oldW}for(const m of e97)m.visible=e7&&!window.__in;if(HR14.festG)HR14.festG.visible=!(typeof FEST!=='undefined'&&FEST.on);const k=night&&(nw||e7)?1:0,warm=k&&nw,dl=R3&&!night?.21:0;if(R3&&HR14.warm!==warm){HR14.warm=warm;for(const m of[baseMat,wallMat,wallVC])m.emissive.set(warm?'#ffb866':'#b6c0d6')}baseMat.emissiveIntensity=warm?.26:dl;wallMat.emissiveIntensity=wallVC.emissiveIntensity=warm?.10:dl;if(HR14.lampM)HR14.lampM.material.emissiveIntensity=k*.9};
 sync();setInterval(sync,250);HR14.sync=sync;HR14.ok=1})()}catch(e){console.warn('HR14',e);HR14.err=String(e&&e.message||e)}

