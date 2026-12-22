// ========== HR14: 숭례문 광장 대표 장면 (1회차) ==========
// 2013년 10월 정면 사진(Wikimedia Commons, "Sungnyemun Gate, front, 2013", CC BY-SA 3.0)에서 확인한 것만 넣는다:
//  옛 돌과 새 돌이 섞인 육축, 대부분 새 돌인 복원 성곽과 위쪽 여장, 계단처럼 내려오는 성곽 끝과 그 위 잔디,
//  육축 위 여장, 넓은 돌(박석) 바닥, 잔디 가장자리의 낮은 생울타리와 풀 화단, 잔디 위 바닥 조명 기구.
// 놓은 자리와 개수는 연출이다(사람이 다니는 길을 피해 성벽 발치에 둠). 끄기: #hero=old 또는 localStorage ndm-hr14="off".
const HR14={on:(()=>{try{return !/[#&]hero=old/.test(location.hash)&&localStorage.getItem('ndm-hr14')!=='off'}catch(e){return true}})(),n:{}};window.HR14=HR14;
if(HR14.on)try{(()=>{
 let sd=1398;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const tx=(c,rx,ry)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=maxAniso;return t};
 const rgb=a=>`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`;
 // ---- 돌 쌓기 그림: 줄마다 너비가 다른 돌, 위는 밝고 아래는 어두운 붓 자국, 옛 돌은 무리 지어 ----
 const stone=(W,H,rows,pOld,cl,newV)=>{const c=cv(W,H),g=c.getContext('2d');g.fillStyle='#6e675b';g.fillRect(0,0,W,H);const bh=H/rows,seeds=[];
  for(let i=0;i<cl;i++)seeds.push([rr()*W,rr()*H,(.14+rr()*.2)*W]);
  const fld=(x,y)=>{let v=0;for(const s of seeds){let dx=Math.abs(x-s[0]);dx=Math.min(dx,W-dx);let dy=Math.abs(y-s[1]);dy=Math.min(dy,H-dy);v=Math.max(v,1-Math.hypot(dx,dy)/s[2])}return v};
  for(let r=0;r<rows;r++){const ws=[];let sum=0;while(sum<W){const w=bh*(.95+rr()*1.5);ws.push(w);sum+=w}const k=W/sum;let x=-rr()*ws[0]*k;
   for(const w0 of ws){const bw=w0*k,y0=r*bh,old=rr()<pOld*(.3+1.7*fld(((x+bw/2)%W+W)%W,y0+bh/2));let col;
    if(old){const q=rr();col=q<.5?[160+rr()*14,146+rr()*12,118+rr()*12]:q<.85?[138+rr()*14,126+rr()*12,104+rr()*12]:[116+rr()*12,108+rr()*10,94+rr()*10]}
    else{const v=newV+rr()*16;col=[v,v-1-rr()*2,v-4-rr()*5]}
    for(const ox of[0,W]){const X=x+ox+2.5,Y=y0+2.5,w=bw-5,h=bh-5;if(X>W||X+w<0)continue;g.fillStyle=rgb(col);g.fillRect(X,Y,w,h);
     const gr=g.createLinearGradient(0,Y,0,Y+h);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(.35,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(40,30,20,.16)');g.fillStyle=gr;g.fillRect(X,Y,w,h);
     // 넓은 붓 자국 두세 번
     const n=2+(rr()*2|0);for(let i=0;i<n;i++){g.fillStyle=rr()<.5?`rgba(255,250,240,${.05+rr()*.07})`:`rgba(60,48,34,${.04+rr()*(old?.1:.05)})`;const sw=w*(.3+rr()*.5),sh2=h*(.18+rr()*.3);g.fillRect(X+rr()*(w-sw),Y+rr()*(h-sh2),sw,sh2)}
     g.fillStyle='rgba(255,255,255,.30)';g.fillRect(X,Y,w,2);g.fillStyle='rgba(30,24,16,.22)';g.fillRect(X,Y+h-2,w,2);g.fillRect(X+w-2,Y,2,h)}
    x+=bw}}
  return c};
 const baseTex=tx(stone(1024,1024,8,.6,7,180),1/5,1/5),wallTex=tx(stone(2048,1024,9,.12,9,180),1/12,1/6);
 const baseMat=new THREE.MeshStandardMaterial({color:'#e6eaea',map:baseTex,roughness:.95,metalness:0,emissive:'#ffb866',emissiveMap:baseTex,emissiveIntensity:0});
 const wallMat=new THREE.MeshStandardMaterial({color:'#e6eaea',map:wallTex,roughness:.95,metalness:0,emissive:'#ffb866',emissiveMap:wallTex,emissiveIntensity:0});
 const wallVC=new THREE.MeshStandardMaterial({color:'#e6eaea',map:wallTex,roughness:.95,metalness:0,vertexColors:true,emissive:'#ffb866',emissiveMap:wallTex,emissiveIntensity:0});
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
    for(const w0 of ws){const bw=w0*k,v=196+rr()*40,t=rr(),col=[v+(t<.3?4:0),v-5-(t>.6?5:0),v-20-rr()*10];for(const ox of[0,W]){const X=x+ox+2,Y=y+2,w=bw-4,h=bh-4;if(X>W||X+w<0)continue;g.fillStyle=rgb(col);g.fillRect(X,Y,w,h);
      const n=2+(rr()*2|0);for(let i=0;i<n;i++){g.fillStyle=rr()<.5?`rgba(255,252,244,${.06+rr()*.08})`:`rgba(70,58,40,${.04+rr()*.06})`;const sw=w*(.3+rr()*.5),sh2=h*(.2+rr()*.4);g.fillRect(X+rr()*(w-sw),Y+rr()*(h-sh2),sw,sh2)}
      g.fillStyle='rgba(255,255,255,.22)';g.fillRect(X,Y,w,1.5);g.fillRect(X,Y,1.5,h)}x+=bw}y+=bh}
   mt.map=tx(c,.5,.5);mt.normalMap=null;mt.color.set('#d6cebf');mt.needsUpdate=true}}
 // ---- 잔디: 넓은 색 얼룩 세 단(그림처럼 경계가 부드러운 띠) ----
 {const pl=EO.fills[1],mt=pl&&(pl.userData.m0||pl.material);if(mt){const prev=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vHrW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHrW=(modelMatrix*vec4(transformed,1.0)).xz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vHrW;\nfloat hrH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat hrN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hrH(i),hrH(i+vec2(1.,0.)),f.x),mix(hrH(i+vec2(0.,1.)),hrH(i+vec2(1.,1.)),f.x),f.y);}')
     .replace('#include <map_fragment>','#include <map_fragment>\n{float a=(hrN(vHrW*.06)+.5*hrN(vHrW*.17+7.3))/1.5;float t1=smoothstep(.40,.47,a),t2=smoothstep(.58,.66,a);vec3 k=mix(vec3(.80,.90,.78),vec3(1.),t1);k=mix(k,vec3(1.10,1.10,.90),t2);k*=mix(.955,1.04,smoothstep(.36,.64,hrN(vHrW*.75+3.1)));diffuseColor.rgb*=k;}')};
   mt.customProgramCacheKey=()=>'hr14lawn';mt.needsUpdate=true}}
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
  add(inst(g,new THREE.MeshLambertMaterial({color:'#ffffff'}),hedge,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2];o.scale.set(.85+rr()*.12,.5+rr()*.12,1.72);c.setHSL(.30+rr()*.03,.42,.24+rr()*.05)},true));HR14.n.hedge=hedge.length}
 if(bed.length){const g=new THREE.SphereGeometry(.24,6,4).toNonIndexed();g.scale(1,.75,1);g.translate(0,.13,0);g.computeVertexNormals();const p=g.attributes.position,C=[];for(let i=0;i<p.count;i++){const t=Math.max(0,Math.min(1,p.getY(i)/.3));C.push(.7+.3*t,.78+.22*t,.66+.34*t)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  add(inst(g,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),bed,(o,p,c)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]*6.28;if(rr()<.14){const s=.32+rr()*.12;o.scale.set(s,s,s);o.position.y=.2;c.setHSL(.93,.45,.72)}else{const s=.8+p[2]*.5;o.scale.set(s,s*(.9+rr()*.3),s);c.setHSL(.27+rr()*.04,.4,.3+rr()*.08)}},false));HR14.n.bed=bed.length}
 if(lamp.length){const g=merge([[.34,.2,.3,0,.1,0,[.16,.16,.18]],[.26,.18,.06,0,.2,.14,[.9,.82,.6]]]);
  HR14.lampM=add(inst(g,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,emissive:'#ffcf8a',emissiveIntensity:0}),lamp,(o,p)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2]},false));HR14.n.lamp=lamp.length}
 // ---- 시대와 밤에 맞춰 보이기 ----
 let oldB=null,oldW=null,eraWas='now';
 const sync=()=>{const e7=era==='1897',nw=era==='now';if(era!==eraWas){eraWas=era;if(!nw&&!oldB){const c=stone(1024,1024,8,9,6,180);oldB=tx(c,1/5,1/5);oldW=tx(c,1/6,1/6)}baseMat.map=baseMat.emissiveMap=nw?baseTex:oldB;wallMat.map=wallMat.emissiveMap=wallVC.map=wallVC.emissiveMap=nw?wallTex:oldW}for(const m of e97)m.visible=e7&&!window.__in;const k=night&&(nw||e7)?1:0;baseMat.emissiveIntensity=k*(nw?.26:0);wallMat.emissiveIntensity=wallVC.emissiveIntensity=k*(nw?.10:0);if(HR14.lampM)HR14.lampM.material.emissiveIntensity=k*.9};
 sync();setInterval(sync,250);HR14.sync=sync;HR14.ok=1})()}catch(e){console.warn('HR14',e);HR14.err=String(e&&e.message||e)}

