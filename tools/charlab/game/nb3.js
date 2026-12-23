// ---------- NB3: new bodies (Blender + MPFB) inside the game, 3D test build only ----------
// The game keeps driving its own figure (P.b, P.legs, P.arms, P.head). Just before each render the new body copies that pose
// and the old meshes are hidden; right after the render they are put back, so no game code ever sees a difference.
// The white-shirt adult (pm4, when not in an era body) and the grown-ups of 1897: hf1, hf2 (women), hm1, hm2 (jeogori and baji), r1, r2 (long coat). window.NB3.set(false) shows the old bodies.
const NB3={on:load('ndm-nb3',1)!==0,glb:{},ready:false,packs:{},near:COARSE?6:9,mid:COARSE?14:20,top:COARSE?4:6,lines:COARSE?3:5,n:0,RAISE:38*Math.PI/180};
(()=>{// a function of its own: names in here must not replace the game's (pose, make...)
const V3=THREE.Vector3,Q=THREE.Quaternion,M4=THREE.Matrix4,inv=q=>q.clone().invert(),E=(x=0,y=0,z=0)=>new Q().setFromEuler(new THREE.Euler(x,y,z)),DOWN=new V3(0,-1,0),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// g = model, b = whose head and proportions, h = which of the model's hair styles, y = head height the model was built at
const KIND={man:{g:'man',b:'man'},hf1:{g:'woman',b:'woman',h:'_a'},hf2:{g:'woman',b:'woman',h:'_b'},hm1:{g:'hman',b:'man',h:'_a'},hm2:{g:'hman',b:'man',h:'_b'},r1:{g:'robe',b:'man',h:'_b'},r2:{g:'robe',b:'man',h:'_b'}},HEADY={man:1.68895,woman:1.66181};
const FIX={under:'#f4f1ea',shoes:{man:'#2a211d',woman:'#f0eee8'},pin:'#cdd6cf',band:'#1b1716',tie:'#4a5a8a',button:'#cfc8b8',belt:'#2a1f19',collar_white:'#f4f1e8',ribbon:'#b3323c',chima_band:'#f3eee2'},REG={top:1,bottom:2,hair:3,skin:4};
const want=P=>P.eb8?(P.eb8.id!=='man'&&KIND[P.eb8.id]?P.eb8.id:null):P.nc==='pm4'?'man':null;
// one mesh for everything but the painted face; the point colour carries the fold shading, aReg says which live colour of the person it takes
function pack(id,lod){const Kd=KIND[id],who=Kd.b,k=Kd.g+(Kd.h||'')+'_'+lod;if(NB3.packs[k])return NB3.packs[k];const src=NB3.glb[Kd.g+'_'+lod],A={p:[],n:[],c:[],r:[],si:[],sw:[],i:[]};let face=null,ref=null,tris=0;
 const den=a=>a.normalized?(a.array instanceof Uint8Array?255:65535):1;
 src.traverse(o=>{if(!o.isSkinnedMesh)return;ref=ref||o;let n=o.material.name;const st=/_[ab]$/.exec(n);if(st){if(st[0]!==Kd.h)return;n=n.slice(0,-2)}const g=o.geometry,at=g.attributes;tris+=g.index.count/3;const ca=at.color,cd=den(ca);
  if(n==='face'){face=g.clone();const N=at.position.count,uv=new Float32Array(N*2),c=new Float32Array(N*3),ud=den(at.uv);for(let i=0;i<N;i++){uv[i*2]=at.uv.getX(i)/ud;uv[i*2+1]=1-at.uv.getY(i)/ud;c[i*3]=c[i*3+1]=c[i*3+2]=Math.sqrt(ca.getX(i)/cd)}face.setAttribute('uv',new THREE.BufferAttribute(uv,2));face.setAttribute('color',new THREE.BufferAttribute(c,3));return}
  const r=REG[n]||0,f=r?null:new THREE.Color(FIX[n][who]||FIX[n]),N=at.position.count,b=A.p.length/3,wd=den(at.skinWeight);
  for(let i=0;i<N;i++){A.p.push(at.position.getX(i),at.position.getY(i),at.position.getZ(i));A.n.push(at.normal.getX(i),at.normal.getY(i),at.normal.getZ(i));const q=Math.sqrt(ca.getX(i)/cd);A.c.push(...(f?[f.r*q,f.g*q,f.b*q]:[q,q,q]));A.r.push(r);for(const h of['getX','getY','getZ','getW']){A.si.push(at.skinIndex[h](i));A.sw.push(at.skinWeight[h](i)/wd)}}
  for(let i=0;i<g.index.count;i++)A.i.push(g.index.getX(i)+b)});
 // the folded hem's normals point at the ground and, in the light version, smear a bright band up the skirt: keep them level
 if(Kd.g==='woman'){let sg=0;const N=A.r.length;for(let i=0;i<N;i++)if(A.r[i]===2&&A.p[i*3+1]>.4)sg+=A.n[i*3]*A.p[i*3]+A.n[i*3+2]*A.p[i*3+2];sg=Math.sign(sg)||1;
  for(let i=0;i<N;i++){if(A.r[i]!==2||A.p[i*3+1]>.3)continue;let x=A.n[i*3],z=A.n[i*3+2];const px=A.p[i*3],pz=A.p[i*3+2];if(Math.hypot(x,z)<.75||(x*px+z*pz)*sg<0){x=px*sg;z=pz*sg}const l=Math.hypot(x,z)||1;A.n[i*3]=x/l;A.n[i*3+1]=0;A.n[i*3+2]=z/l}}
 const G=new THREE.BufferGeometry(),F=(n,a,s)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,s));F('position',A.p,3);F('normal',A.n,3);F('color',A.c,3);F('aReg',A.r,1);F('skinWeight',A.sw,4);G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(A.si,4));G.setIndex(A.i);
 return NB3.packs[k]={G,face,ref,tris}}
