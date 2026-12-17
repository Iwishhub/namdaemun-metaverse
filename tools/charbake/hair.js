// HAIR v2: sculpted stylized hair. A volume shell around the cranium that drapes straight down below the equator,
// cut by a hem whose length depends on the azimuth (bangs / side / back), split into locks with pointed tips and
// grooves that radiate from the crown whorl, plus tails, braids and buns built as bundles of tapered locks.
// Head-local coordinates (see head.js): chin at y=0, head height h.
(function(G){const C=G.C;const HR={};const A_boxOut=(p,lo,hi)=>{const dx=Math.max(lo[0]-p[0],0,p[0]-hi[0]),dy=Math.max(lo[1]-p[1],0,p[1]-hi[1]),dz=Math.max(lo[2]-p[2],0,p[2]-hi[2]);return Math.sqrt(dx*dx+dy*dy+dz*dz)};const {add,sub,mul,nrm,cross,dot,len}=C;
HR.COLORS={black:'#1d1a1c',darkbrown:'#3a2620',brown:'#6a4630',chestnut:'#7c3f27',auburn:'#8e4a2e',honey:'#b07a45',blonde:'#d9b26e',ash:'#8c8580',grey:'#9b9896',white:'#e4e1dc',navy:'#26324d',wine:'#5a2232',teal:'#2f5d61',pink:'#d98c9c'};
// style catalogue. Hem heights in head heights from the chin (top of head ~1.03): F bangs, S sides, B back.
// v=[top,side,back] volume, N locks per turn, tip = tip depth, jit = length jitter, ears = ears left visible.
HR.STYLES={
 short:{label:'짧은 머리',F:.69,S:.5,B:.36,v:[.065,.035,.05],N:15,tip:.08,jit:.03,ears:1,sweep:.15,groove:1},
 longStraight:{label:'긴 생머리',F:.53,S:-1.25,B:-1.45,v:[.05,.07,.06],N:17,tip:.13,jit:.06,part:.12,groove:1,long:1},
 medium:{label:'중단발',F:.53,S:-.25,B:-.4,v:[.055,.07,.065],N:16,tip:.11,jit:.05,part:.25,flip:.3,groove:1},
 bob:{label:'단발머리',F:.55,S:.06,B:.08,v:[.06,.075,.07],N:20,tip:.035,jit:.01,curlIn:1,groove:.7},
 wavy:{label:'웨이브 헤어',F:.53,S:-1,B:-1.2,v:[.06,.08,.07],N:15,tip:.13,jit:.06,part:.35,wave:1,groove:1,long:1},
 curly:{label:'곱슬머리',F:.6,S:.05,B:-.05,v:[.13,.12,.12],N:22,tip:.06,jit:.04,curl:1,groove:.6},
 ponytail:{label:'포니테일',F:.54,S:.42,B:.42,v:[.03,.025,.03],N:18,tip:.08,jit:.03,ears:1,part:.15,tail:{y:.66,z:-.5,len:1.6,dirX:0},tie:1,groove:.8,slick:1},
 twintail:{label:'트윈테일',F:.53,S:.38,B:.4,v:[.03,.03,.03],N:18,tip:.1,jit:.03,twin:{y:.72,x:.38,len:1.1},tie:1,groove:.8,slick:1},
 braid:{label:'땋은 머리',F:.53,S:.38,B:.4,v:[.035,.03,.035],N:18,tip:.1,jit:.03,part:.3,braid:{side:1,len:1.1},groove:.8,slick:1},
 updo:{label:'올림머리',F:.6,S:.42,B:.45,v:[.035,.025,.03],N:18,tip:.06,jit:.02,ears:1,part:.5,bun:{y:1.0,z:-.38,r:.17},groove:.8,slick:1},
 sidepart:{label:'가르마 스타일',F:.68,S:.5,B:.38,v:[.08,.032,.03],N:15,tip:.07,jit:.03,ears:1,part:.55,sweep:.55,groove:1},
 // v10.5 men: the back is cut short and tapered to the nape (no bob-like back), volume sits on the top and fringe
 twoBlock:{label:'투블럭 (청년)',F:.62,S:.5,B:.4,v:[.09,.022,.028],N:17,tip:.045,jit:.015,ears:1,part:.1,sweep:.18,groove:1},
 softLayer:{label:'소프트 레이어 (성인 남성)',F:.7,S:.47,B:.3,v:[.085,.011,.012],N:17,tip:.035,jit:.012,ears:1,part:.45,sweep:.5,groove:1}, // v10.33: shorter, tapered back and sides (no helmet), volume on top
 sports:{label:'스포츠형',F:.86,S:.52,B:.26,v:[.03,.018,.022],N:30,tip:.015,jit:0,ears:1,groove:.25,buzz:1},
 classic:{label:'클래식 (포마드)',F:.84,S:.5,B:.38,v:[.1,.03,.03],N:18,tip:.03,jit:.01,ears:1,part:.6,sweep:.4,back:1,groove:.8,slick:1},
 permMid:{label:'중년 뽀글 파마',F:.7,S:.4,B:.22,v:[.11,.08,.09],N:22,tip:.04,jit:.02,ears:1,curl:1.2,groove:.5},
 elderShort:{label:'노년 짧은 머리',F:.72,S:.46,B:.36,v:[.045,.03,.04],N:16,tip:.04,jit:.02,ears:1,part:.5,sweep:.3,groove:.7},
 jjok:{label:'쪽머리 (조선 기혼 여성)',F:.84,S:.45,B:.36,v:[.025,.02,.025],N:20,tip:.02,jit:0,ears:1,center:1,bun:{y:.3,z:-.52,r:.14,low:1},binyeo:1,groove:.8,slick:1},
 sangtu:{label:'상투 (조선 기혼 남성)',F:.86,S:.5,B:.3,v:[.025,.02,.025],N:20,tip:.02,jit:0,ears:1,center:1,bun:{y:1.06,z:-.05,r:.09,top:1},groove:.8,slick:1,mang:1},
 daenggi:{label:'댕기머리 (조선 미혼)',F:.82,S:.45,B:.36,v:[.025,.02,.025],N:20,tip:.02,jit:0,ears:1,center:1,braid:{side:0,len:1.25,ribbon:1},groove:.8,slick:1},
 balding:{label:'탈모 (옆·뒷머리)',F:.86,S:.45,B:.22,v:[.03,.03,.035],N:18,tip:.04,jit:.02,ears:1,bald:.78,groove:.6},
 bald:{label:'대머리',none:1},
 kidBowl:{label:'어린이 바가지',F:.56,S:.34,B:.24,v:[.07,.06,.065],N:26,tip:.03,jit:.005,ears:0,curlIn:.6,groove:.6},
 babyTuft:{label:'아기 배냇머리',F:.8,S:.5,B:.36,v:[.012,.01,.012],N:24,tip:.02,jit:.01,ears:1,groove:.3,tuft:1}};
HR.BEARD={none:null,stubble:{label:'수염 자국'},mustache:{label:'콧수염'},goatee:{label:'염소수염'},full:{label:'턱수염'},longWhite:{label:'긴 수염(노인)'}};
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// a bundle of tapered locks along a curve (tails, side locks): returns an SDF limited to its own box
function bundle(h,pts,r0,n,seed,o={}){const locks=[];const rn=C.rng(seed);
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rn()*.4;const off=[Math.cos(a)*r0*.45,Math.sin(a)*r0*.3,0];const L=.82+.22*rn();const path=[];
  for(let k=0;k<pts.length;k++){const t=k/(pts.length-1);const sp=1+.6*Math.sin(t*Math.PI)*(o.spread||1);path.push(add(pts[k],mul(off,sp*(1-t*.3))))}
  const m=Math.max(2,Math.round(path.length*L));const P=path.slice(0,m);const R=P.map((_,k)=>{const t=k/(P.length-1);return Math.max(.002*h,r0*.55*(t<.5?1+.25*Math.sin(t*Math.PI):1.25*Math.pow((1-t)/.5,1.1)*.8+0.0))});locks.push({P,R})}
 let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const l of locks)for(const p of l.P)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],p[k]-r0);hi[k]=Math.max(hi[k],p[k]+r0)}
 return p=>{const bo=A_boxOut(p,lo,hi);if(bo>.04*h)return bo;let d=1e9;for(const l of locks){let e=1e9;for(let k=0;k<l.P.length-1;k++)e=Math.min(e,C.rcone(p,l.P[k],l.P[k+1],l.R[k],l.R[k+1]));d=C.smin(d,e,.012*h)}return d}}
