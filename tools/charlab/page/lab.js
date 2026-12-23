// Side-by-side character test: the body the game shows today (left) and the Blender-processed one (right), same motion, same light.
{
const $=i=>document.getElementById(i),stage=$('stage'),V3=THREE.Vector3,Q=THREE.Quaternion;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;stage.prepend(R.domElement);
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,.1,60);
S.add(new THREE.HemisphereLight(0xfff6e8,0xb79a78,.62));const sun=new THREE.DirectionalLight(0xfff4e2,.72);sun.position.set(2.2,4.2,3.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;const sc=sun.shadow.camera;sc.left=-3;sc.right=3;sc.top=3;sc.bottom=-3;S.add(sun);
const floor=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.ShadowMaterial({color:0x5a3a10,opacity:.28}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
// the game's own character shading (soft two-tone light, faint rim)
const LIT=THREE.ShaderChunk.lights_phong_pars_fragment.replace('float dotNL = saturate( dot( geometry.normal, directLight.direction ) );','float wNL = dot( geometry.normal, directLight.direction ); float dotNL = smoothstep( -0.12, 0.5, wNL ) * 0.78 + 0.22 * saturate( wNL * 0.5 + 0.5 );');
const hex=c=>new THREE.Color(c).convertSRGBToLinear();
function toon(c,o){const m=new THREE.MeshPhongMaterial(Object.assign({color:hex(c),shininess:6,specular:0x0c0c0c},o));m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_phong_pars_fragment>',LIT).replace('#include <envmap_fragment>','#include <envmap_fragment>\n outgoingLight += diffuseColor.rgb * 0.2 * pow( 1.0 - saturate( dot( normalize( normal ), normalize( vViewPosition ) ) ), 3.0 );')};m.customProgramCacheKey=()=>'toon';return m}
const tex=(src)=>{const t=new THREE.TextureLoader().load(src);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const inv=q=>q.clone().invert(),E=(x=0,y=0,z=0)=>new Q().setFromEuler(new THREE.Euler(x,y,z));

// ---------- the body as the game shows it today
const N=['b','thighR','shinR','thighL','shinL','uarmR','farmR','uarmL','farmL','sF','sB','head'];
const mats=new Map(),mat=(k,f)=>{let m=mats.get(k);if(!m)mats.set(k,m=f());return m};
const geoA={};
function current(who){const D=window.CURRENT[who],root=new THREE.Group(),B=D.bones.map(()=>new THREE.Bone());D.bones.forEach((b,i)=>{B[i].position.fromArray(b.t);(b.p<0?root:B[b.p]).add(B[i])});root.updateMatrixWorld(true);const sk=new THREE.Skeleton(B);
 const G=geoA[who]||(geoA[who]=D.m.map(m=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(m.p,3));if(m.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(m.uv,2));g.setIndex(m.i);if(m.n)g.setAttribute('normal',new THREE.Float32BufferAttribute(m.n,3));else g.computeVertexNormals();if(m.si){g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(m.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(m.sw,4))}return g}));
 const ms=D.m.map((m,i)=>{const o={side:m.side,skinning:!!m.si};if(m.map)Object.assign(o,{map:mat('t'+who+i,()=>tex(m.map)),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});else if(m.op)Object.assign(o,{polygonOffset:true,polygonOffsetFactor:m.op[0],polygonOffsetUnits:m.op[1]});
  const M=mat('a'+who+i,()=>toon(m.map?'#ffffff':m.c,o)),x=m.si?new THREE.SkinnedMesh(G[i],M):new THREE.Mesh(G[i],M);x.frustumCulled=false;x.castShadow=!m.map;x.receiveShadow=!m.map;if(m.map)x.renderOrder=2;if(m.si){root.add(x);x.bind(sk,new THREE.Matrix4())}else B[m.b].add(x);return x});
 const by={};N.forEach((n,i)=>by[n]=B[i]);let sit=null;if(who==='woman'&&window.CURRENT.sit&&window.CURRENT.sit.i>=0){const s=window.CURRENT.sit,i=s.i;const g=geoA.sit||(geoA.sit=(()=>{const g=G[i].clone();g.setAttribute('position',new THREE.Float32BufferAttribute(s.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(s.n,3));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(s.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(s.sw,4));return g})());sit=[ms[i],G[i],g,mat('sit',()=>{const m=toon(D.m[i].c,{skinning:true,side:2});return m}),ms[i].material]}
 return{root,tris:D.m.reduce((s,m)=>s+m.i.length/3,0),bones:11,calls:D.m.length,apply(p){by.b.position.set(0,p.y,p.z);by.b.quaternion.copy(E(p.lean));
  for(const s of['L','R']){by['thigh'+s].quaternion.copy(E(p.leg[s]-p.lean*(p.plant?1:0)));by['shin'+s].quaternion.copy(E(p.kn[s]));by['uarm'+s].quaternion.copy(E(...p.arm[s]));by['farm'+s].quaternion.copy(E(...p.el[s]))}
  const a=by.thighL.rotation.x,b=by.thighR.rotation.x;by.sF.rotation.x=Math.min(a,b);by.sB.rotation.x=Math.max(a,b);by.head.quaternion.copy(E(...p.head));
  if(p.plant){const h=.9;by.b.position.y+=h-h*Math.cos(p.lean);by.b.position.z-=h*Math.sin(p.lean)}
  if(sit){sit[0].geometry=p.sit?sit[2]:sit[1];sit[0].material=p.sit?sit[3]:sit[4]}}}}

// ---------- the new body
const RAISE=38*Math.PI/180,glb={};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const load=k=>new Promise((ok,no)=>new THREE.GLTFLoader().parse(b64(window.MODELS[k]),'',g=>ok(glb[k]=g.scene),no));
function faceTex(who,skin){return mat('face'+who,()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=skin;x.fillRect(0,0,512,512);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.flipY=false;t.anisotropy=8;const im=new Image();im.onload=()=>{const f=document.createElement('canvas');f.width=f.height=512;const y=f.getContext('2d');y.drawImage(im,0,0,512,512);y.clearRect(240,256,38,80);x.drawImage(f,0,0);t.needsUpdate=true};im.src=window.MODELS.face[who];return t})}
const COL={hair:{man:'#2b2523',woman:'#231e20'},top:{man:'#e6e2d4',woman:'#e6dfcd'},bottom:{man:'#3a3b41',woman:'#7a2a3a'},shoes:{man:'#2a211d',woman:'#f0eee8'},button:'#cfc8b8',belt:'#2a1f19',collar_white:'#f4f1e8',ribbon:'#b3323c',chima_band:'#f3eee2',under:'#f4f1ea'};
// everything but the painted face becomes one mesh with its colours on the points: two draws a person, one shared skeleton
const packs={};
function packed(who,lod){const k=who+'_'+lod;if(packs[k])return packs[k];const src=glb[k],skin=window.MODELS.skin,A={p:[],n:[],c:[],si:[],sw:[],i:[]};let face,ref,tris=0;
 src.traverse(o=>{if(!o.isSkinnedMesh)return;ref=ref||o;const g=o.geometry,n=o.material.name,at=g.attributes;tris+=g.index.count/3;if(n==='face'){face=g;return}
  const c=hex(n==='skin'?skin:(COL[n][who]||COL[n])),V=at.position.count,b=A.p.length/3,ca=at.color,cd=ca.normalized?(ca.array instanceof Uint8Array?255:65535):1,wd=at.skinWeight.normalized?(at.skinWeight.array instanceof Uint8Array?255:65535):1;
  for(let i=0;i<V;i++){A.p.push(at.position.getX(i),at.position.getY(i),at.position.getZ(i));A.n.push(at.normal.getX(i),at.normal.getY(i),at.normal.getZ(i));const q=ca.getX(i)/cd;A.c.push(c.r*q,c.g*q,c.b*q);for(const f of['getX','getY','getZ','getW']){A.si.push(at.skinIndex[f](i));A.sw.push(at.skinWeight[f](i)/wd)}}
  for(let i=0;i<g.index.count;i++)A.i.push(g.index.getX(i)+b)});
 const G=new THREE.BufferGeometry(),F=(n,a,s)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,s));F('position',A.p,3);F('normal',A.n,3);F('color',A.c,3);F('skinWeight',A.sw,4);G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(A.si,4));G.setIndex(A.i);
 return packs[k]={G,face,ref,tris}}
