// FACE: painted facial features (eyes with layered iris, lids, lashes, brows, nose shading, mouth with teeth and tongue,
// blush, freckles, wrinkles, stubble) drawn from parameters onto a canvas projected onto the head, plus the expression system.
(function(G){const C=G.C;const FC={};
const hsl=(h,s,l,a=1)=>`hsla(${h},${s}%,${l}%,${a})`;
// ---------- parameter libraries ----------
FC.EYE_TYPES={
 round:{label:'크고 둥근 눈',w:1,hr:.78,tilt:0,inner:.3,upPk:.0,low:.9,iris:.86,lid:1,lash:.6,fold:'double'},
 almond:{label:'아몬드형 눈',w:1.04,hr:.6,tilt:.12,inner:.75,upPk:.1,low:.62,iris:.92,lid:1,lash:.5,fold:'double'},
 narrow:{label:'가늘고 긴 눈',w:1.1,hr:.44,tilt:.08,inner:.85,upPk:.15,low:.45,iris:1.0,lid:.9,lash:.25,fold:'single'},
 droopy:{label:'부드럽게 처진 눈',w:1.02,hr:.66,tilt:-.22,inner:.4,upPk:-.15,low:.75,iris:.9,lid:.9,lash:.45,fold:'inner'},
 upturned:{label:'눈꼬리가 올라간 눈',w:1.02,hr:.58,tilt:.32,inner:.7,upPk:.2,low:.6,iris:.9,lid:1.1,lash:.6,fold:'inner'},
 calm:{label:'깊고 차분한 눈',w:1.0,hr:.52,tilt:.02,inner:.6,upPk:.05,low:.55,iris:.95,lid:.9,lash:.3,fold:'double',heavy:.25},
 curious:{label:'호기심 많은 눈',w:.98,hr:.82,tilt:.05,inner:.35,upPk:-.05,low:.85,iris:.82,lid:.9,lash:.5,fold:'double'},
 bright:{label:'밝고 친근한 눈',w:1,hr:.7,tilt:.0,inner:.4,upPk:.0,low:.55,iris:.88,lid:1,lash:.5,fold:'double',smile:.15},
 mature:{label:'성숙하고 지적인 눈',w:1.06,hr:.52,tilt:.1,inner:.7,upPk:.12,low:.5,iris:.92,lid:1,lash:.45,fold:'double',heavy:.15},
 elder:{label:'나이 든 인물의 눈',w:1,hr:.5,tilt:-.18,inner:.5,upPk:-.1,low:.55,iris:.9,lid:.8,lash:.2,fold:'double',heavy:.4,bag:.6}};
FC.BROW_TYPES={straight:{label:'곧은형',arch:.08,thick:1,ang:0,taper:.5},arch:{label:'아치형',arch:.38,thick:.85,ang:.05,taper:.75,pk:.62},round:{label:'둥근형',arch:.3,thick:.9,ang:0,taper:.5,pk:.5},
 angular:{label:'각진형',arch:.35,thick:1,ang:.12,taper:.7,pk:.68,sharp:1},thick:{label:'두꺼운형',arch:.12,thick:1.55,ang:.02,taper:.35},thin:{label:'가는형',arch:.25,thick:.55,ang:0,taper:.8},
 soft:{label:'자연형',arch:.18,thick:.95,ang:-.04,taper:.55,pk:.55}};
FC.IRIS_COLORS={darkbrown:[22,55,22],brown:[26,60,32],hazel:[38,55,38],amber:[34,75,45],black:[20,25,14],grey:[210,12,52],blue:[205,60,50],green:[120,35,40],violet:[265,35,48]};
FC.SKIN={porcelain:'#f8e3d6',fair:'#f2d4bf',light:'#ecc7ae',warm:'#e3b896',medium:'#d6a57f',tan:'#c28b62',olive:'#b88c63',brown:'#9a6646',deep:'#6f4630',ebony:'#553424'};
FC.defaults=()=>({eyeType:'round',eyeW:1,eyeHr:1,eyeTilt:0,eyeSize:1,iris:'brown',irisSize:1,pupil:1,lashLen:1,lidW:1,lashColor:'#2b1a16',fold:null,
 browType:'soft',browThick:1,browY:0,browColor:null,browGap:0,mouthW:1,lipUp:.4,lipLo:.5,lipColor:null,mouthSmile:.05,
 blush:.35,freckles:0,moles:[],wrinkles:0,stubble:0,makeup:0,eyeliner:0,lipTint:0,scar:0,eyebag:0,skin:'light',hair:'#3a2a24',sweatK:0});
// ---------- expressions (channels in the ARKit vocabulary where one exists) ----------
FC.CH=['eyeBlinkL','eyeBlinkR','eyeSquintL','eyeSquintR','eyeWideL','eyeWideR','eyeHappy','eyeDroop','eyeLookX','eyeLookY','pupil',
 'browInnerUp','browDownL','browDownR','browOuterUpL','browOuterUpR','jawOpen','mouthSmileL','mouthSmileR','mouthFrownL','mouthFrownR','mouthPucker','mouthFunnel',
 'mouthStretch','mouthPress','mouthRoll','mouthSide','teeth','tongueOut','cheekPuff','cheekSquint','noseSneer','blush','blushLines','tears','sweat','shiver','wobble'];
FC.EXPR={
 neutral:['자연스러운 무표정','기본',{}],
 relaxed:['편안한 표정','기본',{eyeDroop:.15,mouthSmileL:.12,mouthSmileR:.12,browInnerUp:.05}],
 lightSmile:['가벼운 미소','기본',{mouthSmileL:.45,mouthSmileR:.45,eyeSquintL:.2,eyeSquintR:.2,cheekSquint:.2}],
 focus:['집중하는 표정','기본',{browDownL:.35,browDownR:.35,eyeSquintL:.25,eyeSquintR:.25,mouthPress:.4}],
 joy:['기쁨','긍정',{mouthSmileL:.8,mouthSmileR:.8,jawOpen:.25,teeth:.3,eyeSquintL:.4,eyeSquintR:.4,cheekSquint:.4,browInnerUp:.15,blush:.3}],
 happy:['행복','긍정',{mouthSmileL:.75,mouthSmileR:.75,jawOpen:.12,eyeHappy:.7,cheekSquint:.5,blush:.35}],
 beam:['환한 웃음','긍정',{mouthSmileL:1,mouthSmileR:1,jawOpen:.45,teeth:.8,eyeSquintL:.55,eyeSquintR:.55,cheekSquint:.6,browInnerUp:.2,blush:.3}],
 laugh:['큰 웃음','긍정',{mouthSmileL:1,mouthSmileR:1,jawOpen:.85,teeth:.7,eyeHappy:1,cheekSquint:.8,browInnerUp:.35,tongueOut:.15,blush:.4}],
 awe:['감탄','긍정',{eyeWideL:.6,eyeWideR:.6,browInnerUp:.6,browOuterUpL:.4,browOuterUpR:.4,jawOpen:.35,mouthFunnel:.5,pupil:1.15,eyeLookY:.15}],
 content:['만족','긍정',{eyeHappy:.45,mouthSmileL:.55,mouthSmileR:.55,mouthPress:.2,cheekSquint:.3,browInnerUp:.1}],
 thrill:['설렘','긍정',{eyeWideL:.3,eyeWideR:.3,mouthSmileL:.6,mouthSmileR:.6,jawOpen:.1,blush:.75,blushLines:.6,browInnerUp:.3,pupil:1.2}],
 expect:['기대','긍정',{eyeWideL:.35,eyeWideR:.35,browOuterUpL:.3,browOuterUpR:.3,mouthSmileL:.5,mouthSmileR:.5,jawOpen:.15,pupil:1.15,eyeLookY:.2}],
 confident:['자신감','긍정',{mouthSmileL:.65,mouthSmileR:.25,eyeSquintL:.25,eyeSquintR:.3,browDownR:.15,browOuterUpL:.2,mouthSide:.25}],
 relief:['안도','긍정',{eyeBlinkL:.45,eyeBlinkR:.45,browInnerUp:.45,mouthSmileL:.4,mouthSmileR:.4,jawOpen:.12,mouthFunnel:.2}],
 sad:['슬픔','부정',{browInnerUp:.8,mouthFrownL:.6,mouthFrownR:.6,eyeDroop:.35,eyeLookY:-.25,mouthPress:.2}],
 cry:['울음','부정',{browInnerUp:1,eyeSquintL:.7,eyeSquintR:.7,eyeBlinkL:.55,eyeBlinkR:.55,mouthFrownL:.8,mouthFrownR:.8,jawOpen:.4,mouthStretch:.4,tears:1,blush:.4}],
 anger:['분노','부정',{browDownL:1,browDownR:1,eyeWideL:.2,eyeWideR:.2,eyeSquintL:.3,eyeSquintR:.3,mouthFrownL:.5,mouthFrownR:.5,jawOpen:.3,teeth:.9,mouthStretch:.5,noseSneer:.6,pupil:.8}],
 annoyed:['짜증','부정',{browDownL:.6,browDownR:.4,eyeDroop:.35,mouthPress:.6,mouthFrownL:.35,mouthFrownR:.2,mouthSide:-.3,eyeLookX:.25}],
 disappoint:['실망','부정',{browInnerUp:.45,eyeDroop:.45,mouthFrownL:.45,mouthFrownR:.45,eyeLookY:-.35,mouthPress:.3}],
 anxious:['불안','부정',{browInnerUp:.7,eyeWideL:.25,eyeWideR:.25,mouthPress:.5,mouthStretch:.25,eyeLookX:-.3,sweat:.6,mouthFrownL:.2,mouthFrownR:.2}],
 fear:['두려움','부정',{browInnerUp:.9,browOuterUpL:.3,browOuterUpR:.3,eyeWideL:1,eyeWideR:1,jawOpen:.35,mouthStretch:.7,pupil:.6,sweat:.5,shiver:.6}],
 worry:['걱정','부정',{browInnerUp:.75,mouthFrownL:.3,mouthFrownR:.3,mouthPress:.35,eyeLookY:-.1,eyeLookX:.2}],
 doubt:['의심','부정',{browDownL:.55,browOuterUpR:.6,eyeSquintL:.45,eyeSquintR:.1,mouthSide:.4,mouthPress:.4,eyeLookX:.3}],
 bored:['지루함','부정',{eyeDroop:.6,eyeLookX:.35,eyeLookY:.15,mouthPress:.3,mouthSide:-.2,browInnerUp:.0}],
 shy:['부끄러움','사회',{eyeLookY:-.35,eyeLookX:-.3,mouthSmileL:.4,mouthSmileR:.4,mouthPress:.3,blush:1,blushLines:.8,browInnerUp:.35,eyeDroop:.2}],
 flustered:['당황','사회',{eyeWideL:.5,eyeWideR:.5,browInnerUp:.7,jawOpen:.3,mouthStretch:.4,blush:.8,blushLines:.6,sweat:.8,wobble:1}],
 awkward:['난처함','사회',{browInnerUp:.6,mouthSmileL:.35,mouthFrownR:.25,mouthStretch:.35,teeth:.5,sweat:.7,eyeLookX:.35,mouthSide:.2}],
 curious:['호기심','사회',{browOuterUpL:.55,browOuterUpR:.15,eyeWideL:.35,eyeWideR:.2,mouthPucker:.3,eyeLookX:.25,pupil:1.15}],
 playful:['장난스러운 미소','사회',{eyeBlinkR:1,eyeHappy:.2,mouthSmileL:.75,mouthSmileR:.5,tongueOut:.6,jawOpen:.18,browOuterUpL:.3,mouthSide:.15}],
 polite:['예의 바른 미소','사회',{mouthSmileL:.5,mouthSmileR:.5,eyeHappy:.5,cheekSquint:.3,browInnerUp:.15}],
 empathy:['공감','사회',{browInnerUp:.55,mouthSmileL:.25,mouthSmileR:.25,eyeDroop:.15,mouthPress:.2,eyeSquintL:.15,eyeSquintR:.15}],
 listen:['경청하는 표정','사회',{browOuterUpL:.2,browOuterUpR:.2,mouthSmileL:.15,mouthSmileR:.15,eyeLookX:-.2,eyeWideL:.1,eyeWideR:.1}],
 tired:['피곤함','상황',{eyeDroop:.65,browInnerUp:.3,mouthFrownL:.2,mouthFrownR:.2,jawOpen:.08}],
 sleepy:['졸림','상황',{eyeBlinkL:.8,eyeBlinkR:.75,eyeDroop:.5,browInnerUp:.1,jawOpen:.05,mouthPress:.1}],
 yawn:['하품','상황',{eyeBlinkL:.9,eyeBlinkR:.9,eyeSquintL:.5,eyeSquintR:.5,jawOpen:1,mouthFunnel:.4,browInnerUp:.4,tears:.3}],
 hot:['더위','상황',{eyeDroop:.45,mouthStretch:.3,jawOpen:.3,tongueOut:.25,sweat:1,blush:.8,browInnerUp:.3}],
 cold:['추위','상황',{mouthStretch:.6,teeth:1,jawOpen:.08,eyeSquintL:.45,eyeSquintR:.45,browInnerUp:.5,shiver:1,blush:.5}],
 surprise:['놀람','상황',{eyeWideL:1,eyeWideR:1,browInnerUp:.8,browOuterUpL:.9,browOuterUpR:.9,jawOpen:.6,mouthFunnel:.6,pupil:.75}],
 exhausted:['운동 후 지친 표정','상황',{eyeBlinkL:.45,eyeBlinkR:.45,browInnerUp:.55,jawOpen:.55,mouthStretch:.2,sweat:1,blush:.7,eyeLookY:-.1}],
 eating:['음식을 먹는 표정','상황',{eyeHappy:.8,cheekPuff:.8,mouthPucker:.3,mouthSmileL:.4,mouthSmileR:.4,blush:.45,cheekSquint:.5}]};
// intensity and blending: sum of weighted presets, then clamp; conflicting pairs are resolved (smile vs frown, blink vs wide)
FC.mix=(list)=>{const o={};for(const[name,w]of list){const e=FC.EXPR[name];if(!e)continue;for(const k in e[2])o[k]=(o[k]||0)+e[2][k]*w}
 for(const k in o)if(k!=='eyeLookX'&&k!=='eyeLookY'&&k!=='mouthSide'&&k!=='pupil')o[k]=C.clamp(o[k],0,1);
 for(const s of['L','R']){const sm=o['mouthSmile'+s]||0,fr=o['mouthFrown'+s]||0;if(sm&&fr){const m=Math.min(sm,fr);o['mouthSmile'+s]=sm-m*.6;o['mouthFrown'+s]=fr-m*.6}
  const bl=o['eyeBlink'+s]||0,wd=o['eyeWide'+s]||0;if(bl&&wd)o['eyeWide'+s]=wd*(1-bl)}
 if(o.pupil!=null){let p=1;for(const[name,w]of list){const e=FC.EXPR[name];if(e&&e[2].pupil)p*=Math.pow(e[2].pupil,w)}o.pupil=p}
 return o};
// ---------- painter ----------
FC.paint=function(canvas,face,fx,X,opt={}){// face: painted params; fx: head geometry (ey, ex, mY, nTip, win, h); X: expression channels
 const N=canvas.width,ctx=canvas.getContext('2d');ctx.clearRect(0,0,N,N);X=X||{};const g=k=>X[k]||0;
 const W=fx.win.W,y0=fx.win.y0,h=fx.h;const PX=x=>(x+W)/(2*W)*N,PY=y=>N-(y-y0)/(2*W)*N,U=N/(2*W)*h;// U = px per head height
 const sty=opt.style||'A';const age=opt.age||'young';const fem=opt.fem!=null?opt.fem:.5;const kid=opt.kid||0;
 const et=Object.assign({},FC.EYE_TYPES[face.eyeType]||FC.EYE_TYPES.round);
 const skin=face.skinHex||FC.SKIN[face.skin]||face.skin||'#ecc7ae';
 const sk=hexHsl(skin);
 // --- cheeks blush and skin details (under everything) ---
 const blush=C.clamp((face.blush||0)*.45+g('blush')*.6,0,1.2);
 for(const k of[1,-1]){const cx=PX(k*(fx.ex+.035*h)),cy=PY(fx.ey-.12*h);const r=.1*U;
  if(blush>0){const gr=ctx.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,hsl(sk[0]-8,70,62,.42*blush));gr.addColorStop(1,hsl(sk[0]-8,70,62,0));ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(cx,cy,r*1.15,r*.7,0,0,7);ctx.fill()}
  if(g('blushLines')>0){ctx.strokeStyle=hsl(355,70,55,.55*g('blushLines'));ctx.lineWidth=.006*U;ctx.lineCap='round';for(let i=0;i<3;i++){const x=cx+(i-1)*.03*U;ctx.beginPath();ctx.moveTo(x+.012*U,cy-.02*U);ctx.lineTo(x-.012*U,cy+.02*U);ctx.stroke()}}}
 if(face.freckles>0){const rn=C.rng('fr'+(face.seed||1));ctx.fillStyle=hsl(sk[0]-2,45,Math.max(20,sk[2]-22),.5*face.freckles);
  for(let i=0;i<46*face.freckles;i++){const k=rn()<.5?1:-1;const x=k*(.04+rn()*.17)*h,y=fx.ey-.06*h-rn()*.09*h+(Math.abs(x)<.08*h?.03*h:0);ctx.beginPath();ctx.arc(PX(x),PY(y),(.0025+rn()*.003)*U,0,7);ctx.fill()}}
 for(const m of face.moles||[]){ctx.fillStyle=hsl(sk[0]-5,40,22,.8);ctx.beginPath();ctx.arc(PX(m[0]*h),PY(m[1]*h),.0045*U,0,7);ctx.fill()}
 if(face.stubble>0){const rn=C.rng('st'+(face.seed||1));ctx.fillStyle=hsl(25,15,22,.07*face.stubble);for(let i=0;i<1500*face.stubble;i++){const a=rn()*Math.PI*2,r=Math.sqrt(rn());const x=Math.cos(a)*r*.26*h,y=fx.mY-.02*h+Math.sin(a)*r*.16*h;
  if(y>fx.mY+.06*h||(Math.abs(x)<.05*h&&Math.abs(y-fx.mY)<.02*h))continue;ctx.fillRect(PX(x),PY(y),.004*U,.004*U)}}
 const wr=face.wrinkles||0;
 if(wr>0){ctx.strokeStyle=hsl(sk[0]-5,35,Math.max(15,sk[2]-25),.32*wr);ctx.lineWidth=.005*U;ctx.lineCap='round';
  for(const k of[1,-1]){// nasolabial folds, crow's feet, under-eye
   ctx.beginPath();ctx.moveTo(PX(k*.07*h),PY(fx.nTip[1]-.0*h));ctx.quadraticCurveTo(PX(k*.115*h),PY(fx.mY+.02*h),PX(k*.1*h),PY(fx.mY-.05*h));ctx.stroke();
   for(let i=0;i<3;i++){ctx.beginPath();const x=k*(fx.ex+.085*h),y=fx.ey+(i-1)*.02*h;ctx.moveTo(PX(x),PY(y));ctx.lineTo(PX(x+k*.03*h),PY(y+(i-1)*.012*h));ctx.stroke()}
   ctx.beginPath();ctx.moveTo(PX(k*(fx.ex-.05*h)),PY(fx.ey-.055*h));ctx.quadraticCurveTo(PX(k*fx.ex),PY(fx.ey-.075*h),PX(k*(fx.ex+.05*h)),PY(fx.ey-.05*h));ctx.stroke()}
  for(let i=0;i<2;i++){ctx.beginPath();const y=fx.ey+(.2+i*.045)*h;ctx.moveTo(PX(-.13*h),PY(y));ctx.quadraticCurveTo(PX(0),PY(y+.012*h),PX(.13*h),PY(y));ctx.stroke()}}
 if(face.scar>0){ctx.strokeStyle=hsl(sk[0],35,Math.max(20,sk[2]-12),.7);ctx.lineWidth=.007*U;ctx.beginPath();ctx.moveTo(PX(-.2*h),PY(fx.ey+.07*h));ctx.lineTo(PX(-.16*h),PY(fx.ey-.05*h));ctx.stroke()}
 // --- nose ---
 {const nt=fx.nTip;const nx=PX(0),ny=PY(nt[1]);const sh=hsl(sk[0]-6,45,Math.max(18,sk[2]-20),.55);
  ctx.strokeStyle=sh;ctx.lineCap='round';
  if(sty==='C'){ctx.lineWidth=.006*U;for(const k of[1,-1]){ctx.beginPath();ctx.moveTo(nx+k*.018*U,ny+.006*U);ctx.quadraticCurveTo(nx+k*.034*U,ny-.002*U,nx+k*.03*U,ny-.016*U);ctx.stroke()}
   ctx.fillStyle=hsl(sk[0]-8,40,Math.max(15,sk[2]-35),.6);for(const k of[1,-1]){ctx.beginPath();ctx.ellipse(nx+k*.014*U,ny+.009*U,.008*U,.004*U,k*.3,0,7);ctx.fill()}}
  else{ctx.lineWidth=.007*U;ctx.beginPath();ctx.moveTo(nx-.012*U,ny+.006*U);ctx.quadraticCurveTo(nx+.002*U,ny+.014*U,nx+.014*U,ny+.004*U);ctx.stroke();
   if(sty!=='B'){ctx.fillStyle=hsl(sk[0]-6,45,Math.max(18,sk[2]-22),.18);ctx.beginPath();ctx.ellipse(nx+.02*U,ny-.03*U,.008*U,.04*U,-.1,0,7);ctx.fill()}}
  if(g('noseSneer')>0){ctx.lineWidth=.005*U;ctx.strokeStyle=hsl(sk[0]-6,45,Math.max(18,sk[2]-22),.5*g('noseSneer'));for(const k of[1,-1]){ctx.beginPath();ctx.moveTo(nx+k*.02*U,ny-.05*U);ctx.lineTo(nx+k*.03*U,ny-.075*U);ctx.stroke()}}}
 // --- eyes ---
 const eyeScale=(face.eyeSize||1)*(opt.eyeK||1)*(1+kid*.12);
 for(const side of[1,-1]){const L=side>0?'L':'R';// character's left eye is at +x
  drawEye(ctx,PX(side*fx.ex),PY(fx.ey),side,U,et,face,{blink:g('eyeBlink'+L),squint:g('eyeSquint'+L),wide:g('eyeWide'+L),happy:g('eyeHappy'),droop:g('eyeDroop'),
   lx:g('eyeLookX'),ly:g('eyeLookY'),pupil:X.pupil||1,cheek:g('cheekSquint')},eyeScale,sty,fem,kid,opt);
  drawBrow(ctx,PX(side*fx.ex),PY(fx.ey),side,U,face,{inner:g('browInnerUp'),down:g('browDown'+L),outer:g('browOuterUp'+L)},eyeScale,sty,fem,et,opt)}
 // tears, sweat
 if(g('tears')>0)for(const k of[1,-1]){const x=PX(k*(fx.ex-.01*h)),y=PY(fx.ey-.04*h);ctx.fillStyle=`rgba(190,225,255,${.75*g('tears')})`;ctx.strokeStyle=`rgba(120,170,220,${.6*g('tears')})`;ctx.lineWidth=.003*U;
  ctx.beginPath();ctx.moveTo(x-.01*U,y);ctx.quadraticCurveTo(x-.02*U,y+.08*U*g('tears'),x-.005*U,y+.12*U*g('tears'));ctx.quadraticCurveTo(x+.008*U,y+.06*U,x+.01*U,y);ctx.closePath();ctx.fill();ctx.stroke()}
 if(g('sweat')>0){const x=PX(.27*h),y=PY(fx.ey+.12*h);ctx.fillStyle=`rgba(200,235,255,${.85*g('sweat')})`;ctx.strokeStyle=`rgba(90,150,210,${.8*g('sweat')})`;ctx.lineWidth=.004*U;
  ctx.beginPath();ctx.moveTo(x,y-.03*U);ctx.quadraticCurveTo(x+.025*U,y+.01*U,x,y+.022*U);ctx.quadraticCurveTo(x-.025*U,y+.01*U,x,y-.03*U);ctx.fill();ctx.stroke()}
 // --- mouth ---
 drawMouth(ctx,PX(0),PY(fx.mY),U,face,X,sk,sty,fem,kid);
 return canvas};
function hexHsl(hex){const c=new THREE.Color(hex);const o={};c.getHSL(o);return[o.h*360,o.s*100,o.l*100]}
FC.hexHsl=hexHsl;
function bez(p0,p1,p2,p3,t){const u=1-t;return[u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]}
function drawEye(ctx,cx,cy,side,U,et,face,x,scale,sty,fem,kid,opt){
 const W=.12*U*scale*et.w*(face.eyeW||1)*(sty==='C'?.92:sty==='B'?1.08:1);// half width px
 let hr=et.hr*(face.eyeHr||1)*(sty==='C'?.82:sty==='B'?1.12:1)*(1+kid*.15);
 const Hh=W*hr;const tilt=(et.tilt+(face.eyeTilt||0))*Hh;
 const open=C.clamp(1-x.blink,0,1)*(1-x.droop*.45)*(1+x.wide*.22);const squint=x.squint*.55+x.cheek*.25+(et.smile||0);const happy=x.happy;
 const T=(px,py)=>[cx+side*px*W,cy-py];// eye-local: x -1 inner .. +1 outer; y up in px
 const inn=[-1,-tilt*.25-Hh*.08],out=[1,tilt];
 // lower lid (rises with squint, arcs up when happy)
 const lowD=Hh*et.low*(1-squint*.75)-happy*Hh*1.1;const lc1=[-.45,inn[1]-lowD],lc2=[.45,out[1]*.6-lowD*.95];
 // upper lid at full open, then blend toward the lower lid when closing
 const top=Hh*(1.0+(et.upPk||0)*.1)*(1+x.wide*.25);const uc1F=[-.55+(et.upPk||0)*.2,top+inn[1]*.4],uc2F=[.5+(et.upPk||0)*.2,top*.92+out[1]*.4];
 const hv=(et.heavy||0)+x.droop*.4;
 const closedY=(c)=>c[1]-Math.max(0,happy)*0;
 const op=Math.max(0,open-happy*.9);
 const uc1=[uc1F[0],lc1[1]+(uc1F[1]-lc1[1])*op],uc2=[uc2F[0],lc2[1]+(uc2F[1]-lc2[1])*op-hv*Hh*.25*op];
 const N=24;const up=[],lo=[];for(let i=0;i<=N;i++){const t=i/N;up.push(bez(inn,uc1,uc2,out,t));lo.push(bez(inn,lc1,lc2,out,t))}
 const toPx=p=>T(p[0],p[1]);
 const lw=.021*U*scale*et.lid*(face.lidW||1)*(sty==='C'?.65:1)*(fem>.5?1:.8)*(1+(face.eyeliner||0)*.6);
 const lashCol=face.lashColor||'#2b1a16';
 if(op>.06){// --- sclera ---
  ctx.save();ctx.beginPath();up.forEach((p,i)=>{const q=toPx(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});for(let i=N;i>=0;i--){const q=toPx(lo[i]);ctx.lineTo(q[0],q[1])}ctx.closePath();
  ctx.fillStyle='#f7f3f1';ctx.fill();ctx.clip();
  // --- iris ---
  const ic=hexOrIris(face.iris);const R=Hh*et.iris*(face.irisSize||1)*.98*(sty==='C'?.92:1);const rx=R*(sty==='C'?.92:.82),ry=R;
  const ix=cx+side*0+x.lx*W*.42*1,iy=cy-(-Hh*.05+x.ly*Hh*.35);
  const gr=ctx.createRadialGradient(ix,iy+ry*.25,ry*.1,ix,iy,ry*1.05);gr.addColorStop(0,hsl(ic[0],ic[1],Math.min(85,ic[2]+18)));gr.addColorStop(.55,hsl(ic[0],ic[1],ic[2]));gr.addColorStop(1,hsl(ic[0],ic[1]*1.05,Math.max(6,ic[2]-22)));
  ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(ix,iy,rx,ry,0,0,7);ctx.fill();
  // radial striations
  ctx.save();ctx.beginPath();ctx.ellipse(ix,iy,rx,ry,0,0,7);ctx.clip();const rn=C.rng('ir'+(face.seed||3)+side);
  for(let i=0;i<46;i++){const a=i/46*Math.PI*2+rn()*.05;const l=.35+rn()*.6;ctx.strokeStyle=rn()<.5?hsl(ic[0],ic[1],Math.min(90,ic[2]+25),.22):hsl(ic[0],ic[1],Math.max(5,ic[2]-20),.2);ctx.lineWidth=Math.max(.6,rx*.035);
   ctx.beginPath();ctx.moveTo(ix+Math.cos(a)*rx*.3,iy+Math.sin(a)*ry*.3);ctx.lineTo(ix+Math.cos(a)*rx*l,iy+Math.sin(a)*ry*l);ctx.stroke()}
  // lower glow crescent
  const gl=ctx.createRadialGradient(ix,iy+ry*.55,0,ix,iy+ry*.55,ry*.7);gl.addColorStop(0,hsl(ic[0]+8,Math.min(100,ic[1]+15),Math.min(88,ic[2]+35),.75));gl.addColorStop(1,hsl(ic[0],ic[1],ic[2]+20,0));ctx.fillStyle=gl;ctx.fillRect(ix-rx,iy,rx*2,ry);
  ctx.restore();
  // limbal ring
  ctx.strokeStyle=hsl(ic[0],ic[1],Math.max(4,ic[2]-30),.85);ctx.lineWidth=Math.max(1,rx*.09);ctx.beginPath();ctx.ellipse(ix,iy,rx*.97,ry*.97,0,0,7);ctx.stroke();
  // pupil
  const pr=R*.36*(x.pupil||1)*(face.pupil||1);const pg=ctx.createRadialGradient(ix,iy,0,ix,iy,pr);pg.addColorStop(0,hsl(ic[0],30,5));pg.addColorStop(1,hsl(ic[0],ic[1],Math.max(4,ic[2]-28)));
  ctx.fillStyle=pg;ctx.beginPath();ctx.ellipse(ix,iy+ry*.04,pr*.85,pr,0,0,7);ctx.fill();
  // shadow cast by the upper lid
  const sg=ctx.createLinearGradient(0,cy-top-tilt,0,cy-top+Hh*.95);sg.addColorStop(0,'rgba(60,30,40,.55)');sg.addColorStop(1,'rgba(60,30,40,0)');ctx.fillStyle=sg;ctx.fillRect(cx-W*1.2,cy-top*1.3-Math.abs(tilt),W*2.4,top+Hh);
  // highlights: key light (upper, toward the light), fill sparkle (lower), tiny glint
  ctx.fillStyle='rgba(255,255,255,.96)';const hx=ix-rx*.38,hy=iy-ry*.42;ctx.beginPath();ctx.ellipse(hx,hy,rx*.3,ry*.24,-.4,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(ix+rx*.4,iy+ry*.36,rx*.13,ry*.1,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(ix+rx*.1,iy-ry*.55,rx*.07,0,7);ctx.fill();
  ctx.restore();
  // inner corner (caruncle) tint
  const ic0=toPx(inn);ctx.fillStyle='rgba(220,140,140,.35)';ctx.beginPath();ctx.ellipse(ic0[0]+side*W*.1,ic0[1]+Hh*.02,W*.09,Hh*.18,0,0,7);ctx.fill();
 }
 // --- upper lid line with lashes (thicker toward the outer corner, with a wing) ---
 const wing=(.12+.18*(et.lash)*(face.lashLen||1)*(fem>.5?1:.55)+(face.eyeliner||0)*.25)*(op>.06?1:.5);
 const pts=up.map(toPx);const nrm=(i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[dy/l*side*-1,-dx/l*side*-1]};
 const thick=t=>lw*(.28+.72*C.sstep(0,.85,t))*(op>.06?1:.75);
 ctx.fillStyle=lashCol;ctx.beginPath();
 for(let i=0;i<=N;i++){const t=i/N,n=nrm(i),q=pts[i],th=thick(t);const ny=n[1]<0?n[1]:-Math.abs(n[1]);ctx[i?'lineTo':'moveTo'](q[0]+n[0]*th*side*0+0,q[1]-th)}
 const o=pts[N],dir=[side,-.35-tilt/Hh*.4];const tip=[o[0]+dir[0]*W*wing,o[1]+dir[1]*W*wing];ctx.lineTo(tip[0],tip[1]);
 for(let i=N;i>=0;i--){const q=pts[i];ctx.lineTo(q[0],q[1]+lw*.12)}ctx.closePath();ctx.fill();
 if(op>.06&&(et.lash*(face.lashLen||1))>.25&&fem>.3){// flick lashes at the outer third
  ctx.strokeStyle=lashCol;ctx.lineCap='round';for(let j=0;j<3;j++){const i=Math.round(N*(.62+j*.15));const q=pts[Math.min(N,i)];const L=W*.22*et.lash*(face.lashLen||1)*(.7+j*.2);
   ctx.lineWidth=lw*.32;ctx.beginPath();ctx.moveTo(q[0],q[1]-lw*.5);ctx.quadraticCurveTo(q[0]+side*L*.3,q[1]-L*.8,q[0]+side*L*.85,q[1]-L*.7);ctx.stroke()}}
 // lower lash line
 if(op>.06){ctx.strokeStyle=lashCol;ctx.globalAlpha=.55;ctx.lineCap='round';const lp=lo.map(toPx);for(let i=Math.round(N*.35);i<N;i++){ctx.lineWidth=lw*.22*(.4+.6*(i/N));ctx.beginPath();ctx.moveTo(lp[i][0],lp[i][1]);ctx.lineTo(lp[i+1][0],lp[i+1][1]);ctx.stroke()}ctx.globalAlpha=1}
 else{// closed: lower lid line becomes the lash line; a happy close bows upward
 }
 // double eyelid crease
 const fold=face.fold||et.fold;if(fold!=='single'&&op>.06){ctx.strokeStyle=shade(face,.5);ctx.lineWidth=Math.max(1,lw*.22);ctx.lineCap='round';const gap=Hh*.32;ctx.beginPath();
  const a0=fold==='inner'?.12:.22;for(let i=Math.round(N*a0);i<=Math.round(N*.92);i++){const q=pts[i];const t=i/N;const gg=gap*(fold==='inner'?C.sstep(0,.5,t):1);ctx[i===Math.round(N*a0)?'moveTo':'lineTo'](q[0],q[1]-lw-gg*op)}ctx.stroke()}
 // under-eye bag for older faces
 if((et.bag||0)+(face.eyebag||0)>0){ctx.strokeStyle=shade(face,.35);ctx.lineWidth=Math.max(1,lw*.2);ctx.beginPath();for(let i=6;i<=N-3;i++){const q=toPx(lo[i]);ctx[i===6?'moveTo':'lineTo'](q[0],q[1]+Hh*.35)}ctx.stroke()}
 // eyeshadow (makeup)
 if(face.makeup>0&&op>.06){ctx.save();ctx.globalCompositeOperation='multiply';const c=toPx([.2,top*.0]);const g2=ctx.createRadialGradient(c[0],c[1]-Hh*.6,0,c[0],c[1]-Hh*.6,W*1.1);g2.addColorStop(0,`rgba(200,120,110,${.35*face.makeup})`);g2.addColorStop(1,'rgba(200,120,110,0)');ctx.fillStyle=g2;ctx.fillRect(c[0]-W*1.5,c[1]-Hh*2.2,W*3,Hh*2.2);ctx.restore()}
}
function shade(face,a){const sk=hexHsl(face.skinHex||FC.SKIN[face.skin]||'#ecc7ae');return hsl(sk[0]-8,40,Math.max(12,sk[2]-28),a)}
function hexOrIris(v){if(Array.isArray(v))return v;if(FC.IRIS_COLORS[v])return FC.IRIS_COLORS[v];return hexHsl(v)}
function drawBrow(ctx,cx,cy,side,U,face,x,scale,sty,fem,et,opt){const bt=Object.assign({pk:.45,sharp:0},FC.BROW_TYPES[face.browType]||FC.BROW_TYPES.soft);
 const W=.08*U*scale*(sty==='B'?1.05:1);const by=cy-(.085*U*(1+(face.browY||0)*.25)+W*et.hr*.55)*(sty==='C'?.92:1);
 const th=.028*U*bt.thick*(face.browThick||1)*(fem>.5?.85:1.12)*(sty==='C'?.85:1);
 const col=face.browColor||face.hair||'#3a2a24';
 const N=20;const top=[],bot=[];const inX=-1.0+(face.browGap||0)*.15-x.down*.12,outX=1.22;
 for(let i=0;i<=N;i++){const t=i/N;const xx=inX+(outX-inX)*t;
  let y=bt.arch*W*(bt.sharp?(t<bt.pk?t/bt.pk:(1-t)/(1-bt.pk)*1.2-.2):Math.sin(Math.PI*Math.pow(t,Math.log(.5)/Math.log(bt.pk))))+bt.ang*W*(t-.5)*2;
  y+=x.inner*W*.5*Math.pow(1-t,1.5)-x.down*W*(.25+.35*Math.pow(1-t,2))+x.outer*W*.45*Math.pow(t,1.3)-x.inner*W*.05*t;
  const tk=th*(t<.12?(.55+t/.12*.45):1-(t-.12)/.88*bt.taper);top.push([cx+side*xx*W,by-y-tk*.5]);bot.push([cx+side*xx*W,by-y+tk*.5])}
 ctx.fillStyle=col;ctx.globalAlpha=.92;ctx.beginPath();top.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));for(let i=N;i>=0;i--)ctx.lineTo(bot[i][0],bot[i][1]);ctx.closePath();ctx.fill();
 // hair strokes for texture
 ctx.strokeStyle=col;ctx.lineWidth=Math.max(.8,th*.12);ctx.globalAlpha=.5;const rn=C.rng('br'+side+(face.seed||1));for(let i=0;i<26;i++){const t=rn()*.95;const k=Math.floor(t*N);const a=top[k],b=bot[k];const m=[a[0]+(b[0]-a[0])*rn(),a[1]+(b[1]-a[1])*rn()];
  ctx.beginPath();ctx.moveTo(m[0],m[1]+th*.25);ctx.lineTo(m[0]+side*th*.6,m[1]-th*.35);ctx.stroke()}ctx.globalAlpha=1}
function drawMouth(ctx,mx,my,U,face,X,sk,sty,fem,kid){const g=k=>X[k]||0;
 const smile=(g('mouthSmileL')+g('mouthSmileR'))/2+(face.mouthSmile||0),frown=(g('mouthFrownL')+g('mouthFrownR'))/2;const skew=(g('mouthSmileL')-g('mouthSmileR'))*.5+g('mouthSide')*.6-(g('mouthFrownL')-g('mouthFrownR'))*.3;
 const pucker=g('mouthPucker'),funnel=g('mouthFunnel'),stretch=g('mouthStretch'),press=g('mouthPress');const open=g('jawOpen');
 const mw=.06*U*(face.mouthW||1)*(1+smile*.18+stretch*.25-pucker*.35-funnel*.3)*(sty==='C'?1.1:sty==='B'?.85:1)*(1-kid*.1);
 const cy=my-smile*.004*U;const cornerUp=(smile*.032-frown*.03)*U*(1-press*.3);
 const lipCol=face.lipColor||hsl(sk[0]-12,48+face.lipTint*30,Math.max(28,sk[2]-18-face.lipTint*12));
 const lineCol=hsl(sk[0]-15,45,Math.max(12,sk[2]-45),.85);
 const L=[mx-mw+skew*.02*U,cy-cornerUp+skew*.01*U],R=[mx+mw+skew*.02*U,cy-cornerUp-skew*.01*U];
 const oh=open*.07*U*(1+funnel*.4)*(sty==='B'?1.1:1)+(g('teeth')>.5&&open<.1?.012*U:0);
 if(oh<.006*U){// closed mouth: one expressive line, a short lower-lip shadow
  ctx.strokeStyle=lineCol;ctx.lineCap='round';ctx.lineWidth=.0075*U*(1+press*.4);ctx.beginPath();ctx.moveTo(L[0],L[1]);
  ctx.bezierCurveTo(mx-mw*.35,cy+smile*.012*U-frown*.012*U+press*.002*U,mx+mw*.35,cy+smile*.012*U-frown*.012*U,R[0],R[1]);ctx.stroke();
  if(g('cheekPuff')>.2){ctx.fillStyle=lineCol;}
  ctx.strokeStyle=hsl(sk[0]-10,45,Math.max(20,sk[2]-22),.45);ctx.lineWidth=.006*U;ctx.beginPath();ctx.moveTo(mx-mw*.35,cy+.028*U+face.lipLo*.012*U);ctx.quadraticCurveTo(mx,cy+.036*U+face.lipLo*.012*U,mx+mw*.35,cy+.028*U+face.lipLo*.012*U);ctx.stroke();
  if(face.lipTint>0){ctx.fillStyle=hsl(sk[0]-15,60,50,.35*face.lipTint);ctx.beginPath();ctx.ellipse(mx,cy+.012*U,mw*.65,.014*U,0,0,7);ctx.fill()}
  if(g('tongueOut')>.3){ctx.fillStyle='#e0707a';ctx.beginPath();ctx.ellipse(mx+mw*.25,cy+.012*U,mw*.25,.018*U*g('tongueOut'),0,0,Math.PI);ctx.fill()}
  return}
 // open mouth: upper lip with a soft cupid's bow, lower lip deepening with the jaw
 const ul=[mx,cy-.006*U*(1+smile)],ll=[mx,cy+oh];const sq=funnel*.5+pucker*.3;
 ctx.beginPath();ctx.moveTo(L[0],L[1]);ctx.bezierCurveTo(mx-mw*.55,cy-.012*U*(1-sq)-oh*sq*.4,mx-mw*.2,ul[1]-oh*sq*.3,ul[0],ul[1]-oh*sq*.25);
 ctx.bezierCurveTo(mx+mw*.2,ul[1]-oh*sq*.3,mx+mw*.55,cy-.012*U*(1-sq)-oh*sq*.4,R[0],R[1]);
 ctx.bezierCurveTo(mx+mw*(.85-sq*.3),cy+oh*.9,mx+mw*.3,ll[1]+oh*.15,ll[0],ll[1]+oh*.12);ctx.bezierCurveTo(mx-mw*.3,ll[1]+oh*.15,mx-mw*(.85-sq*.3),cy+oh*.9,L[0],L[1]);ctx.closePath();
 ctx.fillStyle='#6b2a30';ctx.fill();ctx.save();ctx.clip();
 // teeth (upper row shows with smiles, both rows for grimaces)
 const tth=C.clamp(g('teeth')+smile*.5,0,1);if(tth>.15){ctx.fillStyle='#f6f1ea';ctx.fillRect(mx-mw,cy-.04*U,mw*2,.034*U+(.006+.012*tth)*U+Math.min(oh*.25,.012*U));
  if(g('teeth')>.75){ctx.fillRect(mx-mw,cy+oh*.75,mw*2,.03*U)}}
 // tongue
 const tg=.4+g('tongueOut');ctx.fillStyle='#d9646f';ctx.beginPath();ctx.ellipse(mx+skew*.01*U,cy+oh*.95,mw*.5,oh*.42*tg,0,0,7);ctx.fill();
 ctx.restore();ctx.strokeStyle=lineCol;ctx.lineWidth=.0055*U;ctx.stroke();
 // lower lip highlight
 ctx.strokeStyle=hsl(sk[0]-10,45,Math.max(20,sk[2]-20),.35);ctx.lineWidth=.005*U;ctx.beginPath();ctx.moveTo(mx-mw*.3,ll[1]+oh*.22+.02*U);ctx.quadraticCurveTo(mx,ll[1]+oh*.26+.026*U,mx+mw*.3,ll[1]+oh*.22+.02*U);ctx.stroke();
 if(g('tongueOut')>.5){ctx.fillStyle='#e07a85';ctx.beginPath();ctx.ellipse(mx,ll[1]+oh*.2,mw*.4,.025*U*g('tongueOut'),0,0,Math.PI);ctx.fill()}
}
G.FACE=FC})(typeof window!=='undefined'?window:globalThis);
