// HEAD: a parametric head (cranium, face loft, cheekbones, cheeks, nose, ears) as a distance field,
// in head-local units of head height h (chin at y=0, crown at y=1, face toward +z).
(function(G){const C=G.C,A=G.ANAT;const HD={};
// Face_Profile parameters: [label, min, max, default]
HD.PARAMS={
 headScale:['전체 두상 크기',.85,1.15,1],faceW:['얼굴 가로 비율',.82,1.18,1],faceL:['얼굴 세로 비율',.88,1.12,1],
 foreheadH:['이마 높이',-1,1,0],foreheadW:['이마 너비',-1,1,0],temple:['관자놀이 들어감',0,1,.3],
 cheekboneH:['광대 높이',-1,1,0],cheekbone:['광대 돌출',0,1,.3],cheek:['볼 볼륨',0,1,.4],
 midface:['얼굴 중심부 입체감',0,1,.4],jawL:['턱 길이',-1,1,0],jawW:['턱 너비',-1,1,0],jawAngle:['턱선 각(사각)',0,1,.25],
 chinW:['턱끝 크기',-1,1,0],chinP:['턱끝 돌출',-1,1,0],asym:['자연스러운 비대칭',0,1,.3],
 earY:['귀 위치',-1,1,0],earS:['귀 크기',-1,1,0],
 noseH:['콧대 높이',0,1,.35],noseL:['콧대 길이',-1,1,0],noseW:['코 너비',-1,1,0],noseTip:['코끝 크기',0,1,.4],noseUp:['코끝 들림',-1,1,0],
 nostril:['콧볼 크기',0,1,.3],mouthY:['코-입 거리',-1,1,0],lips:['입술 볼륨',0,1,.35],
 eyeY:['눈 높이',-1,1,0],eyeSep:['눈 사이 간격',-1,1,0],eyeDepth:['눈 깊이',0,1,.2],brow:['눈썹뼈',0,1,.25],
 fat:['얼굴 지방',0,1,.3],age:['얼굴 나이감',0,1,0]};
HD.defaults=()=>{const o={};for(const k in HD.PARAMS)o[k]=HD.PARAMS[k][3];return o};
// 12 face types as parameter offsets
HD.TYPES={
 round:{label:'둥근형',v:{faceW:1.1,faceL:.94,cheek:.8,jawAngle:.05,chinW:.2,jawL:-.4,fat:.6}},
 oval:{label:'타원형',v:{faceW:.96,faceL:1.04,cheek:.4,jawAngle:.15,jawL:.2}},
 egg:{label:'계란형',v:{faceW:.97,faceL:1.0,foreheadW:.3,jawW:-.3,chinW:-.2,jawAngle:.1,cheek:.45}},
 square:{label:'사각형',v:{faceW:1.06,faceL:.98,jawW:.7,jawAngle:.85,chinW:.5,cheek:.3}},
 invtri:{label:'역삼각형',v:{foreheadW:.8,jawW:-.7,chinW:-.6,jawAngle:.05,cheekbone:.5,cheek:.2}},
 heart:{label:'하트형',v:{foreheadW:.6,temple:.1,jawW:-.5,chinW:-.5,cheek:.55,cheekbone:.4,chinP:.2}},
 long:{label:'긴 얼굴형',v:{faceW:.92,faceL:1.11,jawL:.7,foreheadH:.5,cheek:.25}},
 wide:{label:'넓은 얼굴형',v:{faceW:1.16,faceL:.96,cheekbone:.7,jawW:.3,cheek:.5}},
 angular:{label:'각진 얼굴형',v:{jawAngle:1,jawW:.5,cheekbone:.8,cheek:.1,chinP:.5,temple:.7,fat:0,midface:.7}},
 soft:{label:'부드러운 얼굴형',v:{jawAngle:0,cheek:.6,chinW:.1,fat:.5,temple:.1,cheekbone:.1}},
 chubby:{label:'볼살 많은 얼굴형',v:{faceW:1.08,cheek:1,fat:1,jawAngle:.05,jawL:-.2,chinW:.2}},
 slim:{label:'마른 얼굴형',v:{faceW:.9,cheek:0,fat:0,temple:.8,cheekbone:.7,jawW:-.2,midface:.6}}};
HD.applyType=(F,type)=>{const t=HD.TYPES[type];if(t)Object.assign(F,t.v);F.type=type;return F};
// the head field. F: face params; Q: body proportions (age/sex/style); returns f(p) in metres, head-local (chin at origin)
HD.headSDF=function(F,Q){const h=Q.hh*(F.headScale||1);const fem=Q.fem,kid=Q.kid,st=Q.st.key;const sty=st==='C'?1:st==='B'?-1:0;
 const cw=(1+kid*.06)*(F.foreheadW*.05+1),fw=F.faceW*(1-kid*.02),fl=F.faceL;
 const jawW=1+F.jawW*.16-kid*.06,chin=1+F.chinW*.25,chinZ=F.chinP*.025;const ja=F.jawAngle*(1-kid*.8);
 const fat=C.clamp(F.fat+Q.fat*.35+kid*.35,0,1.6);const agef=F.age;
 // face loft: [t (y/h), half width, half depth, z centre]
 const jl=F.jawL*.035*fl;
 const FK=[[-.015-jl,.08*chin,.055,.125+chinZ],[.045-jl*.6,.14*chin+ja*.01,.1,.135+chinZ],[.11-jl*.3,.215*jawW+ja*.045,.175,.108+chinZ*.5],[.2,.285*jawW+ja*.06+fat*.02,.25,.05],
  [.31,.34+fat*.025,.3,.025],[.42,.372,.335,.0],[.55,.385,.35,-.015],[.7,.36,.33,-.03]].map(r=>[r[0]*fl,r[1]*h*fw,r[2]*h,r[3]*h*(1+sty*.1)]);
 const cr=[0,(.6+F.foreheadH*.03)*h*fl,-.045*h],crR=[.405*h*cw*(1-sty*.02),.43*h*fl*(1+F.foreheadH*.04),.47*h*(1+kid*.03)];
 const ey=(.43+F.eyeY*.025+(st==='C'?.03:0)-kid*.03)*h*fl,ex=(.168+F.eyeSep*.012)*h*fw*(st==='B'?1.06:1);
 const nb=F.noseH*(.55+sty*.45+.2*(1-fem))*(1-kid*.5),nL=1+F.noseL*.15,nW=1+F.noseW*.2;
 const mY=(.2+F.mouthY*.015+(kid*.01))*h*fl;
 const asym=F.asym*.008*h;
 const nTip=[0,(.31+F.noseUp*.01)*h*fl+(.01*h)*(1-nL),(.382+nb*.04)*h];const nTop=[0,ey+.005*h,.335*h];
 const f=p=>{const x=p[0],y=p[1],z=p[2];
  // cranium
  let d=C.ell(p,cr,crR);
  // face loft
  const t=y/h;let fd;{const tt=C.clamp(t,FK[0][0],FK[FK.length-1][0]);const pr=A.prof(FK,tt);const ax=Math.abs(x)*(x>0?1:1)+(x>0?asym:0);
   fd=A.e2(ax,z-pr[2],pr[0],pr[1]);if(t<FK[0][0])fd=C.ell([x,z-pr[2],(FK[0][0]-t)*h],[0,0,0],[pr[0],pr[1],Math.min(pr[0],pr[1])]);
   else if(t>FK[FK.length-1][0])fd=C.ell([x,z-pr[2],(t-FK[FK.length-1][0])*h],[0,0,0],[pr[0],pr[1],.12*h]);}
  d=C.smin(d,fd,.12*h);
  // v10.9 a real chin: a small rounded point in front and a jaw underside that turns back toward the neck, so the profile does not run straight from mouth to neck
  d=C.smin(d,C.ell(p,[0,.012*h*fl,(.2+chinZ)*h],[.08*h*chin,.055*h,.052*h]),.04*h); // v10.15: smaller and set back so the chin sits behind the lips (no jutting jaw)
  // v10.15 jaw underside: cut away the fill between chin and neck so the jaw line turns back under the chin (clear jaw angle, slim neck line)
  {const yl=-.035*h+Math.max(0,.17*h-z)*.38;d=C.smax(d,(yl-y)/1.07,.025*h)}
  // temples (slight hollow) and flat side planes in the semi-real style
  // cheekbones and cheeks
  const cbY=ey-(.07-F.cheekboneH*.03)*h;
  for(const k of[1,-1]){d=C.smin(d,C.ell(p,[k*.25*h*fw,cbY,.17*h],[.1*h,.06*h,.11*h*(.6+F.cheekbone*.6)]),.06*h);
   d=C.smin(d,C.ell(p,[k*.19*h*fw,.25*h*fl,.16*h],[.12*h*(.8+fat*.25),.1*h*(.8+fat*.2),.12*h*(.65+F.cheek*.45+fat*.15)]),.07*h)}
  // brow ridge and eye area
  if(F.brow>0){const br=C.ell(p,[0,ey+.075*h,.28*h],[.3*h*fw,.05*h,.08*h*(.5+F.brow*.8)*(1-fem*.4)*Math.max(.15,1-kid)]);d=C.smin(d,br,.05*h)}
  if(F.eyeDepth>0){for(const k of[1,-1])d=C.smax(d,-C.ell(p,[k*ex,ey+.005*h,.38*h],[.085*h,.055*h,.07*h*(.4+F.eyeDepth)]),.04*h)}
  // midface / muzzle
  d=C.smin(d,C.ell(p,[0,mY+.01*h,.24*h],[.13*h,.09*h,.105*h*(.8+F.midface*.4)]),.06*h);
  // lips (subtle volume)
  d=C.smin(d,C.ell(p,[0,mY-.005*h,.305*h],[.075*h*(1+F.lips*.2),.035*h,.03*h*(.6+F.lips)]),.025*h);
  // nose: bridge, tip, wings
  d=C.smin(d,C.rcone(p,nTop,nTip,.022*h*nW,.03*h*nW),.035*h*(1.1-nb*.4));
  d=C.smin(d,C.ell(p,nTip,[.038*h*nW*(.8+F.noseTip*.4),.032*h,.032*h*(.8+F.noseTip*.3)]),.025*h);
  for(const k of[1,-1])d=C.smin(d,C.ell(p,[k*.035*h*nW,nTip[1]-.004*h,nTip[2]-.03*h],[.025*h*(.8+F.nostril*.4),.02*h,.022*h]),.02*h);
  // ears
  const eY=ey-.02*h+F.earY*.02*h,eS=1+F.earS*.15;
  for(const k of[1,-1]){const c=[k*.385*h*cw,eY,-.03*h];const q=[(x-c[0])*Math.cos(.25)+0,y-c[1],(z-c[2])];
   let e=C.ell([q[0],q[1],q[2]-k*q[0]*.6],[0,0,0],[.035*h*eS,.105*h*eS,.07*h*eS]);e=C.smax(e,-C.ell(p,[c[0]+k*.03*h,c[1]+.005*h,c[2]+.01*h],[.02*h,.065*h*eS,.04*h*eS]),.01*h);
   d=C.smin(d,e,.018*h)}
  // neck stub (hidden in the body neck)
  d=C.smin(d,C.rcone(p,[0,.2*h,-.08*h],[0,-.22*h,-.06*h],.2*h*(1-fem*.1)*(1+Q.mus*.1),.19*h*(1-fem*.1)),.08*h);
  return d};
 f.h=h;f.ey=ey;f.ex=ex;f.mY=mY;f.nTip=nTip;f.bb=[[-.5*h,-.25*h,-.6*h],[.5*h,1.22*h,.55*h]];f.cr=cr;f.crR=crR;
 // face projection window (for the painted face): x in [-W,W], y in [y0,y0+2W]
 f.win={W:.42*h,y0:-.02*h};
 return f};
// anime-style face normals: blend the front of the face toward a smooth proxy so cel shadows fall cleanly
HD.smoothFaceNormals=function(m,f,k=.8){const h=f.h,c=[0,.47*h,-.06*h],r=[.42*h,.58*h,.44*h];const n=m.pos.length/3;
 for(let i=0;i<n;i++){const x=m.pos[i*3],y=m.pos[i*3+1],z=m.pos[i*3+2];const w=k*C.sstep(-.05*h,.12*h,z)*C.sstep(.05*h,.15*h,y)*(Math.abs(x)<.36*h?1:0);if(w<=0)continue;
  let px=(x-c[0])/(r[0]*r[0]),py=(y-c[1])/(r[1]*r[1]),pz=(z-c[2])/(r[2]*r[2]);const l=Math.hypot(px,py,pz)||1;px/=l;py/=l;pz/=l;
  let a=m.nor[i*3]*(1-w)+px*w,b=m.nor[i*3+1]*(1-w)+py*w,cc=m.nor[i*3+2]*(1-w)+pz*w;const ll=Math.hypot(a,b,cc)||1;m.nor[i*3]=a/ll;m.nor[i*3+1]=b/ll;m.nor[i*3+2]=cc/ll}};
G.HEAD=HD})(typeof window!=='undefined'?window:globalThis);