function fresh(who,lod){const src=glb[who+'_'+lod],root=new THREE.Group(),map=new Map(),B={},K=packed(who,lod),skin=window.MODELS.skin,{tris}=K,calls=2;
 const cp=o=>{const c=o.isBone?new THREE.Bone():new THREE.Group();c.name=o.name;c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);map.set(o,c);if(o.isBone)B[o.name]=c;o.children.forEach(k=>{if(!k.isMesh&&!(k.children[0]&&k.children[0].isMesh))c.add(cp(k))});return c};
 root.add(cp(src));const sk=new THREE.Skeleton(K.ref.skeleton.bones.map(b=>map.get(b)),K.ref.skeleton.boneInverses);
 for(const [g,m] of[[K.G,mat('body',()=>toon('#ffffff',{skinning:true,vertexColors:true,side:2}))],[K.face,mat('b'+who+'face',()=>toon('#ffffff',{skinning:true,vertexColors:true,map:faceTex(who,skin)}))]]){const x=new THREE.SkinnedMesh(g,m);x.frustumCulled=false;x.receiveShadow=true;x.castShadow=lod==='far';root.add(x);x.bind(sk,K.ref.bindMatrix)}
 // the shadow of a detailed body is cast by its light version
 if(lod!=='far'){const L=packed(who,'far');for(const g of[L.G,L.face]){const x=new THREE.SkinnedMesh(g,mat('shade',()=>new THREE.MeshBasicMaterial({skinning:true,colorWrite:false,depthWrite:false,side:2})));x.frustumCulled=false;x.castShadow=true;x.renderOrder=3;root.add(x);x.bind(sk,K.ref.bindMatrix)}}
 root.updateMatrixWorld(true);const rest={},pr={},pos0={};for(const k in B){rest[k]=B[k].getWorldQuaternion(new Q());pr[k]=B[k].parent.getWorldQuaternion(new Q());pos0[k]=B[k].position.clone()}
 // turn a bone by a rotation given in the figure's own axes
 const chains=B.sk0a?8:0;const set=(k,q)=>B[k]&&B[k].quaternion.copy(inv(pr[k]).multiply(q).multiply(rest[k]));
 const hipsP=B.hips.parent.getWorldQuaternion(new Q()).invert();

 return{root,tris,calls,bones:Object.keys(B).length,B,apply(p){const l=p.lean,bend=p.plant?[.42,.3,.28]:[.6,.2,.2];
  B.hips.position.copy(pos0.hips).add(new V3(0,p.y+(p.plant?0:.9*Math.cos(l)-.9),p.z+(p.plant?-.10*Math.sin(l):.9*Math.sin(l))).applyQuaternion(hipsP));
  set('hips',E(l*bend[0]));set('spine',E(l*bend[1]+(p.br||0),p.tw||0));set('chest',E(l*bend[2],(p.tw||0)));
  const h=p.head;set('neck',E(h[0]*.45,h[1]*.45,h[2]*.4));set('head',E(h[0]*.55,h[1]*.55,h[2]*.6));
  for(const s of['L','R']){const sg=s==='L'?1:-1;set('thigh'+s,E(p.leg[s]-l*bend[0]));set('shin'+s,E(p.kn[s]));const fa=p.leg[s]+p.kn[s];set('foot'+s,E(-fa*(p.sit||p.plant?1:.55)+(p.toe?p.toe[s]:0)));set('toe'+s,E(-(p.toe?p.toe[s]:0)*.8));
   // shoulder: the collar bone takes about a quarter of any lift above 25 degrees
   const low=Math.max(0,1-Math.abs(p.arm[s][2])/.6)*Math.max(0,1-Math.abs(p.arm[s][0])/1.2),D=E(p.arm[s][0],p.arm[s][1],p.arm[s][2]+sg*low*(chains?.25:.07)),d=new V3(0,-1,0).applyQuaternion(D),lift=Math.max(0,Math.acos(Math.max(-1,Math.min(1,-d.y)))-.45),side=Math.atan2(d.x*sg,Math.abs(d.z)+1e-3)/(Math.PI/2),cz=lift*.24*sg*Math.max(.35,side),cy=-lift*.10*sg*(1-Math.max(0,side))*(d.z>0?1:-1);const C=E(0,cy,cz);set('clav'+s,C);
   set('uarm'+s,inv(C).multiply(D).multiply(E(0,0,-RAISE*sg)));const u=E(0,0,RAISE*sg);set('farm'+s,u.clone().multiply(E(...p.el[s])).multiply(inv(u)));set('hand'+s,p.hand?u.clone().multiply(E(...p.hand[s])).multiply(inv(u)):new Q())}
  if(chains){const A={},Z={},hl=l*bend[0];for(const s of['L','R']){A[s]=-(p.leg[s]);Z[s]=A[s]-p.kn[s]}const L1=.487,L2=.471,r1=.334,r2=.302,y0=.98+p.y;
   for(let i=0;i<chains;i++){const f=i/chains*2*Math.PI,c=Math.cos(f),s=Math.sin(f);const wl=.5+.5*Math.min(1,Math.max(-1,s*2)),mx=(a,b)=>{const k=9;return Math.log(Math.exp(k*a)+Math.exp(k*b))/k};
    const near=(o)=>Math.max(o.L*c*(.35+.65*wl),o.R*c*(1-.65*wl));let a=mx(r1-.10,near(A)+.10),b=mx(r2-.10,near(Z)+.06);if(p.sit){if(c>.3){a=Math.max(a,1.42*Math.min(1,(c-.3)/.35));b=.12+.1*(1-c)}}
    for(let k=0;k<40&&y0-L1*Math.cos(a)-L2*Math.cos(b)<.035;k++){if(a<1.5)a+=.03;b+=p.sit&&c>.6?.004:.03}
    const ax=new V3(Math.cos(f),0,-Math.sin(f)),qa=new Q().setFromAxisAngle(ax,-(a-r1)),qb=new Q().setFromAxisAngle(ax,-((b-r2)-(a-r1)));set('sk'+i+'a',E(-hl).multiply(qa));set('sk'+i+'b',qb)}}
 }}}

