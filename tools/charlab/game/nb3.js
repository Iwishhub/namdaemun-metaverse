// ---------- NB3: new bodies (Blender + MPFB) inside the game, 3D test build only ----------
// The game keeps driving its own figure (P.b, P.legs, P.arms, P.head). Just before each render the new body copies that pose
// and the old meshes are hidden; right after the render they are put back, so no game code ever sees a difference.
// Everybody made by person(): the hanbok of 1897 (hf1, hf2 women, hm1, hm2 jeogori and baji, r1, r2 long coat, hkf, hkm children) and the clothes of the other eras, put together from the wardrobes 'man' and 'lady'. window.NB3.set(false) shows the old bodies.
const NB3={on:load('ndm-nb3',1)!==0,glb:{},ready:false,packs:{},near:COARSE?6:9,mid:COARSE?14:20,top:COARSE?4:6,lines:COARSE?3:5,n:0,RAISE:38*Math.PI/180};
(()=>{// a function of its own: names in here must not replace the game's (pose, make...)
const V3=THREE.Vector3,Q=THREE.Quaternion,M4=THREE.Matrix4,inv=q=>q.clone().invert(),E=(x=0,y=0,z=0)=>new Q().setFromEuler(new THREE.Euler(x,y,z)),DOWN=new V3(0,-1,0),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// g = model, b = whose head and proportions, h = which of the model's hair styles, y = head height the model was built at
const KIND={man:{g:'man',b:'man'},hf1:{g:'woman',b:'woman',h:'_a'},hf2:{g:'woman',b:'woman',h:'_b'},hm1:{g:'hman',b:'man',h:'_a'},hm2:{g:'hman',b:'man',h:'_b'},r1:{g:'robe',b:'man',h:'_b'},r2:{g:'robe',b:'man',h:'_b'},hkf:{g:'woman',b:'woman',h:'_a',kid:1},hkm:{g:'hman',b:'man',h:'_a',kid:1}},HEADY={man:1.68895,woman:1.66181};
const FIX={under:'#f4f1ea',shoes:{man:'#2a211d',woman:'#f0eee8'},pin:'#cdd6cf',band:'#1b1716',tie:'#4a5a8a',button:'#cfc8b8',belt:'#2a1f19',collar_white:'#f4f1e8',inner:'#ece6d9',sole:'#efeee9',ribbon:'#b3323c',accent:'#c23a74',chima_band:'#f3eee2'},REG={top:1,bottom:2,hair:3,skin:4,shoes:5,accent:6};
// ---- clothes of the other eras: the game's body number says what somebody wears, how the hair is cut and which shoes: [top, bottom, hair, shoes, extra]
const WEAR={f1:['shirt','kneeskirt','medium','flat','bow'],f2:['tee','pants','long','sneaker'],f3:['knit','kneeskirt','bob','boots'],f4:['knit','pants','pony','flat'],f5:['shirt','longskirt','updo','flat'],f6:['knit','pants','perm','sneaker'],f7:['shirt','longskirt','perm','flat','bow'],f8:['shirt','kneeskirt','pony','flat','bow'],f9:['cardigan','pants','medium','flat'],f10:['knit','kneeskirt','long','flat'],f11:['shirt','pants','wavy','sneaker','bow'],f12:['cardigan','longskirt','perm','flat'],f13:['knit','kneeskirt','medium','sneaker'],
 m1:['shirt','pants','twoblock','sneaker'],m2:['hoodie','pants','twoblock','sneaker'],m3:['tee','pants','sport','sneaker'],m4:['jacket','pants','layer','loafer'],m5:['knit','pants','layer','sneaker'],m6:['shirt','pants','combed','loafer'],m7:['jacket','pants','bald','loafer'],m8:['hoodie','pants','layer','sneaker'],m9:['cardigan','pants','combed','loafer'],m10:['knit','pants','twoblock','sneaker'],pm2:['shirt','pants','twoblock','sneaker'],pm4:['shirt','pants','layer','loafer'],gk:['hoodie','kneeskirt','twin','sneaker'],bk:['tee','shorts','twoblock','sneaker']};
// the four of the made-up group '다시봄' (P.ds14m = 0..3, DS14 in the game): office stage wear, cut and tie of their own; face: which drawn face (face.js: STAR)
const STAR=[['stage','pencil','medium','flat','stagebow'],['stage','pencil','bob','flat','tie'],['stage','slacks','pony','flat','tieshort'],['stage','pencil','long','flat','tieloose']];
const starOf=P=>P.ds14m!=null&&typeof DSM!=='undefined'?DSM[P.ds14m]:null;
// what had not come yet in the 1950s and 1970s: hooded tops, printed T-shirts and trainers in town, undercut hair
const OLDER={hoodie:'knit',tee:'shirt',sneaker:'loafer',twoblock:'sport'};
function wear(P){const id=P.nc;if(starOf(P)){const i=P.ds14m,W=STAR[i%4],k='star'+i;if(!KIND[k]){const t=new Set(W);if(W[1]==='pencil')t.add('hoseleg');KIND[k]={g:'lady',b:'woman',t,W,modern:1,star:i+1,sk:0,pencil:W[1]==='pencil'}}return k}
 if(!WEAR[id])return KIND[id]?id:null;let W=WEAR[id];const f=NC.V[id].sex==='f',kid=NC.V[id].age==='child',old=era==='1950'||era==='1970';if(old){W=W.map(x=>OLDER[x]||x);if(f&&W[3]==='loafer')W[3]='flat';if(era==='1970'&&f&&P.eg&&P.eg.children.some(skirt70))W[1]='kneeskirt';if(kid)W[3]='sneaker'}
 const k=(f?'lady':'man')+(kid?' kid ':' ')+W.join(' ');if(!KIND[k]){const t=new Set(W);if(W[0]==='tee')t.add('barearm');if(/skirt|shorts/.test(W[1]))t.add('bareleg');KIND[k]={g:f?'lady':'man',b:f?'woman':'man',t,W,kid,modern:1,sk:/skirt/.test(W[1])?W[1]:0}}return k}
const skirt70=c=>{const q=c.geometry&&c.geometry.parameters;return!!q&&q.radiusTop===.17&&q.radiusBottom>.2};// the cone the game adds to the trousers of 1970: the new wardrobe has a real skirt
const want=P=>{if(P.eb8)return P.eb8.id!=='man'&&KIND[P.eb8.id]?P.eb8.id:null;if(!P.nc)return null;if(P.nb3e!==era||P.nb3o!==P.eg){P.nb3e=era;P.nb3o=P.eg;P.nb3k=wear(P)}return P.nb3k};
// ---- children: the grown-up's model drawn shorter, with a larger head. The same rule moves the points of the mesh and the joints
const KH=1.22,KHY=1.555,KY={woman:[[0,0],[.084,.084],[.506,.470],[.9,.778],[1.365,1.235],[1.47,1.335],[1.50,1.3575]],man:[[0,0],[.084,.084],[.49,.470],[.9,.778],[1.384,1.235],[1.49,1.335],[1.525,1.355]]};
const kidXZ=(b,y)=>{const h=b==='man'?[1.49,1.555]:[1.47,1.53],t=clamp((y-h[0])/(h[1]-h[0]),0,1);return(b==='man'?.88:.97)*(1-t)+KH*t};
function kidP(b,v){const y=v.y,T=KY[b],n=T.length-1;let o=KHY+(y-HEADY[b])*KH;if(y<T[n][0])for(let i=0;i<n;i++)if(y<=T[i+1][0]||i===n-1){o=T[i][1]+(y-T[i][0])/(T[i+1][0]-T[i][0])*(T[i+1][1]-T[i][1]);break}const k=kidXZ(b,y),z0=b==='man'?-.022:-.012;v.x*=k;v.z=z0+(v.z-z0)*k;v.y=o;return v}
function kidG(b,G){const g=G.clone(),p=g.attributes.position,n=g.attributes.normal,v=new V3(),w=new V3();g.userData={};for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const y0=v.y,k=kidXZ(b,y0);kidP(b,v);w.set(0,y0+.004,0);const f=(kidP(b,w).y-kidP(b,w.set(0,y0-.004,0)).y)/.008;p.setXYZ(i,v.x,v.y,v.z);v.fromBufferAttribute(n,i);v.set(v.x/k,v.y/Math.max(.3,f),v.z/k).normalize();n.setXYZ(i,v.x,v.y,v.z)}return g}
function calm(A){const n=A.r.length,id=new Int32Array(n),M=new Map();let m=0;for(let i=0;i<n;i++){const k=A.r[i]+','+Math.round(A.p[i*3]*2e3)+','+Math.round(A.p[i*3+1]*2e3)+','+Math.round(A.p[i*3+2]*2e3);let v=M.get(k);if(v===undefined){v=m++;M.set(k,v)}id[i]=v}
 const N=new Float32Array(m*3),E=[];for(let i=0;i<n;i++)if(A.r[i]===1||A.r[i]===2)for(let j=0;j<3;j++)N[id[i]*3+j]+=A.n[i*3+j];for(let t=0;t<A.i.length;t+=3){const r=A.r[A.i[t]];if(r!==1&&r!==2)continue;for(let j=0;j<3;j++){const a=id[A.i[t+j]],b=id[A.i[t+(j+1)%3]];if(a!==b)E.push(a,b)}}
 for(let q=0;q<14;q++){const S=N.slice();for(let i=0;i<m;i++){const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;for(let j=0;j<3;j++){N[i*3+j]/=l;S[i*3+j]=N[i*3+j]*1.5}}for(let e=0;e<E.length;e+=2)for(let j=0;j<3;j++){S[E[e]*3+j]+=N[E[e+1]*3+j];S[E[e+1]*3+j]+=N[E[e]*3+j]}N.set(S)}
 for(let i=0;i<n;i++)if(A.r[i]===1||A.r[i]===2){const a=id[i]*3;if(A.r[i]===1&&N[a+1]<0)N[a+1]*=.25;const l=Math.hypot(N[a],N[a+1],N[a+2])||1,d=(A.n[i*3]*N[a]+A.n[i*3+1]*N[a+1]+A.n[i*3+2]*N[a+2])/l;if(d<.35)continue;let x=0,v=[0,0,0];for(let j=0;j<3;j++){v[j]=A.n[i*3+j]*.2+N[a+j]/l*.8;x+=v[j]*v[j]}x=Math.sqrt(x)||1;for(let j=0;j<3;j++)A.n[i*3+j]=v[j]/x}}
// one mesh for everything but the painted face; the point colour carries the fold shading, aReg says which live colour of the person it takes
function pack(id,lod){const Kd=KIND[id],who=Kd.b,k=(Kd.t?id:Kd.g+(Kd.h||'')+(Kd.kid?' kid':''))+'_'+lod;if(NB3.packs[k])return NB3.packs[k];const src=NB3.glb[Kd.g+'_'+lod],A={p:[],n:[],c:[],r:[],si:[],sw:[],i:[]};let face=null,ref=null,tris=0;
 const den=a=>a.normalized?(a.array instanceof Uint8Array?255:65535):1;
 src.traverse(o=>{if(!o.isSkinnedMesh)return;ref=ref||o;let n=o.material.name;const st=/_[ab]$/.exec(n);if(st){if(st[0]!==Kd.h)return;n=n.slice(0,-2)}const tg=n.indexOf('__');if(tg>0){if(!Kd.t||!Kd.t.has(n.slice(tg+2)))return;n=n.slice(0,tg)}const g=o.geometry,at=g.attributes;tris+=g.index.count/3;const ca=at.color,cd=den(ca);
  if(n==='face'){face=g.clone();const N=at.position.count,uv=new Float32Array(N*2),c=new Float32Array(N*3),ud=den(at.uv);for(let i=0;i<N;i++){uv[i*2]=at.uv.getX(i)/ud;uv[i*2+1]=1-at.uv.getY(i)/ud;c[i*3]=c[i*3+1]=c[i*3+2]=Math.sqrt(ca.getX(i)/cd)}face.setAttribute('uv',new THREE.BufferAttribute(uv,2));face.setAttribute('color',new THREE.BufferAttribute(c,3));return}
  const r=n==='shoes'&&!Kd.t?0:REG[n]||0,f=r?null:new THREE.Color(FIX[n][who]||FIX[n]),N=at.position.count,b=A.p.length/3,wd=den(at.skinWeight);
  for(let i=0;i<N;i++){A.p.push(at.position.getX(i),at.position.getY(i),at.position.getZ(i));A.n.push(at.normal.getX(i),at.normal.getY(i),at.normal.getZ(i));const q=Math.sqrt(ca.getX(i)/cd);A.c.push(...(f?[f.r*q,f.g*q,f.b*q]:[q,q,q]));A.r.push(r);for(const h of['getX','getY','getZ','getW']){A.si.push(at.skinIndex[h](i));A.sw.push(at.skinWeight[h](i)/wd)}}
  for(let i=0;i<g.index.count;i++)A.i.push(g.index.getX(i)+b)});
 // the folded hem's normals point at the ground and, in the light version, smear a bright band up the skirt: keep them level
 if(Kd.g==='woman'){let sg=0;const N=A.r.length;for(let i=0;i<N;i++)if(A.r[i]===2&&A.p[i*3+1]>.4)sg+=A.n[i*3]*A.p[i*3]+A.n[i*3+2]*A.p[i*3+2];sg=Math.sign(sg)||1;
  for(let i=0;i<N;i++){if(A.r[i]!==2||A.p[i*3+1]>.3)continue;let x=A.n[i*3],z=A.n[i*3+2];const px=A.p[i*3],pz=A.p[i*3+2];if(Math.hypot(x,z)<.75||(x*px+z*pz)*sg<0){x=px*sg;z=pz*sg}const l=Math.hypot(x,z)||1;A.n[i*3]=x/l;A.n[i*3+1]=0;A.n[i*3+2]=z/l}}
 // the stars' fringe falls a little lower than everybody else's, down to the brows
 if(Kd.star)for(let i=0;i<A.r.length;i++)if(A.r[i]===3){const x=A.p[i*3],y=A.p[i*3+1],z=A.p[i*3+2],t=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};A.p[i*3+1]=y-.0125*(1-t(1.68,1.765,y))*t(.045,.085,z)*(1-t(.070,.105,Math.abs(x)))}
 // calm light on clothes: the light follows the big shapes, not every small dent (the points stay where they are)
 if(Kd.t&&lod!=='tiny')calm(A);
 // slacks on stage: with bent knees the shins would drop into the darker tone all at once and look like boots
 if(Kd.star&&!Kd.pencil)for(let i=0;i<A.r.length;i++)if(A.r[i]===2&&A.p[i*3+1]<.9){const y=A.n[i*3+1]+.45,m=Math.hypot(A.n[i*3],y,A.n[i*3+2])||1;A.n[i*3]/=m;A.n[i*3+1]=y/m;A.n[i*3+2]/=m}
 // today's skirts: calm light over the pleats, or the two tones break up into splinters
 if(Kd.g==='lady'&&Kd.sk)for(let i=0;i<A.r.length;i++)if(A.r[i]===2){const x=A.p[i*3],z=A.p[i*3+2]+.01,l=Math.hypot(x,z)||1,q=A.n[i*3]*x+A.n[i*3+2]*z<0?-1:1,a=[A.n[i*3]*.3+q*x/l*.7,A.n[i*3+1]*.3+q*.10,A.n[i*3+2]*.3+q*z/l*.7],m=Math.hypot(...a)||1;for(let j=0;j<3;j++)A.n[i*3+j]=a[j]/m}
 const G=new THREE.BufferGeometry(),F=(n,a,s)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,s));F('position',A.p,3);F('normal',A.n,3);F('color',A.c,3);F('aReg',A.r,1);F('skinWeight',A.sw,4);G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(A.si,4));G.setIndex(A.i);
 if(Kd.kid){const g=kidG(who,G);face=kidG(who,face);return NB3.packs[k]={G:g,G0:G,face,ref,tris}}
 return NB3.packs[k]={G,G0:G,face,ref,tris}}
