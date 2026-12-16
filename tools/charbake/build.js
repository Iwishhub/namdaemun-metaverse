// BUILD: turns a character profile (JSON) into a rigged three.js character: skinned body and clothes on one
// humanoid skeleton, rigid head/hair/hat/hands on their bones, a painted face with morph targets, sockets for items.
(function(G){const C=G.C,A=G.ANAT,HD=G.HEAD,FC=G.FACE,HR=G.HAIR,W=G.WEAR,RD=G.RD;const CG={};
CG.LOD=[{name:'LOD0',body:.0075,head:.0028,hair:.0034,hand:.0019,face:1024,outline:1},{name:'LOD1',body:.009,head:.0036,hair:.0036,hand:.0028,face:512,outline:1},
 {name:'LOD2',body:.014,head:.0055,hair:.0055,hand:.0045,face:256,outline:0},{name:'LOD3',body:.024,head:.009,hair:.009,hand:.008,face:128,outline:0}];
const tint=(hex,k)=>{const c=new THREE.Color(hex);const h={};c.getHSL(h);return '#'+new THREE.Color().setHSL(h.h,h.s,Math.max(0,Math.min(1,h.l*k))).getHexString()};
CG.tint=tint;
// coarse scan for a tight box around a small part
CG.tightBB=function(f,bb,st){const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];let any=0;const p=[0,0,0];
 for(let x=bb[0][0];x<=bb[1][0];x+=st)for(let y=bb[0][1];y<=bb[1][1];y+=st)for(let z=bb[0][2];z<=bb[1][2];z+=st){p[0]=x;p[1]=y;p[2]=z;if(f(p)<st){any=1;lo[0]=Math.min(lo[0],x);lo[1]=Math.min(lo[1],y);lo[2]=Math.min(lo[2],z);hi[0]=Math.max(hi[0],x);hi[1]=Math.max(hi[1],y);hi[2]=Math.max(hi[2],z)}}
 return any?[lo.map(v=>v-st),hi.map(v=>v+st)]:null};
function weightsFor(pos,J,BI,filter){return A.weights(pos,J,BI,filter)}
function skinned(m,J,BI,skel,mat,filter){const g=RD.geo(m);const w=weightsFor(m.pos,J,BI,filter);g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(w.SI,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(w.SW,4));
 const me=new THREE.SkinnedMesh(g,mat);return me}
CG.build=function(prof,opt={}){const t0=performance.now();const L=CG.LOD[opt.lod||0];const stats={tris:0,meshes:0,ms:{}};
 const P0=Object.assign({sex:'f',age:'young',style:'A'},prof);const Q=A.proportions({sex:P0.sex,fem:P0.fem,age:P0.age,style:P0.style,build:(P0.body&&P0.body.build)||['std'],body:P0.body&&P0.body.adjust,headsK:P0.body&&P0.body.headsK,legK:P0.body&&P0.body.legK,stoop:P0.body&&P0.body.stoop});
 const J=A.skeleton(Q);const s=Q.s;const grp=new THREE.Group();grp.name=P0.name||P0.id||'character';
 // skeleton
 const bones={},BI={},list=[];A.BONES.forEach(([n,par,j],i)=>{const b=new THREE.Bone();b.name=n;const jp=J[j];const pp=par?J[A.BONES.find(x=>x[0]===par)[2]]:[0,0,0];b.position.set(jp[0]-pp[0],jp[1]-pp[1],jp[2]-pp[2]);bones[n]=b;BI[n]=i;list.push(b);if(par)bones[par].add(b)});
 grp.add(bones.root);grp.updateMatrixWorld(true);const skel=new THREE.Skeleton(list);
 const skinCol=P0.skin&&P0.skin.hex||FC.SKIN[(P0.skin&&P0.skin.tone)||'light']||'#ecc7ae';
 const add=(mesh,outlineCol,skinnedMesh)=>{grp.add(mesh);if(skinnedMesh)mesh.bind(skel);stats.tris+=mesh.geometry.index.count/3;stats.meshes++;
  if(L.outline&&outlineCol&&opt.outline!==false){const om=skinnedMesh?new THREE.SkinnedMesh(mesh.geometry,RD.outline(outlineCol,{skinning:true,w:opt.olw})):new THREE.Mesh(mesh.geometry,RD.outline(outlineCol,{w:opt.olw}));
   if(skinnedMesh){grp.add(om);om.bind(skel)}else mesh.add(om);mesh.userData.outline=om}return mesh};
 const noHead=x=>x[2]!=='head';
 // ---- body ----
 let t=performance.now();const bodyF=A.bodySDF(Q,J);const P=bodyF.parts;
 const bb=[[-.75*s,0,-.4*s],[.75*s,Q.neckBase+.12*s,.45*s]];
 const covers=[];for(const it of(P0.outfit||[])){const cat=W.CAT[it.item];if(!cat||it.item==='swimsuit'||it.item==='socks')continue;const parts=cat.b(Q,J,P,it);if(parts[0]&&!/skirt|pleated|chima|longskirt|apron/.test(it.item))covers.push(parts[0].f)}
 const visF=covers.length?p=>{let d=bodyF(p);for(const g of covers){const v=g(p);if(v<.004*s)d=C.smax(d,-(v+.004*s),.002*s)}return d}:bodyF;
 const bm=C.mesh(visF,bb,L.body*(.6+.4*s));bm.ao=C.ao(bodyF,bm,[.012*s,.03*s]);
 const bodyMat=RD.toon({color:skinCol,kind:'skin',skinning:true,rim:.12,th:-.1,soft:.07});add(skinned(bm,J,BI,skel,bodyMat,noHead),RD.outlineColor(skinCol),true).name='body';stats.ms.body=performance.now()-t;
 // ---- garments ----
 t=performance.now();const outfit=P0.outfit||[];const pieces=[];
 for(const it of outfit){const cat=W.CAT[it.item];if(!cat)continue;const parts=cat.b(Q,J,P,it);
  parts.forEach((pc,k)=>{const col=pc.color||(k===0?it.color:it.color2)||it.color||'#888';const mt=W.MAT[pc.mat||it.mat||'cotton']||W.MAT.cotton;
   let gb=W.bbox(Q,J,cat.slot,cat.full);if(cat.slot==='top'&&!cat.full)gb[0][1]=Q.crotch-.25*s;if(pc.res)gb=CG.tightBB(pc.f,gb,.02*s);if(!gb)return;const m=C.mesh(pc.f,pc.bb||gb,(pc.res||L.body*1.15)*(.6+.4*s));if(!m.idx.length)return;m.ao=C.ao(pc.f,m,[.012*s,.03*s]);
   const mat=RD.toon({color:col,color2:it.color2||'#ffffff',pat:pc.name?0:(it.pat!=null?it.pat:mt.pat||0),patS:it.patS||mt.patS||20,spec:mt.spec,rough:mt.rough,rim:mt.rim,skinning:true,kind:'cloth',side:THREE.DoubleSide});
   const me=add(skinned(m,J,BI,skel,mat,noHead),RD.outlineColor(col),true);me.name=it.item+(pc.name?'_'+pc.name:'');pieces.push(me)})}
 stats.ms.clothes=performance.now()-t;
 // ---- head ----
 t=performance.now();const F=HD.defaults();HD.applyType(F,(P0.face&&P0.face.type)||'oval');if(P0.face)for(const k in P0.face)if(k in F)F[k]=P0.face[k];
 if(Q.age==='senior'||Q.age==='middle')F.age=Q.age==='senior'?1:.5;
 const hf=HD.headSDF(F,Q);const hm=C.mesh(hf,hf.bb,L.head);HD.smoothFaceNormals(hm,hf);hm.ao=C.ao(hf,hm,[.006,.015,.03]);const n=hm.pos.length/3;
 const fuv=new Float32Array(n*2),fm=new Float32Array(n);for(let k=0;k<n;k++){const px=hm.pos[k*3],py=hm.pos[k*3+1],pz=hm.pos[k*3+2],nz=hm.nor[k*3+2];fuv[k*2]=(px+hf.win.W)/(2*hf.win.W);fuv[k*2+1]=(py-hf.win.y0)/(2*hf.win.W);fm[k]=C.sstep(.05,.35,nz)*C.sstep(0,.15*hf.h,pz)}
 const hg=RD.geo(hm,{fuv,fmask:fm});
 // morph targets: jaw open, cheek raise, cheek puff
 {const h=hf.h,my=hf.mY;const jaw=new Float32Array(n*3),chk=new Float32Array(n*3),puf=new Float32Array(n*3);
  for(let k=0;k<n;k++){const x=hm.pos[k*3],y=hm.pos[k*3+1],z=hm.pos[k*3+2];
   const wj=C.sstep(my+.025*h,my-.05*h,y)*C.sstep(-.05*h,.12*h,z)*(1-C.sstep(.28*h,.4*h,Math.abs(x)))*C.sstep(-.3*h,-.05*h,y-(-.0*h))*(y>-.05*h?1:C.sstep(-.2*h,-.05*h,y));
   jaw[k*3+1]=-.075*h*wj;jaw[k*3+2]=-.018*h*wj;
   for(const sg of[1,-1]){const d=Math.hypot(x-sg*.19*h,y-.3*h,(z-.22*h)*.8);const w=Math.max(0,1-d/(.13*h));chk[k*3+1]+=.016*h*w*w;chk[k*3+2]+=.006*h*w*w;
    const d2=Math.hypot(x-sg*.17*h,y-(my+.01*h),(z-.22*h));const w2=Math.max(0,1-d2/(.11*h));puf[k*3]+=sg*.018*h*w2*w2;puf[k*3+2]+=.012*h*w2*w2}}
  hg.morphTargetsRelative=true;hg.morphAttributes.position=[new THREE.BufferAttribute(jaw,3),new THREE.BufferAttribute(chk,3),new THREE.BufferAttribute(puf,3)]}
 const fcv=document.createElement('canvas');fcv.width=fcv.height=L.face;const ftex=new THREE.CanvasTexture(fcv);ftex.encoding=THREE.sRGBEncoding;ftex.anisotropy=8;
 const faceP=Object.assign(FC.defaults(),P0.eyes||{},P0.brows||{},P0.skinFx||{},{skinHex:skinCol,seed:P0.seed||1,hair:HR.COLORS[(P0.hair&&P0.hair.color)||'darkbrown']||(P0.hair&&P0.hair.color)});
 if(Q.age==='senior'&&faceP.wrinkles===0)faceP.wrinkles=.8;if(Q.age==='middle'&&faceP.wrinkles===0)faceP.wrinkles=.35;
 if(P0.sex==='m'&&!(P0.eyes&&P0.eyes.lashLen))faceP.lashLen=.35;
 const headMat=RD.toon({color:skinCol,kind:'skin',face:ftex,rim:.12,th:-.32,soft:.1,morph:true});const head=new THREE.Mesh(hg,headMat);head.name='head';
 const hOrigin=[0,Q.chinY,J.head[2]];head.position.set(hOrigin[0]-J.head[0],hOrigin[1]-J.head[1],hOrigin[2]-J.head[2]);bones.head.add(head);head.updateMorphTargets();
 stats.tris+=hg.index.count/3;stats.meshes++;if(L.outline&&opt.outline!==false){const o=new THREE.Mesh(hg,RD.outline(RD.outlineColor(skinCol),{morph:true,w:opt.olw}));head.add(o);o.morphTargetInfluences=head.morphTargetInfluences}
 stats.ms.head=performance.now()-t;
 // ---- hair, beard, hat ----
 t=performance.now();const hairCol=HR.COLORS[(P0.hair&&P0.hair.color)||'darkbrown']||(P0.hair&&P0.hair.color)||'#3a2620';
 const hatKey=P0.hat&&P0.hat.item;let hairStyle=(P0.hair&&P0.hair.style)||'short';
 const H=hairStyle==='bald'?null:HR.build(hairStyle,hf,{seed:P0.seed||1,res:L.hair,volume:(P0.hair&&P0.hair.volume)||(hatKey&&hatKey!=='hachimaki'?.6:1),bangK:P0.hair&&P0.hair.bangK});
 const hairMat=RD.toon({color:hairCol,kind:'hair',sheen:.4,rim:.15,soft:.05,side:THREE.DoubleSide});
 const rigid=(m,mat,name,ol)=>{const g=RD.geo(m);const me=new THREE.Mesh(g,mat);me.name=name;me.position.copy(head.position);bones.head.add(me);stats.tris+=g.index.count/3;stats.meshes++;
  if(L.outline&&opt.outline!==false&&ol){me.add(new THREE.Mesh(g,RD.outline(ol,{w:opt.olw})))}return me};
 if(H&&H.cap.idx.length)rigid(H.cap,hairMat,'hair',RD.outlineColor(hairCol));
 if(H)for(const e of H.extra){let g=null,col=e.color||'#c8434f';
  if(e.type==='tie'){g=new THREE.TorusGeometry(e.r*.75,e.r*.28,8,16);col=(P0.hair&&P0.hair.tie)||'#c8434f'}
  if(e.type==='ribbon'){g=new THREE.TorusGeometry(e.r*.6,e.r*.3,6,12)}
  if(e.type==='binyeo'){g=new THREE.CylinderGeometry(e.r*.09,e.r*.09,e.r*3.2,8);g.rotateZ(Math.PI/2);col='#d8c27a'}
  if(e.type==='topknot'){continue}
  if(g){const m=new THREE.Mesh(g,RD.toon({color:col,kind:'cloth',rim:.2,spec:.3}));m.position.set(head.position.x+e.c[0],head.position.y+e.c[1],head.position.z+e.c[2]);bones.head.add(m)}}
 if(P0.hair&&P0.hair.beard&&P0.hair.beard!=='none'&&P0.hair.beard!=='stubble'){const bd=HR.beard(P0.hair.beard,hf);if(bd)rigid(bd,RD.toon({color:P0.hair.beardColor?HR.COLORS[P0.hair.beardColor]||P0.hair.beardColor:hairCol,kind:'hair',sheen:.3,rim:.1,side:THREE.DoubleSide}),'beard',RD.outlineColor(hairCol))}
 if(P0.hair&&P0.hair.beard==='stubble')faceP.stubble=.7;
 if(hatKey&&W.HATS[hatKey]){const hd=W.HATS[hatKey];const f=hd.f(hf,P0.hat);const h=hf.h;const m=C.mesh(f,[[-1*h,.2*h,-1*h],[1*h,1.7*h,1*h]],L.hair*1.1);if(m.idx.length){m.ao=C.ao(f,m,[.01*h,.03*h]);
  const col=P0.hat.color||'#333';rigid(m,RD.toon({color:col,kind:'cloth',rim:.2,spec:P0.hat.spec||0,side:THREE.DoubleSide}),'hat_'+hatKey,RD.outlineColor(col))}}
 stats.ms.hair=performance.now()-t;
 // ---- hands ----
 t=performance.now();const handCache={};const hands={};
 const handGeo=(pose)=>{if(handCache[pose])return handCache[pose];const hfn=A.handSDF(Q,pose);const m=C.mesh(hfn,hfn.bb,L.hand*(.6+.4*s));m.ao=C.ao(hfn,m,[.004*s,.01*s]);return handCache[pose]=RD.geo(m)};
 for(const side of['L','R']){const hp=(P0.hands&&P0.hands[side])||'relax';const g=handGeo(hp);const me=new THREE.Mesh(g,RD.toon({color:skinCol,kind:'skin',rim:.12,th:-.1,soft:.07}));me.name='hand'+side;
  // the hand model is a right hand (palm +z, thumb -x); mirror for the left
  const holder=new THREE.Group();if(side==='L')holder.scale.x=-1;holder.rotation.y=side==='L'?-Math.PI/2:Math.PI/2;holder.add(me);
  const tilt=new THREE.Group();tilt.rotation.z=(side==='L'?1:-1)*A.ARM_REST;tilt.add(holder);bones['hd'+side].add(tilt);hands[side]=me;stats.tris+=g.index.count/3;stats.meshes++;
  if(L.outline&&opt.outline!==false){me.add(new THREE.Mesh(g,RD.outline(RD.outlineColor(skinCol),{w:opt.olw})))}
  // palm socket
  const sock=new THREE.Object3D();sock.name='socket_hand'+side;sock.position.set(0,-.085*s,.03*s);holder.add(sock);hands['sock'+side]=sock}
 stats.ms.hands=performance.now()-t;
 // ---- sockets ----
 const sockets={HandL:hands.sockL,HandR:hands.sockR};
 const mk=(name,bone,pos)=>{const o=new THREE.Object3D();o.name='socket_'+name;o.position.set(pos[0]-J[bone][0],pos[1]-J[bone][1],pos[2]-J[bone][2]);bones[A.BONES.find(b=>b[2]===bone)[0]].add(o);sockets[name]=o;return o};
 const h=hf.h;mk('Head','head',[0,Q.chinY+h*1.05,J.head[2]]);mk('Face','head',[0,Q.chinY+hf.ey,J.head[2]+.36*h]);mk('EarL','head',[.39*h,Q.chinY+hf.ey-.08*h,J.head[2]-.02*h]);mk('EarR','head',[-.39*h,Q.chinY+hf.ey-.08*h,J.head[2]-.02*h]);
 mk('Neck','neck',[0,Q.neckBase,J.neck[2]]);const T=Q.neckBase-Q.crotch;mk('Chest','chest',[0,Q.crotch+T*.72,.1*s]);mk('Back','chest',[0,Q.crotch+T*.72,-.11*s*(1+Q.fat*.4)]);
 mk('Waist','hips',[0,Q.crotch+T*.3,0]);mk('Hip','hips',[.14*s,Q.crotch+T*.15,0]);mk('WristL','wrL',J.wrL);mk('WristR','wrR',J.wrR);mk('FootL','anL',J.anL);mk('FootR','anR',J.anR);
 // ---- accessories ----
 const items=[];for(const a of P0.acc||[]){const it=CG.ITEMS[a.item];if(!it)continue;const m=it.make(Q,hf,a);const sk=sockets[a.socket||it.socket];if(!sk)continue;sk.add(m);items.push(m)}
 for(const sd of['L','R']){const it=P0.hold&&P0.hold[sd];if(it&&CG.ITEMS[it.item||it]){const a=typeof it==='string'?{item:it}:it;const m=CG.ITEMS[a.item].make(Q,hf,a);sockets['Hand'+sd].add(m);items.push(m)}}
 // ---- API ----
 const ch={group:grp,bones,skeleton:skel,J,Q,hf,face:faceP,sockets,stats,hands,head,profile:P0,expr:[['neutral',1]],
  paintFace(X){FC.paint(fcv,faceP,hf,X,{style:Q.st.key,fem:Q.fem,kid:Q.kid,age:Q.age});ftex.needsUpdate=true;
   const sm=((X.mouthSmileL||0)+(X.mouthSmileR||0))/2;head.morphTargetInfluences[0]=C.clamp((X.jawOpen||0)*.9,0,1);head.morphTargetInfluences[1]=C.clamp(Math.max(X.cheekSquint||0,sm*.7),0,1);head.morphTargetInfluences[2]=C.clamp(X.cheekPuff||0,0,1)},
  setExpr(list,extra){this.expr=list;const X=FC.mix(list);if(extra)Object.assign(X,extra);this.X=X;this.paintFace(X)},
  setHand(side,pose){const g=handGeo(pose);hands[side].geometry=g;if(hands[side].children[0])hands[side].children[0].geometry=g},
  setPose(p,ph){CG.applyPose(this,p,ph)}};
 ch.setExpr(P0.expression||[['neutral',1]]);ch.setPose(P0.pose||'stand');
 stats.ms.total=performance.now()-t0;return ch};
// ---- poses (bone euler angles in degrees, relative to the A-pose rest) ----
const D=Math.PI/180;
CG.POSES={
 stand:{label:'자연스럽게 서기',b:{uaL:[0,0,-34],uaR:[0,0,34],faL:[-8,0,0],faR:[-8,0,0],hdL:[0,-8,0],hdR:[0,8,0],spine:[2,0,0],head:[2,0,0]},hands:{L:'relax',R:'relax'}},
 attention:{label:'차렷',b:{uaL:[0,0,-38],uaR:[0,0,38],faL:[-2,0,0],faR:[-2,0,0]},hands:{L:'relax',R:'relax'}},
 contra:{label:'체중 이동',b:{hips:[0,0,4],spine:[0,0,-3],chest:[0,0,-2],thL:[0,0,-3],thR:[0,0,6],shnR:[10,0,0],thR2:0,uaL:[0,0,-33],uaR:[0,0,30],faL:[-10,0,0],faR:[-25,0,0],head:[0,6,3]},hands:{L:'relax',R:'relax'}},
 walk:{label:'걷기',fn:(ph)=>{const a=Math.sin(ph),c=Math.cos(ph);return{hips:[0,a*6,0],spine:[3,-a*4,0],chest:[0,-a*5,0],head:[0,a*3,0],thL:[-a*24,0,0],thR:[a*24,0,0],shnL:[Math.max(0,-c)*35+6,0,0],shnR:[Math.max(0,c)*35+6,0,0],ftL:[Math.max(0,a)*-10,0,0],ftR:[Math.max(0,-a)*-10,0,0],
  uaL:[a*22,0,-36],uaR:[-a*22,0,36],faL:[-15-Math.max(0,a)*15,0,0],faR:[-15-Math.max(0,-a)*15,0,0]}},hands:{L:'relax',R:'relax'}},
 run:{label:'달리기',fn:(ph)=>{const a=Math.sin(ph),c=Math.cos(ph);return{root:[0,0,0],hips:[0,a*8,0],spine:[12,-a*6,0],chest:[0,-a*8,0],head:[-6,a*4,0],thL:[-a*45,0,0],thR:[a*45,0,0],shnL:[Math.max(0,-c)*80+15,0,0],shnR:[Math.max(0,c)*80+15,0,0],
  uaL:[a*45,0,-40],uaR:[-a*45,0,40],faL:[-80,0,0],faR:[-80,0,0]}},hands:{L:'fist',R:'fist'},lift:.02},
 sit:{label:'앉기',b:{thL:[-88,0,-4],thR:[-88,0,4],shnL:[88,0,0],shnR:[88,0,0],spine:[-2,0,0],uaL:[-20,0,-36],uaR:[-20,0,36],faL:[-50,0,0],faR:[-50,0,0],hdL:[0,0,0],hdR:[0,0,0]},hands:{L:'relax',R:'relax'},drop:'sit'},
 wave:{label:'손 흔들기',b:{uaL:[0,0,-34],faL:[-8,0,0],uaR:[0,-20,-80],faR:[0,0,-95],hdR:[0,0,0],head:[0,-8,-4],spine:[0,0,2]},hands:{L:'relax',R:'wave'}},
 bow:{label:'인사 (목례)',b:{spine:[18,0,0],chest:[14,0,0],head:[10,0,0],uaL:[8,0,-40],uaR:[8,0,40],faL:[-15,0,0],faR:[-15,0,0]},hands:{L:'relax',R:'relax'}},
 talk:{label:'대화하기',b:{uaL:[0,0,-33],faL:[-8,0,0],uaR:[-30,10,28],faR:[-70,0,0],hdR:[0,30,0],head:[0,-10,-3],spine:[0,-5,0]},hands:{L:'relax',R:'open'}},
 listen:{label:'경청하기',b:{uaL:[-25,0,-30],uaR:[-25,0,30],faL:[-75,0,0],faR:[-75,0,0],head:[6,-12,6],spine:[4,0,0]},hands:{L:'relax',R:'relax'}},
 clap:{label:'박수',b:{uaL:[-40,-10,-22],uaR:[-40,10,22],faL:[-80,30,0],faR:[-80,-30,0],hdL:[0,0,0],hdR:[0,0,0],head:[-4,0,0]},hands:{L:'open',R:'open'}},
 phone:{label:'스마트폰 보기',b:{uaL:[-20,0,-30],faL:[-85,0,0],uaR:[-30,0,28],faR:[-95,-20,0],head:[22,0,0],spine:[4,0,0]},hands:{L:'relax',R:'hold'},hold:{R:'phone'}},
 eat:{label:'먹기',b:{uaL:[-15,0,-30],faL:[-60,0,0],uaR:[-35,25,20],faR:[-125,0,0],head:[6,0,0]},hands:{L:'relax',R:'pinch'}},
 drink:{label:'음료 마시기',b:{uaL:[0,0,-34],faL:[-8,0,0],uaR:[-38,25,22],faR:[-120,0,0],head:[-14,0,0]},hands:{L:'relax',R:'grip'},hold:{R:'cup'}},
 carry:{label:'물건 나르기',b:{uaL:[-45,0,-28],uaR:[-45,0,28],faL:[-55,-20,0],faR:[-55,20,0],spine:[-6,0,0],head:[4,0,0]},hands:{L:'grip',R:'grip'},hold:{R:'box'}},
 point:{label:'가리키기',b:{uaL:[0,0,-34],faL:[-8,0,0],uaR:[-75,-15,30],faR:[-8,0,0],head:[0,-15,0],spine:[0,-8,0]},hands:{L:'relax',R:'point'}},
 think:{label:'생각하기',b:{uaL:[-30,0,-26],faL:[-85,30,0],uaR:[-35,15,20],faR:[-130,0,0],head:[8,-8,8]},hands:{L:'relax',R:'fist'}},
 cheer:{label:'만세',b:{uaL:[0,0,110],uaR:[0,0,-110],faL:[0,0,10],faR:[0,0,-10],head:[-10,0,0],spine:[-4,0,0]},hands:{L:'open',R:'open'}},
 photo:{label:'사진 찍기',b:{uaL:[-55,-20,-20],uaR:[-55,20,20],faL:[-95,30,0],faR:[-95,-30,0],head:[2,0,0]},hands:{L:'grip',R:'grip'},hold:{R:'camera'}},
 read:{label:'독서',b:{uaL:[-30,-10,-26],uaR:[-30,10,26],faL:[-85,20,0],faR:[-85,-20,0],head:[24,0,0],spine:[3,0,0]},hands:{L:'open',R:'open'},hold:{R:'book'}},
 sweep:{label:'청소 (빗자루)',b:{spine:[14,0,0],uaL:[-40,0,-12],uaR:[-20,0,30],faL:[-50,0,0],faR:[-30,0,0],thL:[-8,0,0],shnL:[10,0,0]},hands:{L:'grip',R:'grip'},hold:{R:'broom'}},
 jump:{label:'점프',b:{thL:[-40,0,-4],thR:[-10,0,4],shnL:[70,0,0],shnR:[50,0,0],uaL:[-30,0,60],uaR:[-30,0,-60],faL:[-30,0,0],faR:[-30,0,0],spine:[-6,0,0],head:[-8,0,0]},hands:{L:'open',R:'open'},lift:.18},
 crouch:{label:'몸 숙이기',b:{thL:[-95,0,-10],thR:[-95,0,10],shnL:[130,0,0],shnR:[130,0,0],ftL:[-30,0,0],ftR:[-30,0,0],spine:[30,0,0],chest:[10,0,0],head:[-20,0,0],uaL:[-40,0,-15],uaR:[-40,0,15],faL:[-30,0,0],faR:[-30,0,0]},hands:{L:'relax',R:'relax'},drop:'crouch'},
 stretch:{label:'스트레칭',b:{uaL:[0,-10,150],uaR:[0,10,-150],faL:[0,0,15],faR:[0,0,-15],spine:[-8,0,0],chest:[-6,0,0],head:[-12,0,0]},hands:{L:'open',R:'open'}},
 shake:{label:'악수하기',b:{uaL:[0,0,-34],faL:[-8,0,0],uaR:[-45,10,30],faR:[-40,0,-10],spine:[4,0,0],head:[4,0,0]},hands:{L:'relax',R:'grip'}},
 sell:{label:'상품 권하기 (상인)',b:{uaL:[-30,-15,-18],faL:[-75,20,0],uaR:[-55,-20,40],faR:[-30,0,0],spine:[6,0,0],head:[0,-8,4]},hands:{L:'hold',R:'open'}},
 teach:{label:'설명하기 (교사)',b:{uaL:[-20,0,-30],faL:[-90,20,0],uaR:[-90,-20,45],faR:[-20,0,0],head:[0,-12,0],spine:[0,-6,0]},hands:{L:'hold',R:'point'},hold:{L:'book'}},
 patrol:{label:'순찰 (경찰)',b:{uaL:[0,0,-36],uaR:[10,0,36],faL:[-8,0,0],faR:[-20,0,0],head:[0,20,0],spine:[0,4,0]},hands:{L:'relax',R:'relax'}},
 dance:{label:'춤',fn:(ph)=>{const a=Math.sin(ph),b=Math.sin(ph*2);return{hips:[0,a*15,a*6],spine:[0,-a*8,-a*4],head:[0,a*10,b*6],uaL:[-20,0,40+b*30],uaR:[-20,0,-40+b*30],faL:[-60,0,0],faR:[-60,0,0],thL:[-10-a*15,0,0],thR:[-10+a*15,0,0],shnL:[20+Math.max(0,a)*30,0,0],shnR:[20+Math.max(0,-a)*30,0,0]}},hands:{L:'peace',R:'open'}}};
CG.applyPose=function(ch,p,ph=0){const P=typeof p==='string'?CG.POSES[p]:p;if(!P)return;const b=ch.bones;
 for(const n in b){b[n].rotation.set(0,0,0)}b.root.position.y=0;
 const R=P.fn?P.fn(ph):P.b;for(const n in R){if(!b[n]||!Array.isArray(R[n]))continue;b[n].rotation.set(R[n][0]*D,R[n][1]*D,R[n][2]*D)}
 // keep the feet on the ground when sitting or crouching
 if(P.drop==='sit')b.root.position.y=-(ch.J.hpL[1]-ch.J.knL[1])+.02*ch.Q.s*0-(ch.J.knL[1]-ch.J.anL[1])*0+(ch.J.knL[1]-ch.J.hpL[1])*0;
 if(P.drop==='crouch'){ch.group.updateMatrixWorld(true);const v=new THREE.Vector3();b.ftL.getWorldPosition(v);const y0=ch.group.position.y;b.root.position.y=-(v.y-y0-ch.J.anL[1])}
 if(P.lift)b.root.position.y=P.lift*ch.Q.H;
 if(P.hands){for(const s of['L','R'])if(P.hands[s])ch.setHand(s,P.hands[s])}
 // posed items held for this pose only
 for(const s of['L','R']){const sk=ch.sockets['Hand'+s];for(const c of[...sk.children])if(c.userData.poseItem)sk.remove(c);
  if(P.hold&&P.hold[s]&&CG.ITEMS[P.hold[s]]){const m=CG.ITEMS[P.hold[s]].make(ch.Q,ch.hf,{});m.userData.poseItem=1;sk.add(m)}}};
// ---- items (props and accessories); small, made from rounded primitives ----
const tm=(col,o={})=>RD.toon(Object.assign({color:col,kind:'cloth',rim:.2},o));
const rbox=(w,h,d,r)=>{const g=new THREE.BoxGeometry(w,h,d,2,2,2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i);const c=v.clone().clampScalar(-1e9,1e9);
 c.x=Math.max(-w/2+r,Math.min(w/2-r,v.x));c.y=Math.max(-h/2+r,Math.min(h/2-r,v.y));c.z=Math.max(-d/2+r,Math.min(d/2-r,v.z));const dv=v.clone().sub(c);if(dv.length()>0)dv.setLength(r);p.setXYZ(i,c.x+dv.x,c.y+dv.y,c.z+dv.z)}g.computeVertexNormals();return g};