// ---------- motions, shared by both bodies (angles in the figure's axes, like the game's own poses)
const base=()=>({y:0,z:0,lean:0,leg:{L:0,R:0},kn:{L:0,R:0},arm:{L:[0,0,0],R:[0,0,0]},el:{L:[-.1,0,0],R:[-.1,0,0]},head:[0,0,0]});
const POSES={
 stand:['서기',t=>{const p=base();p.br=Math.sin(t*1.6)*.012;p.head=[Math.sin(t*.8)*.03,Math.sin(t*.5)*.12,0];return p}],
 walk:['걷기',(t,w)=>{const p=base(),f=t*4.6,k=w==='woman'?.7:1,a=Math.sin(f)*.55*k,c=Math.cos(f),am=.55*k;p.leg={R:a,L:-a};p.kn={R:.06+Math.max(0,-c)*am,L:.06+Math.max(0,c)*am};const ab=w==='woman'?.085:.05;p.arm={R:[-a*.7,0,-ab],L:[a*.7,0,ab]};p.el={R:[-.3-Math.max(0,a)*.35,0,0],L:[-.3-Math.max(0,-a)*.35,0,0]};p.y=Math.abs(c)*.04-.03*k*k;p.tw=-Math.sin(f)*.05*k;p.toe={R:Math.max(0,a)*.5,L:Math.max(0,-a)*.5};return p}],
 cheer:['만세',t=>{const p=base(),k=Math.sin(t*3.4);p.arm={L:[0,0,2.62+k*.12],R:[0,0,-2.62-k*.12]};p.el={L:[0,0,.22],R:[0,0,-.22]};p.head=[-.14,0,0];return p}],
 side:['팔 벌리기',t=>{const p=base(),k=1.45+Math.sin(t*1.4)*.12;p.arm={L:[0,0,k],R:[0,0,-k]};p.el={L:[0,0,0],R:[0,0,0]};return p}],
 front:['팔 앞으로',t=>{const p=base(),k=-1.45+Math.sin(t*1.4)*.12;p.arm={L:[k,0,0],R:[k,0,0]};return p}],
 bow:['인사',t=>{const p=base(),k=.5-.5*Math.cos(Math.min(1,(t%4)/1.1)*Math.PI)*1,o=(t%4)>2.6?1-Math.min(1,((t%4)-2.6)/1.1):1,q=k*(o*o*(3-2*o));p.plant=1;p.lean=q*.72;p.head=[q*.25,0,0];p.arm={L:[-q*.42,0,-q*.12],R:[-q*.42,0,q*.12]};p.el={L:[-.1-q*.35,0,0],R:[-.1-q*.35,0,0]};return p}],
 look:['고개 돌리기',t=>{const p=base();p.head=[Math.sin(t*.9)*.22,Math.sin(t*1.3)*.95,0];return p}],
 sit:['앉기',t=>{const p=base();p.sit=1;p.y=-.43;p.leg={L:-1.5,R:-1.5};p.kn={L:1.5,R:1.5};p.arm={L:[-.48,0,.04],R:[-.48,0,-.04]};p.el={L:[-.85,0,-.12],R:[-.85,0,.12]};p.br=Math.sin(t*1.6)*.012;return p}]};
