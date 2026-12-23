// ---------- NB3: new bodies (Blender + MPFB) inside the game, 3D test build only ----------
// The game keeps driving its own figure (P.b, P.legs, P.arms, P.head). Just before each render the new body copies that pose
// and the old meshes are hidden; right after the render they are put back, so no game code ever sees a difference.
// man = the white-shirt adult (pm4, when not in an era body), woman = the 1897 hanbok body hf1. window.NB3.set(false) shows the old bodies.
const NB3={on:load('ndm-nb3',1)!==0,glb:{},ready:false,packs:{},near:COARSE?6:9,n:0,RAISE:38*Math.PI/180};
(()=>{// a function of its own: names in here must not replace the game's (pose, make...)
const V3=THREE.Vector3,Q=THREE.Quaternion,M4=THREE.Matrix4,inv=q=>q.clone().invert(),E=(x=0,y=0,z=0)=>new Q().setFromEuler(new THREE.Euler(x,y,z)),DOWN=new V3(0,-1,0),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const FIX={shoes:{man:'#2a211d',woman:'#f0eee8'},button:'#cfc8b8',belt:'#2a1f19',collar_white:'#f4f1e8',ribbon:'#b3323c',chima_band:'#f3eee2'},REG={top:1,bottom:2,under:2,hair:3,skin:4};
const want=P=>P.eb8?(P.eb8.id==='hf1'?'woman':null):P.nc==='pm4'?'man':null;
// one mesh for everything but the painted face; the point colour carries the fold shading, aReg says which live colour of the person it takes
function pack(who,lod){const k=who+'_'+lod;if(NB3.packs[k])return NB3.packs[k];const src=NB3.glb[k],A={p:[],n:[],c:[],r:[],si:[],sw:[],i:[]};let face=null,ref=null,tris=0;
 const den=a=>a.normalized?(a.array instanceof Uint8Array?255:65535):1;
 src.traverse(o=>{if(!o.isSkinnedMesh)return;ref=ref||o;const g=o.geometry,n=o.material.name,at=g.attributes;tris+=g.index.count/3;const ca=at.color,cd=den(ca);
  if(n==='face'){face=g.clone();const N=at.position.count,uv=new Float32Array(N*2),c=new Float32Array(N*3),ud=den(at.uv);for(let i=0;i<N;i++){uv[i*2]=at.uv.getX(i)/ud;uv[i*2+1]=1-at.uv.getY(i)/ud;c[i*3]=c[i*3+1]=c[i*3+2]=Math.sqrt(ca.getX(i)/cd)}face.setAttribute('uv',new THREE.BufferAttribute(uv,2));face.setAttribute('color',new THREE.BufferAttribute(c,3));return}
  const r=REG[n]||0,f=r?null:new THREE.Color(FIX[n][who]||FIX[n]),N=at.position.count,b=A.p.length/3,wd=den(at.skinWeight);
  for(let i=0;i<N;i++){A.p.push(at.position.getX(i),at.position.getY(i),at.position.getZ(i));A.n.push(at.normal.getX(i),at.normal.getY(i),at.normal.getZ(i));const q=Math.sqrt(ca.getX(i)/cd);A.c.push(...(f?[f.r*q,f.g*q,f.b*q]:[q,q,q]));A.r.push(r);for(const h of['getX','getY','getZ','getW']){A.si.push(at.skinIndex[h](i));A.sw.push(at.skinWeight[h](i)/wd)}}
  for(let i=0;i<g.index.count;i++)A.i.push(g.index.getX(i)+b)});
 // the folded hem's normals point at the ground and, in the light version, smear a bright band up the skirt: keep them level
 if(who==='woman'){let sg=0;const N=A.r.length;for(let i=0;i<N;i++)if(A.r[i]===2&&A.p[i*3+1]>.4)sg+=A.n[i*3]*A.p[i*3]+A.n[i*3+2]*A.p[i*3+2];sg=Math.sign(sg)||1;
  for(let i=0;i<N;i++){if(A.r[i]!==2||A.p[i*3+1]>.3)continue;let x=A.n[i*3],z=A.n[i*3+2];const px=A.p[i*3],pz=A.p[i*3+2];if(Math.hypot(x,z)<.75||(x*px+z*pz)*sg<0){x=px*sg;z=pz*sg}const l=Math.hypot(x,z)||1;A.n[i*3]=x/l;A.n[i*3+1]=0;A.n[i*3+2]=z/l}}
 const G=new THREE.BufferGeometry(),F=(n,a,s)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,s));F('position',A.p,3);F('normal',A.n,3);F('color',A.c,3);F('aReg',A.r,1);F('skinWeight',A.sw,4);G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(A.si,4));G.setIndex(A.i);
 return NB3.packs[k]={G,face,ref,tris}}