// the game's own character shading, plus this person's colours
// drawn look: two clear tones instead of a soft ramp; the face keeps most of its light in the shade so the expression stays readable
function cel(sh,face){const fr='smoothstep( -0.08, 0.20, wNL ) * 0.17 + 0.49',a='smoothstep( -0.12, 0.5, wNL ) * 0.78 + 0.22 * saturate( wNL * 0.5 + 0.5 )';if(!sh.fragmentShader.includes(a)){console.warn('nb3: ramp not found');return}
 sh.fragmentShader=sh.fragmentShader.replace(a,face?fr:'mix( smoothstep( 0.0, 0.12, wNL ) * 0.62 + 0.10 + 0.26 * saturate( wNL * 0.5 + 0.5 ), '+fr+', max( vSkinK, gl_FrontFacing ? 0.0 : vInK ) )')}
// ink line: the same mesh turned inside out and pushed out a little, so chin, fringe, sleeves and collar get a contour too. Close by only.
const inkM=(X,hero)=>{const m=new THREE.MeshBasicMaterial({color:hero?'#2a1816':'#4a3833',side:THREE.BackSide,skinning:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:3/* photos are drawn with a coarse depth: the line stays behind the buttons and locks of hair */}),W=hero?['0.0012','0.0016','0.0044']:['0.0008','0.0010','0.0030'];m.onBeforeCompile=sh=>{reshape(sh,X);sh.vertexShader=sh.vertexShader.replace('#ifdef USE_ENVMAP','').replace('#endif','').replace('#include <project_vertex>','#include <project_vertex>\n mvPosition.xyz -= normalize( transformedNormal ) * clamp( -mvPosition.z * clamp( 1.9 / projectionMatrix[ 1 ][ 1 ], 0.15, 1.0 ) * '+W[0]+', '+W[1]+' * clamp( 2.2 / projectionMatrix[ 1 ][ 1 ], 0.5, 1.0 ), '+W[2]+' ); gl_Position = projectionMatrix * mvPosition;')};m.customProgramCacheKey=()=>'nb3ink'+(hero?1:0);return m};
// some garment parts are wound the other way round; the ink copy needs every triangle to agree with its normals
function inkGeo(g){if(g.userData.ink)return g.userData.ink;const p=g.attributes.position,n=g.attributes.normal,ix=g.index.array.slice(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),q=new THREE.Vector3(),r=new THREE.Vector3();
 for(let i=0;i<ix.length;i+=3){const x=ix[i],y=ix[i+1],z=ix[i+2];a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);b.cross(c);q.fromBufferAttribute(n,x).add(r.fromBufferAttribute(n,y)).add(r.fromBufferAttribute(n,z));if(b.dot(q)<0){ix[i+1]=z;ix[i+2]=y}}
 const o=new THREE.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight'])o.setAttribute(k,g.attributes[k]);o.setIndex(new THREE.BufferAttribute(ix,1));return g.userData.ink=o}