// the game's own character shading, plus this person's colours
// drawn look: two clear tones instead of a soft ramp; the face keeps most of its light in the shade so the expression stays readable
function cel(sh,face){const fr='smoothstep( -0.08, 0.20, wNL ) * 0.17 + 0.49',a='smoothstep( -0.12, 0.5, wNL ) * 0.78 + 0.22 * saturate( wNL * 0.5 + 0.5 )';if(!sh.fragmentShader.includes(a)){console.warn('nb3: ramp not found');return}
 sh.fragmentShader=sh.fragmentShader.replace(a,face?fr:'mix( smoothstep( 0.0, 0.12, wNL ) * 0.62 + 0.10 + 0.26 * saturate( wNL * 0.5 + 0.5 ), '+fr+', max( vSkinK, gl_FrontFacing ? 0.0 : vInK ) )')}
// ink line: the same mesh turned inside out and pushed out a little, so chin, fringe, sleeves and collar get a contour too. Close by only.
const INKM=new THREE.MeshBasicMaterial({color:'#33211f',side:THREE.BackSide,skinning:true});INKM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#ifdef USE_ENVMAP','').replace('#endif','').replace('#include <project_vertex>','#include <project_vertex>\n mvPosition.xyz -= normalize( transformedNormal ) * clamp( -mvPosition.z * 0.0009, 0.0012, 0.0034 ); gl_Position = projectionMatrix * mvPosition;')};
// some garment parts are wound the other way round; the ink copy needs every triangle to agree with its normals
function inkGeo(g){if(g.userData.ink)return g.userData.ink;const p=g.attributes.position,n=g.attributes.normal,ix=g.index.array.slice(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),q=new THREE.Vector3(),r=new THREE.Vector3();
 for(let i=0;i<ix.length;i+=3){const x=ix[i],y=ix[i+1],z=ix[i+2];a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);b.cross(c);q.fromBufferAttribute(n,x).add(r.fromBufferAttribute(n,y)).add(r.fromBufferAttribute(n,z));if(b.dot(q)<0){ix[i+1]=z;ix[i+2]=y}}
 const o=new THREE.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight'])o.setAttribute(k,g.attributes[k]);o.setIndex(new THREE.BufferAttribute(ix,1));return g.userData.ink=o}