const VIEWS={full:['전신',.92,2.05,null],top:['상반신',1.42,.92,null],neck:['얼굴·목',1.6,.52,null],hem:['허리·다리',.62,1.3,null]};

// ---------- stage
const st={who:'man',pose:'stand',view:'full',yaw:.35,pitch:.06,zoom:1,t:0,play:1};try{Object.assign(st,JSON.parse(localStorage.getItem('charlab')||'{}'))}catch(e){}if(!POSES[st.pose])st.pose='stand';if(!VIEWS[st.view])st.view='full';if(st.who!=='woman')st.who='man';
const stool=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.19,.17,.36,28),toon('#8a5a32'));m.castShadow=m.receiveShadow=true;S.add(m);return m});
const pair={};let A,Bn,crowd=null;
function show(){for(const k in pair)pair[k].forEach(x=>x.root.visible=k===st.who);if(!pair[st.who]){pair[st.who]=[current(st.who),fresh(st.who,'near')];pair[st.who].forEach(x=>S.add(x.root))}[A,Bn]=pair[st.who];const f=n=>n.toLocaleString('ko-KR');$('ia').textContent=`뼈 ${A.bones}개, ${f(Math.round(A.tris))}면`;$('ib').textContent=`뼈 ${Bn.bones}개, ${f(Math.round(Bn.tris))}면`;press()}
function press(){for(const [id,v] of[['who',st.who],['pose',st.pose],['view',st.view]])for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v===v);try{localStorage.setItem('charlab',JSON.stringify({who:st.who,pose:st.pose,view:st.view,yaw:st.yaw}))}catch(e){}}
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
function draw(){const v=VIEWS[st.view],asp=cam.aspect,low=st.pose==='sit'&&st.view!=='full'?-.40:0;let hgt=v[2]*(st.view==='full'&&/cheer/.test(st.pose)?1.22:1)*(st.view==='full'?1.28:1.24)/st.zoom,gap=st.view==='full'?.52:st.view==='hem'?.5:v[2]*.42;const need=(gap*2+(st.view==='full'?(/side/.test(st.pose)?1.7:.75):v[2]*.75))/asp;if(st.view==='full'&&/side/.test(st.pose))gap=.86;hgt=Math.max(hgt,need/st.zoom);
 const cy=v[1]+low+(st.view==='full'&&/cheer/.test(st.pose)?.12:0),d=hgt/2/Math.tan(cam.fov*Math.PI/360);cam.position.set(0,cy+Math.sin(st.pitch)*d,Math.cos(st.pitch)*d);cam.lookAt(0,cy,0);
 const p=POSES[st.pose][1](st.t,st.who);[A,Bn].forEach((x,i)=>{x.root.position.x=i?gap:-gap;x.root.rotation.y=st.yaw;x.apply(p);stool[i].visible=st.pose==='sit'&&!crowd;stool[i].position.set((i?gap:-gap)-Math.sin(st.yaw)*.05,.18,-Math.cos(st.yaw)*.05)});R.render(S,cam)}