// ---- one model, many builds: the vertex shader reshapes the resting figure, so all the levels of detail and the ink line agree.
// uW: waist, hips  |  uF: jaw width, cheeks, chin length, nose  |  uH: head width, head height  |  uG: overall girth, belly, chest and shoulders, 1 = skirt or coat below (metres or shares)
const SHAPE=`uniform vec4 uF; uniform vec4 uG; uniform vec3 uH; uniform vec2 uW;
float nbBell(float x,float c,float w){x=(x-c)/w;return exp(-x*x);}
vec3 nbShape(vec3 p){
 float h=p.y-uH.z,hd=smoothstep(-.165,-.10,h);
 if(hd>0.){float fr=smoothstep(-.03,.05,p.z);p.x*=1.+hd*uH.x+fr*(uF.x*nbBell(h,-.100,.036)+uF.y*nbBell(h,-.058,.030));p.y+=uH.y*max(0.,h+.05)*hd-uF.z*(1.-smoothstep(-.135,-.075,h))*smoothstep(-.155,-.12,h)*fr;p.z+=uF.w*nbBell(h,-.062,.018)*nbBell(p.x,0.,.014)*fr;}
 else{float sx=p.x<0.?-1.:1.,ax=abs(p.x);vec2 d=vec2(ax-.190,p.y-1.384);float t=d.x*.6157-d.y*.7880;vec2 q=d-t*vec2(.6157,-.7880);float arm=smoothstep(.05,.11,t)*smoothstep(.17,.23,ax+max(0.,p.y-1.2)*.3)*step(.86,p.y)*(1.-smoothstep(.10,.13,length(vec2(length(q),p.z))));
  vec3 ra=normalize(vec3(q.x*sx,q.y,p.z+.005)+1e-5);float leg=(1.-smoothstep(.74,.86,p.y))*(1.-uG.w);vec2 c=vec2(sx*.092*leg,-.015),r=normalize(p.xz-c+1e-5);
  float tr=smoothstep(.13,.30,p.y)*(1.-smoothstep(1.32,1.42,p.y));
  float o=uG.x*tr+uG.y*nbBell(p.y,1.06,.15)*(.35+.65*smoothstep(-.02,.09,p.z))+uG.z*nbBell(p.y,1.27,.10)*(1.-smoothstep(1.36,1.42,p.y))+uW.x*nbBell(p.y,1.10,.075)+uW.y*nbBell(p.y,.90,.09);
  p.xz+=r*o*(1.-arm);p+=ra*arm*uG.x*.75*(1.-smoothstep(.40,.46,t));}
 return p;}
`;
const reshape=(sh,X)=>{sh.uniforms.uF=X.uF;sh.uniforms.uG=X.uG;sh.uniforms.uH=X.uH;sh.uniforms.uW=X.uW;sh.vertexShader=SHAPE+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed = nbShape( transformed );')};
// a guard's sleeveless coat (jeonbok) and sash (jeondae) are drawn on the robe itself, with an ink edge, so they can never sink into it.
// The coat: a front and a back panel from the shoulders to below the knee, open at the sides
const OVER=`uniform float uStar; uniform vec3 uAcc; uniform vec3 uBot; varying float vReg;
uniform vec4 uVest; uniform vec4 uSash; uniform vec4 uCuff; varying vec4 vOver;
float nbBox(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return max(d.x,d.y);}
void nbInk(inout vec3 c,vec3 k,float d){c=mix(c,k,1.-smoothstep(-.0012,.0012,d));c=mix(c,k*vec3(.34,.27,.27),1.-smoothstep(.0008,.0026,abs(d)));}
void nbOver(inout vec3 c){
 vec3 p=vOver.xyz;float ax=abs(p.x);bool fr=p.z>.0;
 if(uVest.w>0.){
  float side=ax-(.140+max(0.,.98-p.y)*.13+.030*smoothstep(1.16,1.36,p.y)),neck=fr?(p.y-1.20)*.40-ax:p.y-1.40+ax*.12;
  float d=max(max(side,.36-p.y),neck);vec3 k=uVest.rgb;
  vec2 g=vec2(p.x+(fr?0.:.03),p.y)/.085;float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 q=fract(g)-.5;float a=length(q);k*=1.-.20*(1.-smoothstep(.02,.05,abs(a-.22)))*step(-.10,q.x-q.y*.6)-.0;k*=1.-.16*(1.-smoothstep(.02,.05,abs(length(q-vec2(.06,-.03))-.09)));
  nbInk(c,k,d);if(fr&&d<0.)c*=1.-.45*(1.-smoothstep(.0008,.0022,abs(p.x-.004)))*step(p.y,.95);
 }
 if(uCuff.w>0.){float t=(ax-.190)*.6157-(p.y-1.384)*.7880;nbInk(c,uCuff.rgb,max(max(.405-t,.24-ax),.80-p.y));}
 if(uSash.w>0.){
  float d=max(abs(p.y-1.035)-.033,ax-.32);nbInk(c,uSash.rgb,d);
  if(d<-.004)c*=1.-.25*(1.-smoothstep(.0006,.0018,abs(fract((p.y-1.002)/.022)-.5)*.022));
  if(fr){nbInk(c,uSash.rgb*.96,nbBox(p.xy,vec2(.062,.900),vec2(.0135,.105)));nbInk(c,uSash.rgb,nbBox(p.xy,vec2(.034,.875),vec2(.0145,.135)));vec2 q=(p.xy-vec2(.046,1.030))/vec2(.030,.024);nbInk(c,uSash.rgb*1.04,(length(q)-1.)*.024);}
 }
}
`;
// stage wear: a waistcoat over the shirt (the third one), stripes on the ties, a waistband and a coloured line at the hem
const STAGE=`void nbStage(inout vec3 c){vec3 p=vOver.xyz;float ax=abs(p.x);bool fr=p.z>-.02;
 if(vReg<.5)return;
 if(vReg<1.5){if(uStar>2.5&&uStar<3.5){float d=max(ax-(.118+.045*smoothstep(1.30,1.16,p.y)),p.y-1.395-ax*.10);if(fr)d=max(d,(p.y-1.175)*.25-ax);nbInk(c,uBot*1.12,d);if(fr&&d<-.003&&p.y<1.17){c*=1.-.4*(1.-smoothstep(.0006,.0020,abs(p.x-.004)));float b=abs(fract((p.y-1.075)/.034)-.5)*.034;c=mix(c,vec3(.93,.80,.52),1.-smoothstep(.0042,.0056,length(vec2(p.x+.007,b))));}}}
 else if(vReg<2.5){if(p.y>1.031)c*=1.35;c*=1.-.5*(1.-smoothstep(.0008,.0024,abs(p.y-1.030)));
  if(uStar<2.5||uStar>3.5){float h=abs(p.y-.566)-.0055;c=mix(c,uAcc,1.-smoothstep(-.001,.001,h));if(p.z>0.)c*=1.-.45*(1.-smoothstep(.0008,.0024,abs(p.x-.070)))*step(p.y,.70);}
  else if(fr)c*=1.+.45*(1.-smoothstep(.0010,.0030,abs(ax-.088)))*step(p.y,.92);}
 else if(vReg>5.5&&uStar>1.5&&p.y<1.375){float t=smoothstep(.56,.60,fract((p.y+p.x*.8)*24.))*(1.-smoothstep(.96,1.,fract((p.y+p.x*.8)*24.)));c=mix(c,mix(uAcc,vec3(1.),.66),t);}
}
`;
function toon(o,key,patch){const m=ncToon(new THREE.MeshPhongMaterial(Object.assign({color:'#ffffff',shininess:6,specular:0x0c0c0c,skinning:true,vertexColors:true},o)));if(CD1.on)CD1.patch(m);m.userData.cd1=1;CD1.W.set(m.color,null);const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=sh=>{f.call(m,sh);patch(sh);cel(sh,key==='nb3f')};m.customProgramCacheKey=()=>k.call(m)+key;return m}
// ---- who is who: build, face shape, skin and colours of each person, fixed for as long as the person exists
// builds: [share of the crowd, girth, belly, chest, height]; slim and ordinary people are the large majority
// Young people are taller and narrow at the waist with a small head and straight shoulders; grown-ups are fuller round the middle, a little shorter and broader
const TYPES={slim:[-.007,-.004,-.003,1.012],standard:[0,0,0,1],average:[.008,.006,.003,.995],plump:[.020,.030,.010,.982],sturdy:[.011,.004,.022,1.022],short:[.004,.004,0,.965]};
const MIX={young:{slim:.30,standard:.45,average:.10,sturdy:.10,short:.05},adult:{slim:.13,standard:.40,average:.20,plump:.12,sturdy:.09,short:.06}};
// added to the type: girth, belly, chest and shoulders, height; waist, hips; head width, head height, jaw
const AGE={young:{m:[-.006,-.008,.007,1.030,-.015,-.004,-.024,-.018,-.040],f:[-.007,-.008,-.002,1.026,-.016,.001,-.022,-.016,-.036]},adult:{m:[.007,.016,.013,.983,.007,.006,.012,0,.040],f:[.008,.014,.009,.979,.009,.014,.010,0,.036]}};
const aged=P=>{const h=P.hair&&P.hair[0]&&P.hair[0].material,e=P.eb8&&P.eb8.m.find(m=>m.userData.sc8),c=(e&&e.material||h||hairM).color;return P.age8==='senior'||c.r+c.g+c.b>1.35};
const SKINS=[[1,1,1],[1,1,1],[.965,.935,.90],[.93,.875,.82],[.88,.81,.74],[1.0,.965,.95]];
let seq=0;const deck={};// builds are dealt like cards, so every ten or so people hold the whole mix
function deal(k,mix){const d=deck[k]||(deck[k]=[]);if(!d.length){for(const t in mix)for(let i=0;i<Math.round(mix[t]*20);i++)d.push(t);for(let i=d.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}}return d.pop()}
function gene(P,who){const hero=P===player,o=P.nb3g;if(KIND[who].star)return o&&o.star?o:P.nb3g={star:KIND[who].star,hero:false,who,old:false,age:'young',type:'slim',kind:'woman',seed:seq++,skin:[1,1,1],tall:1,uF:[[-.01,.03,0,0],[.01,.05,0,0],[-.02,.02,.001,0],[-.04,0,.002,0]][KIND[who].star-1],uG:[-.006,-.008,-.002],uW:[-.012,.001],uH:[-.012,-.012],blink:Math.random()*4};if(o&&o.hero===hero&&(!hero||o.who===who))return o;const R=(a,b)=>a+(b-a)*Math.random(),f=KIND[who].b==='woman',kid=!!KIND[who].kid,old=!kid&&!hero&&aged(P),age=kid||/^h[fm]1$/.test(who)||P.age8==='young'&&!/^h/.test(who)?'young':'adult',A=AGE[age][f?'f':'m'],n=hero||old||kid?'standard':deal(age+(f?'f':'m'),MIX[age]);
 const O=[['slim',-.005,.004,-.006,.965],['standard',.003,.012,-.003,.955],['plump',.016,.026,.004,.95]][Math.random()*3|0],t=old?O.slice(1):TYPES[n].map((v,i)=>i<3?v+A[i]:v*A[3]),fat=t[0]>.015?1:0;
 if(kid)return P.nb3g={hero,who,old,kid,age,type:'kid',kind:f?'woman':'hman',seed:seq++,skin:hero?SKINS[0]:SKINS[Math.random()*4|0],tall:hero?1:R(.94,1.05),uF:hero?[0,.03,0,0]:[R(-.03,.04),R(.0,.07),0,R(-.002,.003)],uG:[0,0,0],uW:[0,0],uH:hero?[0,0]:[R(-.02,.025),R(-.025,.025)],blink:Math.random()*4};
 return P.nb3g={hero,who,old,age,type:old?O[0]:n,kind:old?(f?'owoman':'oman'):f?'woman':'hman',seed:seq++,skin:hero?SKINS[0]:SKINS[Math.random()*SKINS.length|0].map(v=>KIND[who].modern?1-(1-v)*.5:v),tall:t[3]*(hero?1:R(.99,1.01)),
  uF:hero?[A[8],0,0,0]:[R(-.05,.06)+fat*.05+(old?0:A[8]*.7),R(-.045,.05)+fat*.05-(old?.04:0),R(-.005,.007),R(-.002,.006)],uG:t.slice(0,3),uW:old?[0,0]:[A[4],A[5]],uH:hero?[A[6],A[7]]:[R(-.025,.03)+(old?0:A[6]*.8),R(-.035,.035)+(old?0:A[7]*.8)],blink:Math.random()*4}}
function build(P,who){const g=gene(P,who),V=THREE.Vector4;return{g,uF:{value:new V(...g.uF)},uG:{value:new V(...g.uG,KIND[who].g==='woman'||KIND[who].g==='robe'||KIND[who].sk||KIND[who].pencil?1:0)},uW:{value:new THREE.Vector2(...g.uW)},uH:{value:new V3(g.uH[0],g.uH[1],KIND[who].kid?KHY:HEADY[KIND[who].b])}}}
function make(P,who){const Kd0=KIND[who],W=new THREE.Color(1,1,1),U={uTop:{value:W},uBot:{value:W},uHair:{value:W},uSkin:{value:W},uShoe:{value:W},uHero:{value:P===player?1:Kd0.star?.32:0},uAcc:{value:W},uStar:{value:Kd0.star||0},uVest:{value:new THREE.Vector4()},uSash:{value:new THREE.Vector4()},uCuff:{value:new THREE.Vector4()}},SH=build(P,who),root=new THREE.Group(),src=NB3.glb[KIND[who].g+'_near'],map=new Map(),B={};root.userData.nb3=1;root.matrixAutoUpdate=false;
 const cp=o=>{const c=o.isBone?new THREE.Bone():new THREE.Group();c.name=o.name;c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);map.set(o,c);if(o.isBone)B[o.name]=c;o.children.forEach(k=>{if(!k.isMesh&&!(k.children[0]&&k.children[0].isMesh))c.add(cp(k))});return c};
 root.add(cp(src));root.updateMatrixWorld(true);const Kd=KIND[who],K=pack(who,'near'),bs=K.ref.skeleton.bones.map(b=>map.get(b));let inv0=K.ref.skeleton.boneInverses;
 if(Kd.kid){const at=new Map();bs.forEach(b=>at.set(b,kidP(Kd.b,new V3().setFromMatrixPosition(b.matrixWorld))));root.traverse(b=>{if(at.has(b)){b.parent.updateWorldMatrix(true,false);b.position.copy(at.get(b)).applyMatrix4(b.parent.matrixWorld.clone().invert());b.updateMatrixWorld(true)}});inv0=bs.map(b=>b.matrixWorld.clone().invert())}
 const sk=new THREE.Skeleton(bs,inv0);
 const body=toon({side:THREE.DoubleSide},'nb3b',sh=>{Object.assign(sh.uniforms,U);reshape(sh,SH);sh.vertexShader='attribute float aReg; varying vec4 vOver; varying float vHairK; varying float vSkinK; varying float vInK; uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uHair; uniform vec3 uSkin; uniform vec3 uShoe; uniform vec3 uAcc; uniform float uStar; varying float vReg;\n'+sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n vOver = vec4( position, aReg > 0.5 && aReg < 1.5 ? 1.0 : 0.0 ); vSkinK = aReg > 3.5 && aReg < 4.5 ? 1.0 : 0.0; vReg = aReg; vInK = position.y > 1.34 ? 1.0 : 0.0; vHairK = aReg > 2.5 && aReg < 3.5 ? 1.0 : 0.0; vColor.rgb *= aReg < 0.5 ? vec3( 1.0 ) : aReg < 1.5 ? uTop : aReg < 2.5 ? uBot : aReg < 3.5 ? uHair : aReg < 4.5 ? ( uStar > 0.5 && position.y < 0.86 && abs( position.x ) < 0.26 ? mix( uSkin, vec3( 0.105, 0.095, 0.13 ), 0.78 ) : uSkin ) : aReg < 5.5 ? uShoe : uAcc;');
  // a soft band of shine across the hair
  sh.fragmentShader=OVER+STAGE+'uniform float uHero; varying float vHairK; varying float vSkinK; varying float vInK; // vInK: the inside of a collar stays light\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n if ( uVest.w + uSash.w + uCuff.w > 0.0 && vOver.w > 0.5 ) nbOver( diffuseColor.rgb );\n if ( uStar > 0.5 ) nbStage( diffuseColor.rgb );').replace('#include <envmap_fragment>','#include <envmap_fragment>\n { vec3 hn = normalize( normal ); float b = smoothstep( 0.46, 0.52, hn.y ) * ( 1.0 - smoothstep( 0.62, 0.70, hn.y ) ) * smoothstep( 0.30, 0.55, hn.z ) * vHairK; outgoingLight += outgoingLight * b * mix( 0.55, 1.7, uHero ); outgoingLight += uHero * vec3( 1.0, 0.93, 0.80 ) * 0.34 * smoothstep( 0.52, 0.80, 1.0 - saturate( dot( hn, normalize( vViewPosition ) ) ) ) * saturate( hn.y * 0.6 + 0.55 ); }')});
 const fm=toon({map:P.nb3map||null},'nb3f',sh=>{Object.assign(sh.uniforms,U);reshape(sh,SH);// the jaw stands out from the neck: a warm shade under the chin that fades towards the collar
  sh.vertexShader='varying vec3 vJaw;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vJaw = vec3( position.xy - vec2( 0.0, uH.z ), position.z );');sh.fragmentShader='varying vec3 vJaw; uniform vec3 uSkin;\n'+sh.fragmentShader.replace('#include <map_fragment>','{ vec4 ft = texture2D( map, vUv ); diffuseColor.rgb = mix( uSkin, ft.rgb, ft.a ); float jl = -0.128 + 0.42 * max( 0.0, 0.052 - vJaw.z ) ; float k = smoothstep( 0.0, 0.006, jl - vJaw.y ) * ( 1.0 - 0.55 * smoothstep( 0.01, 0.10, jl - vJaw.y ) ) * ( 1.0 - smoothstep( 0.052, 0.062, vJaw.z ) ); diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.95, 0.86, 0.84 ), k * ( 1.0 - 0.5 * smoothstep( 0.055, 0.095, abs( vJaw.x ) ) ) ); }')});
 const IM=inkM(SH,P===player);const X={who,sh:SH,ink0:IM,hero:P===player,b:Kd.b,g:Kd.g,kd:Kd,ks:Kd.kid?.865:1,hy:Kd.kid?KHY:HEADY[Kd.b],drop:Kd.kid?0:DROP[Kd.b],grow:Kd.kid?1.06:GROW[Kd.b],piv:Kd.kid?new V3(0,-.178,-.012):PIV[Kd.b],root,B,U,body,fm,lod:{},cur:'',t:0};
 for(const lod of['near','far','tiny']){const L=pack(who,lod),ms=[new THREE.SkinnedMesh(L.G,body),new THREE.SkinnedMesh(L.face,fm)];for(const x of ms){x.frustumCulled=false;x.receiveShadow=false;x.castShadow=lod!=='near';x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix)}X.lod[lod]=ms;if(lod==='near')X.ink=[L.G,L.face].map(g=>{const x=new THREE.SkinnedMesh(inkGeo(g),IM);x.frustumCulled=false;x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix);return x})}
 // a detailed body throws the shadow of its lightest version
 X.shade=[pack(who,'tiny').G,pack(who,'tiny').face].map(g=>{const x=new THREE.SkinnedMesh(g,NB3.sm||(NB3.sm=new THREE.MeshBasicMaterial({skinning:true,colorWrite:false,depthWrite:false,side:THREE.DoubleSide})));x.frustumCulled=false;x.castShadow=true;x.renderOrder=3;x.onBeforeRender=()=>{g.setDrawRange(0,0)};x.onAfterRender=()=>{g.setDrawRange(0,Infinity)};x.visible=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});root.add(x);x.bind(sk,K.ref.bindMatrix);return x});
 const R={rest:{},pr:{},pos:{},at:{}};for(const k in B){R.rest[k]=B[k].getWorldQuaternion(new Q());R.pr[k]=inv(B[k].parent.getWorldQuaternion(new Q()));R.pos[k]=B[k].position.clone();R.at[k]=new V3().setFromMatrixPosition(B[k].matrixWorld)}R.head=B[B.head_1?'head_1':'head'].matrixWorld.clone();X.R=R;
 X.set=(k,q)=>{const b=B[k];if(b)b.quaternion.copy(R.pr[k]).multiply(q).multiply(R.rest[k])};if(B.sk0a){const a=R.at.sk0a,b=R.at.sk0b,t=new V3(0,.07,Kd.g==='robe'?.30:.41);if(Kd.kid)kidP(Kd.b,t);t.sub(b);const d=b.clone().sub(a);X.SK={y0:a.y,L1:d.length(),L2:t.length(),r1:Math.atan2(d.z,-d.y),r2:Math.atan2(t.z,-t.y)}}X.L1=R.at.uarmL.distanceTo(R.at.farmL);X.L2=R.at.farmL.distanceTo(R.at.handL)+.075;
 P.g.add(root);return X}