// the game's own character shading, plus this person's colours
function toon(o,key,patch){const m=ncToon(new THREE.MeshPhongMaterial(Object.assign({color:'#ffffff',shininess:6,specular:0x0c0c0c,skinning:true,vertexColors:true},o)));if(CD1.on)CD1.patch(m);m.userData.cd1=1;CD1.W.set(m.color,null);const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=sh=>{f.call(m,sh);patch(sh)};m.customProgramCacheKey=()=>k.call(m)+key;return m}
function make(P,who){const W=new THREE.Color(1,1,1),U={uTop:{value:W},uBot:{value:W},uHair:{value:W},uSkin:{value:W}},root=new THREE.Group(),src=NB3.glb[who+'_near'],map=new Map(),B={};root.userData.nb3=1;root.matrixAutoUpdate=false;
 const cp=o=>{const c=o.isBone?new THREE.Bone():new THREE.Group();c.name=o.name;c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);map.set(o,c);if(o.isBone)B[o.name]=c;o.children.forEach(k=>{if(!k.isMesh&&!(k.children[0]&&k.children[0].isMesh))c.add(cp(k))});return c};
 root.add(cp(src));root.updateMatrixWorld(true);const K=pack(who,'near'),sk=new THREE.Skeleton(K.ref.skeleton.bones.map(b=>map.get(b)),K.ref.skeleton.boneInverses);
 const body=toon({side:THREE.DoubleSide},'nb3b',sh=>{Object.assign(sh.uniforms,U);sh.vertexShader='attribute float aReg; uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uHair; uniform vec3 uSkin;\n'+sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n vColor.rgb *= aReg < 0.5 ? vec3( 1.0 ) : aReg < 1.5 ? uTop : aReg < 2.5 ? uBot : aReg < 3.5 ? uHair : uSkin;')});
 const fm=toon({map:P.nb3map||null},'nb3f',sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader='uniform vec3 uSkin;\n'+sh.fragmentShader.replace('#include <map_fragment>','{ vec4 ft = texture2D( map, vUv ); diffuseColor.rgb = mix( uSkin, ft.rgb, ft.a ); }')});
 const X={who,root,B,U,body,fm,lod:{},cur:'',t:0};
 for(const lod of['near','far']){const L=pack(who,lod),ms=[new THREE.SkinnedMesh(L.G,body),new THREE.SkinnedMesh(L.face,fm)];for(const x of ms){x.frustumCulled=false;x.receiveShadow=false;x.castShadow=lod==='far';x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix)}X.lod[lod]=ms}
 // a detailed body throws the shadow of its light version
 X.shade=[pack(who,'far').G,pack(who,'far').face].map(g=>{const x=new THREE.SkinnedMesh(g,NB3.sm||(NB3.sm=new THREE.MeshBasicMaterial({skinning:true,colorWrite:false,depthWrite:false,side:THREE.DoubleSide})));x.frustumCulled=false;x.castShadow=true;x.renderOrder=3;x.onBeforeRender=()=>{g.setDrawRange(0,0)};x.onAfterRender=()=>{g.setDrawRange(0,Infinity)};x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix);return x});
 const R={rest:{},pr:{},pos:{},at:{}};for(const k in B){R.rest[k]=B[k].getWorldQuaternion(new Q());R.pr[k]=inv(B[k].parent.getWorldQuaternion(new Q()));R.pos[k]=B[k].position.clone();R.at[k]=new V3().setFromMatrixPosition(B[k].matrixWorld)}R.head=B[B.head_1?'head_1':'head'].matrixWorld.clone();X.R=R;
 X.set=(k,q)=>{const b=B[k];if(b)b.quaternion.copy(R.pr[k]).multiply(q).multiply(R.rest[k])};X.L1=R.at.uarmL.distanceTo(R.at.farmL);X.L2=R.at.farmL.distanceTo(R.at.handL)+.075;
 P.g.add(root);return X}