function toon(o,key,patch){const m=ncToon(new THREE.MeshPhongMaterial(Object.assign({color:'#ffffff',shininess:6,specular:0x0c0c0c,skinning:true,vertexColors:true},o)));if(CD1.on)CD1.patch(m);m.userData.cd1=1;CD1.W.set(m.color,null);const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=sh=>{f.call(m,sh);patch(sh);cel(sh,key==='nb3f')};m.customProgramCacheKey=()=>k.call(m)+key;return m}
function make(P,who){const W=new THREE.Color(1,1,1),U={uTop:{value:W},uBot:{value:W},uHair:{value:W},uSkin:{value:W}},root=new THREE.Group(),src=NB3.glb[KIND[who].g+'_near'],map=new Map(),B={};root.userData.nb3=1;root.matrixAutoUpdate=false;
 const cp=o=>{const c=o.isBone?new THREE.Bone():new THREE.Group();c.name=o.name;c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);map.set(o,c);if(o.isBone)B[o.name]=c;o.children.forEach(k=>{if(!k.isMesh&&!(k.children[0]&&k.children[0].isMesh))c.add(cp(k))});return c};
 root.add(cp(src));root.updateMatrixWorld(true);const K=pack(who,'near'),sk=new THREE.Skeleton(K.ref.skeleton.bones.map(b=>map.get(b)),K.ref.skeleton.boneInverses);
 const body=toon({side:THREE.DoubleSide},'nb3b',sh=>{Object.assign(sh.uniforms,U);sh.vertexShader='attribute float aReg; varying float vHairK; varying float vSkinK; varying float vInK; uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uHair; uniform vec3 uSkin;\n'+sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n vSkinK = aReg > 3.5 ? 1.0 : 0.0; vInK = position.y > 1.34 ? 1.0 : 0.0; vHairK = aReg > 2.5 && aReg < 3.5 ? 1.0 : 0.0; vColor.rgb *= aReg < 0.5 ? vec3( 1.0 ) : aReg < 1.5 ? uTop : aReg < 2.5 ? uBot : aReg < 3.5 ? uHair : uSkin;');
  // a soft band of shine across the hair
  sh.fragmentShader='varying float vHairK; varying float vSkinK; varying float vInK; // vInK: the inside of a collar stays light\n'+sh.fragmentShader.replace('#include <envmap_fragment>','#include <envmap_fragment>\n { vec3 hn = normalize( normal ); float b = smoothstep( 0.46, 0.52, hn.y ) * ( 1.0 - smoothstep( 0.62, 0.70, hn.y ) ) * smoothstep( 0.30, 0.55, hn.z ) * vHairK; outgoingLight += outgoingLight * b * 1.5; }')});
 const fm=toon({map:P.nb3map||null},'nb3f',sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader='uniform vec3 uSkin;\n'+sh.fragmentShader.replace('#include <map_fragment>','{ vec4 ft = texture2D( map, vUv ); diffuseColor.rgb = mix( uSkin, ft.rgb, ft.a ); }')});
 const X={who,b:KIND[who].b,g:KIND[who].g,root,B,U,body,fm,lod:{},cur:'',t:0};
 for(const lod of['near','far','tiny']){const L=pack(who,lod),ms=[new THREE.SkinnedMesh(L.G,body),new THREE.SkinnedMesh(L.face,fm)];for(const x of ms){x.frustumCulled=false;x.receiveShadow=false;x.castShadow=lod!=='near';x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix)}X.lod[lod]=ms;if(lod==='near')X.ink=[L.G,L.face].map(g=>{const x=new THREE.SkinnedMesh(inkGeo(g),INKM);x.frustumCulled=false;x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix);return x})}
 // a detailed body throws the shadow of its lightest version
 X.shade=[pack(who,'tiny').G,pack(who,'tiny').face].map(g=>{const x=new THREE.SkinnedMesh(g,NB3.sm||(NB3.sm=new THREE.MeshBasicMaterial({skinning:true,colorWrite:false,depthWrite:false,side:THREE.DoubleSide})));x.frustumCulled=false;x.castShadow=true;x.renderOrder=3;x.onBeforeRender=()=>{g.setDrawRange(0,0)};x.onAfterRender=()=>{g.setDrawRange(0,Infinity)};x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix);return x});
 const R={rest:{},pr:{},pos:{},at:{}};for(const k in B){R.rest[k]=B[k].getWorldQuaternion(new Q());R.pr[k]=inv(B[k].parent.getWorldQuaternion(new Q()));R.pos[k]=B[k].position.clone();R.at[k]=new V3().setFromMatrixPosition(B[k].matrixWorld)}R.head=B[B.head_1?'head_1':'head'].matrixWorld.clone();X.R=R;
 X.set=(k,q)=>{const b=B[k];if(b)b.quaternion.copy(R.pr[k]).multiply(q).multiply(R.rest[k])};X.L1=R.at.uarmL.distanceTo(R.at.farmL);X.L2=R.at.farmL.distanceTo(R.at.handL)+.075;
 P.g.add(root);return X}