const sized=[],moved=[],SC=new Map(),shoeC=h=>SC.get(h)||(SC.set(h,new THREE.Color(h)),SC.get(h));
// the horsehair hat (gat): a tall crown on a wide, slightly drooping brim, with its two strings tied under the chin; in the model's own coordinates
let gatG=null;function gatGeo(){if(gatG)return gatG;const P=[],N=[],I=[],add=g=>{const b=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i))}for(let i=0;i<g.index.count;i++)I.push(g.index.getX(i)+b)};
 const l=new THREE.LatheGeometry([[.105,.0],[.150,.003],[.205,.0],[.250,-.009],[.252,-.006],[.205,.004],[.150,.007],[.110,.005],[.101,.06],[.094,.12],[.089,.150],[.080,.155],[.0,.157]].map(a=>new THREE.Vector2(...a)),30);l.scale(1,1,1.04);l.translate(0,1.758,-.018);add(l);
 for(const s of[-1,1])add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.108,1.757,.012],[.112,1.68,.018],[.098,1.60,.026],[.060,1.540,.046],[.004,1.508,.050]].map(a=>new V3(a[0]*s,a[1],a[2]))),14,.0016,4));
 gatG=new THREE.BufferGeometry();gatG.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gatG.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));gatG.setIndex(I);return gatG}// held things shifted for the current render
const RIGHAND=new V3(0,-.27,0),t0=new V3(),t1=new V3(),t2=new V3();
const wide=X=>({woman:.425,robe:.37}[X.g]||(X.kd.sk==='longskirt'?.335:0))*X.ks;
function arm(X,P,i){const s=i?'L':'R',sg=i?1:-1,{R}=X,A=P.arms[i],el=A.el;let D=A.quaternion.clone();const d0=t0.copy(DOWN).applyQuaternion(D),low=Math.max(0,1-Math.abs(Math.asin(clamp(d0.x,-1,1)))/.6)*Math.max(0,1-Math.abs(Math.asin(clamp(d0.z,-1,1)))/1.2)*(d0.y<0?1:0);
 const items=X.s.held[i],held=items.some(c=>c.visible&&c.parent===el);if(!held)D=E(0,0,sg*low*(X.kd.sk==='longskirt'?.15:X.kd.sk?.13:X.g==='lady'?.09:{woman:.25,robe:.24,hman:.17}[X.g]||.07)+low*sg*Math.max(0,X.sh.g.uG[0])*3).multiply(D);
 const d=t1.copy(DOWN).applyQuaternion(D),lift=Math.max(0,Math.acos(clamp(-d.y,-1,1))-.45),side=Math.atan2(d.x*sg,Math.abs(d.z)+1e-3)/(Math.PI/2),C=E(0,-lift*.10*sg*(1-Math.max(0,side))*(d.z>0?1:-1),lift*.24*sg*Math.max(.35,side));X.set('clav'+s,C);
 const S=R.at['uarm'+s].clone().sub(R.at['clav'+s]).applyQuaternion(C).add(R.at['clav'+s]),F=D.clone().multiply(el.quaternion);
 const e0=new V3(0,-X.L1,0).applyQuaternion(D).add(S),h0=new V3(0,-X.L2,0).applyQuaternion(F).add(e0);
 // raised or carrying: the hand goes where the game's own hand is, so clapping, holding and photo poses still meet
 let rp=null,rr=1;const w=held?1:1-low,off=(o,u)=>o.addScaledVector(u,-o.dot(u));if(w>.01){const er=el.position.clone().applyQuaternion(A.quaternion).add(A.position),hr=t2.copy(RIGHAND).applyQuaternion(el.quaternion).applyQuaternion(A.quaternion).add(er);rr=Math.min(1,hr.distanceTo(A.position)/(el.position.length()+.27));rp=off(er.clone().sub(A.position),hr.clone().sub(A.position).normalize());h0.lerp(hr,w)}
 // a shopping bag hangs beside a wide skirt or coat, not inside it: the arm holds it further out
 if(held){const wd=wide(X);if(wd&&!(P.legs[0].rotation.x<-1)&&items.some(c=>c.visible&&c.parent===el&&c.userData.shopBag)){const k=clamp((S.y-h0.y-.25*X.ks)/(.15*X.ks),0,1);h0.x=sg*Math.max(h0.x*sg,h0.x*sg+(wd-h0.x*sg)*k)}}
 // keep the elbow as bent as in the game's pose (the new arm is shorter): bring the hand nearer, but not sideways
 // hands that meet are placed by the wrist, with a turn of their own
 const tw=X.tw||0,L2=X.L2-.075*tw,Tg=TG[i];if(tw){h0.lerp(Tg.w,tw);rr=1}
 const u=h0.clone().sub(S);if(tw<1){const m=rr*(X.L1+X.L2),yz=Math.hypot(u.y,u.z);if(u.length()>m&&Math.abs(u.x)<m&&yz>.01){const f=1+(Math.sqrt(m*m-u.x*u.x)/yz-1)*w*(1-tw);u.y*=f;u.z*=f}}
 const L=clamp(u.length(),.12,X.L1+L2-.004);u.normalize();const a=clamp((X.L1*X.L1+L*L-L2*L2)/(2*L),-X.L1,X.L1),h=Math.sqrt(Math.max(0,X.L1*X.L1-a*a)),pole=off(e0.sub(S),u);if(rp&&rp.length()>.015)pole.multiplyScalar(1-w).add(off(rp,u).multiplyScalar(w));if(tw)pole.normalize().lerp(off(t2.set(sg*.62,-.62,-.48),u).normalize(),tw);if(pole.lengthSq()<1e-6)pole.set(0,0,-1).addScaledVector(u,u.z);pole.normalize();
 const v1=u.clone().multiplyScalar(a).addScaledVector(pole,h),v2=u.clone().multiplyScalar(L).sub(v1).normalize();v1.normalize();
 // the new arm is a little shorter than the old one: whatever is held moves with the hand for this render
 if(held){const e=el.position.clone().applyQuaternion(A.quaternion).add(A.position),dl=S.clone().addScaledVector(u,L).sub(t2.copy(RIGHAND).applyQuaternion(el.quaternion).applyQuaternion(A.quaternion).add(e)).applyQuaternion(inv(A.quaternion.clone().multiply(el.quaternion)));if(dl.length()>.008)for(const c of items)if(c.visible&&c.parent===el){moved.push(c,c.position.clone());c.position.add(dl);c.updateMatrixWorld(true)}}
 const D1=new Q().setFromUnitVectors(new V3(0,-1,0).applyQuaternion(D),v1).multiply(D),F1=new Q().setFromUnitVectors(new V3(0,-1,0).applyQuaternion(F),v2).multiply(F),dn=E(0,0,-NB3.RAISE*sg),Uq=D1.multiply(dn);
 X.set('uarm'+s,inv(C).multiply(Uq));X.set('farm'+s,inv(Uq).multiply(F1.multiply(dn)));X.set('hand'+s,tw?new Q().slerp(inv(F1).multiply(Tg.q.clone().multiply(dn)),tw):new Q())}