HR.build=function(styleKey,hf,opt={}){const S=HR.STYLES[styleKey];if(!S||S.none)return null;const h=hf.h,cr=hf.cr,crR=hf.crR;const rn=C.rng('hair'+(opt.seed||1)+styleKey);
 const vol=opt.volume!=null?opt.volume:1;const V=S.v.map(x=>x*vol*h);
 const oc=[0,cr[1]+V[0]*.35,cr[2]-(V[2]-V[1])*.3],oR=[crR[0]+V[1],crR[1]+V[0]*.65,crR[2]+(V[1]+V[2])*.5];
 const partX=(S.part||0)*.22*h,whorl=[partX*.4,0,-.12*h];const top=oc[1]+oR[1];
 const N=S.N,seed=(opt.seed||1)*13.7+styleKey.length;
 // hem: piecewise smooth by a=|azimuth|/pi
 const F=S.F*h-(opt.bangK?(opt.bangK-1)*.15*h:0),Sd=S.S*h,Bk=S.B*h;
 const hemPts=S.ears?[[0,F],[.24,F],[.3,.4*h],[.34,.38*h],[.39,.56*h],[.6,.56*h],[.78,Math.max(Bk,.3*h)],[1,Bk]]:[[0,F],[.24,F],[.34,Sd],[.6,Sd],[1,Bk]];
 const hem=a=>{for(let i=1;i<hemPts.length;i++)if(a<=hemPts[i][0]){const[a0,y0]=hemPts[i-1],[a1,y1]=hemPts[i];return y0+(y1-y0)*C.sstep(0,1,(a-a0)/(a1-a0||1))}return hemPts[hemPts.length-1][1]};
 const T=.09*h;// shell thickness
 const extra=[],sdfExtra=[];
 const field=p=>{let x=p[0],y=p[1],z=p[2];
  // waves and curls displace the drape sideways
  if(S.wave&&y<oc[1]){const k=C.sstep(oc[1],oc[1]-.3*h,y);const w=1+.06*k*Math.sin(y/h*9);x*=1/w;z=oc[2]+(z-oc[2])/w}
  let qy=y-oc[1];let cz=oc[2],rx=oR[0],rz=oR[2];
  if(qy<0){// drape: equator section extended downward, slightly flared; long hair settles behind the shoulders
   const dn=-qy/h;rx*=1+.05*dn;rz*=1+.03*dn;if(S.long&&y<.1*h){const k=(.1*h-y)/h;cz-=k*.25*h;rx*=1+k*.15;rz*=1-Math.min(.45,k*.3)}qy=0}
  const ex=x/rx,ey=qy/oR[1],ez=(z-cz)/rz;const k0=Math.hypot(ex,ey,ez),k1=Math.hypot(ex/rx,ey/oR[1],ez/rz);let d=k0*(k0-1)/k1;
  if(!S.ears&&!S.slick)for(const s of[1,-1])d=C.smin(d,C.ell([x,y,z],[s*.43*h,hf.ey-.04*h,-.04*h],[.09*h,.17*h,.16*h]),.05*h);
  const dBase=d;
  // azimuth around the whorl, warped so the front has more (narrower) locks; sweep twists locks toward the part side
  const dxw=x-whorl[0],dzw=z-whorl[2];let ph=Math.atan2(dxw,dzw);const a=Math.abs(Math.atan2(x,z-oc[2]))/Math.PI;
  const twist=(S.sweep||0)*C.clamp((top-y)/(.5*h),0,1)*(S.back?-1:1);const w=ph+.45*Math.sin(ph)+twist;
  const u0=w*N/(Math.PI*2)+seed;const u=u0+.22*Math.sin(u0*1.7+seed)+.12*Math.sin(u0*3.3);const li=Math.floor(u),fr=u-li;const tri=Math.abs(fr-.5)*2;
  const rad=Math.hypot(dxw,dzw)/h;const fade=C.sstep(.04,.3,rad)*(y>top-.02*h?.0:1)+0;
  // grooves between locks, finer strand grooves inside
  const g=S.groove||0;const gTop=C.sstep(top,top-.35*h,y)*.6+.4;d+=g*fade*gTop*(.015*h*Math.pow(tri,3)+.0025*h*Math.abs(Math.sin(u*Math.PI*3))*(1-tri));
  if(S.curl){d-=S.curl*.012*h*Math.sin(x/h*38+y/h*7)*Math.sin(y/h*34)*Math.sin(z/h*36+x/h*5)}
  if(partX||S.center){const pd=Math.abs(x-partX);if(z>-.15*h&&y>.75*h)d+=.012*h*Math.exp(-pd*pd/(.0004*h*h))}
  // hem with pointed lock tips
  const ss=C.sstep(.3,.7,fr),hv=k=>hash(k+seed)*(1-ss)+hash(k+1+seed)*ss,hw=k=>hash(k*3.1+seed)*(1-ss)+hash((k+1)*3.1+seed)*ss;const yh=hem(a)+(S.tip*h)*(.55+.9*hw(li))*Math.pow(tri,.85)+(S.jit*h)*(hv(li)-.5)*2;const above=y-yh;
  const tipK=C.sstep(.18*h,0,above);d+=tipK*.03*h*(S.tip>.05?1:.5);
  if(S.curlIn)d+=S.curlIn*.04*h*C.sstep(.15*h,0,above)*(1-ey*0);if(S.flip)d-=S.flip*.035*h*C.sstep(.12*h,0,above);
  // inner wall: solid against the head, a hollow curtain only below the chin
  {const inn=-(dBase+T);if(inn>-.02*h&&d<.02*h){d=C.smax(d,Math.min(inn,hf(p)+.045*h),.01*h)}}
  d=C.smax(d,-above,.012*h);
  // keep the face clear: nothing hangs in front of the face below the bangs
  // shell: hollow below the cranium so the neck and shoulders stay clear
  if(S.bald)d=C.smax(d,-C.ell([x,y,z],[0,1.02*h,.1*h],[.4*h,.36*h*S.bald*1.3,.5*h]),.03*h);
  for(const e of sdfExtra)d=C.smin(d,e(p),.025*h);
  return d*.8};
 // ponytail / twin tails: bundles from a tie, falling with gravity
 const tail=(c,len,dirX)=>{const pts=[];let p=c,dv=nrm([dirX*.55,.05,dirX?-.3:-.9]);const n=14,sl=len*h/n;
  for(let k=0;k<=n;k++){pts.push(p);dv=nrm(add(mul(dv,.7),mul([0,-1,0],.3+k/n*.15)));p=add(p,mul(dv,sl));const r=Math.hypot(p[0]-cr[0],(p[1]-cr[1])*.9,p[2]-cr[2]);if(r<.52*h&&p[1]>0){p=add(cr,mul(sub(p,cr),.55*h/r))}}
  sdfExtra.push(bundle(h,pts,(dirX?.085:.1)*h,7,'t'+dirX+seed,{spread:1.2}));extra.push({type:'tie',c,r:.045*h})};
 if(S.tail)tail([0,S.tail.y*h,S.tail.z*h],S.tail.len,0);
 if(S.twin)for(const k of[1,-1])tail([k*S.twin.x*h,S.twin.y*h,-.22*h],S.twin.len,k);
 if(S.braid){const side=S.braid.side;const top0=side?[.24*h*side,.42*h,-.3*h]:[0,.4*h,-.5*h];const L=S.braid.len*h;const seg=.06*h;
  sdfExtra.push(p=>{if(p[1]>top0[1]+.1*h||p[1]<top0[1]-L-.1*h)return .05*h;let d=1e9;const n=Math.floor(L/seg);for(let i=0;i<n;i++){const t=i/n;const c=add(top0,[side?side*.1*h*t:0,-i*seg,side?(.42*h*t):-.08*h*t]);const ox=(i%2?1:-1)*.02*h*(1-t*.5);
    d=C.smin(d,C.ell(p,add(c,[ox,0,0]),[.048*h*(1-t*.45),.045*h,.038*h*(1-t*.4)]),.006*h)}return d});
  if(S.braid.ribbon)extra.push({type:'ribbon',c:add(top0,[0,-L*.97,-.08*h*(side?0:1)]),r:.05*h,color:'#b8323a'});else extra.push({type:'tie',c:add(top0,[side*.1*h,-L*.95,.4*h]),r:.035*h})}
 if(S.bun){const b=S.bun;const c=[0,b.y*h,b.z*h];sdfExtra.push(p=>{let d=C.ell(p,c,[b.r*h*(b.low?1.25:1),b.r*h*(b.top?1.25:.9),b.r*h*(b.low?.8:1)]);
  const q=sub(p,c);const a=Math.atan2(q[1],q[0]);d+=Math.sin(a*6+q[2]/h*30)*.005*h;return d});
  if(S.binyeo)extra.push({type:'binyeo',c,r:b.r*h});if(b.top)extra.push({type:'topknot',c,r:b.r*h})}
 if(S.tuft)sdfExtra.push(p=>C.rcone(p,[0,1.0*h,.05*h],[.02*h,1.1*h,.12*h],.03*h,.006*h));
 const low=Math.min(Sd,Bk,F)-.3*h-(S.tail?S.tail.len*h:0)-(S.twin?S.twin.len*h:0)-(S.braid?S.braid.len*h:0);
 const bb=[[-.85*h,Math.max(-2.4*h,low),-.95*h],[.85*h,1.3*h,.75*h]];
 const cm=opt.noMesh?{idx:[]}:C.mesh(field,bb,opt.res||.0026,{lip:1.5});if(!opt.noMesh)cm.ao=C.ao(field,cm,[.008*h,.02*h]);
 return{cap:cm,locks:null,extra,style:S,field}};