const sized=[],moved=[];
// the horsehair hat (gat): a tall crown on a wide, slightly drooping brim, with its two strings tied under the chin; in the model's own coordinates
let gatG=null;function gatGeo(){if(gatG)return gatG;const P=[],N=[],I=[],add=g=>{const b=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i))}for(let i=0;i<g.index.count;i++)I.push(g.index.getX(i)+b)};
 const l=new THREE.LatheGeometry([[.105,.0],[.150,.003],[.205,.0],[.250,-.009],[.252,-.006],[.205,.004],[.150,.007],[.110,.005],[.101,.06],[.094,.12],[.089,.150],[.080,.155],[.0,.157]].map(a=>new THREE.Vector2(...a)),30);l.scale(1,1,1.04);l.translate(0,1.758,-.018);add(l);
 for(const s of[-1,1])add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.108,1.757,.012],[.112,1.68,.018],[.098,1.60,.026],[.060,1.540,.046],[.004,1.508,.050]].map(a=>new V3(a[0]*s,a[1],a[2]))),14,.0016,4));
 gatG=new THREE.BufferGeometry();gatG.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gatG.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));gatG.setIndex(I);return gatG}// held things shifted for the current render
const RIGHAND=new V3(0,-.27,0),t0=new V3(),t1=new V3(),t2=new V3();
function arm(X,P,i){const s=i?'L':'R',sg=i?1:-1,{R}=X,A=P.arms[i],el=A.el;let D=A.quaternion.clone();const d0=t0.copy(DOWN).applyQuaternion(D),low=Math.max(0,1-Math.abs(Math.asin(clamp(d0.x,-1,1)))/.6)*Math.max(0,1-Math.abs(Math.asin(clamp(d0.z,-1,1)))/1.2)*(d0.y<0?1:0);
 const items=X.s.held[i],held=items.some(c=>c.visible&&c.parent===el);if(!held)D=E(0,0,sg*low*({woman:.25,robe:.24,hman:.17}[X.g]||.07)).multiply(D);
 const d=t1.copy(DOWN).applyQuaternion(D),lift=Math.max(0,Math.acos(clamp(-d.y,-1,1))-.45),side=Math.atan2(d.x*sg,Math.abs(d.z)+1e-3)/(Math.PI/2),C=E(0,-lift*.10*sg*(1-Math.max(0,side))*(d.z>0?1:-1),lift*.24*sg*Math.max(.35,side));X.set('clav'+s,C);
 const S=R.at['uarm'+s].clone().sub(R.at['clav'+s]).applyQuaternion(C).add(R.at['clav'+s]),F=D.clone().multiply(el.quaternion);
 const e0=new V3(0,-X.L1,0).applyQuaternion(D).add(S),h0=new V3(0,-X.L2,0).applyQuaternion(F).add(e0);
 // raised or carrying: the hand goes where the game's own hand is, so clapping, holding and photo poses still meet
 let rp=null,rr=1;const w=held?1:1-low,off=(o,u)=>o.addScaledVector(u,-o.dot(u));if(w>.01){const er=el.position.clone().applyQuaternion(A.quaternion).add(A.position),hr=t2.copy(RIGHAND).applyQuaternion(el.quaternion).applyQuaternion(A.quaternion).add(er);rr=Math.min(1,hr.distanceTo(A.position)/(el.position.length()+.27));rp=off(er.clone().sub(A.position),hr.clone().sub(A.position).normalize());h0.lerp(hr,w)}
 // keep the elbow as bent as in the game's pose (the new arm is shorter): bring the hand nearer, but not sideways
 const u=h0.clone().sub(S);{const m=rr*(X.L1+X.L2),yz=Math.hypot(u.y,u.z);if(u.length()>m&&Math.abs(u.x)<m&&yz>.01){const f=1+(Math.sqrt(m*m-u.x*u.x)/yz-1)*w;u.y*=f;u.z*=f}}
 const L=clamp(u.length(),.12,X.L1+X.L2-.004);u.normalize();const a=clamp((X.L1*X.L1+L*L-X.L2*X.L2)/(2*L),-X.L1,X.L1),h=Math.sqrt(Math.max(0,X.L1*X.L1-a*a)),pole=off(e0.sub(S),u);if(rp&&rp.length()>.015)pole.multiplyScalar(1-w).add(off(rp,u).multiplyScalar(w));if(pole.lengthSq()<1e-6)pole.set(0,0,-1).addScaledVector(u,u.z);pole.normalize();
 const v1=u.clone().multiplyScalar(a).addScaledVector(pole,h),v2=u.clone().multiplyScalar(L).sub(v1).normalize();v1.normalize();
 // the new arm is a little shorter than the old one: whatever is held moves with the hand for this render
 if(held){const e=el.position.clone().applyQuaternion(A.quaternion).add(A.position),dl=S.clone().addScaledVector(u,L).sub(t2.copy(RIGHAND).applyQuaternion(el.quaternion).applyQuaternion(A.quaternion).add(e)).applyQuaternion(inv(A.quaternion.clone().multiply(el.quaternion)));if(dl.length()>.008)for(const c of items)if(c.visible&&c.parent===el){moved.push(c,c.position.clone());c.position.add(dl);c.updateMatrixWorld(true)}}
 const D1=new Q().setFromUnitVectors(new V3(0,-1,0).applyQuaternion(D),v1).multiply(D),F1=new Q().setFromUnitVectors(new V3(0,-1,0).applyQuaternion(F),v2).multiply(F),dn=E(0,0,-NB3.RAISE*sg),Uq=D1.multiply(dn);
 X.set('uarm'+s,inv(C).multiply(Uq));X.set('farm'+s,inv(Uq).multiply(F1.multiply(dn)));X.set('hand'+s,new Q())}