const MOUTH={man:[1.583,.1095],woman:[1.579,.1130]};// where the game's chewing mouth goes on the new faces
const moved=[],scaled=[];// held things shifted for the current render
const RIGHAND=new V3(0,-.27,0),t0=new V3(),t1=new V3(),t2=new V3();
function arm(X,P,i){const s=i?'L':'R',sg=i?1:-1,{R}=X,A=P.arms[i],el=A.el;let D=A.quaternion.clone();const d0=t0.copy(DOWN).applyQuaternion(D),low=Math.max(0,1-Math.abs(Math.asin(clamp(d0.x,-1,1)))/.6)*Math.max(0,1-Math.abs(Math.asin(clamp(d0.z,-1,1)))/1.2)*(d0.y<0?1:0);
 const items=X.s.held[i],held=items.some(c=>c.visible&&c.parent===el);if(!held)D=E(0,0,sg*low*(X.who==='woman'?.25:.07)).multiply(D);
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
const HM=new M4(),HI=new M4(),HS=new V3();
function pose(X,P){const {B,R}=X,b=P.b,L=P.legs,lean=b.rotation.x,sit=L[0].rotation.x<-1&&L[1].rotation.x<-1,skirt=!!B.sk0a,
  // a long skirt shortens the stride: past a small swing the legs under it give only part of the rest
  soft=(v,c)=>sit||L[0].rotation.x<-.8&&L[1].rotation.x<-.8||Math.abs(v)<c?v:Math.sign(v)*(c+(Math.abs(v)-c)*.4);
 for(let i=0;i<2;i++){const s=i?'L':'R',l=L[i],k=l.kn;let a=l.rotation.x,n=k.rotation.x;if(skirt){a=soft(a,.3);n=soft(n,.35);TH[i]=a;KN[i]=n;X.set('thigh'+s,E(a,l.rotation.y,l.rotation.z));X.set('shin'+s,E(n))}else{X.set('thigh'+s,l.quaternion);X.set('shin'+s,k.quaternion)}const fa=a+n+lean;X.set('foot'+s,E(-clamp(fa,-1,1)*(sit?1:.5)));X.set('toe'+s,new Q());arm(X,P,i)}
 // head: exactly where the game's head is (hats, glasses and the chewing mouth ride on that one); the neck shares half the turn
 const hq=P.head.quaternion;X.set('neck',new Q().slerp(hq,.5));const G=NC.V[P.eb8?P.eb8.id:P.nc].G.h,hb=B.head_1||B.head;B.neck.updateMatrix();
 HM.makeTranslation(-G[0],-G[1],-G[2]).multiply(R.head);HI.compose(P.head.position,hq,HS.set(1,1,1)).multiply(HM);
 // neck world (in figure space) = its rest parent chain, since hips, spine and chest stay in their rest pose
 HM.copy(X.nk||(X.nk=(()=>{const m=new M4();let o=B.neck.parent;while(o&&o!==X.root){m.premultiply(new M4().compose(o.position,o.quaternion,o.scale));o=o.parent}return m})())).multiply(B.neck.matrix).invert().multiply(HI);HM.decompose(hb.position,hb.quaternion,hb.scale);
 if(B.sk0a){const A=[],Z=[];for(let i=0;i<2;i++){A[i]=-(TH[i]+lean);Z[i]=A[i]-KN[i]}const L1=.487,L2=.471,r1=.334,r2=.302,y0=sit?.55:.98+b.position.y,k=9,mx=(a,b)=>Math.log(Math.exp(k*a)+Math.exp(k*b))/k,back=E(-lean);
  for(let i=0;i<8;i++){const f=i/8*2*Math.PI,c=Math.cos(f),sn=Math.sin(f),wl=.5+.5*clamp(sn*2,-1,1),near=o=>Math.max(o[1]*c*(.8+.2*wl),o[0]*c*(1-.2*wl));let a=mx(r1-.10,near(A)+.10),z=mx(r2-.10,near(Z)+.13);if(sit&&c>.3){a=Math.max(a,1.3*Math.min(1,(c-.3)/.35));z=-.02}
   // on a seat only the front falls to the feet; the back and sides are gathered short on the seat
   const g=sit?.52+.31*clamp((c-.1)/.6,0,1):1;B['sk'+i+'a'].scale.setScalar(1);B['sk'+i+'a'].scale.y=g;if(g<.8){a=Math.min(a,.5);z=Math.min(z,.35)}
   for(let j=0;g===1&&j<40&&y0-L1*Math.cos(a)-L2*Math.cos(z)<.035;j++){if(a<1.5)a+=.03;z+=sit&&c>.6?.004:.03}
   // seated: the front chains swing straight ahead more than outward, so the lap stays round
   const fw=Math.atan2(sn,c)*(sit&&c>.3?.3:1),ax=new V3(Math.cos(fw),0,-Math.sin(fw));X.set('sk'+i+'a',back.clone().multiply(new Q().setFromAxisAngle(ax,-(a-r1))));X.set('sk'+i+'b',new Q().setFromAxisAngle(ax,-((z-r2)-(a-r1))))}}}
// which of the game's meshes the new body replaces (hats, bags, scarves and anything carried stay)
const TH=[0,0],KN=[0,0];
function scan(P){const own=new Set(P.eb8?P.eb8.m:[]),out=[];let face=null;const under=(o,q)=>{for(;o&&o!==P.g;o=o.parent)if(o===q)return true;return false};
 P.g.traverse(o=>{if(!o.isMesh||o.userData.nb3)return;if(o.userData.nc8==='face'&&!o.isSkinnedMesh)face=o;if(o===P.head)return;if(o.userData.nc8||own.has(o)||o.geometry===NC_NECKG||(P.sh13&&under(o,P.sh13))||(P.hairX&&under(o,P.hairX)))out.push(o)});const OUT=new Set(out),held=P.arms.map(a=>a.el?a.el.children.filter(c=>!OUT.has(c)):[]);return{out,face,held}}
const hid=[],fr=new THREE.Frustum(),fm4=new M4(),sp=new THREE.Sphere(new V3(),1.3),cw=new V3(),GONE=new THREE.MeshBasicMaterial({visible:false});
const drop=P=>{const X=P.nb3;if(!X)return;P.g.remove(X.root);for(const m of[X.body,X.fm]){CD1.W.delete(m.color);m.dispose()};P.nb3=null};
// the drawn cartoon face that goes with the game's current expression; bystanders get one of a few variants
function drawn(P,who,f){const S=NB3.faces[who],m=f&&f.material.map,t=P.fm8&&P.fm8.tex;if(t&&m)for(const e in t)if(t[e]===m&&S[e])return S[e];if(who==='man')return S.base;const k=Object.keys(S);if(P.nb3v==null)P.nb3v=Math.random()*k.length|0;return S[k[P.nb3v]]}
function before(cam){hid.length=0;NB3.n=0;if(!NB3.on||!NB3.ready)return;fr.setFromProjectionMatrix(fm4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));cw.setFromMatrixPosition(cam.matrixWorld);const now=performance.now();
 for(const P of NB3R){const X0=P.nb3,who=want(P);if(X0&&X0.who!==who)drop(P);if(!who||!P.g.visible||!P.g.parent)continue;let vis=true;for(let q=P.g.parent;q;q=q.parent)if(!q.visible){vis=false;break}if(!vis)continue;
  sp.center.setFromMatrixPosition(P.g.matrixWorld);sp.center.y+=.9;const D=sp.center.distanceTo(cw);if(!fr.intersectsSphere(sp)&&D>14){if(P.nb3)P.nb3.root.visible=false;continue}
  const X=P.nb3||(P.nb3=make(P,who));if(!X.s||now-X.t>1200){X.s=scan(P);X.t=now+Math.random()*200;const c=X.U,h=P.hair&&P.hair[0]&&P.hair[0].material;c.uTop.value=P.tm.color;c.uBot.value=P.bm.color;c.uSkin.value=P.head.material.color;const eh=P.eb8&&P.eb8.m.find(m=>m.userData.sc8);c.uHair.value=(eh&&eh.material||h||hairM).color}
  const mp=drawn(P,who,X.s.face);if(mp&&X.fm.map!==mp&&(!X.fm.map||!mp.image||mp.image.complete!==false)){const had=!!X.fm.map;X.fm.map=mp;if(!had)X.fm.needsUpdate=true}
  const lod=P===player&&D<12||D<NB3.near*(X.cur==='near'?1.15:1)?'near':'far';X.root.visible=true;if(lod!==X.cur){for(const k in X.lod)X.lod[k].forEach(m=>m.visible=k===lod);X.shade.forEach(m=>m.visible=lod==='near');X.cur=lod}
  // people further off take a new pose every other frame
  X.f=(X.f||0)+1;if(D<12||X.f&1)try{pose(X,P)}catch(e){if(!NB3.err){NB3.err=e;console.error(e)}}const mo=P.head.userData.mouth;if(mo&&mo.visible){moved.push(mo,mo.position.clone());mo.position.set(0,MOUTH[who][0]-P.head.position.y,MOUTH[who][1]-P.head.position.z);scaled.push(mo,mo.scale.clone());mo.scale.multiplyScalar(.5);mo.updateMatrixWorld(true)}
  X.root.matrix.copy(P.b.matrix);X.root.updateMatrixWorld(true);NB3.n++;
  for(const o of X.s.out)if(o.visible){o.visible=false;hid.push(o,null)}hid.push(P.head,P.head.material);P.head.material=GONE}}
