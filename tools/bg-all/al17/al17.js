// ========== AL17: 현재 시장 골목 다듬기 (고정 소품 합치기 + 1층 민벽·가게 앞면) ==========
// 1) 합치기: 같은 재질의 고정 소품(건물 벽 색 묶음, 옥상 물탱크, 아케이드 기둥, 먼 건물, 포장마차)을 한 덩어리로 묶어 그리기 호출을 줄인다. 겉모습은 그대로.
//    원래 메시는 장면에서만 빼고 EO 목록·occluders(카메라 가림 검사)에는 남겨 둔다. 끄기: #alley=nomerge 또는 localStorage ndm-al17m="off"
const AL17={M:(()=>{try{return !/[#&]alley=(old|nomerge)/.test(location.hash)&&localStorage.getItem('ndm-al17m')!=='off'}catch(e){return true}})(),
 F:(()=>{try{return !/[#&]alley=(old|nofront)/.test(location.hash)&&localStorage.getItem('ndm-al17f')!=='off'}catch(e){return true}})(),n:{},sync:[]};window.AL17=AL17;
if(AL17.M)try{(()=>{
 const WC=new THREE.Color('#ffffff');
 // 색만 다른 재질은 한 묶음으로 본다(나머지 값이 하나라도 다르면 따로)
 const sig=m=>[m.type,m.map&&m.map.uuid,m.normalMap&&m.normalMap.uuid,m.emissiveMap&&m.emissiveMap.uuid,m.emissive&&m.emissive.getHex(),m.emissiveIntensity,m.roughness,m.metalness,m.transparent,m.opacity,m.side,m.shadowSide,m.depthWrite,m.polygonOffset,m.customProgramCacheKey&&m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile?m.customProgramCacheKey():'',m.vertexColors].join('|');
 const shine=m=>m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial;
 // 색을 꼭짓점으로 옮긴 재질. 밤 불빛 세기와 하늘 반사는 원래 재질을 그대로 따라간다
 const tinted=src=>{const m=src.clone();m.onBeforeCompile=src.onBeforeCompile;m.customProgramCacheKey=src.customProgramCacheKey;m.color.copy(WC);m.vertexColors=true;m.userData={};
  const f=()=>{if(m.emissiveIntensity!==undefined)m.emissiveIntensity=src.emissiveIntensity;m.opacity=src.opacity;if(m.envMap!==src.envMap){const a=!m.envMap;m.envMap=src.envMap;if(a)m.needsUpdate=true}if(m.envMapIntensity!==undefined)m.envMapIntensity=src.envMapIntensity};return[m,f]};
 function bake(list,inv){let nv=0;const G=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;nv+=g.attributes.position.count;return g});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),C=new Float32Array(nv*3),v=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3();let k=0;
  list.forEach((o,i)=>{const g=G[i],p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,c=o.material.color,flip=0;m4.copy(o.matrixWorld);if(inv)m4.premultiply(inv);n3.getNormalMatrix(m4);
   for(let j=0;j<p.count;j++,k++){v.fromBufferAttribute(p,j).applyMatrix4(m4);v.toArray(P,k*3);v.fromBufferAttribute(n,j).applyMatrix3(n3).normalize();v.toArray(N,k*3);if(u){U[k*2]=u.getX(j);U[k*2+1]=u.getY(j)}c.toArray(C,k*3)}
   if(g!==o.geometry)g.dispose()});
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));r.setAttribute('uv',new THREE.BufferAttribute(U,2));return[r,C]}
 const okMesh=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&!Array.isArray(o.material)&&shine(o.material)&&o.visible&&o.geometry.attributes.normal&&!o.geometry.attributes.color&&o.matrixWorld.determinant()>0&&(!o.onBeforeRender||o.onBeforeRender===THREE.Object3D.prototype.onBeforeRender);
 AL17.src=[];
 function merge(list,parent,after,skip){const B=new Map();let was=0,now=0;
  for(const o of list){if(!okMesh(o)||o.parent!==parent||(skip&&skip(o)))continue;const k=sig(o.material)+'|'+o.castShadow+o.receiveShadow+o.renderOrder;if(!B.has(k))B.set(k,[]);B.get(k).push(o)}
  const inv=parent===scene?null:new THREE.Matrix4().copy(parent.matrixWorld).invert();
  for(const L of B.values()){if(L.length<2)continue;const same=L.every(o=>o.material===L[0].material),[g,C]=bake(L,inv);let mat=L[0].material;const m=new THREE.Mesh(g,mat);
   if(!same){g.setAttribute('color',new THREE.BufferAttribute(C,3));const[tm,f]=tinted(mat);m.material=tm;m.onBeforeRender=f}
   m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.renderOrder=L[0].renderOrder;m.name='al17';for(const o of L){parent.remove(o);AL17.src.push([o,m,o.matrixWorld.clone()])}parent.add(m);if(after)after.push(m);was+=L.length;now++}
  return[was,now]}
 scene.updateMatrixWorld(true);
 for(const k of['town','mgates','exit','sky','trees','cw'])AL17.n[k]=merge(EO[k].slice(),scene,EO[k]).join('→');
 // 포장마차: 김(스프라이트)과 유리만 남기고 한 덩어리로
 {let a=0,b=0;for(const s of STALLS){for(const o of s.G.children)if(o.isMesh&&o.geometry.type==='PlaneGeometry')o.castShadow=false;const pl=s.G.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.map);for(const o of pl)o.material=pl[0].material;const c0=s.G.children.filter(o=>o.isMesh&&o.material.isMeshLambertMaterial&&!o.material.transparent);for(const o of c0)o.castShadow=true;const[x,y]=merge(s.G.children.slice(),s.G);a+=x;b+=y}AL17.n.stalls=a+'→'+b}
 // 유리창 가게 여섯 곳의 안쪽(벽·탁자·의자·그릇): 사람은 그대로 두고 가구만 가게마다 묶음
 {const[a,b]=merge(INTG.children.slice(),INTG);let x=a,y=b;for(const G of INTG.children.slice()){if(!G.isGroup||G.userData.pg)continue;const[c,d]=merge(G.children.slice(),G);x+=c;y+=d}AL17.n.inside=x+'→'+y}
 // 여섯 면에 같은 그림을 나눠 쓰는 표지판: 같은 재질의 면을 이어 붙여 6번 그리던 것을 2~3번으로
 {let a=0,b=0;scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!Array.isArray(o.material)||!o.geometry.index||o.geometry.groups.length<3)return;const g=o.geometry,ms=o.material,by=new Map();for(const q of g.groups){const m=ms[q.materialIndex];if(!m)return;if(!by.has(m))by.set(m,[]);by.get(m).push(q)}
   if(by.size>=g.groups.length)return;const ix=g.index,I=[],ng=g.clone(),gr=[];for(const[m,Q]of by){const st=I.length;for(const q of Q)for(let i=q.start;i<q.start+q.count;i++)I.push(ix.getX(i));gr.push([st,I.length-st,Q[0].materialIndex])}
   ng.setIndex(I);ng.clearGroups();for(const q of gr)ng.addGroup(...q);a+=g.groups.length;b+=gr.length;o.geometry=ng});AL17.n.faces=a+'→'+b}
 AL17.okM=1})()}catch(e){console.warn('AL17 merge',e);AL17.err=String(e&&e.message||e)}