const DROP={man:.022,woman:.042},GROW={man:1.065,woman:1.075};// the new neck is this much shorter (build.py: NECK)
// the game turns a head about its own middle, which pushes the chin off the neck; here it turns about the top of the neck
const PIV={man:new V3(0,-.150,-.012),woman:new V3(0,-.140,-.012)},HP=new V3(),HV=new V3();
const HM=new M4(),HI=new M4(),HS=new V3();
function pose(X,P){const {B,R}=X,b=P.b,L=P.legs,lean=b.rotation.x,sit=L[0].rotation.x<-1&&L[1].rotation.x<-1,skirt=!!B.sk0a,
  // a long skirt shortens the stride: past a small swing the legs under it give only part of the rest
  soft=(v,c)=>sit||L[0].rotation.x<-.8&&L[1].rotation.x<-.8||Math.abs(v)<c?v:Math.sign(v)*(c+(Math.abs(v)-c)*.4);
 for(let i=0;i<2;i++){const s=i?'L':'R',l=L[i],k=l.kn;let a=l.rotation.x,n=k.rotation.x;if(skirt){a=soft(a,.3);n=soft(n,.35);TH[i]=a;KN[i]=n;X.set('thigh'+s,E(a,l.rotation.y,l.rotation.z));X.set('shin'+s,E(n))}else{X.set('thigh'+s,l.quaternion);X.set('shin'+s,k.quaternion)}const fa=a+n+lean;X.set('foot'+s,E(-clamp(fa,-1,1)*(sit?1:.5)));X.set('toe'+s,new Q());arm(X,P,i)}
 // head: exactly where the game's head is (hats, glasses and the chewing mouth ride on that one); the neck shares half the turn
 const hq=P.head.quaternion;X.set('neck',new Q().slerp(hq,.5));const G=NC.V[P.eb8?P.eb8.id:P.nc].G.h,hb=B.head_1||B.head;B.neck.updateMatrix();
 HM.makeTranslation(-G[0],-G[1],-G[2]).multiply(R.head);HP.copy(P.head.position).add(PIV[X.b]).sub(HV.copy(PIV[X.b]).applyQuaternion(hq));(X.hp||(X.hp=new V3())).copy(HP);HI.compose(HP,hq,HS.set(1,1,1)).multiply(HM);if(X.gat)X.gat.matrix.copy(HI).multiply(X.ih||(X.ih=R.head.clone().invert()));
 // neck world (in figure space) = its rest parent chain, since hips, spine and chest stay in their rest pose
 HM.copy(X.nk||(X.nk=(()=>{const m=new M4();let o=B.neck.parent;while(o&&o!==X.root){m.premultiply(new M4().compose(o.position,o.quaternion,o.scale));o=o.parent}return m})())).multiply(B.neck.matrix).invert().multiply(HI);HM.decompose(hb.position,hb.quaternion,hb.scale);
 if(B.sk0a){const A=[],Z=[];for(let i=0;i<2;i++){A[i]=-(TH[i]+lean);Z[i]=A[i]-KN[i]}const robe=X.g==='robe',L1=robe?.469:.487,L2=robe?.461:.471,r1=robe?.193:.334,r2=robe?.219:.302,fr=robe?.05:.10,y0=sit?.55:.98+b.position.y,k=9,mx=(a,b)=>Math.log(Math.exp(k*a)+Math.exp(k*b))/k,back=E(-lean);
  for(let i=0;i<8;i++){const f=i/8*2*Math.PI,c=Math.cos(f),sn=Math.sin(f),wl=.5+.5*clamp(sn*2,-1,1),near=o=>Math.max(o[1]*c*(.8+.2*wl),o[0]*c*(1-.2*wl));let a=mx(r1-.10,near(A)+fr),z=mx(r2-.10,near(Z)+fr+.03);if(sit&&c>.3){a=Math.max(a,(robe?1.46:1.3)*Math.min(1,(c-.3)/.35));z=robe?.10:-.02}
   // on a seat only the front falls to the feet; the back and sides are gathered short on the seat
   const g=sit?.52+.31*clamp((c-.1)/.6,0,1):1;B['sk'+i+'a'].scale.setScalar(1);B['sk'+i+'a'].scale.y=g;if(g<.8){a=Math.min(a,.5);z=Math.min(z,.35)}
   for(let j=0;g===1&&j<40&&y0-L1*Math.cos(a)-L2*Math.cos(z)<.035;j++){if(a<1.5)a+=.03;z+=sit&&c>.6?.004:.03}
   // seated: the front chains swing straight ahead more than outward, so the lap stays round
   const fw=Math.atan2(sn,c)*(sit&&c>.3?.3:1),ax=new V3(Math.cos(fw),0,-Math.sin(fw));X.set('sk'+i+'a',back.clone().multiply(new Q().setFromAxisAngle(ax,-(a-r1))));X.set('sk'+i+'b',new Q().setFromAxisAngle(ax,-((z-r2)-(a-r1))))}}}