const OL=(m,col)=>{m.add(new THREE.Mesh(m.geometry,RD.outline(RD.outlineColor(col),{w:.0022})));return m};
CG.ITEMS={
 glasses:{label:'안경',socket:'Face',make:(Q,hf,o)=>{const h=hf.h,g=new THREE.Group();const col=o.color||'#2a2a2a';const r=.075*h;for(const k of[1,-1]){const ring=OL(new THREE.Mesh(new THREE.TorusGeometry(r,.007*h,6,24),tm(col,{spec:.5})),col);ring.position.set(k*hf.ex,0,.035*h);ring.scale.y=o.round?1:.82;g.add(ring);
   const arm=new THREE.Mesh(new THREE.CylinderGeometry(.005*h,.005*h,.42*h,5),tm(col));arm.rotation.x=Math.PI/2;arm.position.set(k*(hf.ex+r*.95),0,-.17*h);g.add(arm)}
  const br=new THREE.Mesh(new THREE.CylinderGeometry(.005*h,.005*h,hf.ex*2-r*2,5),tm(col));br.rotation.z=Math.PI/2;br.position.set(0,.01*h,.04*h);g.add(br);return g}},
 sunglasses:{label:'선글라스',socket:'Face',make:(Q,hf,o)=>{const g=CG.ITEMS.glasses.make(Q,hf,{color:'#111'});const h=hf.h;for(const k of[1,-1]){const l=new THREE.Mesh(new THREE.CircleGeometry(.075*h,20),tm('#24303c',{spec:1,rough:.1}));l.position.set(k*hf.ex,0,.036*h);l.scale.y=.82;g.add(l)}return g}},
 earring:{label:'귀걸이',socket:'EarL',make:(Q,hf,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.012*hf.h*3,10,8),tm(o.color||'#e8c56a',{spec:1,rough:.15}));m.position.y=-.05*hf.h;return m}},
 necklace:{label:'목걸이',socket:'Neck',make:(Q,hf,o)=>{const s=Q.s;const m=new THREE.Mesh(new THREE.TorusGeometry(.07*s,.003*s,6,40),tm(o.color||'#e8c56a',{spec:1}));m.rotation.x=Math.PI/2-.3;m.position.set(0,-.02*s,.025*s);return m}},
 watch:{label:'손목시계',socket:'WristL',make:(Q,hf,o)=>{const s=Q.s;const g=new THREE.Group();const b=new THREE.Mesh(new THREE.TorusGeometry(.03*s,.006*s,6,20),tm(o.color||'#3b2a22'));b.rotation.x=Math.PI/2;g.add(b);
  const f=OL(new THREE.Mesh(new THREE.CylinderGeometry(.014*s,.014*s,.006*s,16),tm('#d9d9d9',{spec:1})),'#888');f.rotation.z=Math.PI/2;f.position.x=.03*s;g.add(f);g.rotation.z=A.ARM_REST;g.position.y=.03*s;return g}},
 hairpin:{label:'헤어핀',socket:'Head',make:(Q,hf,o)=>{const h=hf.h;const m=new THREE.Mesh(rbox(.12*h,.03*h,.02*h,.008*h),tm(o.color||'#f2b8c6',{spec:.3}));m.position.set(.22*h,-.25*h,.28*h);m.rotation.z=-.5;return m}},
 bag:{label:'크로스백',socket:'Waist',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const col=o.color||'#8a5a3a';const b=OL(new THREE.Mesh(rbox(.18*s,.13*s,.05*s,.015*s),tm(col,{spec:.4,rough:.4})),col);b.position.set(.16*s*(1+Q.fat*.4),-.02*s,.03*s);g.add(b);
  const a=.25*s,bq=.14*s*(1+Q.fat*.45),al=-.85,pts=[];for(let k=0;k<32;k++){const th=k/32*Math.PI*2;pts.push(new THREE.Vector3(a*Math.cos(th)*Math.cos(al),.16*s+a*Math.cos(th)*Math.sin(al),.01*s+bq*Math.sin(th)))}
  const st=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),64,.008*s,5,true),tm(tint(col,.7)));g.add(st);return g}},
 backpack:{label:'배낭',socket:'Back',make:(Q,hf,o)=>{const s=Q.s,col=o.color||'#3d5a80';const g=new THREE.Group();const b=OL(new THREE.Mesh(rbox(.28*s,.34*s,.13*s,.04*s),tm(col)),col);b.position.set(0,-.02*s,-.07*s);g.add(b);
  const p=OL(new THREE.Mesh(rbox(.2*s,.12*s,.05*s,.02*s),tm(tint(col,.8))),col);p.position.set(0,-.1*s,-.15*s);g.add(p);for(const k of[1,-1]){const st=new THREE.Mesh(new THREE.TorusGeometry(.12*s,.012*s,5,16,Math.PI),tm(tint(col,.6)));st.rotation.y=Math.PI/2;st.position.set(k*.08*s,.02*s,.02*s);g.add(st)}return g}},
 scarf:{label:'스카프',socket:'Neck',make:(Q,hf,o)=>{const s=Q.s,col=o.color||'#c8434f',g=new THREE.Group();const r=OL(new THREE.Mesh(new THREE.TorusGeometry(.065*s*(1+Q.fat*.2),.022*s,8,24),tm(col,{pat:o.pat||1,color2:o.color2||'#f3e9d8',patS:60})),col);r.rotation.x=Math.PI/2-.15;r.position.set(0,.005*s,.0);g.add(r);
  const t=OL(new THREE.Mesh(rbox(.06*s,.22*s,.015*s,.006*s),tm(col,{pat:o.pat||1,color2:o.color2||'#f3e9d8',patS:60})),col);t.position.set(.04*s,-.11*s,.08*s);t.rotation.z=.12;g.add(t);return g}},
 tie:{label:'넥타이',socket:'Neck',make:(Q,hf,o)=>{const s=Q.s,col=o.color||'#2d4a7a';const g=new THREE.Group();const k=OL(new THREE.Mesh(rbox(.025*s,.025*s,.015*s,.006*s),tm(col)),col);k.position.set(0,-.015*s,.055*s);g.add(k);
  const b=OL(new THREE.Mesh(rbox(.04*s,.28*s,.008*s,.004*s),tm(col,{pat:o.pat||6,color2:tint(col,1.4),patS:40})),col);b.position.set(0,-.17*s,.075*s*(1+Q.fat*.5));b.rotation.x=-.08-Q.fat*.15;g.add(b);return g}},
 mask:{label:'마스크',socket:'Face',make:(Q,hf,o)=>{const h=hf.h;const m=new THREE.Mesh(new THREE.SphereGeometry(.3*h,20,12,-.9,1.8,1.2,.75),tm(o.color||'#f4f4f2'));m.position.set(0,.06*h,-.22*h);return m}},
 hearingaid:{label:'보청기',socket:'EarR',make:(Q,hf,o)=>{const m=new THREE.Mesh(new THREE.CapsuleGeometry?new THREE.CapsuleGeometry(.01,.03,4,8):new THREE.SphereGeometry(.012,8,6),tm('#e9cdb4'));m.position.set(-.01,.02,-.015);return m}},
 cane:{label:'지팡이',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const c=OL(new THREE.Mesh(new THREE.CylinderGeometry(.009*s,.009*s,Q.crotch*.96,8),tm(o.color||'#6b4a2e')),'#6b4a2e');c.position.y=-Q.crotch*.46;g.add(c);
  const h=new THREE.Mesh(new THREE.TorusGeometry(.04*s,.01*s,6,12,Math.PI),tm(o.color||'#6b4a2e'));h.position.set(.04*s,.02*s,0);g.add(h);return g}},
 phone:{label:'스마트폰',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const p=OL(new THREE.Mesh(rbox(.072*s,.15*s,.009*s,.006*s),tm(o.color||'#2c3038',{spec:.6})),'#222');p.rotation.x=-1.2;p.position.set(0,-.01*s,.02*s);g.add(p);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.062*s,.135*s),tm('#8fd3ff',{rim:0}));sc.position.z=.0051*s;p.add(sc);return g}},
 cup:{label:'컵',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(new THREE.CylinderGeometry(.04*s,.032*s,.11*s,16),tm(o.color||'#f5efe6')),'#ccc');m.position.set(0,-.01*s,.03*s);return m}},
 book:{label:'책',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(rbox(.16*s,.22*s,.03*s,.004*s),tm(o.color||'#3f6e8c')),'#3f6e8c');m.rotation.x=-1.1;m.position.set(-.05*s,-.03*s,.06*s);return m}},
 camera:{label:'카메라',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const b=OL(new THREE.Mesh(rbox(.13*s,.08*s,.06*s,.01*s),tm('#2b2b2b',{spec:.4})),'#222');g.add(b);const l=OL(new THREE.Mesh(new THREE.CylinderGeometry(.03*s,.03*s,.05*s,16),tm('#444',{spec:.8})),'#222');l.rotation.x=Math.PI/2;l.position.z=.05*s;g.add(l);g.position.set(.06*s,-.02*s,.05*s);return g}},
 umbrella:{label:'우산',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const col=o.color||'#3a6ea5';const c=new THREE.Mesh(new THREE.ConeGeometry(.5*s,.18*s,10,1,true),tm(col,{side:THREE.DoubleSide}));c.position.y=.75*s;g.add(c);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.006*s,.006*s,.8*s,6),tm('#555'));sh.position.y=.35*s;g.add(sh);return g}},
 box:{label:'상자',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(rbox(.3*s,.22*s,.25*s,.01*s),tm(o.color||'#c49a64')),'#8a6a40');m.position.set(.13*s,-.05*s,.05*s);return m}},
 broom:{label:'빗자루',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(.01*s,.01*s,1.1*s,6),tm('#a07850'));st.position.y=-.3*s;g.add(st);const b=OL(new THREE.Mesh(new THREE.ConeGeometry(.09*s,.25*s,10),tm('#d6b46a')),'#a07850');b.position.y=-.9*s;b.rotation.x=Math.PI;g.add(b);g.rotation.x=.5;return g}},
 towel:{label:'수건',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(rbox(.1*s,.32*s,.03*s,.012*s),tm(o.color||'#f4c6d0',{pat:1,color2:'#ffffff',patS:30})),'#c99');m.position.set(0,-.13*s,.03*s);return m}},
 tube:{label:'튜브',socket:'Waist',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(new THREE.TorusGeometry(.22*s*(1+Q.fat*.4),.07*s,12,28),tm(o.color||'#ff8c5a',{pat:4,color2:'#ffffff',patS:6,spec:.6})),'#c66');m.rotation.x=Math.PI/2;return m}},
 goggles:{label:'물안경',socket:'Face',make:(Q,hf,o)=>{const h=hf.h,g=new THREE.Group();for(const k of[1,-1]){const r=OL(new THREE.Mesh(new THREE.TorusGeometry(.07*h,.02*h,8,20),tm(o.color||'#3ab3c9',{spec:.6})),'#277');r.position.set(k*hf.ex,0,.04*h);g.add(r)}return g}},
 jige:{label:'지게 (짐꾼)',socket:'Back',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const wood=tm('#8a6a44');for(const k of[1,-1]){const p=OL(new THREE.Mesh(new THREE.CylinderGeometry(.018*s,.022*s,1.0*s,6),wood),'#5a4024');p.position.set(k*.14*s,-.15*s,-.1*s);p.rotation.x=.08;g.add(p)}
  for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.012*s,.012*s,.3*s,6),wood);r.rotation.z=Math.PI/2;r.position.set(0,(.15-i*.22)*s,-.12*s);g.add(r)}return g}},
 basket:{label:'광주리',socket:'Head',make:(Q,hf,o)=>{const s=Q.s;const m=OL(new THREE.Mesh(new THREE.CylinderGeometry(.22*s,.16*s,.1*s,16,1,true),tm('#c9a467',{pat:5,patS:120,side:THREE.DoubleSide})),'#8a6a40');m.position.y=.03*s;return m}},
 flag:{label:'안내 깃발',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s,g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.008*s,.008*s,1.1*s,6),tm('#ddd'));p.position.y=.3*s;g.add(p);const f=new THREE.Mesh(new THREE.PlaneGeometry(.3*s,.2*s),tm(o.color||'#ffcc33',{side:THREE.DoubleSide}));f.position.set(.15*s,.75*s,0);g.add(f);return g}},
 baton:{label:'경광봉',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=new THREE.Mesh(new THREE.CylinderGeometry(.016*s,.016*s,.3*s,8),tm('#ff5a2a',{rim:.6}));m.rotation.x=1.2;m.position.set(0,-.02*s,.1*s);return m}},
 stethoscope:{label:'청진기',socket:'Neck',make:(Q,hf,o)=>{const s=Q.s;const g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(.09*s*(1+Q.fat*.3),.005*s,5,30,Math.PI*1.3),tm('#3a3a44'));t.rotation.set(Math.PI/2-.4,0,-Math.PI*.15);t.position.set(0,-.04*s,.02*s);g.add(t);
  const d=new THREE.Mesh(new THREE.CylinderGeometry(.018*s,.018*s,.01*s,12),tm('#cfd3d6',{spec:1}));d.position.set(.06*s,-.17*s,.1*s*(1+Q.fat*.4));d.rotation.x=Math.PI/2;g.add(d);return g}},
 wrench:{label:'스패너',socket:'HandR',make:(Q,hf,o)=>{const s=Q.s;const m=new THREE.Mesh(rbox(.025*s,.22*s,.01*s,.004*s),tm('#b8bec4',{spec:1}));m.position.set(0,-.06*s,.04*s);m.rotation.x=1.3;return m}},
 palette:{label:'팔레트',socket:'HandL',make:(Q,hf,o)=>{const s=Q.s;const m=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.13*s,.008*s,20),tm('#d8b27a',{pat:3,color2:'#e2584d',patS:12}));m.rotation.x=1.2;m.position.set(0,-.02*s,.08*s);return m}}};
G.CG=CG})(typeof window!=='undefined'?window:globalThis);