window.LAB={st,draw,show,size,R,S,cam,POSES,VIEWS,get pair(){return[A,Bn]}};
// 40 people each way: six near ones at full detail and the rest in the light version, as a street scene would do.
// Frames run back to back and wait for the graphics chip, so a slowed-down or hidden window does not spoil the figure.
async function bench(){if(crowd)return;$('bench').disabled=true;const keep=[A,Bn];keep.forEach(x=>x.root.visible=false);const T={a:[],b:[]},info={},rest=()=>new Promise(r=>setTimeout(r,0)),px=new Uint8Array(4),gl=R.getContext();crowd=[];
 const team={};for(const k of['a','b'])team[k]=[...Array(40)].map((_,i)=>{const w=i%2?'woman':'man',x=k==='a'?current(w):fresh(w,i<6?'near':'far');x.w=w;x.root.position.set((i%8-3.5)*.62,0,-Math.floor(i/8)*1.1);x.root.visible=false;S.add(x.root);return x});
 cam.position.set(0,2.1,6.4);cam.lookAt(0,.8,-1.6);
 for(let round=0;round<6;round++){const k=round%2?'b':'a',c=team[k];$('res').textContent=`${k==='a'?'지금 방식':'새 방식'} 40명을 재는 중입니다. (${round+1}/6)`;await rest();c.forEach(x=>x.root.visible=true);const t0=performance.now();
  for(let f=-6;f<40;f++){const s0=performance.now();c.forEach((x,i)=>x.apply(POSES.walk[1](f*.03+i,x.w)));R.render(S,cam);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(f>=0)T[k].push(performance.now()-s0);if(f%8===7)await rest();if(f>3&&performance.now()-t0>5000)break}
  info[k]={calls:R.info.render.calls,tri:R.info.render.triangles};c.forEach(x=>x.root.visible=false)}
 for(const k in team)team[k].forEach(x=>S.remove(x.root));crowd=null;keep.forEach(x=>x.root.visible=true);$('bench').disabled=false;
 const md=a=>a.sort((x,y)=>x-y)[a.length>>1],a={ms:md(T.a),...info.a},b={ms:md(T.b),...info.b},r=b.ms/a.ms;window.BENCH={a,b};$('res').textContent=`40명 한 장면: 지금 방식 ${a.ms.toFixed(1)}ms, 새 방식 ${b.ms.toFixed(1)}ms. ${Math.abs(r-1)<.05?'속도가 비슷합니다.':r<1?`새 방식이 ${(1/r).toFixed(1)}배 빠릅니다.`:`새 방식이 ${r.toFixed(1)}배 느립니다.`}`;return{a,b}}