// 2) 1층 앞면: ① 벽 안쪽을 보고 있어 바깥에서 안 보이던 가게 앞면·간판 바로잡기 ② 앞면이 없던 벽 채우기 ③ 먹자골목 조리대, 차양 드림·걸어 둔 옷·진열대
//    근거: 게임에 실린 실제 사진 img/street.jpg(2026, Bykim2012, CC0)·img/arcade.jpg(2024, Sgroey, CC BY-SA 4.0)·img/alley.jpg(2013, Adbar, CC BY-SA 3.0)에서
//    줄무늬·단색 천 차양과 그 앞 드림, 차양 밑에 걸어 둔 옷, 길가로 내놓은 진열대, 2층까지 붙은 간판. img/kalguksu.jpg(2014, Tmannya, CC BY-SA 3.0)에서 스테인리스 조리대·양푼·파란 소쿠리.
//    서울시 내 손안에 서울 2025·2026 남대문시장 기사(mediahub.seoul.go.kr/archives/2020360)에서 갈치골목 가게 앞 불판의 뚝배기 갈치조림 줄과 쌓아 둔 생선구이, 칼국수골목의 긴 의자, 진열대의 만두·꽈배기.
//    차림과 값은 게임 차림표(CAT)에 이미 있는 것만 쓴다. 놓은 자리와 개수, 앞면이 없던 벽의 업종은 연출이다. 끄기: #alley=nofront 또는 localStorage ndm-al17f="off" (둘 다 끄기 #alley=old)
// 3) 햇빛에 하얗게 날아가던 밝은 면 누르기 (2026-12-24, 공개판 점검 7차 7번): 이 장면은 하늘빛과 햇빛을 더하면 밝기가 1을 훌쩍 넘어, 바탕이 밝은 가게 앞면 그림(식당 차림표·안경점·만두집)과
//    유리창 가게의 밝은 벽판이 해를 받으면 통째로 흰색으로 잘리고, 그늘에서도 희뿌옇게 떠 진열이 묻혔다. 새 물체·새 그림 없이 이 재질들만 고친다.
//    ① 가게 앞면 그림: 흰색에 가까운 바탕(세 색 중 가장 낮은 값이 .45~.7 위)만 36% 낮춘다. 차림표·그릇·벽의 밝기 차이와 색 짙은 진열, 밤 불빛 그림은 그대로.
//    ② 앞면과 유리창 가게 안팎: 빛을 받은 뒤 밝기가 문턱(앞면 .6, 유리창 가게 .45)을 넘는 부분을 부드럽게 눌러 색이 남게 한다(가장 밝아도 .9쯤).
//    끄기: #alley=nosoft 또는 localStorage ndm-al17s="off"
AL17.soft=()=>{try{if(/[#&]alley=(old|nosoft)/.test(location.hash)||localStorage.getItem('ndm-al17s')==='off')return;
 const KK=(t,top)=>'\n{vec3 wfC=gl_FragColor.rgb-totalEmissiveRadiance;float wfL=max(wfC.r,max(wfC.g,wfC.b));if(wfL>'+t+')wfC*=('+t+'+'+(top-t).toFixed(2)+'*(1.-exp(-(wfL-'+t+')*'+(1/(top-t)).toFixed(2)+')))/wfL;gl_FragColor.rgb=wfC+totalEmissiveRadiance;}\n',K=KK(.45,.9),K2=KK(.6,.92),T='#include <tonemapping_fragment>',
  A='\n{float wfK=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));diffuseColor.rgb*=1.-.36*smoothstep(.45,.7,wfK);}\n',MF='#include <map_fragment>',done=new Set();
 const soft=(m,tex)=>{if(!m||done.has(m)||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial))return;done.add(m);const p=m.onBeforeCompile,k=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(p)p.call(this,sh,r);let f=sh.fragmentShader.replace(T,(tex?K2:K)+T);if(tex)f=f.replace(MF,MF+A);sh.fragmentShader=f};m.customProgramCacheKey=function(){return(k?k.call(this):'')+(tex?'|al17sA':'|al17s')};m.needsUpdate=true};
 const each=(o,tex)=>{if(o&&o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>soft(m,tex))};
 if(typeof frontMat!=='undefined'){soft(frontMat,1);scene.children.forEach(o=>{if(o.isMesh&&o.material&&o.material.userData&&o.material.userData.src===frontMat)soft(o.material,1)})}if(typeof SF9!=='undefined')SF9.M.forEach(o=>each(o,1));if(AL17.G)each(AL17.G.front,1);
 if(typeof INTG!=='undefined')INTG.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;let a=o;while(a&&a!==INTG){if(a.userData&&a.userData.pg)return;a=a.parent}(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial))soft(m)})});
 AL17.n.soft=done.size}catch(e){console.warn('AL17 soft',e);AL17.errS=String(e&&e.message||e)}};
