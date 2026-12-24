// ========== NW18: 사람이 밟으면 안 되는 바닥 자리 목록 (배경팀, 2026-12-24) ==========
// 사용자 제보(2026-12-24): 시장 바닥에 펼친 깔개와 물건 위로 사람들이 지나다니고 구경꾼이 그 위에 선다.
// 배경팀은 자리 목록만 내놓고, 걸음 코드는 NPC 감정 스레드(JP21)가 이 목록을 읽어 고친다. 이 블록은 아무것도 그리지 않고 아무도 움직이지 않는다.
//   window.NOWALK = [{x,z,hw,hd,ry,era,k}]  중심(x,z), 반폭 hw·반깊이 hd(둘 다 0.3 m 여유 포함), 회전 ry(라디안, three.js의 rotation.y와 같은 방향), 시대 'now'|'1897'|'1950'|'1970'
//   점 (px,pz)가 안에 있는지: dx=px-x, dz=pz-z, lx=dx*cos(ry)-dz*sin(ry), lz=dx*sin(ry)+dz*cos(ry) 일 때 |lx|<=hw 이고 |lz|<=hd.  같은 계산: NOWALK.hit(px,pz,시대) → 그 사각형 또는 null
//   NOWALK.v 는 목록이 바뀔 때마다 1씩 는다(시대를 처음 열 때, 물건이 뒤늦게 놓일 때). k는 종류: stall(좌판 묶음) mat(깔개) thing(바닥 물건) prop(벽 발치 소품) table(길가 진열대·조리대)
// 담는 것: 옛 세 시대는 그 시대 묶음(ERA_G) 안에서 바닥에 닿아 있는 낮은 것(좌판, 깔개, 독·궤짝·함지, 앉은 상인)을 모양에서 직접 잰다. 움직이는 탈것·수레, 건물·성벽·나무처럼 높은 것, 5 m보다 큰 것은 뺀다.
//   배경팀 거리 소품(BG17)과 현재 시대 길가 진열대·조리대(AL17)는 놓을 때 적어 둔 자리를 쓴다. 현재 시대의 수레·포장마차는 게임이 이미 따로 막고 있어 넣지 않았다.
// 확인용: 주소 끝 #nowalk=show 로 열면 지금 시대의 사각형을 붉게 그린다(평소에는 그리지 않음).
const NOWALK=[];window.NOWALK=NOWALK;NOWALK.v=0;NOWALK.pad=.3;NOWALK.n={};
NOWALK.hit=(px,pz,e)=>{for(const r of NOWALK){if(r.era!==e)continue;const dx=px-r.x,dz=pz-r.z;if(Math.abs(dx)>r.R||Math.abs(dz)>r.R)continue;const c=Math.cos(r.ry),s=Math.sin(r.ry);if(Math.abs(dx*c-dz*s)<=r.hw&&Math.abs(dx*s+dz*c)<=r.hd)return r}return null};
try{(()=>{
 const PAD=NOWALK.pad,v=new THREE.Vector3(),m4=new THREE.Matrix4(),bx=new THREE.Box3(),movers=new WeakSet(),last=new WeakMap();
 const drop=e=>{for(let i=NOWALK.length-1;i>=0;i--)if(NOWALK[i].era===e)NOWALK.splice(i,1)};
 const add=(e,x,z,hw,hd,ry,k)=>{if(!(hw>0&&hd>0)||!isFinite(x+z+hw+hd+ry))return;hw+=PAD;hd+=PAD;NOWALK.push({x:+x.toFixed(2),z:+z.toFixed(2),hw:+hw.toFixed(2),hd:+hd.toFixed(2),ry:+ry.toFixed(3),era:e,k,R:+Math.hypot(hw,hd).toFixed(2)})};
 // 바닥 자국: o 아래 메시들의 꼭짓점 가운데 높이 yMax 아래 것만, ry만큼 돌린 틀에서 잰 네모. [중심x, 중심z, 반폭, 반깊이, 가장 낮은 y, 가장 높은 y]
 const foot=(o,ry,yMax=1.1)=>{const c=Math.cos(ry),s=Math.sin(ry);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9,n=0;
  const one=(g,M)=>{const p=g.attributes.position;if(!p)return;const st=Math.max(1,Math.floor(p.count/600));for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(M);if(v.y<y0)y0=v.y;if(v.y>y1)y1=v.y;if(v.y>yMax)continue;const lx=v.x*c-v.z*s,lz=v.x*s+v.z*c;if(lx<x0)x0=lx;if(lx>x1)x1=lx;if(lz<z0)z0=lz;if(lz>z1)z1=lz;n++}};
  o.traverse(q=>{if(!q.isMesh||q.isSkinnedMesh||!q.geometry)return;let a=q;while(a&&a!==o){if(!a.visible)return;a=a.parent}if(!q.visible)return;const mt=Array.isArray(q.material)?q.material[0]:q.material;if(mt&&mt.transparent&&mt.opacity<.5)return;
   if(q.isInstancedMesh){if(q.count>300)return;for(let i=0;i<q.count;i++){q.getMatrixAt(i,m4);m4.premultiply(q.matrixWorld);one(q.geometry,m4)}}else one(q.geometry,q.matrixWorld)});
  if(n<3||x1<=x0||z1<=z0)return null;const cx=(x0+x1)/2,cz=(z0+z1)/2;return[cx*c+cz*s,-cx*s+cz*c,(x1-x0)/2,(z1-z0)/2,y0,y1]};
 const okSize=f=>f&&f[4]<.35&&f[2]*2<=5&&f[3]*2<=5&&f[2]*f[3]*4>=.03;
 const scanEra=e=>{const G=typeof ERA_G!=='undefined'&&ERA_G[e];if(!G)return;G.updateMatrixWorld(true);drop(e);const mv=new Set((typeof cars!=='undefined'?cars:[]).map(c=>c.g));let nS=0,nT=0;
  for(const c of G.children){if(!c.visible||mv.has(c)||movers.has(c)||c.name==='bg17props'||c.isSprite||c.isLine||c.isPoints)continue;const ud=c.userData||{};if(ud.kind!==undefined||ud.len!==undefined||ud.pg)continue;
   const w=c.getWorldPosition(v),key=w.x.toFixed(2)+','+w.z.toFixed(2),was=last.get(c);last.set(c,key);if(was!==undefined&&was!==key){movers.add(c);continue}
   if(c.isGroup){const f=foot(c,c.rotation.y);if(!f)continue;if(f[2]*2<=7&&f[3]*2<=7){if(f[4]<.35){add(e,f[0],f[1],f[2],f[3],c.rotation.y,'stall');nS++}continue}
    for(const q of c.children){if(!q.isMesh&&!q.isGroup)continue;const h=foot(q,c.rotation.y+(q.rotation?q.rotation.y:0));if(okSize(h)&&h[5]<=2.6){add(e,h[0],h[1],h[2],h[3],c.rotation.y+q.rotation.y,h[5]<.06?'mat':'thing');nT++}}}
   else if(c.isMesh&&!c.isSkinnedMesh){if(c.isInstancedMesh){if(c.count>300)continue;if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();const b=c.geometry.boundingBox;
      for(let i=0;i<c.count;i++){c.getMatrixAt(i,m4);m4.premultiply(c.matrixWorld);bx.copy(b).applyMatrix4(m4);if(bx.min.y>=.35||bx.max.y>1.6)continue;const hw=(bx.max.x-bx.min.x)/2,hd=(bx.max.z-bx.min.z)/2;if(hw*2>5||hd*2>5||hw*hd*4<.03)continue;add(e,(bx.min.x+bx.max.x)/2,(bx.min.z+bx.max.z)/2,hw,hd,0,bx.max.y<.06?'mat':'thing');nT++}continue}
    const f=foot(c,c.rotation.y);if(!okSize(f)||f[5]>1.6)continue;const flat=f[5]<.06;if(flat&&f[2]*f[3]*4>8)continue;add(e,f[0],f[1],f[2],f[3],c.rotation.y,flat?'mat':'thing');nT++}}
  let nP=0;if(typeof BG17!=='undefined'&&BG17.rect&&BG17.rect[e]&&G.children.some(c=>c.name==='bg17props'&&c.visible))for(const r of BG17.rect[e]){add(e,r[0],r[1],r[2],r[3],r[4],'prop');nP++}
  // 다른 네모 안에 통째로 든 작은 네모는 뺀다(깔개 위의 물건 등)
  const L=NOWALK.filter(r=>r.era===e),gone=new Set();for(const a of L){if(a.k==='stall')continue;for(const b of L){if(a===b||gone.has(b)||b.hw*b.hd<=a.hw*a.hd)continue;const c=Math.cos(b.ry),s=Math.sin(b.ry),ca=Math.cos(a.ry),sa=Math.sin(a.ry);let inn=true;
    for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const lx=i*a.hw,lz=j*a.hd,px=a.x+lx*ca+lz*sa-b.x,pz=a.z-lx*sa+lz*ca-b.z;if(Math.abs(px*c-pz*s)>b.hw+.01||Math.abs(px*s+pz*c)>b.hd+.01){inn=false;break}}if(inn){gone.add(a);break}}}
  if(gone.size)for(let i=NOWALK.length-1;i>=0;i--)if(gone.has(NOWALK[i]))NOWALK.splice(i,1);
  NOWALK.n[e]='좌판 '+nS+' · 바닥 물건 '+nT+' · 소품 '+nP+' · 겹침 뺌 '+gone.size+' → '+NOWALK.filter(r=>r.era===e).length;NOWALK.v++;sig[e]=sigOf(G)};
 const scanNow=()=>{drop('now');let n=0;if(typeof AL17!=='undefined'&&AL17.rect)for(const r of AL17.rect){add('now',r[0],r[1],r[2],r[3],r[4],'table');n++}NOWALK.n.now='길가 진열대·조리대 '+n;NOWALK.v++};
 const sig={},sigOf=G=>{let s=G.children.length;for(const c of G.children)if(c.visible)s+=31;return s};
 NOWALK.scan=e=>{try{e==='now'?scanNow():scanEra(e)}catch(x){console.warn('NW18 scan',x);NOWALK.err=String(x&&x.message||x)}};
 {const b0=buildEra;buildEra=function(id){const g=b0(id);NOWALK.scan(id);return g}}
 if(typeof ERA_G!=='undefined')for(const k in ERA_G)NOWALK.scan(k);
 setTimeout(()=>NOWALK.scan('now'),60);
 // 뒤늦게 놓이는 물건(시대별 이벤트 소품)과 움직이는 수레를 가려내려고, 그 시대에 있는 동안 3초마다 묶음이 달라졌는지만 본다
 let prev='';setInterval(()=>{try{if(typeof era==='undefined'||era==='now'||!ERA_G[era])return;const G=ERA_G[era];if(era!==prev){prev=era;NOWALK.scan(era);setTimeout(()=>NOWALK.scan(era),1500);return}if(sig[era]!==sigOf(G))NOWALK.scan(era)}catch(x){}},3000);
 // 확인용 그림
 let SG=null,sv=-1,se='';const show=()=>{try{if(sv===NOWALK.v&&se===era)return;sv=NOWALK.v;se=era;if(SG){scene.remove(SG);SG.geometry.dispose();SG=null}const P=[];for(const r of NOWALK){if(r.era!==era)continue;const c=Math.cos(r.ry),s=Math.sin(r.ry),q=(lx,lz)=>[r.x+lx*c+lz*s,.07,r.z-lx*s+lz*c],A=q(-r.hw,-r.hd),B=q(r.hw,-r.hd),C=q(r.hw,r.hd),D=q(-r.hw,r.hd);P.push(...A,...C,...B,...A,...D,...C)}
   if(!P.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));SG=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#ff2a2a',transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}));SG.renderOrder=9;scene.add(SG)}catch(x){}};
 NOWALK.show=show;if(/[#&]nowalk=show/.test(location.hash))setInterval(show,1000);
})()}catch(e){console.warn('NW18',e);NOWALK.err=String(e&&e.message||e)}
// ========== NW18 end ==========