$('pose').innerHTML=Object.entries(POSES).map(([k,v])=>`<button id="p-${k}" data-v="${k}">${v[0]}</button>`).join('');$('view').innerHTML=Object.entries(VIEWS).map(([k,v])=>`<button id="v-${k}" data-v="${k}">${v[0]}</button>`).join('')+'<button id="turn">뒤로 돌리기</button><button id="play" aria-pressed="false">멈추기</button>';
const pick=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b){f(b.dataset.v);press()}});pick('who',v=>{st.who=v;show()});pick('pose',v=>{st.pose=v;st.t=0});pick('view',v=>{st.view=v;$('msg').textContent='';st.zoom=1;st.pitch=.06});
$('turn').addEventListener('click',()=>{st.yaw+=Math.PI});$('play').addEventListener('click',()=>{st.play^=1;$('play').textContent=st.play?'멈추기':'움직이기';$('play').setAttribute('aria-pressed',!st.play)});$('bench').addEventListener('click',bench);
const P=new Map();stage.addEventListener('pointerdown',e=>{stage.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);$('msg').textContent=''});stage.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(P.size===1){st.yaw+=(n[0]-o[0])*.009;st.pitch=Math.max(-.5,Math.min(1.3,st.pitch+(n[1]-o[1])*.006))}else{const q=[...P.entries()].find(x=>x[0]!==e.pointerId)[1],d=a=>Math.hypot(a[0]-q[0],a[1]-q[1]);st.zoom=Math.max(.6,Math.min(4,st.zoom*d(n)/Math.max(1,d(o))))}P.set(e.pointerId,n)});for(const k of['pointerup','pointercancel'])stage.addEventListener(k,e=>P.delete(e.pointerId));
stage.addEventListener('wheel',e=>{e.preventDefault();st.zoom=Math.max(.6,Math.min(4,st.zoom*Math.exp(-e.deltaY*.0012)))},{passive:false});
new ResizeObserver(size).observe(stage);
Promise.all(['man_near','man_far','woman_near','woman_far'].map(load)).then(()=>{size();show();$('msg').textContent='끌어서 돌리고, 휠이나 두 손가락으로 확대합니다.';window.READY=1;let last=0;if(!/shoot/.test(location.hash))(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000||0);last=n;if(crowd)return;if(st.play)st.t+=dt;draw()})(0)}).catch(e=>{$('msg').textContent='인물을 불러오지 못했습니다: '+e.message});
}