function after(){for(let i=0;i<moved.length;i+=2)moved[i].position.copy(moved[i+1]);moved.length=0;for(let i=0;i<scaled.length;i+=2)scaled[i].scale.copy(scaled[i+1]);scaled.length=0;for(let i=0;i<hid.length;i+=2){if(hid[i+1])hid[i].material=hid[i+1];else hid[i].visible=true}hid.length=0;if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false}
{const _r=renderer.render;renderer.render=function(s,c){if(s!==scene||!NB3.ready||hid.length)return _r.apply(this,arguments);const au=scene.autoUpdate;scene.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld();if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false;const t0=performance.now();before(c);NB3.ms=performance.now()-t0;scene.autoUpdate=false;try{return _r.apply(this,arguments)}finally{scene.autoUpdate=au;after()}}}
setInterval(()=>{for(let i=NB3R.length-1;i>=0;i--){const P=NB3R[i];if(P.g.parent){P.nb3x=0;continue}drop(P);if((P.nb3x=(P.nb3x||0)+1)>20)NB3R.splice(i,1)}},3000);
NB3.set=v=>{NB3.on=!!v;save('ndm-nb3',v?1:0)};window.NB3=NB3;NB3.faces={};for(const w in window.MODELS.drawn){NB3.faces[w]={};for(const e in window.MODELS.drawn[w]){const t=NB3.faces[w][e]=new THREE.TextureLoader().load(window.MODELS.drawn[w][e]);t.anisotropy=4}}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
Promise.all(['man_near','man_far','woman_near','woman_far'].map(k=>new Promise((ok,no)=>new THREE.GLTFLoader().parse(b64(window.MODELS[k]),'',g=>{NB3.glb[k]=g.scene;ok()},no)))).then(()=>{for(const k in NB3.glb)NB3.glb[k].updateMatrixWorld(true);NB3.ready=true;window.MODELS=null}).catch(e=>console.error(e));
})();
