// ========== PK25: 숭례문 낱개 부재와 옛 시대 좌판 묶음 합치기 (그리기 호출 줄이기) — 배경팀, 2026-12-25 ==========
// 전략팀 v12.0 계획 3번(1897년 광장의 그리기 호출 여유 만들기). 겉모습은 그대로 두고, 같은 재질·같은 그림자 설정의 낱개를 한 덩어리로 묶는다.
//  1) 숭례문: 문루 기둥 28개, 지붕 마루 장식 등 낱개 메시를 재질별 한 덩어리로(모든 시대에 해당).
//  2) 옛 시대 좌판: BG17이 좌판마다 한두 덩어리로 묶어 둔 것(bg17pack)을 60 m 칸·재질별로 다시 묶는다.
// 원래 메시는 지우거나 옮기지 않고 그 자리에 둔 채 그리기 층(layers)만 비워 화면·그림자에서 빠지게 한다(바닥 자리 목록 NOWALK은 원래 메시를 그대로 읽는다).
// 다른 코드가 원래 메시나 묶은 덩어리의 보이기·재질·자리·층을 바꾸면 0.5초 안에 알아채고 그 묶음을 풀어 원래대로 돌린다(PK25.n.undo에 횟수).
// 끄기: 주소 끝 #pk=old 또는 localStorage ndm-pk25="off". 숭례문만 끄기 #pk=nogate, 좌판만 끄기 #pk=nostall.
const PK25={on:(()=>{try{return !/[#&]pk=old/.test(location.hash)&&localStorage.getItem('ndm-pk25')!=='off'}catch(e){return true}})(),n:{undo:0},sets:[]};window.PK25=PK25;
if(PK25.on)try{(()=>{
 const OBR=THREE.Object3D.prototype.onBeforeRender,HS=location.hash,GATE=!/[#&]pk=nogate/.test(HS),STALL=!/[#&]pk=nostall/.test(HS);
 const v=new THREE.Vector3(),m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),inv=new THREE.Matrix4();
 const plain=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&o.visible&&o.frustumCulled&&o.renderOrder===0&&(o.layers.mask===1||o.layers.mask===32)&&!Array.isArray(o.material)&&!o.material.transparent&&o.onBeforeRender===OBR
  &&o.geometry&&o.geometry.attributes.position&&o.geometry.attributes.normal&&!Object.keys(o.geometry.morphAttributes||{}).length&&!Object.keys(o.userData).length&&o.matrixWorld.determinant()>0;
 const keyOf=o=>o.material.uuid+'|'+(+o.castShadow)+(+o.receiveShadow);
 // P 아래(바로 아래이거나 한 단계 묶음 아래)의 메시 목록 L을 P의 좌표로 구워 한 덩어리로 만든다
 const merge=(P,L,name)=>{const mt=L[0].material,A=['position','normal'];
  if(L.every(o=>o.geometry.attributes.uv))A.push('uv');else if(mt.map||mt.normalMap||mt.emissiveMap||mt.alphaMap)return null;
  if(L.every(o=>o.geometry.attributes.color))A.push('color');else if(mt.vertexColors)return null;
  P.updateMatrixWorld(true);inv.copy(P.matrixWorld).invert();let nv=0;const gs=L.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;nv+=g.attributes.position.count;return g});
  const B={};for(const k of A)B[k]=new Float32Array(nv*(k==='uv'?2:3));let q=0;
  L.forEach((o,i)=>{const g=gs[i],a=g.attributes,p=a.position;m4.multiplyMatrices(inv,o.matrixWorld);n3.getNormalMatrix(m4);
   for(let j=0;j<p.count;j++,q++){v.fromBufferAttribute(p,j).applyMatrix4(m4).toArray(B.position,q*3);v.fromBufferAttribute(a.normal,j).applyMatrix3(n3).normalize().toArray(B.normal,q*3);
    if(B.uv){B.uv[q*2]=a.uv.getX(j);B.uv[q*2+1]=a.uv.getY(j)}if(B.color){B.color[q*3]=a.color.getX(j);B.color[q*3+1]=a.color.getY(j);B.color[q*3+2]=a.color.getZ(j)}}
   if(g!==o.geometry)g.dispose()});
  const ge=new THREE.BufferGeometry();for(const k of A)ge.setAttribute(k,new THREE.BufferAttribute(B[k],k==='uv'?2:3));
  const m=new THREE.Mesh(ge,mt);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;m.name=name;P.add(m);
  const set={P,m,mt,cs:m.castShadow,rs:m.receiveShadow,it:L.map(o=>{const G=o.parent;return{o,G,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone(),gp:G.position.clone(),gq:G.quaternion.clone(),gs:G.scale.clone()}})};
  for(const o of L)o.layers.mask=0;PK25.sets.push(set);return set};
 // 풀기: 묶은 덩어리를 빼고 원래 메시를 다시 그리게 한다. 그 사이 덩어리에 생긴 바뀜(숨김·재질·그림자)은 원래 메시에 옮겨 준다.
 const undo=(set,why)=>{set.dead=1;const m=set.m;if(m.parent)m.parent.remove(m);m.geometry.dispose();
  for(const it of set.it){const o=it.o;if(o.layers.mask===0)o.layers.mask=1;if(!m.visible)o.visible=false;if(m.material!==set.mt&&o.material===set.mt)o.material=m.material;if(m.castShadow!==set.cs)o.castShadow=m.castShadow;if(m.receiveShadow!==set.rs)o.receiveShadow=m.receiveShadow}
  PK25.n.undo++;PK25.n.why=(PK25.n.why?PK25.n.why+',':'')+m.name+':'+why};
 const check=()=>{for(const set of PK25.sets){if(set.dead)continue;const m=set.m;let why='';
   if(m.parent!==set.P)why='덩어리 옮겨짐';else if(!m.visible)why='덩어리 숨김';else if(m.material!==set.mt)why='덩어리 재질';else if(m.castShadow!==set.cs||m.receiveShadow!==set.rs)why='덩어리 그림자';
   else for(const it of set.it){const o=it.o,G=it.G;if(o.parent!==G){why='옮겨짐';break}if(!o.visible){why='숨김';break}if(o.layers.mask!==0){why='층';break}if(o.material!==set.mt){why='재질';break}
    if(!o.position.equals(it.p)||!o.quaternion.equals(it.q)||!o.scale.equals(it.s)){why='자리';break}
    if(G!==set.P&&(G.parent!==set.P||!G.visible||!G.position.equals(it.gp)||!G.quaternion.equals(it.gq)||!G.scale.equals(it.gs))){why='묶음 자리';break}}
   if(why)undo(set,why)}};
 // ---- 1) 숭례문
 const doGate=()=>{if(!GATE||typeof gate==='undefined'||gate.userData.pk25)return;gate.userData.pk25=1;gate.updateMatrixWorld(true);const B=new Map();
  for(const o of gate.children){if(!plain(o))continue;const k=keyOf(o);if(!B.has(k))B.set(k,[]);B.get(k).push(o)}
  let was=0,now=0;for(const L of B.values()){if(L.length<3)continue;const s=merge(gate,L,'pk25gate');if(s){was+=L.length;now++}}PK25.n.gate=was+'→'+now};
 // ---- 2) 옛 시대 좌판
 const doEra=(id,grp)=>{if(!STALL||!grp||grp.userData.pk25)return;if(!grp.userData.bg17p)return;grp.userData.pk25=1;grp.updateMatrixWorld(true);const B=new Map();
  for(const G of grp.children){if(!G.isGroup||!G.visible)continue;for(const o of G.children){if(o.name!=='bg17pack'||!plain(o))continue;const k=keyOf(o)+'|'+Math.floor(G.position.x/60)+','+Math.floor(G.position.z/60);if(!B.has(k))B.set(k,[]);B.get(k).push(o)}}
  let was=0,now=0;for(const L of B.values()){if(L.length<2)continue;const s=merge(grp,L,'pk25stall');if(s){was+=L.length;now++}}PK25.n['stall'+id]=was+'→'+now};
 const step=()=>{try{doGate();if(typeof ERA_G!=='undefined')for(const k in ERA_G)doEra(k,ERA_G[k]);check()}catch(e){PK25.err=String(e&&e.message||e)}};
 PK25.step=step;PK25.undoAll=()=>{for(const s of PK25.sets)if(!s.dead)undo(s,'손으로 풂')};PK25.ok=1;step();setInterval(step,500)})()}catch(e){console.warn('PK25',e);PK25.err=String(e&&e.message||e)}
// ========== PK25 end ==========