// ---- both hands together. The game only brings two wrists near each other; here the hands themselves meet: laid one over the other in front
// (the everyday way: a man's left hand on top, a woman's right), or palm to palm when clapping. Folded arms of 1897 become laid hands as well
const TG=[{},{}],BA=new M4(),BB=new M4(),qOf=(f,p)=>{const z=new V3().crossVectors(f,p);return new Q().setFromRotationMatrix(BB.makeBasis(f,p,z))};
function both(X,P){const H=[0,1].map(i=>{const A=P.arms[i],el=A.el;return RIGHAND.clone().applyQuaternion(el.quaternion).add(el.position).applyQuaternion(A.quaternion).add(A.position)}),[r,l]=H,d=r.distanceTo(l),y=(r.y+l.y)/2,z=(r.z+l.z)/2,held=[0,1].some(i=>X.s.held[i].some(c=>c.visible&&c.parent===P.arms[i].el));let m=0;const dance=X.kd.star&&!(DS14.S&&DS14.S.ph>2),LG=P.legs,free=X.kd.star&&(dance||d>.13),sit=LG[0].rotation.x<-1&&LG[1].rotation.x<-1;if(sit&&!dance&&!held&&r.y<1.24*X.ks&&l.y<1.24*X.ks)m=X.b==='woman'?4:3;
 else if(!held&&!free&&z>.07&&z<.42&&Math.abs(r.y-l.y)<.17){const y1=y/X.ks;if(r.x>l.x+.03&&y1<1.3)m=X.kd.modern?0:1;else if(d<.19&&y1<1.175)m=1;else if(d<.36&&y1>=1.175&&Math.abs(r.x+l.x)<.3)m=2}
 if(dance)X.gap=(y<1.2||y>1.5)&&Math.abs(r.z-l.z)<.2&&Math.abs(r.y-l.y)<.2?clamp(((y<1.2?.20:.10)-(l.x-r.x))/1.0,0,.45):0;else X.gap=0;
 const now=performance.now(),dt=Math.min(.4,(now-(X.tt||0))/1000);X.tt=now;if(m&&X.tw<.05||!X.tm)X.tm=m;const to=m&&m===X.tm?1:0;X.tw=clamp((X.tw||0)+clamp(to-(X.tw||0),-dt*5,dt*5),0,1);if(!X.tw)return;
 const g=X.sh.g.uG,f=X.b==='woman',cx=clamp((r.x+l.x)/2,-.08,.08);
 if(X.tm>2){const h=X.R.at.thighL,kn=X.R.at.shinL,a=(LG[0].rotation.x+LG[1].rotation.x)/2,len=h.distanceTo(kn),cl=(X.g==='lady'&&X.kd.sk?.112:X.g==='woman'||X.g==='robe'?.120:.098)*X.ks+Math.max(0,g[0])*1.2,at=(t,x)=>new V3(x,h.y-len*t*Math.cos(a)+cl,h.z-len*t*Math.sin(a));
  for(let i=0;i<2;i++){const s=i?-1:1,T=TG[i];if(X.tm===3){T.f=new V3(s*.22,-.16,1).normalize();T.p=new V3(0,-1,-.16);T.c=at(.66,-s*(h.x+.012))}else{const o=i===0?1:0;T.f=new V3(s*.86,-.10,.50).normalize();T.p=new V3(0,-1,-.1);T.c=at(.50,-s*.014);T.c.y+=o?.026:.004}}}
 else if(X.tm===1){const yy=clamp(y,.97*X.ks,1.06*X.ks),zz=Math.max(X.g==='woman'?.200:X.g==='robe'?.195:X.g==='lady'?.170:.180,Math.min(z,.26))+Math.max(0,g[0]+g[1]),top=f?0:1;
  for(let i=0;i<2;i++){const s=i?-1:1,T=TG[i],o=i===top?1:0;T.f=new V3(s*.90,-.40,.10+.06*o).normalize();T.p=new V3(0,-.12,-1);T.c=new V3(-s*.012,yy+(o?.010:-.006),zz+(o?.030:0))}}
 else for(let i=0;i<2;i++){const s=i?-1:1,T=TG[i],q=Math.max(.017,d/2-.012);T.f=new V3(s*.10,.74,.62).normalize();T.p=new V3(1*s,0,0);T.c=new V3(cx*.6-s*q,y+.01,Math.max(z,.27))}
 for(let i=0;i<2;i++){const T=TG[i],s=i?-1:1;T.p.addScaledVector(T.f,-T.p.dot(T.f)).normalize();T.q=qOf(T.f,T.p).multiply(inv(qOf(new V3(0,-1,0),new V3(s,0,0))));T.w=T.c.clone().addScaledVector(T.f,-.078)}}
const DROP={man:.022,woman:.042},GROW={man:1.065,woman:1.075};// the new neck is this much shorter (build.py: NECK)
// the game turns a head about its own middle, which pushes the chin off the neck; here it turns about the top of the neck
const PIV={man:new V3(0,-.150,-.012),woman:new V3(0,-.140,-.012)},HP=new V3(),HV=new V3();
const HM=new M4(),HI=new M4(),HS=new V3();
function pose(X,P){const {B,R}=X,b=P.b,L=P.legs,lean=b.rotation.x,sit=L[0].rotation.x<-1&&L[1].rotation.x<-1,sk=X.g==='lady'?X.kd.sk:B.sk0a?X.g:0,skirt=!!sk,free_=sk==='kneeskirt',
  // a long skirt shortens the stride: past a small swing the legs under it give only part of the rest
  soft=(v,c)=>sit||L[0].rotation.x<-.8&&L[1].rotation.x<-.8||Math.abs(v)<c?v:Math.sign(v)*(c+(Math.abs(v)-c)*.4);
 both(X,P);{const wd=wide(X);if(wd)for(const c of P.g.children)if(c.userData.shopBag&&c.visible&&Math.abs(c.position.x)<wd+.05){moved.push(c,c.position.clone());c.position.x=Math.sign(c.position.x||1)*(wd+.05);c.updateMatrixWorld(true)}}
 const AR=P.arms.map(a=>a.rotation.z),ap=X.kd.star&&!X.tw?X.gap||0:0;if(ap){P.arms[0].rotation.z-=ap;P.arms[1].rotation.z+=ap}
 for(let i=0;i<2;i++){const s=i?'L':'R',l=L[i],k=l.kn;let a=l.rotation.x,n=k.rotation.x;if(skirt){if(!free_){a=soft(a,.3);n=soft(n,.35)}TH[i]=a;KN[i]=n;X.set('thigh'+s,E(a,l.rotation.y,l.rotation.z));X.set('shin'+s,E(n))}else{X.set('thigh'+s,l.quaternion);X.set('shin'+s,k.quaternion)}const fa=a+n+lean;X.set('foot'+s,E(-(X.kd.star?clamp(fa,-1,.6):clamp(fa,-1,1)*(sit?1:.5))));X.set('toe'+s,new Q());arm(X,P,i)}if(ap)P.arms.forEach((a,i)=>{a.rotation.z=AR[i]});
 // head: exactly where the game's head is (hats, glasses and the chewing mouth ride on that one); the neck shares half the turn
 const hq=P.head.quaternion;X.set('neck',new Q().slerp(hq,.5));const G=NC.V[P.eb8?P.eb8.id:P.nc].G.h,hb=B.head_1||B.head;B.neck.updateMatrix();
 const hs=X.kd.star?.965:1;HM.makeTranslation(-G[0],-G[1],-G[2]).multiply(R.head);HP.copy(P.head.position).add(X.piv).sub(HV.copy(X.piv).multiplyScalar(hs).applyQuaternion(hq));(X.hp||(X.hp=new V3())).copy(HP);HI.compose(HP,hq,HS.set(hs,hs,hs)).multiply(HM);if(X.gat)X.gat.matrix.copy(HI).multiply(X.ih||(X.ih=R.head.clone().invert()));if(X.gal&&X.gat)X.gal.matrix.copy(X.gat.matrix);if(X.tr)X.tr.h.matrix.copy(HI).multiply(X.ih||(X.ih=R.head.clone().invert()));
 // neck world (in figure space) = its rest parent chain, since hips, spine and chest stay in their rest pose
 HM.copy(X.nk||(X.nk=(()=>{const m=new M4();let o=B.neck.parent;while(o&&o!==X.root){m.premultiply(new M4().compose(o.position,o.quaternion,o.scale));o=o.parent}return m})())).multiply(B.neck.matrix).invert().multiply(HI);HM.decompose(hb.position,hb.quaternion,hb.scale);
 if(skirt){const A=[],Z=[];for(let i=0;i<2;i++){A[i]=-(TH[i]+lean);Z[i]=A[i]-KN[i]}const robe=X.g==='robe',short=X.g==='lady',{L1,L2,r1,r2}=X.SK,fr=robe?.05:.10,y0=sit?.55*X.ks:X.SK.y0+b.position.y,k=9,mx=(a,b)=>Math.log(Math.exp(k*a)+Math.exp(k*b))/k,back=E(-lean);
  for(let i=0;i<8;i++){const f=i/8*2*Math.PI,c=Math.cos(f),sn=Math.sin(f),wl=.5+.5*clamp(sn*2,-1,1),near=o=>Math.max(o[1]*c*(.8+.2*wl),o[0]*c*(1-.2*wl));let a=mx(r1-.10,near(A)+fr),z=mx(r2-.10,near(Z)+fr+.03);if(sit&&c>.3){a=Math.max(a,(robe?1.46:X.g==='lady'?1.61:1.3)*Math.min(1,(c-.3)/.35));z=robe?.10:-.02}
   // on a seat only the front falls to the feet; the back and sides are gathered short on the seat
   const g=sit?.52+(free_?.20:.31)*clamp((c-.1)/.6,0,1):1;B['sk'+i+'a'].scale.setScalar(1);B['sk'+i+'a'].scale.y=g;if(g<.8&&c<.5){a=Math.min(a,short?(free_?-.02:.10):.5);z=Math.min(z,short?-.08:.35)}
   for(let j=0;!short&&g===1&&j<40&&y0-L1*Math.cos(a)-L2*Math.cos(z)<.035;j++){if(a<1.5)a+=.03;z+=sit&&c>.6?.004:.03}
   // seated: the front chains swing straight ahead more than outward, so the lap stays round
   const fw=Math.atan2(sn,c)*(sit&&c>.3?(short?.17:.3):1),ax=new V3(Math.cos(fw),0,-Math.sin(fw));X.set('sk'+i+'a',back.clone().multiply(new Q().setFromAxisAngle(ax,-(a-r1))));X.set('sk'+i+'b',new Q().setFromAxisAngle(ax,-((z-r2)-(a-r1))))}}}