// which of the game's meshes the new body replaces (hats, bags, scarves and anything carried stay)
const TH=[0,0],KN=[0,0];
function scan(P){const own=new Set(P.eb8?P.eb8.m:[]),out=[];let face=null;const under=(o,q)=>{for(;o&&o!==P.g;o=o.parent)if(o===q)return true;return false};
 P.g.traverse(o=>{if(!o.isMesh||o.userData.nb3)return;if(o.userData.nc8==='face'&&!o.isSkinnedMesh)face=o;if(o===P.head)return;if(o.userData.nc8||own.has(o)||o.geometry===NC_NECKG||(P.sh13&&under(o,P.sh13))||(P.hairX&&under(o,P.hairX)))out.push(o)});const OUT=new Set(out),held=P.arms.map(a=>a.el?a.el.children.filter(c=>!OUT.has(c)):[]);return{out,face,held}}
const hid=[],fr=new THREE.Frustum(),fm4=new M4(),sp=new THREE.Sphere(new V3(),1.3),cw=new V3(),cw2=new V3(),GONE=new THREE.MeshBasicMaterial({visible:false});
const drop=P=>{const X=P.nb3;if(!X)return;P.g.remove(X.root);for(const m of[X.body,X.fm]){CD1.W.delete(m.color);m.dispose()};P.nb3=null};
// the drawn cartoon face that goes with the game's current expression; bystanders get one of a few variants
function drawn(P,who,f){const o_=X=>{const c=X.U.uHair.value;return c.r+c.g+c.b>1.35},K_=KIND[who],S=NB3.faces[who==='man'?'man':K_.b==='woman'?(P.nb3&&o_(P.nb3)?'owoman':'woman'):P.nb3&&o_(P.nb3)?'oman':'hman'],m=f&&f.material.map,t=P.fm8&&P.fm8.tex;if(t&&m)for(const e in t)if(t[e]===m&&S[e])return S[e];
 const V=['base','v1','v2'].filter(e=>S[e]);if(P.nb3v==null)P.nb3v=Math.random()*V.length|0;
 // the game opens a mouth by showing a dark disc: here the drawing itself opens
 const e=V[P.nb3v%V.length],mo=P.head.userData.mouth,o=mo&&mo.visible?mo.scale.y:0;return S[o>.65?e+'_ah':o>.28?e+'_talk':e]}