// beard and moustache: shells of the head field around the jaw
HR.beard=function(kind,hf,opt={}){if(!kind||kind==='none'||kind==='stubble')return null;const h=hf.h;const my=hf.mY;
 const f=p=>{let d=hf(p)-(kind==='full'?.03:kind==='longWhite'?.035:.012)*h;let m=1e9;
  if(kind==='mustache'||kind==='full'||kind==='goatee'||kind==='longWhite')m=Math.min(m,C.ell(p,[0,my+.035*h,.33*h],[.1*h,.025*h,.1*h]));
  if(kind==='goatee')m=Math.min(m,C.ell(p,[0,my-.1*h,.25*h],[.06*h,.08*h,.14*h]));
  if(kind==='full')m=Math.min(m,C.smax(C.ell(p,[0,.12*h,.05*h],[.36*h,.2*h,.36*h]),my-.012*h-p[1]-(Math.abs(p[0])<.07*h?0:-.2*h),.01*h));
  if(kind==='longWhite'){m=Math.min(m,C.ell(p,[0,-.05*h,.22*h],[.1*h,.2*h,.08*h]));}
  return C.smax(d,m,.008*h)};
 const m=C.mesh(f,[[-.45*h,-.35*h,-.2*h],[.45*h,.45*h,.5*h]],.0025);m.ao=C.ao(f,m,[.005*h,.012*h]);return m};
G.HAIR=HR})(typeof window!=='undefined'?window:globalThis);