// which of the game's meshes the new body replaces (hats, bags, scarves and anything carried stay)
const TH=[0,0],KN=[0,0];
function scan(P){const own=new Set(P.eb8?P.eb8.m:[]),out=[];let face=null;const under=(o,q)=>{for(;o&&o!==P.g;o=o.parent)if(o===q)return true;return false};
 P.g.traverse(o=>{if(!o.isMesh||o.userData.nb3)return;if(o.userData.nc8==='face'&&!o.isSkinnedMesh)face=o;if(o===P.head)return;if(P.ds14m!=null&&(o.geometry.type==='LatheGeometry'&&P.legs.includes(o.parent)||o.parent===P.b&&!o.isSkinnedMesh&&o.geometry.type==='BufferGeometry')||o.userData.nc8||own.has(o)||o.geometry===NC_NECKG||(P.sh13&&under(o,P.sh13))||(P.hairX&&under(o,P.hairX)))out.push(o)});const OUT=new Set(out),held=P.arms.map(a=>a.el?a.el.children.filter(c=>!OUT.has(c)):[]);return{out,face,held}}
// 갈모 (galmo): the oiled-paper cover put on over the gat in the rain. Ribbed and pleated like a fan, a cone when open (Encyclopedia of Korean Culture).
// Folded ones in museum collections are about 32 cm long (Hopp Museum 2017.138.1, AGGV); that is the slope from tip to rim, so over a gat 50 cm wide
// it stands low: it rests on the crown and falls over the brim. Tip to rim here: 33 cm
let galG=null;function galGeo(){if(galG)return galG;const pr=[[.272,-.016],[.250,.018],[.216,.056],[.176,.094],[.138,.126],[.104,.151],[.070,.170],[.036,.183],[.010,.191]],n=48,P=[],C=[],I=[];pr.forEach(([r,y],j)=>{for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,o=i%2,q=r*(1+(o?-.022:.012));P.push(Math.sin(a)*q,1.758+y+(j?0:o?.004:0),Math.cos(a)*q*1.03-.018);const k=(o?.80:1)*(j===0?.86:1);C.push(k,k*(o?.96:1),k*(o?.90:1))}});
 for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b,a+1,b+1,b)}
 const s=P.length/3;for(const[r,y]of[[.012,.186],[.015,.200],[.009,.212],[.001,.216]])for(let i=0;i<=8;i++){const a=i/8*2*Math.PI;P.push(Math.sin(a)*r*.55,1.758+y,Math.cos(a)*r-.018);C.push(.62,.55,.46)}for(let j=0;j<3;j++)for(let i=0;i<8;i++){const a=s+j*9+i,b=a+9;I.push(a,a+1,b,a+1,b+1,b)}
 galG=new THREE.BufferGeometry();galG.setAttribute('position',new THREE.Float32BufferAttribute(P,3));galG.setAttribute('color',new THREE.Float32BufferAttribute(C,3));galG.setIndex(I);galG.computeVertexNormals();return galG}
// the oiled cape (유삼) was cut for the old, higher neck: on the new body its shoulders come down and slope
const geos=[];function cape(P,X){const C=RW10.coat;if(!C||!C.ys||C.P!==P||C.g.parent!==P.g)return;const m=C.g.children[0],g=m.geometry;let a=g.userData.nb3c;if(!a){a=g.userData.nb3c=g.clone();a.userData={};const p=a.attributes.position;let top=-1e9,R=0;for(let i=0;i<p.count;i++)top=Math.max(top,p.getY(i));for(let i=0;i<p.count;i++)if(p.getY(i)>top-.25)R=Math.max(R,Math.abs(p.getX(i)));
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=clamp((y-top+.62)/.5,0,1),r=Math.min(1.1,Math.hypot(x/R,z/.24)),n=clamp((y-top+.12)/.12,0,1);p.setXYZ(i,x*(1-.10*k-.22*n),y-k*(X.b==='woman'?.064:.047)-k*.046*r*r,z*(1-.05*k-.20*n))}a.computeVertexNormals()}
 geos.push(m,g);m.geometry=a}
// ---- the modern raincoat, cut for the new body: the shirt moved out a little, a skirt to the middle of the thigh, a hood that clears the hair.
// The shirt and the upper trousers under it are not drawn while it is on, so nothing can poke through
const RC={},RC0={};
// the coat is cut over the plain shirt whatever is worn (a T-shirt has no sleeves to cut from), once for each skirt or trousers and hair style; a child's is the same coat drawn smaller
function rainG(who){if(RC[who])return RC[who];const Kd=KIND[who],b=Kd.b,W=['shirt',Kd.W[1],Kd.W[2],Kd.W[3]],id=Kd.g+' '+W.join(' ');if(!KIND[id])KIND[id]={g:Kd.g,b,t:new Set([...W,'bareleg']),W,modern:1,sk:Kd.sk};
 const cut=RC0[id]||(RC0[id]=coatG(id)),L=pack(who,'near'),p=L.G0.attributes.position,r=L.G0.attributes.aReg.array,ix=L.G.index.array,hY=HEADY[b],keep=[];
 for(let t=0;t<ix.length;t+=3){const q=[ix[t],ix[t+1],ix[t+2]],y=Math.max(...q.map(i=>p.getY(i))),lo=Math.min(...q.map(i=>p.getY(i))),x=Math.min(...q.map(i=>Math.abs(p.getX(i)))),k=r[q[0]];
  if(k===1||k===2&&lo>.615||k===0&&lo>.80&&y<1.47&&x<.25||k===4&&x>.19&&x<(b==='man'?.475:.420)||k===3&&q.some(i=>!tucked(p,i,hY)))continue;keep.push(...q)}
 const under=new THREE.BufferGeometry();for(const k in L.G.attributes)under.setAttribute(k,L.G.attributes[k]);under.setIndex(keep);return RC[who]={g:Kd.kid?kidG(b,cut):cut,under}}
