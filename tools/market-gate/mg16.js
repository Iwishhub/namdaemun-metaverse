// ========== MG16: 남대문시장 입구 대표 장면 (시안) ==========
// 근거: 게임에 실린 실제 사진 img/gate6.jpg(Wikimedia Commons "남대문시장, gate 6", 2009, CC BY-SA 2.0)에서 확인한 것만 넣는다:
//  둥근 파란 기둥과 파란 테두리 간판(위는 남색 띠에 영문과 한자, 아래는 흰 바탕에 검은 한글), 기둥 옆 진입금지 표지,
//  문 옆 전봇대와 변압기·늘어진 전선, 문 뒤의 소나무, 길가의 파라솔 좌판. 놓은 자리와 개수는 연출이다.
//  사진 꼭대기의 '6 GATE' 표지는 이 입구가 몇 번 게이트인지 확인하지 못해 넣지 않았다. 끄기: #mgate=old 또는 localStorage ndm-mg16="off".
const MG16={on:(()=>{try{return !/[#&]mgate=old/.test(location.hash)&&localStorage.getItem('ndm-mg16')!=='off'}catch(e){return true}})(),n:{}};window.MG16=MG16;
if(MG16.on)try{(()=>{
 const gg=EO.mgates.filter(o=>o.isGroup&&o.children.some(c=>c.isMesh&&c.geometry.parameters&&c.geometry.parameters.height===2.4));if(!gg.length)return;
 let G0=gg[0];for(const g of gg)if(Math.hypot(g.position.x+86,g.position.z+44)<Math.hypot(G0.position.x+86,G0.position.z+44))G0=g;
 let sd=616;const rr=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
 const posts=G0.children.filter(c=>c.isMesh&&c.geometry.parameters&&c.geometry.parameters.height===6.6),board=G0.children.find(c=>c.isMesh&&c.geometry.parameters&&c.geometry.parameters.height===2.4);
 const span=posts.length===2?Math.abs(posts[0].position.x-posts[1].position.x):8,hs=span/2;MG16.span=span;
 // ---- 기둥: 네모에서 둥근 기둥으로(같은 메시, 모양만 바꿈) ----
 {const cg=new THREE.CylinderGeometry(.27,.27,6.6,14);for(const p of posts)p.geometry=cg}
 // ---- 간판: 사진의 짜임대로 다시 그림 ----
 if(board){const W=1024,H=Math.round(W*2.4/(span+1)),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F='"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  g.fillStyle='#1d2f7a';g.fillRect(0,0,W,H);const m=H*.045,th=H*.3;g.fillStyle='#16255f';g.fillRect(m,m,W-2*m,th);
  g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.font=`800 ${th*.62}px ${F}`;g.fillText('NAM DAE MUN MARKET',m*2.4,m+th*.54);
  {const bw=W*.2,bh=th*.6,bx=W-m*2.4-bw,by=m+th*.2;g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(bx,by,bw,bh);g.textAlign='center';g.font=`700 ${bh*.62}px "Noto Serif KR",serif`;g.fillText('南大門市場',bx+bw/2,by+bh*.54)}
  g.fillStyle='#f4f4f0';g.fillRect(m,m+th+m*.6,W-2*m,H-th-m*2.6);
  g.fillStyle='#15171c';g.textAlign='center';const fs=(H-th-m*2.6)*.66;g.font=`900 ${fs}px ${F}`;const txt='남 대 문 시 장';let tw=g.measureText(txt).width;if(tw>W*.86){g.font=`900 ${fs*W*.86/tw}px ${F}`}g.fillText(txt,W/2,m+th+m*.6+(H-th-m*2.6)*.53);
  const t=new THREE.CanvasTexture(c);t.anisotropy=maxAniso;const bm=new THREE.MeshBasicMaterial({map:t}),side=new THREE.MeshLambertMaterial({color:'#1d2f7a'});
  board.material=Array.isArray(board.material)?board.material.map(x=>x&&x.map?bm:side):bm;MG16.board=board}
 // ---- 한 덩어리로 합칠 조각 모으기 ----
 const P=[],N=[],C=[],v=new THREE.Vector3(),nm=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),e=new THREE.Euler(),q=new THREE.Quaternion(),sv=new THREE.Vector3();
 const put=(geo,col,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1,colFn)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position,n=g.attributes.normal;m4.compose(v.set(x,y,z).clone(),q.setFromEuler(e.set(rx,ry,rz)),sv.set(sx,sy,sz));n3.getNormalMatrix(m4);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const ly=v.y;v.applyMatrix4(m4);nm.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();P.push(v.x,v.y,v.z);N.push(nm.x,nm.y,nm.z);const cc=colFn?colFn(i,ly):col;C.push(cc[0],cc[1],cc[2])}};
 const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cyl=(r0,r1,h,s=10)=>new THREE.CylinderGeometry(r0,r1,h,s);
 const toW=(lx,lz)=>{const cs=Math.cos(G0.rotation.y),sn=Math.sin(G0.rotation.y);return[G0.position.x+lx*cs+lz*sn,G0.position.z-lx*sn+lz*cs]},free=(lx,lz)=>{const[wx,wz]=toW(lx,lz);return!bldAt(wx,wz)};
 // 진입금지 표지: 빨간 원판에 흰 가로 막대(글자 없이)
 for(const s of[-1,1]){const x=s*(hs+.95),z=-.35;if(!free(x,z))continue;put(cyl(.04,.04,2.7,8),[.62,.64,.66],x,1.35,z);put(cyl(.36,.36,.04,20),[.86,.13,.12],x,2.55,z-.05,Math.PI/2);put(cyl(.39,.39,.03,20),[.96,.96,.94],x,2.55,z-.03,Math.PI/2);put(box(.5,.11,.02),[.98,.98,.96],x,2.55,z-.08)}
 // 전봇대: 콘크리트 기둥, 가로대, 변압기 둘, 다음 전봇대까지 늘어진 전선
 {const side=free(-(hs+2.3),-1.2)?-1:free(hs+2.3,-1.2)?1:0;if(side){const x=side*(hs+2.3),CON=[.6,.6,.58],DK=[.12,.12,.13],TR=[.5,.53,.55];const pole=(z)=>{put(cyl(.13,.19,10,10),CON,x,5,z);put(box(2.3,.1,.1),[.34,.33,.32],x,9.2,z);put(box(1.5,.09,.09),[.34,.33,.32],x,8.3,z);for(const o of[-1,0,1])put(cyl(.05,.05,.16,6),[.82,.8,.74],x+o*.95,9.33,z)};
   const zB=[24,23,26,21].find(z=>free(x,z));pole(-1.2);if(zB)pole(zB);
   for(const o of[-.34,.34]){put(cyl(.3,.3,.9,12),TR,x+o*1.05,7.55,-1.2+.42);put(cyl(.06,.06,.2,6),[.85,.83,.78],x+o*1.05,8.1,-1.2+.42)}put(box(1.6,.08,.5),[.3,.3,.3],x,7.06,-1.2+.4);
   if(zB){const cab=(dx,y,sag,th,col)=>{const n=10,z0=-1.2,z1=zB;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,ya=y-sag*4*a*(1-a),yb=y-sag*4*b*(1-b),za=z0+(z1-z0)*a,zb=z0+(z1-z0)*b,L=Math.hypot(zb-za,yb-ya);put(box(th,th,L+.02),col,x+dx,(ya+yb)/2,(za+zb)/2,-Math.atan2(yb-ya,zb-za))}};
    const CB=[.2,.2,.22];for(const o of[-.95,0,.95])cab(o,9.4,.55,.018,CB);cab(-.5,8.3,.7,.02,CB);cab(.5,8.3,.8,.02,CB);cab(0,6.9,.9,.034,[.16,.16,.17]);cab(.12,6.6,1.05,.026,CB)}
   MG16.n.pole=zB?2:1}}
 // 파라솔 좌판: 문 안쪽 길가(건물 없는 자리만). 파라솔은 색 조각이 번갈아 나오게
 {const PAL=[[[.86,.16,.14],[.96,.94,.9]],[[.14,.36,.74],[.96,.94,.9]],[[.95,.74,.16],[.95,.74,.16]],[[.86,.16,.14],[.86,.16,.14]]],GD=[[.9,.3,.25],[.95,.8,.3],[.3,.6,.4],[.3,.45,.8],[.92,.92,.88],[.85,.5,.6]];let k=0;
  for(const[sx,z]of[[-1,5.5],[1,7.5],[-1,10.5],[1,13],[-1,16]]){const x=sx*(hs+.6+rr()*.5);if(!free(x,z)||!free(x+sx*.9,z))continue;const pl=PAL[k%PAL.length],ry=(rr()-.5)*.5;
   put(cyl(.035,.035,2.5,6),[.8,.8,.8],x,1.25,z);const cg=new THREE.ConeGeometry(1.55,.55,8,1,true).toNonIndexed();put(cg,null,x,2.6,z,0,ry,0,1,1,1,(i)=>pl[(i/6|0)%2]);put(cyl(.05,.05,.12,6),[.9,.9,.9],x,2.9,z);
   put(box(1.5,.72,.85),k%2?[.2,.4,.72]:[.78,.2,.18],x+sx*.15,.36,z+.1,0,ry);put(box(1.56,.04,.9),[.93,.92,.88],x+sx*.15,.74,z+.1,0,ry);
   for(let i=0;i<7;i++){const c=GD[(rr()*GD.length)|0],w=.16+rr()*.16;put(box(w,.1+rr()*.14,w),c,x+sx*.15+(rr()-.5)*1.2,.83,z+.1+(rr()-.5)*.6,0,rr())}
   put(box(.34,.4,.34),[.3,.5,.75],x-sx*.95,.2,z+.55);k++}MG16.n.stall=k}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));
 const grp=new THREE.Group();grp.position.copy(G0.position);grp.rotation.y=G0.rotation.y;scene.add(grp);EO.mgates.push(grp);MG16.grp=grp;
 const mm=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,side:THREE.DoubleSide}));mm.castShadow=mm.receiveShadow=true;grp.add(mm);MG16.n.tris=P.length/9|0;
 // 소나무 두 그루: 숭례문 광장과 같은 모양을 빌려 쓴다(HR14가 켜져 있을 때만)
 if(window.HR14&&HR14.pineG){let n=0;for(const[x,z,gi,s,ry]of[[hs+3.4,3.6,1,1.2,1.1],[hs+2.2,8.2,2,1.35,3.6]]){if(!free(x,z))continue;const[tg,cg]=HR14.pineG[gi];const t=new THREE.Mesh(tg,HR14.pineM[0]),c=new THREE.Mesh(cg,HR14.pineM[1]);for(const o of[t,c]){o.position.set(x,0,z);o.rotation.y=ry;o.scale.setScalar(s);o.castShadow=true;grp.add(o)}n++}MG16.n.pine=n}
 MG16.ok=1})()}catch(e){console.warn('MG16',e);MG16.err=String(e&&e.message||e)}