if(!AL17.F)setTimeout(AL17.soft,0);
if(AL17.F)setTimeout(()=>{try{(()=>{
 let sd=1717;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646},pk=a=>a[(rr()*a.length)|0];
 // ---- ① 뒤집힌 면 바로잡기: 새 메시 없이 자리만 맞바꾼다 ----
 const flipped=e=>e.d[0]*e.n[1]-e.d[1]*e.n[0]<0;
 const fix=(m,L)=>{if(!m)return 0;const g=m.geometry,p=g.attributes.position;if(p.count!==L.length*6)return -1;let k=0;const sw=(i,j)=>{for(let c=0;c<3;c++){const t=p.array[i*3+c];p.array[i*3+c]=p.array[j*3+c];p.array[j*3+c]=t}};
  L.forEach((e,q)=>{if(!flipped(e))return;const o=q*6,a=[0,1,2].map(c=>p.array[(o)*3+c]),b=[0,1,2].map(c=>p.array[(o+1)*3+c]),c2=[0,1,2].map(c=>p.array[(o+2)*3+c]),d=[0,1,2].map(c=>p.array[(o+5)*3+c]);[b,a,d,b,d,c2].forEach((v,i)=>p.array.set(v,(o+i)*3));k++});p.needsUpdate=true;g.computeVertexNormals();return k};
 const hsM=scene.children.find(o=>o.isMesh&&o.material&&o.material.map&&o.material.map.image===hAtlas.c),frM=scene.children.find(o=>o.isMesh&&o.material&&o.material.map===frontTex);
 AL17.n.fixFront=fix(frM,edges.filter(e=>!e.b.glass));AL17.n.fixSign=fix(hsM,edges);
 if(typeof SF9!=='undefined')AL17.n.fixSF9=SF9.M.map(m=>{const n=m.geometry.attributes.position.count/6,ks=[...new Set(edges.filter(e=>e.sf9).map(e=>e.sf9))];for(const k of ks){const L=edges.filter(e=>e.sf9===k);if(L.length===n){const e=L[0],p=m.geometry.attributes.position;if(Math.hypot(p.getX(0)-e.a[0],p.getZ(0)-e.a[1])<.3)return fix(m,L)}}return -1}).join();
 // ---- 앞면 그림 8칸(1024×1024 한 장) ----
 const W=512,H=384,cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const A=cv.getContext('2d'),F='"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
 const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},txt=(g,s,x,y,sz,c,al='center',mw=999,w=800)=>{g.font=`${w} ${sz}px ${F}`;const k=g.measureText(s).width;if(k>mw)g.font=`${w} ${sz*mw/k}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
 const shell=(g,wall='#4a4138')=>{R(g,'#2b2620',0,0,W,H);R(g,wall,10,26,492,350);const s=g.createLinearGradient(0,0,0,30);s.addColorStop(0,'#a9adb1');s.addColorStop(1,'#7d8286');g.fillStyle=s;g.fillRect(0,0,W,30);for(let y=4;y<30;y+=5)R(g,'rgba(0,0,0,.22)',0,y,W,1.5);R(g,'#8a8378',0,0,6,H);R(g,'#8a8378',506,0,6,H);R(g,'#6f675c',0,374,W,10)};
 const warm=(g,a=.3,b=a>=.3)=>{for(const x of[90,256,422]){const q=g.createRadialGradient(x,52,2,x,52,120);q.addColorStop(0,'rgba(255,226,170,'+a+')');q.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=q;g.fillRect(x-120,30,240,150);if(b){g.fillStyle='#fff3d2';g.beginPath();g.arc(x,50,6,0,7);g.fill()}}const v=g.createLinearGradient(0,250,0,H);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,14,10,.34)');g.fillStyle=v;g.fillRect(0,250,W,H-250)};
 const tee=(g,x,y,w,h,c)=>{R(g,'#c9c9c9',x+w/2-1,y-8,2,9);g.fillStyle=c;g.beginPath();g.moveTo(x+w*.3,y);g.quadraticCurveTo(x+w*.5,y+h*.09,x+w*.7,y);g.lineTo(x+w,y+h*.16);g.lineTo(x+w*.9,y+h*.36);g.lineTo(x+w*.8,y+h*.31);g.lineTo(x+w*.8,y+h);g.lineTo(x+w*.2,y+h);g.lineTo(x+w*.2,y+h*.31);g.lineTo(x+w*.1,y+h*.36);g.lineTo(x,y+h*.16);g.closePath();g.fill();R(g,'rgba(0,0,0,.13)',x+w*.68,y+h*.12,w*.12,h*.88)};
 const CC=['#f4f2ec','#1f2126','#c23a35','#33507d','#d9a441','#5c7a5a','#8b8f96','#e7b7bd','#6b3f57','#dcd3c0'];
 const boards=(g,L,y=36,bg='#fbf8f0')=>{const w=488/L.length;L.forEach(([n,p],i)=>{R(g,bg,14+i*w,y,w-6,44);R(g,'rgba(0,0,0,.2)',14+i*w,y+42,w-6,2);txt(g,n,14+i*w+(w-6)/2,y+15,19,'#8a1f17','center',w-14);if(p)txt(g,(+p).toLocaleString()+'원',14+i*w+(w-6)/2,y+33,14,'#333','center',w-14,600)})};
 const menu=k=>(CAT[k]||[]).map(r=>r.split('|')).filter(r=>+r[1]).slice(0,4).map(r=>[r[0].replace(/ 1인분| 5개| 10개/,''),r[1]]);
 const steel=(g,y,h)=>{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#e4e8ea');q.addColorStop(.12,'#aab1b6');q.addColorStop(1,'#7c848a');g.fillStyle=q;g.fillRect(10,y,492,h);R(g,'rgba(255,255,255,.4)',10,y,492,3)};
 const bowl=(g,x,y,r,c,in_)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-r,y);g.quadraticCurveTo(x-r*.7,y+r*.8,x,y+r*.8);g.quadraticCurveTo(x+r*.7,y+r*.8,x+r,y);g.fill();g.fillStyle=in_;g.beginPath();g.ellipse(x,y,r,r*.3,0,0,7);g.fill()};
 const DR=[
  g=>{shell(g,'#5a4d40');for(const y of[62,176]){R(g,'#9a9a9a',14,y-9,484,3);for(let x=16;x<470;){const w=40+rr()*14;tee(g,x,y,w,84+rr()*16,pk(CC));x+=w*.82}}R(g,'#7a5c3e',12,302,488,8);R(g,'#5f452d',12,310,488,64);for(let x=20;x<480;x+=50){const c=pk(CC);for(let i=0;i<4;i++)R(g,i%2?c:pk(CC),x,293-i*9,42,8)}warm(g)},
  g=>{shell(g,'#574b3f');for(let r=0;r<3;r++){const y=140+r*78;R(g,'#7d6a55',12,y,488,6);for(let x=18;x<480;){const k=rr(),c=pk(['#b5432f','#d9a441','#33507d','#7a8f5a','#e6ddca','#8a5a3a','#c97f8f','#2f3136']);
     if(k<.4){const w=34+rr()*16,h=32+rr()*18;g.fillStyle=c;g.beginPath();g.moveTo(x+4,y-h);g.lineTo(x+w-4,y-h);g.lineTo(x+w,y);g.lineTo(x,y);g.fill();g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(x+w/2,y-h,w*.24,Math.PI,0);g.stroke();R(g,'rgba(255,255,255,.25)',x+w/2-4,y-h*.6,8,4);x+=w+6}
     else if(k<.75){const w=28+rr()*22,h=26+rr()*24;R(g,c,x,y-h,w,h);R(g,'rgba(0,0,0,.2)',x+w-3,y-h,3,h);R(g,'rgba(255,255,255,.6)',x+4,y-h+7,w-10,5);x+=w+5}
     else{for(let i=0;i<5;i++)R(g,pk(CC),x,y-8-i*8,40,7);x+=46}}}for(let x=20;x<490;x+=34){const c=pk(['#c23a35','#d9a441','#e7b7bd','#5c7a5a','#33507d','#f4f2ec']);R(g,c,x,36,20,44);R(g,'rgba(0,0,0,.12)',x+14,36,6,44)}warm(g)},
  g=>{shell(g,'#d8cbb3');R(g,'#b9a98e',10,150,492,3);boards(g,menu('r_galchi'));const h=g.createLinearGradient(0,92,0,140);h.addColorStop(0,'#c9cfd3');h.addColorStop(1,'#8b9297');g.fillStyle=h;g.beginPath();g.moveTo(40,92);g.lineTo(472,92);g.lineTo(500,140);g.lineTo(12,140);g.fill();
    steel(g,236,140);for(let r=0;r<2;r++)for(let x=44+r*22;x<480;x+=46){const y=226+r*26-8;g.fillStyle='rgba(70,140,255,.6)';g.fillRect(x-12,y+17,24,4);bowl(g,x,y,18,'#2a2421','#b5341f');g.fillStyle='#e8dfc9';g.fillRect(x-9,y-3,8,4);g.fillStyle='#4f7a3a';g.fillRect(x+2,y-1,7,3)}
    for(let k=0;k<3;k++){g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(100+k*150,180,54,26,0,0,7);g.fill()}for(let i=0;i<9;i++){g.fillStyle=i%2?'#b98a4e':'#8f9aa0';g.beginPath();g.ellipse(60+i*48,312+(i%3)*5,24,7,.1,0,7);g.fill();R(g,'rgba(60,35,15,.5)',48+i*48,311+(i%3)*5,20,2)}warm(g,.22)},
  g=>{shell(g,'#e2d8c4');boards(g,menu('r_kal'));R(g,'#9a8260',12,164,488,6);R(g,'rgba(0,0,0,.15)',12,170,488,5);steel(g,214,96);for(let x=48;x<480;x+=58)bowl(g,x,204,24,'#b9c0c5',pk(['#e9e2cf','#c2452f','#e9e2cf','#4f6b3a']));g.fillStyle='#2a4fb0';g.beginPath();g.moveTo(24,128);g.lineTo(120,128);g.lineTo(106,164);g.lineTo(38,164);g.fill();g.fillStyle='#4f8a3a';g.beginPath();g.ellipse(72,127,44,11,0,0,7);g.fill();for(const x of[180,260,340]){R(g,'#c7a24a',x,112,58,52);R(g,'#e6c76e',x,112,58,7);R(g,'rgba(0,0,0,.18)',x+44,112,14,52)}g.fillStyle='rgba(255,255,255,.22)';for(const x of[210,290,370]){g.beginPath();g.ellipse(x,98,30,14,0,0,7);g.fill()}
    R(g,'#7a5230',16,330,480,14);for(const x of[40,250,456])R(g,'#5b3b20',x,344,12,30);warm(g,.2)},
  g=>{shell(g,'#eef2f4');R(g,'#1f4fa8',10,30,492,34);txt(g,'안경 · 콘택트렌즈',256,48,22,'#ffffff');for(let r=0;r<4;r++){const y=100+r*44;R(g,'#cfd8dd',18,y+20,476,4);for(let x=34;x<470;x+=44){g.strokeStyle=pk(['#222','#5a3a22','#8a6a3a','#2f4f7f','#9a2f2f']);g.lineWidth=3;for(const o of[0,18]){g.beginPath();g.ellipse(x+7+o,y+9,8,6,0,0,7);g.stroke()}}}R(g,'#b9c4ca',12,282,488,92);R(g,'rgba(255,255,255,.7)',12,282,488,5);R(g,'#94a1a8',12,330,488,2);warm(g,.18)},
  g=>{shell(g,'#d9cdb8');boards(g,[...menu('r_gamegol').slice(0,1),...menu('r_hyoja').slice(0,1)].map((r,i)=>[i?'찐빵':'왕만두','']).concat([['꽈배기','']]));steel(g,230,146);for(let k=0;k<5;k++)for(let j=0;j<4;j++){R(g,j%2?'#c9a467':'#b8915a',26+k*96,210-j*24,78,21);R(g,'#8d6a3a',26+k*96,228-j*24,78,3)}for(let i=0;i<22;i++){g.fillStyle='#f6efdf';g.beginPath();g.ellipse(30+(i%11)*45,262+(i/11|0)*30,17,12,0,0,7);g.fill();R(g,'rgba(140,110,70,.35)',26+(i%11)*45,254+(i/11|0)*30,8,2)}for(let i=0;i<10;i++){g.strokeStyle='#b9762f';g.lineWidth=9;g.beginPath();g.moveTo(24+i*48,336);g.lineTo(54+i*48,328);g.stroke();g.strokeStyle='#e0a65a';g.lineWidth=2;g.stroke()}g.fillStyle='rgba(255,255,255,.25)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(65+k*96,120,34,18,0,0,7);g.fill()}warm(g,.2)},
  g=>{R(g,'#5a534a',0,0,W,H);R(g,'#8f959a',10,18,492,356);for(let y=18;y<374;y+=9){R(g,'rgba(0,0,0,.20)',10,y,492,2);R(g,'rgba(255,255,255,.16)',10,y+2,492,1.5)}R(g,'#6b7075',10,356,492,18);R(g,'#4a4e52',240,362,32,7);const v=g.createLinearGradient(0,18,0,H);v.addColorStop(0,'rgba(0,0,0,.22)');v.addColorStop(.3,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(50,40,28,.3)');g.fillStyle=v;g.fillRect(10,18,492,356);R(g,'#777066',0,0,W,18)},
  g=>{shell(g,'#d6c8ae');for(let r=0;r<3;r++)R(g,'#a58b66',14,120+r*50,300,4);for(let i=0;i<24;i++)bowl(g,34+(i%8)*36,108+(i/8|0)*50,13,'#e9e6df','#f8f6f0');R(g,'#8a5f3c',10,262,492,114);R(g,'#6d482c',10,262,492,5);R(g,'#c9ced1',330,96,160,120);R(g,'#99a1a6',330,150,160,3);for(const x of[60,200,340]){R(g,'#a77a4c',x,292,104,10);for(const o of[16,52,88]){g.fillStyle='#dfe2e4';g.beginPath();g.ellipse(x+o,289,13,5,0,0,7);g.fill()}}txt(g,'식사됩니다',256,52,26,'#8a1f17');warm(g,.25)}];
 const CELL={clothes:0,goods:1,galchi:2,kal:3,optic:4,mandu:5,shut:6,resto:7};
 DR.forEach((f,i)=>{A.save();A.translate((i%2)*512,(i>>1)*256);A.beginPath();A.rect(0,0,512,256);A.clip();A.scale(1,256/H);f(A);A.restore()});
 const tex=new THREE.CanvasTexture(cv);tex.anisotropy=Math.min(8,maxAniso);const fm=new THREE.MeshLambertMaterial({color:'#ffffff',map:tex,emissive:new THREE.Color('#ffd27a'),emissiveMap:tex,emissiveIntensity:0});
 // ---- 벽마다 채울 앞면 고르기 ----
 const near=(id,m,r)=>{const f=FP[id];return !!f&&Math.hypot(m[0]-f.px,m[1]-f.pz)<r},SPOT=[['galchi',46],['kal',46],['mandu',42],['hyoja',46],['hotteok',46],['bwon',38],['station',50],['optic',50],['opt007',46],['camera',46],['main',62],['dokkaebi',34],['scarf',30],['daedo',30],['flower',34]];
 const food=m=>near('galchi',m,24)?'galchi':near('kal',m,24)?'kal':near('mandu',m,14)||near('hyoja',m,16)?'mandu':'resto';
 const had=new Set(edges.map(e=>e.a.join()+'|'+e.c.join())),S=[],inn=(m)=>SPOT.some(([id,r])=>near(id,m,r));
 const gapOf=(m,n)=>{let g=0;for(let t=.2;t<6;t+=.2){if(bldAt(m[0]+n[0]*t,m[1]+n[1]*t))break;g=t}return g};
 edges.forEach((e,i)=>{if(!inn(e.m))return;const glassFront=e.b.glass&&e.b.gf&&segDist(e.b.gf.x,e.b.gf.z,e.a,e.c)[0]-e.len*.05;let c=null;
  if(e.b.glass){let best=1e9,be=null;for(const q of edges)if(q.b===e.b){const d=segDist(e.b.gf.x,e.b.gf.z,q.a,q.c)[0]-q.len*.05;if(d<best){best=d;be=q}}if(be===e){e.al17='glass';return}}
  if(e.kind==='restaurant'){c=food(e.m);if(c==='resto'&&!e.b.glass)c=null}else if(e.sf9)c=null;else if(e.kind==='clothes')c='clothes';else if(e.kind==='optician')c='optic';else if(e.kind==='jewelry'||e.kind==='other'||e.kind==='supermarket')c='goods';else if(e.b.glass)c='goods';
  S.push({a:e.a,c:e.c,d:e.d,n:e.n,m:e.m,len:e.len,b:e.b,cell:c,gap:gapOf(e.m,e.n),old:i,kind:e.kind,o:.14})});
 let filled=0;for(const b of blds)for(let i=0;i<b.p.length;i++){const a=b.p[i],c=b.p[(i+1)%b.p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<1.4||had.has(a.join()+'|'+c.join()))continue;const m=[(a[0]+c[0])/2,(a[1]+c[1])/2];if(!inn(m))continue;const d=[(c[0]-a[0])/L,(c[1]-a[1])/L];let n=[d[1],-d[0]];if(pip(m[0]+n[0]*.3,m[1]+n[1]*.3,b.p))n=[-n[0],-n[1]];
  const g=gapOf(m,n);if(g<.9)continue;const k=nearestKind(m[0],m[1]),s=hash(Math.round(m[0]*7),Math.round(m[1]*7));let cell=k==='restaurant'?food(m):k==='clothes'?'clothes':k==='optician'?'optic':'goods';if(g<2||s<.22)cell='shut';S.push({a,c,d,n,m,len:L,b,cell,gap:g,old:-1,kind:k,o:b.glass?.14:.06});filled++}
 AL17.n.filled=filled;
 // ---- 앞면 한 덩어리: 약 4 m마다 한 칸 ----
 const P=[],U=[];const quad=(p,q,h0,h1,n,o,r,PP=P,UU=U)=>{const A1=[p[0]+n[0]*o,h0,p[1]+n[1]*o],B1=[q[0]+n[0]*o,h0,q[1]+n[1]*o],C1=[B1[0],h1,B1[2]],D1=[A1[0],h1,A1[2]];PP.push(...A1,...B1,...C1,...A1,...C1,...D1);UU.push(r[0],r[1],r[2],r[1],r[2],r[3],r[0],r[1],r[2],r[3],r[0],r[3])};
 const rect=c=>{const x=c%2,y=c>>1,e=.003;return[x*.5+e,1-(y+1)*.25+e,(x+1)*.5-e,1-y*.25-e]};
 const at=(s,t)=>[s.a[0]+s.d[0]*t,s.a[1]+s.d[1]*t],ends=s=>s.d[0]*s.n[1]-s.d[1]*s.n[0]>0;
 for(const s of S){if(!s.cell)continue;const k=Math.max(1,Math.round(s.len/4)),w=s.len/k;for(let i=0;i<k;i++){let r=rect(CELL[s.cell]);if(w<2.6){const u=(r[2]-r[0])*w/4;r=[r[0],r[1],r[0]+u,r[3]]}const p=at(s,i*w),q=at(s,(i+1)*w);ends(s)?quad(p,q,0,3,s.n,s.o,r):quad(q,p,0,3,s.n,s.o,r)}}
 const mk=(PP,UU,mat,cast,CC2)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(PP,3));if(UU)g.setAttribute('uv',new THREE.Float32BufferAttribute(UU,2));if(CC2)g.setAttribute('color',new THREE.Float32BufferAttribute(CC2,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=true;m.name='al17f';m.userData.pg=1;scene.add(m);EO.mgates.push(m);m.visible=era==='now';return m};
 const G=AL17.G={};G.front=mk(P,U,fm,false);G.front.onBeforeRender=()=>{fm.emissiveIntensity=frontMat.emissiveIntensity};
 // ---- 차양: 드림(앞자락)과 받침대, 새로 채운 넓은 벽에는 차양도 ----
 const AP=[],AU=[],LP=[],LC=[],tc2=new THREE.Color(),v=new THREE.Vector3(),m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),eu=new THREE.Euler(),sv=new THREE.Vector3(1,1,1);
 const put=(geo,col,x,y,z,ry=0,rx=0,rz=0)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position;m4.compose(v.set(x,y,z).clone(),q4.setFromEuler(eu.set(rx,ry,rz,'YXZ')),sv);tc2.set(col);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4);LP.push(v.x,v.y,v.z);LC.push(tc2.r,tc2.g,tc2.b)}};
 const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cy=(r,R2,h,n=8)=>new THREE.CylinderGeometry(r,R2,h,n);let nA=0,nV=0;
 const awnQ=(A1,B1,C1,D1,L,v0,v1)=>{AP.push(...A1,...B1,...C1,...A1,...C1,...D1);AU.push(0,v1,L,v1,L,v0,0,v1,L,v0,0,v0)};
 const O=(s,t,o,y)=>{const p=at(s,t);return[p[0]+s.n[0]*o,y,p[1]+s.n[1]*o]};
 for(const s of S){const ei=s.old,has=ei>=0&&hash(ei,11)<.85,mkA=!has&&ei<0&&s.cell&&s.cell!=='shut'&&s.gap>3.4&&s.len>2.4;if(!has&&!mkA)continue;const row=ei>=0?Math.floor(hash(ei,5)*5):Math.floor(hash(Math.round(s.m[0]*3),Math.round(s.m[1]*3))*5),v0=1-(row+1)/5+.01,v1=1-row/5-.01,t0=.2,t1=s.len-.2;
  if(mkA){awnQ(O(s,t0,.08,3.15),O(s,t1,.08,3.15),O(s,t1,1.7,2.6),O(s,t0,1.7,2.6),s.len,v0,v1);s.awn=1;nA++}else s.awn=1;
  awnQ(O(s,t0,1.7,2.6),O(s,t1,1.7,2.6),O(s,t1,1.72,2.36),O(s,t0,1.72,2.36),s.len,v0+(v1-v0)*.35,v1-(v1-v0)*.35);nV++;
  const ry=Math.atan2(s.n[0],s.n[1]);for(const t of[t0+.05,t1-.05]){const p=O(s,t,.86,2.62);put(bx(.035,.035,1.66),'#6b6f73',p[0],p[1],p[2],ry,.24)}}
 const awm=scene.children.find(o=>o.isMesh&&o.material&&o.material.map===stripeTex);G.awn=mk(AP,AU,awm.material,true);AL17.n.awn=nA;AL17.n.val=nV;
 // ---- 길가 진열대와 조리대: 벽에서 45 cm 안쪽 ----
 let nT=0,nK=0;const base=(s,t,w,col,top,h=.78,dp=.36)=>{const ry=Math.atan2(s.n[0],s.n[1]),o=s.o+dp/2+.01,p=O(s,t,o,0);put(bx(w,h,dp),col,p[0],h/2,p[2],ry);put(bx(w+.04,.04,dp+.04),top,p[0],h+.02,p[2],ry);(AL17.rect=AL17.rect||[]).push([p[0],p[2],w/2+.02,dp/2+.02,ry]);return[ry,o,h+.04]};
 const on=(s,t,o,y,geo,col,ry)=>{const p=O(s,t,o,y);put(geo,col,p[0],p[1],p[2],ry)};
 const pot=cy(.1,.085,.1,7),red=cy(.088,.088,.012,7),fish=bx(.3,.03,.075),tray=bx(.42,.03,.3),stm=cy(.17,.17,.12,8),bun=new THREE.IcosahedronGeometry(.055,0),bw=cy(.14,.07,.08,7),bwi=cy(.125,.125,.012,7),tw=bx(.2,.04,.05);
 for(const s of S){if(s.gap<3||s.cell==='shut')continue;const e=s.old>=0?edges[s.old]:null,c=s.cell;
  if(c==='galchi'||c==='kal'||c==='mandu'){for(let t=.5+rr()*.3;t+2.2<s.len-.3;t+=4){const w=2.2,[ry,o,y]=base(s,t+w/2,w,'#aab1b6','#dfe4e7');nK++;
    if(c==='galchi'){for(let i=0;i<5;i++)for(const k of[-.085,.09]){on(s,t+.18+i*.26,o+k,y+.05,pot,'#2a2421',ry);on(s,t+.18+i*.26,o+k,y+.1,red,i%3?'#b5341f':'#e2b04a',ry)}on(s,t+1.85,o,y+.015,tray,'#c9ced1',ry);for(let i=0;i<7;i++)on(s,t+1.85+(rr()-.5)*.08,o-.1+(i%4)*.065,y+.045+(i>3?.032:0),fish,i%2?'#a8763c':'#8f8577',ry)}
    else if(c==='kal'){for(let i=0;i<7;i++){on(s,t+.18+i*.3,o+(i%2?.05:-.05),y+.04,bw,'#c3c9cd',ry);on(s,t+.18+i*.3,o+(i%2?.05:-.05),y+.078,bwi,pk(['#efe7d2','#c2452f','#efe7d2','#56743c']),ry)}}
    else{for(let i=0;i<3;i++)for(let j=0;j<4;j++)on(s,t+.24+i*.38,o,y+.06+j*.125,stm,j%2?'#c9a467':'#b8915a',ry);on(s,t+1.55,o,y+.015,tray,'#c9ced1',ry);for(let i=0;i<8;i++)on(s,t+1.41+(i%4)*.095,o-.07+(i>3?.12:0),y+.06,bun,'#f6efdf',ry);on(s,t+1.98,o,y+.015,bx(.36,.03,.3),'#c9ced1',ry);for(let i=0;i<6;i++)on(s,t+1.9+(i%2)*.17,o-.09+(i/2|0)*.09,y+.05,tw,'#b9762f',ry)}}}
  else if((c==='clothes'||c==='goods')&&s.awn&&(e?!e.sf9:true)){for(let t=.6+rr();t+1.8<s.len-.3;t+=4.4+rr()*2){const w=1.8,[ry,o,y]=base(s,t+w/2,w,pk(['#7a5c3e','#33507d','#8a2f2a','#4a4f55']),'#e9e4d8',.62);nT++;for(let i=0;i<5;i++){const n=1+(rr()*2|0);let y0=y;for(let j=0;j<n;j++){const h=.05+rr()*.07;on(s,t+.2+i*.35,o+(rr()-.5)*.04,y0+h/2,bx(.28,h,.27),pk(CC),ry);y0+=h}}}}}
 AL17.n.table=nT;AL17.n.cook=nK;
 // ---- 칼국수 골목: 게임 설명과 같이 지붕을 씌운 골목. 반투명 지붕 한 장과 살대 ----
 {const k=FP.kal,RP=[];let n=0;for(let x=k.px-9;x<k.px+13;x+=1){const hit=z0=>{for(let t=0;t<5;t+=.1)if(bldAt(x,k.pz+z0*t))return k.pz+z0*t;return null},a=hit(-1),b=hit(1),x2=x+1;if(a==null||b==null||b-a<1.5||b-a>7)continue;const y=4.75;RP.push(x,y,a,x,y+.0,b,x2,y,b,x,y,a,x2,y,b,x2,y,a);if(n%3===0)put(bx(.06,.09,b-a),'#7d8388',x,y-.06,(a+b)/2);n++}AL17.n.roof=n;
  if(n){G.roof=mk(RP,null,new THREE.MeshLambertMaterial({color:'#dfeaf0',transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}),false)}}
 // 진열대·조리대·받침대는 60 m 칸으로 나눠 묶고, 먼 떨어진 칸은 그리지 않는다(삼각형 줄이기)
 {const lm=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),K=new Map();for(let i=0;i<LP.length;i+=9){const k=Math.floor(LP[i]/60)+','+Math.floor(LP[i+2]/60);if(!K.has(k))K.set(k,[[],[]]);const[a,b]=K.get(k);for(let j=0;j<9;j++){a.push(LP[i+j]);b.push(LC[i+j])}}
  const L=[];for(const[a,b]of K.values()){const m=mk(a,null,lm,true,b);m.geometry.computeBoundingSphere();L.push(m)}G.lumps=L;AL17.n.lump=L.length+'/'+(LP.length/9|0);
  const near2=()=>{const now=era==='now';for(const m of L){const c=m.geometry.boundingSphere;m.visible=now&&Math.hypot(c.center.x-pos.x,c.center.z-pos.z)<c.radius+45}};AL17.near=near2;near2();setInterval(near2,500)}
 // ---- 차양 밑에 걸어 둔 옷(2024·2026 사진): 옷가게 앞에만 ----
 {const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');for(let i=0;i<8;i++)tee(g,i*64+4,14,56,108,CC[i]);const t=new THREE.CanvasTexture(c),HP=[],HU=[];let n=0;
  for(const s of S){const e=s.old>=0?edges[s.old]:null;if(s.kind!=='clothes'||!s.awn||s.gap<3)continue;for(let x=.5;x<s.len-.9;x+=.52){if(rr()<.18)continue;const i=(rr()*8)|0,o=.78+rr()*.05,p=at(s,x),q=at(s,x+.5),y=1.52;const r=[i/8,0,(i+1)/8,1];ends(s)?quad(p,q,y,y+.92,s.n,o,r,HP,HU):quad(q,p,y,y+.92,s.n,o,r,HP,HU);n++}}
  AL17.n.cloth=n;if(n)G.cloth=mk(HP,HU,new THREE.MeshLambertMaterial({color:'#ffffff',map:t,alphaTest:.5,side:THREE.DoubleSide}),false)}
 // ---- 2층 간판(2024·2026 사진처럼 위층까지): 이미 있는 간판 그림을 다시 쓴다 ----
 if(hsM){const SP=[],SU=[];let n=0;for(const s of S){if(s.old<0||s.gap<3.4||s.b.h<9||s.len<4||hash(s.old,31)>.55)continue;const T=TRADE[s.kind]||[],w0=T[Math.floor(hash(s.old,33)*T.length)],[bg]=SC[s.kind]||SC.other,r=hAtlas.map.get(w0+'|'+bg);if(!r)continue;const w=Math.min(s.len-.6,4.6),t0=Math.min(s.len-w,Math.max(1.3,(s.len-w)*hash(s.old,35))),y=5.35;const p=at(s,t0),q=at(s,t0+w);ends(s)?quad(p,q,y,y+.95,s.n,.12,r,SP,SU):quad(q,p,y,y+.95,s.n,.12,r,SP,SU);n++}AL17.n.sign2=n;if(n)G.sign2=mk(SP,SU,hsM.material,false)}
 AL17.S=S;AL17.okF=1})()}catch(e){console.warn('AL17 front',e);AL17.errF=String(e&&e.message||e)}AL17.soft()},0);