const tucked=(p,i,hY)=>{const y=p.getY(i)-hY,x=p.getX(i),z=p.getZ(i)+.035;return y>-.118&&y<.160&&Math.abs(x)<.128&&Math.hypot(x,z)<.150};// hair that stays inside the hood; tails and long hair go under the coat
function coatG(who){const L=pack(who,'near'),G=L.G0,p=G.attributes.position,n=G.attributes.normal,r=G.attributes.aReg.array,ix=G.index.array,si=G.attributes.skinIndex,sw=G.attributes.skinWeight,bn=L.ref.skeleton.bones.map(b=>b.name),B=k=>bn.indexOf(k),P=[],N=[],C=[],S=[],W=[],I=[];
 const add=(x,y,z,k,w)=>{P.push(x,y,z);N.push(0,1,0);C.push(k,k,k);w=w.filter(a=>a[1]>0).slice(0,4);while(w.length<4)w.push([0,0]);for(const[a,b]of w){S.push(a);W.push(b)}return P.length/3-1},hY=HEADY[KIND[who].b];
 // body and sleeves
 const map=new Map(),WY=1.085;let hem=9;for(let i=0;i<p.count;i++)if(r[i]===1&&p.getY(i)>.7&&Math.abs(p.getX(i))<.2)hem=Math.min(hem,p.getY(i));
 for(let t=0;t<ix.length;t+=3){const q=[ix[t],ix[t+1],ix[t+2]],y=Math.max(...q.map(i=>p.getY(i))),lo=Math.min(...q.map(i=>p.getY(i))),x=Math.min(...q.map(i=>Math.abs(p.getX(i))));
  if(q.every(i=>r[i]===1)&&!(y<WY-.02&&x<.235))I.push(...q.map(i=>{if(!map.has(i)){const o=.0085,c=Math.abs(p.getX(i))<.007&&n.getZ(i)>.4?.62:1,k=P.length/3;P.push(p.getX(i)+n.getX(i)*o,p.getY(i)+n.getY(i)*o,p.getZ(i)+n.getZ(i)*o);N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(c,c,c);for(const g of['getX','getY','getZ','getW']){S.push(si[g](i));W.push(sw[g](i))}map.set(i,k)}return map.get(i)}));}
 const soft=P.length/3;
 // skirt: round the hips and thighs, falling a little wider
 const z0=-.02,K=40,top=new Float32Array(K),bot=new Float32Array(K);for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i)-z0;if((r[i]!==1&&r[i]!==2)||Math.abs(x)>.26)continue;const k=(Math.round(Math.atan2(x,z)/(2*Math.PI)*K)+K)%K,d=Math.hypot(x,z);if(r[i]===1&&Math.abs(y-WY)<.035&&Math.abs(x)<.21)top[k]=Math.max(top[k],d);if(y>.56&&y<.86&&r[i]===2)bot[k]=Math.max(bot[k],d)}
 const fill=A=>{for(let t=0;t<K;t++)for(let k=0;k<K;k++)if(!A[k])A[k]=Math.max(A[(k+K-1)%K],A[(k+1)%K]);let o=A;for(let t=0;t<3;t++)o=o.map((v,k)=>(o[(k+K-1)%K]+v*2+o[(k+1)%K])/4);return o},T=fill(top),Bt=fill(bot),y1=WY,y2=.575,rows=14,s0=P.length/3;
 for(let j=0;j<=rows+1;j++)for(let k=0;k<=K;k++){const f=Math.min(1,j/rows),a=k/K*2*Math.PI,u=k%K,r1=T[u]+.0105,r2=Math.max(Bt[u]*1.10+.030,r1*1.16),d=(r1+(r2-r1)*(f<.45?.80*Math.pow(f/.45,.85):.80+.20*(f-.45)/.55))*(1+.014*f*f*Math.sin(a*7))-(j>rows?.012:0),x=Math.sin(a)*d,l=clamp(x/.13+.5,0,1),h=Math.min(1,1.12*Math.pow(clamp((.95-(y1+(y2-y1)*f))/(.95-y2),0,1),.55));add(x,y1+(y2-y1)*f,Math.cos(a)*d+z0,j>=rows?.82:Math.abs(x)<.006&&Math.cos(a)>0?.62:1,[[B('hips'),1-h],[B('thighL'),h*l],[B('thighR'),h*(1-l)]])}
 const grid=(s,m,c,flip)=>{for(let j=0;j<m;j++)for(let i=0;i<c;i++){const a=s+j*(c+1)+i,b=a+c+1;flip?I.push(a,a+1,b,a+1,b+1,b):I.push(a,b,a+1,a+1,b,b+1)}};grid(s0,rows+1,K,false);
 // hood: rings round the line of sight, from the edge about the face to the back of the head, each point just outside everything it covers
 const pts=[];for(let i=0;i<p.count;i++)if(r[i]===3&&tucked(p,i,hY))pts.push([p.getX(i),p.getY(i),p.getZ(i)]);{const f=L.face.attributes.position;for(let i=0;i<f.count;i+=2)if(f.getY(i)>hY-.145)pts.push([f.getX(i),f.getY(i),f.getZ(i)])}
 const cy=hY-.005,cz=-.035,M=36,Q=13,hd=B('head_1')>=0?B('head_1'):B('head'),h0=P.length/3;
 for(let j=-1;j<=Q;j++)for(let i=0;i<=M;i++){const s=Math.max(0,j)/Q,ph=i/M*2*Math.PI,up=Math.sin(ph),al=1.02+.10*up*(1-s)+(Math.PI-1.02)*s,d=[Math.sin(al)*Math.cos(ph),Math.sin(al)*up,Math.cos(al)];let R0=0;for(const q of pts){const v=q[0]*d[0]+(q[1]-cy)*d[1]+(q[2]-cz)*d[2];if(v>R0)R0=v}
  const e=(R0+.013)*(j<0?.93:1)*(s<.02?1.0:.985),lift=s===0&&up>0?.020*up:0,y=cy+d[1]*e;add(d[0]*e,y,cz+d[2]*e+lift+(j<0?-.004:0),j<=0?.80:1,[[hd,1]])}
 grid(h0,Q+1,M,false);
 // from the hood down over the shoulders
 const c0=P.length/3,R1=[[hY-.115,.098,.100,-.030],[hY-.165,.088,.088,-.028],[hY-.205,.092,.088,-.030],[hY-.238,.112,.096,-.030],[hY-.268,.140,.094,-.028],[hY-.305,.140,.060,-.026]];R1.forEach(([y,rx,rz,z],j)=>{for(let i=0;i<=M;i++){const a=i/M*2*Math.PI,x=Math.sin(a),c=Math.cos(a),w=[1,.75,.35,.08,0,0][j],nk=j===2?.4:j===1?.2:0;add(x*rx,y-(j>3?.018*Math.abs(c):0),z+c*rz*(c>0?1.10:1),j===5?.84:1,[[hd,w],[B('neck'),nk],[B('chest'),Math.max(0,1-w-nk)]])}});grid(c0,5,M,false);
 const g=new THREE.BufferGeometry(),F=(k,a,c)=>g.setAttribute(k,new THREE.Float32BufferAttribute(a,c));F('position',P,3);F('normal',N,3);F('color',C,3);F('skinWeight',W,4);g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(S,4));g.setIndex(I);
 // smooth light on the new panels only; the shirt part keeps its own
 const t=g.clone();t.computeVertexNormals();const a=t.attributes.normal,b=g.attributes.normal;for(let i=soft;i<b.count;i++)b.setXYZ(i,a.getX(i),a.getY(i),a.getZ(i));for(const[s,c,m]of[[s0,K,rows+2],[h0,M,Q+2],[c0,M,6]])for(let j=0;j<m;j++){const u=s+j*(c+1),v=u+c;const x=a.getX(u)+a.getX(v),y=a.getY(u)+a.getY(v),z=a.getZ(u)+a.getZ(v),l=Math.hypot(x,y,z)||1;b.setXYZ(u,x/l,y/l,z/l);b.setXYZ(v,x/l,y/l,z/l)}
 for(let i=0;i<=M;i++)g.attributes.normal.setXYZ(h0+(Q+1)*(M+1)+i,0,0,-1);// one direction for the point at the back of the hood
 return g}
function rain(P,X){const C=P===player?RW10.coat:P.coat10w?P.coat10:null,on=!!(C&&!C.ys&&C.g.parent===P.g&&X.kd.modern);if(on&&!X.rain){const G=rainG(X.who),sk=X.lod.near[0].skeleton,bm=X.lod.near[0].bindMatrix,m0=C.g.children.find(m=>m.material&&m.material.vertexColors),mk=(g,m)=>{const x=new THREE.SkinnedMesh(g,m);x.frustumCulled=false;x.raycast=()=>{};Object.assign(x.userData,{nb3:1,ws12d:1,hk12d:1,nb13d:1,sk12d:1});X.root.add(x);x.bind(sk,bm);return x};
  const mt=toon({side:THREE.DoubleSide,shininess:34,specular:0x121212},'nb3r',sh=>{reshape(sh,X.sh);sh.fragmentShader='const float vSkinK = 0.0; const float vInK = 0.0;\n'+sh.fragmentShader});if(m0)mt.color.copy(m0.material.color);P===player?tame(mt.color,.60,.95,.30):tame(mt.color);CD1.W.delete(mt.color);X.rain={m:mk(G.g,mt),k:mk(inkGeo(G.g),X.ink0),G,b:X.lod.near[0].geometry};X.rain.m.castShadow=true}
 if(X.rain){const r=X.rain,L=X.lod.near[0];r.m.visible=on&&X.cur!=='tiny';r.k.visible=on&&X.ink[0].visible;L.geometry=on?r.G.under:r.b;if(on){X.ink[0].visible=false;for(const g of[C.g,C.hood])if(g.visible){g.visible=false;hid.push(g,null)}}}}
let galM=null;const galMat=()=>galM||(galM=new THREE.MeshLambertMaterial({color:'#c2ab86',vertexColors:true,side:THREE.DoubleSide}));
const hid=[],fr=new THREE.Frustum(),fm4=new M4(),sp=new THREE.Sphere(new V3(),1.3),cw=new V3(),cw2=new V3(),GONE=new THREE.MeshBasicMaterial({visible:false});
/*WORN*/
// clothes of the street: a ceiling on purity, and the purer the darker, because the sun of the game brightens every colour
const tame=(c,S=.46,V=.88,K=.42)=>{const m=Math.max(c.r,c.g,c.b),n=Math.min(c.r,c.g,c.b);if(m<.02)return c;const s=(m-n)/m,t=s>S?S+(s-S)*.18:s,v=Math.min(m,V-K*t),f=x=>v*(1-t*(m-x)/(m-n||1));return c.setRGB(f(c.r),f(c.g),f(c.b))};
const drop=P=>{const X=P.nb3;if(!X)return;P.g.remove(X.root);for(const m of[X.body,X.fm]){CD1.W.delete(m.color);m.dispose()};X.ink0.dispose();P.nb3=null};
// the drawn cartoon face for the person's mood: painted when first needed, small for people further off, thrown away when long unused
const FT=new Map();
function paint(key,o,m,n){let e=FT.get(key);if(e){e.t=performance.now();return e}const c=document.createElement('canvas');c.width=c.height=n;const x=new THREE.CanvasTexture(c);x.anisotropy=4;e={x,ok:false,t:performance.now()};FT.set(key,e);const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,n,n);x.needsUpdate=true;e.ok=true};im.onerror=()=>console.warn('nb3 face',key);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(NB3FACE.svg(o,m).replace('width="768" height="768"',`width="${n}" height="${n}"`));return e}
const sweep=()=>{if(FT.size<70)return;const now=performance.now(),used=new Set(NB3R.map(P=>P.nb3&&P.nb3.fm.map));for(const[k,e]of FT)if(now-e.t>30000&&!used.has(e.x)){e.x.dispose();FT.delete(k)}};
const NMOOD={happy:1,sad:1,laugh:1};
function drawn(P,who,X,D,now){const g=X.sh.g,m=X.s.face&&X.s.face.material.map,t=P.fm8&&P.fm8.tex,mo=P.head.userData.mouth,o=mo&&mo.visible?mo.scale.y:0;let e='';if(t&&m)for(const k in t)if(t[k]===m)e=k;
 if(g.hero){if(!/^(happy|beam|playful)$/.test(e))e=o>.65?'ah':o>.28?'talk':'';if(!e&&(now/1000+g.blink)%4.3<.13)e='blink';const k=KIND[who].b+(g.kid?'K':g.age==='young'?'Y':'');return paint('hero '+k+e,NB3FACE.HERO[k],e,COARSE?512:1024)}
 // a star: sings with her mouth, smiles at the crowd in between, now and then a wink
 if(g.star){if(!/^(happy|beam|playful)$/.test(e)){if(o>.28){e=o>.65?'ah':'talk';X.sg=now}else if(now-(X.sg||-1e9)<900)e='';else{if(now>(X.mt||0)){X.mt=now+1800+Math.random()*2600;const q=Math.random();X.md=q<.45?'beam':q<.55?'playful':''}e=X.md||''}if(!e&&(now/1000+g.blink)%4.1<.13)e='blink'}return paint('star'+g.star+e,NB3FACE.STAR[(g.star-1)%4],e,D<(COARSE?5:8)?1024:512)}
 // a face in the crowd: speaking first, then what the person feels, now and then a blink
 const E=P.em8;if(o>.65)e='ah';else if(o>.28)e='talk';else{if(now>(X.mt||0)){X.mt=now+2200+Math.random()*2500;X.md=!E?'':E.v>.55&&E.a>.55?'laugh':E.v>.30?'happy':E.v<-.28?'sad':E.a>.8?'wow':Math.random()<.10?'happy':''}e=X.md||'';if(D<8&&e!=='laugh'&&(now/1000+g.blink)%(3.6+g.blink*.5)<.14)e='blink'}
 const n=D<(COARSE?4:6)?512:256;if(!g.o){g.o=NB3FACE.gene(g.kind,g.seed%28,who==='hm1'||!!X.kd.modern&&g.age==='young',g.age==='young',g.kid,!!X.kd.modern);g.o.lidC='#'+new THREE.Color(X.U.uSkin.value).getHexString()}
 const key=g.seed+'/'+e+n;return paint(key,g.o,e,n)}