function before(cam){hid.length=0;NB3.n=0;if(!NB3.on||!NB3.ready)return;fr.setFromProjectionMatrix(fm4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));cw.setFromMatrixPosition(cam.matrixWorld);const now=performance.now();
 // only the few people nearest the camera get the detailed body and the ink line, however crowded the street is
 {const L=[];for(const P of NB3R){const X=P.nb3;if(X)X.rk=1e9;if(X&&X.root.visible&&P!==player&&X.seen){L.push(X)}}L.sort((a,b)=>a.D*(a.cur==='near'?.85:1)-b.D*(b.cur==='near'?.85:1));for(let i=0;i<L.length&&i<NB3.top;i++)L[i].rk=i}
 for(const P of NB3R){const X0=P.nb3,who=want(P);if(X0&&X0.who!==who)drop(P);if(!who||!P.g.visible||!P.g.parent)continue;let vis=true;for(let q=P.g.parent;q;q=q.parent)if(!q.visible){vis=false;break}if(!vis)continue;
  sp.center.setFromMatrixPosition(P.g.matrixWorld);sp.center.y+=.9;const D=sp.center.distanceTo(cw);const seen=fr.intersectsSphere(sp);if(!seen&&D>14){if(P.nb3)P.nb3.root.visible=false;continue}
  const X=P.nb3||(P.nb3=make(P,who));if(!X.s||now-X.t>1200){X.s=scan(P);X.t=now+Math.random()*200;const c=X.U,h=P.hair&&P.hair[0]&&P.hair[0].material;c.uTop.value=P.tm.color;c.uBot.value=P.bm.color;c.uSkin.value=P.head.material.color;const eh=P.eb8&&P.eb8.m.find(m=>m.userData.sc8);c.uHair.value=(eh&&eh.material||h||hairM).color}
  {const e=P.eg2&&P.eg2.parent&&P.eg2.visible&&P.eg2.children[1];if(!!e!==!!X.gat&&e){X.gat=new THREE.Mesh(gatGeo(),e.material);X.gat.matrixAutoUpdate=false;X.gat.castShadow=true;X.gat.raycast=()=>{};X.gat.userData.nb3=1;X.root.add(X.gat)}if(X.gat)X.gat.visible=!!e;if(e)for(let i=0;i<2;i++){const c=P.eg2.children[i];if(c.visible){c.visible=false;hid.push(c,null)}}}
  const mp=drawn(P,who,X.s.face);if(mp&&X.fm.map!==mp&&(!X.fm.map||!mp.image||mp.image.complete!==false)){const had=!!X.fm.map;X.fm.map=mp;if(!had)X.fm.needsUpdate=true}
  X.D=D;X.seen=seen;/* just out of view: only the shadow can show */const lod=!seen?'tiny':P===player&&D<12||D<NB3.near*(X.cur==='near'?1.15:1)&&X.rk<NB3.top?'near':D<NB3.mid*(X.cur==='tiny'?1:1.1)?'far':'tiny';X.root.visible=true;{const k=NB3.ink!==0&&lod==='near'&&D<(COARSE?3.5:7)&&(P===player||X.rk<NB3.lines);X.ink[0].visible=X.ink[1].visible=k}if(lod!==X.cur){for(const k in X.lod)X.lod[k].forEach(m=>m.visible=k===lod);X.shade.forEach(m=>m.visible=lod==='near');X.cur=lod}
  // people further off take a new pose every other frame
  X.f=(X.f||0)+1;if(D<12||X.f&1)try{pose(X,P)}catch(e){if(!NB3.err){NB3.err=e;console.error(e)}}const mo=P.head.userData.mouth;if(mo&&mo.visible){mo.visible=false;hid.push(mo,null)}
  // hats, glasses and anything else on the game's head come down with the shorter neck, for this render
  if(X.hp)for(const h of[P.head.children.length?P.head:null,P.wear&&P.wear.children[0]])if(h){moved.push(h,h.position.clone());h.position.copy(X.hp).add(cw2.set(0,.150*(GROW[X.b]-1)-DROP[X.b]+HEADY[X.b]-NC.V[P.eb8?P.eb8.id:P.nc].G.h[1],0).applyQuaternion(P.head.quaternion));if(h!==P.head){sized.push(h,h.scale.clone());h.scale.multiplyScalar(GROW[X.b])}h.updateMatrixWorld(true)}
  X.root.matrix.copy(P.b.matrix);X.root.updateMatrixWorld(true);NB3.n++;
  for(const o of X.s.out)if(o.visible){o.visible=false;hid.push(o,null)}hid.push(P.head,P.head.material);P.head.material=GONE}}