function before(cam){hid.length=0;NB3.n=0;if(!NB3.on||!NB3.ready)return;fr.setFromProjectionMatrix(fm4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));cw.setFromMatrixPosition(cam.matrixWorld);const now=performance.now();
 // only the few people nearest the camera get the detailed body and the ink line, however crowded the street is
 {const L=[];for(const P of NB3R){const X=P.nb3;if(X)X.rk=1e9;if(X&&X.root.visible&&P!==player&&X.seen){L.push(X)}}{const k=X=>X.D*(X.cur==='near'?.85:1)*(X.kd.star?.5:1);L.sort((a,b)=>k(a)-k(b))}// a star comes before the crowd
 for(let i=0;i<L.length&&i<NB3.top;i++)L[i].rk=i}
 // whatever goes wrong elsewhere, nobody is drawn without a head
 for(const P of NB3R){const r=P.head&&P.head.rotation;if(r&&!(isFinite(r.x)&&isFinite(r.y)&&isFinite(r.z))){r.set(0,0,0);P.head.updateMatrixWorld(true)}}
 for(const P of NB3R){const X0=P.nb3,who=want(P);if(X0&&(X0.who!==who||X0.hero!==(P===player)))drop(P);if(!who||!P.g.visible||!P.g.parent)continue;let vis=true;for(let q=P.g.parent;q;q=q.parent)if(!q.visible){vis=false;break}if(!vis)continue;
  sp.center.setFromMatrixPosition(P.g.matrixWorld);sp.center.y+=.9;const D=sp.center.distanceTo(cw);const seen=fr.intersectsSphere(sp);if(!seen&&D>14){if(P.nb3)P.nb3.root.visible=false;continue}
  const X=P.nb3||(P.nb3=make(P,who));if(!X.s||now-X.t>1200){X.s=scan(P);X.t=now+Math.random()*200;const c=X.U,h=P.hair&&P.hair[0]&&P.hair[0].material;if(X.kd.star){const d=starOf(P),q=X.cl||(X.cl=[0,1,2,3].map(()=>new THREE.Color()));tame(q[0].copy(P.tm.color),.60,.90,.30);q[1].copy(P.bm.color);q[3].set(d.acc);c.uTop.value=q[0];c.uBot.value=q[1];c.uAcc.value=q[3];const z=P.head.material===GONE?null:P.head.material.color;if(z)q[2].copy(z);c.uSkin.value=q[2]}else if(X.hero){c.uTop.value=P.tm.color;c.uBot.value=P.bm.color;c.uSkin.value=P.head.material.color}else{// clothes of the crowd: a little greyer and duller than the player's
   const q=X.cl||(X.cl=[new THREE.Color(),new THREE.Color(),new THREE.Color()]),d=(o,i,k,b)=>{o.copy(i);const l=o.r*.3+o.g*.59+o.b*.11;o.r=(l+(o.r-l)*k)*b;o.g=(l+(o.g-l)*k)*b*.995;o.b=(l+(o.b-l)*k)*b*.975;return o};tame(d(q[0],P.tm.color,.72,.93));tame(d(q[1],P.bm.color,.72,.93));const s=X.sh.g.skin,z=P.head.material===GONE?null:P.head.material.color;if(z)q[2].setRGB(z.r*s[0],z.g*s[1],z.b*s[2]);c.uTop.value=q[0];c.uBot.value=q[1];c.uSkin.value=q[2]}if(X.kd.star)c.uShoe.value=shoeC('#1b1b21');else if(X.kd.modern){const l=P.legs[0].shoe,m=l&&l.material,o=P.shoeOrig&&P.shoeOrig[0],v=NC.V[P.nc].ch.find(k=>k.m==='shoes');c.uShoe.value=m&&o&&m!==o?m.color:shoeC(X.kd.W[3]==='sneaker'&&era==='now'?v.c:X.kd.W[3]==='flat'&&!X.hero?v.c:'#2a211d')}const eh=P.eb8&&P.eb8.m.find(m=>m.userData.sc8);c.uHair.value=(eh&&eh.material||h||hairM).color;if(X.kd.star)c.uHair.value=tame((X.ch||(X.ch=new THREE.Color())).copy(c.uHair.value),.62,.80,.22)}
  const mp=drawn(P,who,X,D,now);if(!mp.ok&&!X.fm.map){X.root.visible=false;continue}// the first face is still being painted: the old body stands in
  if(X.fm.map!==mp.x&&mp.ok){const had=!!X.fm.map;X.fm.map=mp.x;if(!had)X.fm.needsUpdate=true}
  {const e=P.eg2&&P.eg2.parent&&P.eg2.visible&&P.eg2.children[1];if(!!e!==!!X.gat&&e){X.gat=new THREE.Mesh(gatGeo(),e.material);X.gat.matrixAutoUpdate=false;X.gat.castShadow=true;X.gat.raycast=()=>{};X.gat.userData.nb3=1;X.root.add(X.gat)}if(X.gat)X.gat.visible=!!e;
   {const U=P.umb10,C=P===player&&RW10.coat,h=C&&C.ys&&C.hood.parent===P.head?C.hood.children[0]:null,o=U&&U.gm?U.u:h,on=!!(o&&X.gat&&e);if(on&&!X.gal){X.gal=new THREE.Mesh(galGeo(),galMat());X.gal.matrixAutoUpdate=false;X.gal.raycast=()=>{};X.gal.userData.nb3=1;X.root.add(X.gal)}if(X.gal)X.gal.visible=on;if(on&&o.visible){o.visible=false;hid.push(o,null)}}if(e)for(let i=0;i<2;i++){const c=P.eg2.children[i];if(c.visible){c.visible=false;hid.push(c,null)}}}
  X.D=D;X.seen=seen;/* just out of view: only the shadow can show */const lod=!seen?'tiny':P===player&&D<12||D<NB3.near*(X.cur==='near'?1.15:1)*(X.kd.star?1.5:1)&&X.rk<NB3.top?'near':D<NB3.mid*(X.cur==='tiny'?1:1.1)?'far':'tiny';X.root.visible=true;{const k=NB3.ink!==0&&lod==='near'&&(P===player||D<(COARSE?3.5:7)*(X.kd.star?1.8:1)&&X.rk<NB3.lines);X.ink[0].visible=X.ink[1].visible=k}if(lod!==X.cur){for(const k in X.lod)X.lod[k].forEach(m=>m.visible=k===lod);X.shade.forEach(m=>m.visible=lod==='near');X.cur=lod}
  {const U=P.umb10;if(U&&!U.gm&&!U.u.userData.low){U.u.userData.low=1;const[a,c,t]=U.u.children;/* shaft, canopy, tip: the canopy a hand's breadth or two over the head */a.scale.y=.78;a.position.y=.38;c.position.y=.79;t.position.y=.94}}
  // people further off take a new pose every other frame
  if(!X.tr||X.tr.sig!==sigOf(P))try{trim(X,P)}catch(e){X.tr={h:new THREE.Group(),b:new THREE.Group(),hide:[],mv:new Map(),sig:sigOf(P)};if(!NB3.err){NB3.err=e;console.error(e)}}
  X.f=(X.f||0)+1;if(D<12||X.f&1)try{pose(X,P)}catch(e){if(!NB3.err){NB3.err=e;console.error(e)}}const mo=P.head.userData.mouth;if(mo&&mo.visible){mo.visible=false;hid.push(mo,null)}
  if(P===player&&RW10.coat)cape(P,X);rain(P,X);
  // hats, glasses and anything else on the game's head come down with the shorter neck, for this render
  if(X.hp)for(const h of[P.head.children.length?P.head:null,P.wear&&P.wear.children[0]])if(h){moved.push(h,h.position.clone());h.position.copy(X.hp).add(cw2.set(0,.150*(X.grow-1)-X.drop+X.hy-NC.V[P.eb8?P.eb8.id:P.nc].G.h[1],0).applyQuaternion(P.head.quaternion));if(h!==P.head){sized.push(h,h.scale.clone());if(h.userData.hf0)h.scale.copy(h.userData.hf0.s);h.scale.multiplyScalar(X.grow)}h.updateMatrixWorld(true)}
  // era hats and loads the game hangs on the figure
  if(P.eg&&P.eg.visible)for(const c of P.eg.children){if(X.kd.modern&&c.visible&&skirt70(c)){c.visible=false;hid.push(c,null)}else if(X.tr.mv.has(c)){const q=X.tr.mv.get(c);moved.push(c,c.position.clone());c.position.y+=q[0];c.position.z+=q[1];c.updateMatrixWorld(true)}else if(c.position.y>P.hy-.02){moved.push(c,c.position.clone());c.position.y+=.150*(X.grow-1)-X.drop+X.hy-NC.V[P.eb8?P.eb8.id:P.nc].G.h[1];c.updateMatrixWorld(true)}}
  for(const[c,q]of X.tr.mv)if(c.parent!==P.eg){moved.push(c,c.position.clone());c.position.y+=q[0];c.position.z+=q[1];c.updateMatrixWorld(true)}
  X.root.matrix.copy(P.b.matrix);if(X.s.held[0].length||X.s.held[1].length)X.nt=1;if(!X.nt){const k=X.sh.g.tall;X.root.matrix.scale(HS.set(k,k,k))}X.root.updateMatrixWorld(true);NB3.n++;
  for(const o of X.tr.hide)if(o.visible){o.visible=false;hid.push(o,null)}
  for(const o of X.s.out)if(o.visible){o.visible=false;hid.push(o,null)}hid.push(P.head,P.head.material);P.head.material=GONE}}
function after(){for(let i=0;i<moved.length;i+=2)moved[i].position.copy(moved[i+1]);moved.length=0;for(let i=0;i<geos.length;i+=2)geos[i].geometry=geos[i+1];geos.length=0;for(let i=0;i<sized.length;i+=2)sized[i].scale.copy(sized[i+1]);sized.length=0;for(let i=0;i<hid.length;i+=2){if(hid[i+1])hid[i].material=hid[i+1];else hid[i].visible=true}hid.length=0;if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false}
{const _r=renderer.render;renderer.render=function(s,c){if(s!==scene||!NB3.ready||hid.length)return _r.apply(this,arguments);const au=scene.autoUpdate;scene.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld();if(!NB3.on)for(const P of NB3R)if(P.nb3)P.nb3.root.visible=false;const t0=performance.now();before(c);NB3.ms=performance.now()-t0;scene.autoUpdate=false;try{return _r.apply(this,arguments)}finally{scene.autoUpdate=au;after()}}}
setInterval(()=>{for(let i=NB3R.length-1;i>=0;i--){const P=NB3R[i];if(P.g.parent){P.nb3x=0;continue}drop(P);if((P.nb3x=(P.nb3x||0)+1)>20)NB3R.splice(i,1)}},3000);
NB3.set=v=>{NB3.on=!!v;save('ndm-nb3',v?1:0)};window.NB3=NB3;setInterval(sweep,5000);
const b64=s=>new Response(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();// the models are stored gzipped
Promise.all(['man','lady','woman','hman','robe'].flatMap(k=>[k+'_near',k+'_far',k+'_tiny']).map(k=>b64(window.MODELS[k]).then(d=>new Promise((ok,no)=>new THREE.GLTFLoader().parse(d,'',g=>{NB3.glb[k]=g.scene;ok()},no))))).then(()=>{for(const k in NB3.glb)NB3.glb[k].updateMatrixWorld(true);NB3.ready=true;window.MODELS=null}).catch(e=>console.error(e));
})();