function after(){for(let i=0;i<moved.length;i+=2)moved[i].position.copy(moved[i+1]);moved.length=0;for(let i=0;i<sized.length;i+=2)sized[i].scale.copy(sized[i+1]);sized.length=0;for(let i=0;i<hid.length;i+=2){if(hid[i+1])hid[i].material=hid[i+1];else hid[i].visible=true}hid.length=0;if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false}
{const _r=renderer.render;renderer.render=function(s,c){if(s!==scene||!NB3.ready||hid.length)return _r.apply(this,arguments);const au=scene.autoUpdate;scene.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld();if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false;const t0=performance.now();before(c);NB3.ms=performance.now()-t0;scene.autoUpdate=false;try{return _r.apply(this,arguments)}finally{scene.autoUpdate=au;after()}}}
setInterval(()=>{for(let i=NB3R.length-1;i>=0;i--){const P=NB3R[i];if(P.g.parent){P.nb3x=0;continue}drop(P);if((P.nb3x=(P.nb3x||0)+1)>20)NB3R.splice(i,1)}},3000);
NB3.set=v=>{NB3.on=!!v;save('ndm-nb3',v?1:0)};window.NB3=NB3;NB3.faces={};for(const w in window.MODELS.drawn){NB3.faces[w]={};for(const e in window.MODELS.drawn[w]){const t=NB3.faces[w][e]=new THREE.TextureLoader().load(window.MODELS.drawn[w][e]);t.anisotropy=4}}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
Promise.all(['man','woman','hman','robe'].flatMap(k=>[k+'_near',k+'_far',k+'_tiny']).map(k=>new Promise((ok,no)=>new THREE.GLTFLoader().parse(b64(window.MODELS[k]),'',g=>{NB3.glb[k]=g.scene;ok()},no)))).then(()=>{for(const k in NB3.glb)NB3.glb[k].updateMatrixWorld(true);NB3.ready=true;window.MODELS=null}).catch(e=>console.error(e));
})();
