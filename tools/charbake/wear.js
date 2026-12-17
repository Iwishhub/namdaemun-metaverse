// WEAR: modular clothing as shells of the body field (so every garment fits every body), skirts and coats as flared
// volumes, shoes, hats in head space, and small accessories. Each garment is its own mesh and material.
(function(G){const C=G.C,A=G.ANAT;const W={};const {add,sub,mul,dot,len,nrm}=C;
W.MAT={cotton:{spec:0,rough:.9,rim:.12,pat:0},denim:{spec:0,rough:.9,rim:.1,pat:5,patS:60},wool:{spec:0,rough:1,rim:.2,pat:5,patS:40},silk:{spec:.25,rough:.45,rim:.25},
 leather:{spec:.8,rough:.35,rim:.2},linen:{spec:0,rough:.95,rim:.1,pat:5,patS:30},synthetic:{spec:.35,rough:.5,rim:.18},knit:{spec:0,rough:1,rim:.22,pat:5,patS:90},
 rubber:{spec:.5,rough:.4,rim:.15},metal:{spec:1,rough:.2,rim:.3},ramie:{spec:.1,rough:.8,rim:.15,pat:5,patS:50},sport:{spec:.45,rough:.45,rim:.2}};
// --- helpers ---
const limbT=(p,a,b)=>{const ab=sub(b,a);return dot(sub(p,a),ab)/dot(ab,ab)};
const band=(v,lo,hi)=>Math.max(lo-v,v-hi);
// a shell over chosen body parts; clips: {ua:[t0,t1], fa:[..], th:[..], shn:[..], torso:[y0,y1], ft:1}
W.shell=function(Q,J,P,sel,th,o={}){const s=Q.s;const T=Q.neckBase-Q.crotch;const loose=o.loose||0;
 return p=>{let d=1e9;
  if(sel.torso){let t=P.torso(p)-th-loose*Math.max(0,Q.crotch+T*.55-p[1])*.0;t=C.smin(t,P.seat(p)-th,.06*s);t=C.smin(t,P.chestF(p)-th,.045*s);
   if(o.neck)t=C.smin(t,P.neck(p)-th,.04*s);
   t=C.smax(t,band(p[1],sel.torso[0],sel.torso[1]),.004);d=t}
  const lg={L:1e9,R:1e9};
  for(const L of['L','R']){
   if(sel.ua){let u=C.smin(P['ua'+L](p)-th,P['dl'+L](p)-th,.03*s);const tt=limbT(p,J['sh'+L],J['el'+L]);u=C.smax(u,band(tt,-1,sel.ua[1])*len(sub(J['el'+L],J['sh'+L])),.003);d=C.smin(d,u,.03*s)}
   if(sel.fa){const tt=limbT(p,J['el'+L],J['wr'+L]);let fk=1;if(o.flareFa>1){const e=J['el'+L],w=J['wr'+L],c=Math.max(0,Math.min(1,tt)),q=[e[0]+(w[0]-e[0])*c,e[1]+(w[1]-e[1])*c,e[2]+(w[2]-e[2])*c],dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2],dl=Math.hypot(dx,dy,dz)||1,sx=L==='L'?1:-1;
    // v10.22 wide sleeves hang down and outward from the forearm (gravity); the side facing the body stays close so it never merges into the robe
    fk=Math.max(.12,Math.min(1.25,.55+(dx*sx*.45-dy*.9)/dl*.75))}
   let u=P['fa'+L](p)-th-(o.flareFa||0)*fk*Math.max(0,tt)*.03*s;u=C.smax(u,band(tt,-.2,sel.fa[1])*len(sub(J['wr'+L],J['el'+L])),.003);d=C.smin(d,u,.02*s)}
   if(sel.th){const tt=limbT(p,J['hp'+L],J['kn'+L]);let u=P['th'+L](p)-th-(o.wide||0)*.02*s*C.clamp(tt,0,1);u=C.smax(u,band(tt,-1,sel.th[1])*len(sub(J['kn'+L],J['hp'+L])),.003);lg[L]=C.smin(lg[L],u,.045*s)}
   if(sel.shn){const tt=limbT(p,J['kn'+L],J['an'+L]);let u=P['shn'+L](p)-th-(o.flare||0)*Math.pow(C.clamp(tt,0,1),1.5)*.05*s-(o.wide||0)*.03*s;
    if(o.straight)u=Math.min(u,C.rcone(p,J['kn'+L],J['an'+L],Math.min(.058*s*(1+Q.fat*.3)+th,Math.abs(J['kn'+L][0])*.9),Math.min(.05*s*(1+Q.fat*.2)+th+(o.flare||0)*.05*s,Math.abs(J['an'+L][0])*.9)));
    u=C.smax(u,band(tt,-.1,sel.shn[1])*len(sub(J['an'+L],J['kn'+L])),.003);lg[L]=C.smin(lg[L],u,.03*s)}
   if(sel.ft){let u=P['ft'+L](p)-th;lg[L]=C.smin(lg[L],u,.02*s)}}
  // v10.2: each trouser leg joins the hips on its own and never melts into the other leg, so the legs part when walking
  if(lg.L<1e8||lg.R<1e8)d=Math.min(C.smin(d,lg.L,.045*s),C.smin(d,lg.R,.045*s));
  // and a thin slot between the legs below the crotch, so the low-poly mesh never welds the inner legs together
  if(lg.L<1e8&&lg.R<1e8){const cy=Q.crotch-.025*s;if(p[1]<cy)d=Math.max(d,(.013*s-Math.abs(p[0]))*Math.min(1,(cy-p[1])/(.03*s)))}
  return d}};
// flared skirt / coat tail: from yTop to yBot, radius grows from the body to a hem flare; pleats optional
W.flare=function(Q,J,P,yTop,yBot,o={}){const s=Q.s;const T=Q.neckBase-Q.crotch;const TK=A.torsoKeys(Q).map(([t,rx,rz,z])=>[t,rx*T,rz*T,z*T]);
 const fl=o.flare||.3,pleat=o.pleat||0,np=o.np||24,th=o.th||.01*s;
 const hipT=C.clamp((Q.crotch+T*.12-Q.crotch)/T,0,1),hip=A.prof(TK,hipT);
 return p=>{const y=p[1];const u=C.clamp((yTop-y)/(yTop-yBot),0,1);
  const tt=C.clamp((Math.max(y,Q.crotch+T*.12)-Q.crotch)/T,-.07,1);const pr=y>Q.crotch+T*.12?A.prof(TK,tt):hip;
  const legW=Math.abs(J.hpL[0])+.08*s*(1+Q.fat*.3);
  let rx=Math.max(pr[0],y<Q.crotch+T*.12?legW*(1-.1*u):0)*1.02+th+(o.base||0)+u*u*fl*.25*s+u*fl*.05*s,rz=Math.max(pr[1],y<Q.crotch+T*.12?.11*s*(1+Q.fat*.4):0)*1.03+th+u*u*fl*.2*s+u*fl*.04*s;
  if(o.bell)rx+=Math.sin(u*Math.PI*.5)*o.bell*.1*s,rz+=Math.sin(u*Math.PI*.5)*o.bell*.08*s;
  const a=Math.atan2(p[0],p[2]-pr[2]);let d=A.e2(p[0],p[2]-(y>Q.crotch+T*.12?pr[2]:0)+(o.back||0)*u*.02*s,rx,rz);
  if(pleat)d-=pleat*.006*s*u*Math.abs(Math.cos(a*np*.5));
  if(o.wrapV){}
  return C.smax(d,band(y,yBot,yTop),.004*s)}};
// --- garment catalogue ---
// each entry: build(Q,J,P,opt) -> list of pieces {f, bb, color, mat, pat, color2, name}
const torsoY=(Q,a,b)=>{const T=Q.neckBase-Q.crotch;return[Q.crotch+T*a,Q.crotch+T*b]};
const neckHole=(Q,J,f,o={})=>{const s=Q.s;const r=[(o.w||.075)*s,(o.h||.055)*s,(o.d||.075)*s];const c=[0,Q.neckBase+(o.dy||.01)*s,J.neck[2]+(o.dz||.01)*s];
 return p=>{let d=f(p);d=C.smax(d,-C.ell(p,c,r),.01*s);if(o.v){const vz=p[2]-.02*s;const v=Math.max(Math.abs(p[0])*1.6-(p[1]-(Q.neckBase-o.v*s)),-vz);d=C.smax(d,-v,.005*s)}return d}};
const frontOpen=(Q,f,gap,yLow)=>p=>{const d=f(p);if(p[2]<0)return d;return C.smax(d,-(Math.abs(p[0])-gap),.004)};
const buttons=(Q,J,ys,z,col,r=.008)=>{const s=Q.s;return{f:p=>{let d=1e9;for(const y of ys)d=Math.min(d,C.ell(p,[0,y,z(y)],[r*s,r*s,r*.45*s]));return d},color:col,mat:'metal',name:'buttons',res:.002}};
// front surface z of the torso at a height (for placing buttons, ribbons)
const frontZ=(Q,P,y,x=0)=>{let z=.3;for(let i=0;i<40;i++){const d=P.torso([x,y,z]);z-=Math.max(d,.001);if(d<.0008)break}return z};
W.CAT={
 // tops
 tshirt:{label:'반소매 티셔츠',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.17,1.02);return[{f:neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,.42]},.008*Q.s,{neck:1}),{w:.072,dy:.005}),mat:'cotton'}]}},
 longtee:{label:'긴소매 티셔츠',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.17,1.02);return[{f:neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.93]},.008*Q.s,{neck:1}),{w:.07}),mat:'cotton'}]}},
 shirt:{label:'셔츠',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.17,1.03),s=Q.s;const f=neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,o.rolled?.5:.95]},.009*s,{neck:1}),{w:.065,v:.06});
  const col=[p=>{let d=1e9;for(const k of[1,-1]){d=Math.min(d,C.box(p,[k*.035*s,Q.neckBase+.012*s,J.neck[2]+.045*s],[.03*s,.022*s,.006*s],.004*s))}return d}];
  const ys=[];const T=Q.neckBase-Q.crotch;for(let i=0;i<5;i++)ys.push(Q.neckBase-.07*s-i*T*.15);
  return[{f:p=>C.smin(f(p),col[0](p),.006*s),mat:'cotton'},buttons(Q,J,ys,y=>frontZ(Q,P,y)+.01*s,o.btn||'#f4f1ea',.006)]}},
 blouse:{label:'블라우스',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.2,1.03),s=Q.s;const f=neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.9]},.009*s,{neck:1,flareFa:.6}),{w:.068});
  const T=Q.neckBase-Q.crotch;const ry=Q.neckBase-.035*s,rz=frontZ(Q,P,ry)+.015*s;
  return[{f,mat:'silk'},{f:p=>Math.min(C.ell(p,[-.022*s,ry,rz],[.025*s,.014*s,.01*s]),C.ell(p,[.022*s,ry,rz],[.025*s,.014*s,.01*s]),C.rcone(p,[-.01*s,ry,rz],[-.03*s,ry-.07*s,rz+.005*s],.006*s,.01*s),C.rcone(p,[.01*s,ry,rz],[.025*s,ry-.06*s,rz+.005*s],.006*s,.01*s)),color:o.ribbon||'#c8434f',mat:'silk',name:'ribbon',res:.0025}]}},
 sweater:{label:'니트 스웨터',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.15,1.04);return[{f:neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.9]},.016*Q.s,{neck:1}),{w:.07}),mat:'knit'}]}},
 hoodie:{label:'후드티',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,.14,1.04),s=Q.s;const f=neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.92]},.018*s,{neck:1}),{w:.075});
  const hood=p=>{const c=[0,Q.neckBase+.03*s,J.neck[2]-.07*s];return C.smax(Math.abs(C.ell(p,c,[.11*s,.07*s,.08*s]))-.012*s,-(p[2]-c[2]-.02*s),.01*s)};
  const T=Q.neckBase-Q.crotch;const py=Q.crotch+T*.28;const pocket=p=>C.box(p,[0,py,frontZ(Q,P,py)+.016*s],[.075*s*(1+Q.fat*.3),.045*s,.006*s],.006*s);
  return[{f:p=>C.smin(C.smin(f(p),hood(p),.02*s),pocket(p),.004*s),mat:'cotton'}]}},
 jacket:{label:'재킷',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T0=Q.neckBase-Q.crotch;const t=torsoY(Q,.3,1.03);const sh0=W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.9]},.022*s,{neck:1});const tail=W.flare(Q,J,P,Q.crotch+T0*.36,Q.crotch-.02*s,{flare:.08,th:.02*s});const base=p=>C.smin(sh0(p),tail(p),.02*s);
  const f=neckHole(Q,J,p=>{const d=base(p);const T=Q.neckBase-Q.crotch;const yv=Q.crotch+T*.55;if(p[2]<0||p[1]<yv-.3)return d;const gap=C.clamp((p[1]-yv)/(Q.neckBase-yv),0,1)*.065*s+.002*s;return C.smax(d,-(Math.abs(p[0])-gap),.004)},{w:.07});
  const T=Q.neckBase-Q.crotch;const lap=p=>{let d=1e9;for(const k of[1,-1]){const a=[k*.03*s,Q.neckBase-.005*s,frontZ(Q,P,Q.neckBase-.04*s)+.02*s],b=[k*.012*s,Q.crotch+T*.56,frontZ(Q,P,Q.crotch+T*.56)+.024*s];d=Math.min(d,C.rcone(p,a,b,.016*s,.004*s))}return d};
  const ys=[Q.crotch+T*.45,Q.crotch+T*.32];return[{f:p=>C.smin(f(p),lap(p),.008*s),mat:o.mat||'wool'},buttons(Q,J,ys,y=>frontZ(Q,P,y)+.026*s,o.btn||'#2a2420',.009)]}},
 gakuran:{label:'검정 교복 (1970s 남학생)',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T0=Q.neckBase-Q.crotch;const t=torsoY(Q,.3,1.05);const sh0=W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.92]},.02*s,{neck:1});const tail=W.flare(Q,J,P,Q.crotch+T0*.36,Q.crotch+.02*s,{flare:.05,th:.02*s});const f=neckHole(Q,J,p=>C.smin(sh0(p),tail(p),.02*s),{w:.06,dy:.035});
  const col=p=>C.smax(Math.abs(C.ell(p,[0,Q.neckBase+.02*s,J.neck[2]],[.062*s,.03*s,.062*s]))-.008*s,band(p[1],Q.neckBase,Q.neckBase+.045*s),.004*s);
  const T=Q.neckBase-Q.crotch;const ys=[];for(let i=0;i<5;i++)ys.push(Q.neckBase-.03*s-i*T*.18);return[{f:p=>C.smin(f(p),col(p),.006*s),mat:'wool'},buttons(Q,J,ys,y=>frontZ(Q,P,y)+.024*s,'#d4b14a',.008)]}},
 vest:{label:'조끼',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const t=torsoY(Q,.2,.93);const f=neckHole(Q,J,W.shell(Q,J,P,{torso:t},.016*s),{w:.07,v:.15});return[{f,mat:o.mat||'wool'}]}},
 coat:{label:'롱코트',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const top=W.shell(Q,J,P,{torso:torsoY(Q,.35,1.04),ua:[0,1.1],fa:[0,.95]},.026*s,{neck:1});
  const skirt=W.flare(Q,J,P,Q.crotch+T*.4,(J.knL[1])-(o.long?.25:.05),{flare:.35,th:.012*s});
  const f=neckHole(Q,J,p=>{let d=C.smin(top(p),skirt(p),.02*s);if(p[2]>0&&p[1]<Q.crotch+T*.5)d=C.smax(d,-(Math.abs(p[0])-.004*s),.004);return d},{w:.075,v:.1});
  const ys=[Q.crotch+T*.75,Q.crotch+T*.6,Q.crotch+T*.45];return[{f,mat:o.mat||'wool'},buttons(Q,J,ys,y=>frontZ(Q,P,y,.04*s)+.03*s,o.btn||'#3a2a20',.01)]}},
 whitecoat:{label:'의사 가운',slot:'outer',b:(Q,J,P,o)=>W.CAT.coat.b(Q,J,P,Object.assign({mat:'cotton',btn:'#e8e8e8'},o))},
 apron:{label:'앞치마',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const y0=J.knL[1]-.02*s,y1=Q.crotch+T*(o.half?.42:.85);
  return[{f:p=>{const z=frontZ(Q,P,C.clamp(p[1],Q.crotch+T*.1,Q.neckBase))+.024*s;return C.box(p,[0,(y0+y1)/2,z+.01*s],[.13*s*(1+Q.fat*.3),(y1-y0)/2,.006*s],.004*s)},mat:'cotton'}]}},
 swimsuit:{label:'수영복',slot:'top',b:(Q,J,P,o)=>{const t=torsoY(Q,-.08,Q.fem>.5?.86:.06);return[{f:neckHole(Q,J,W.shell(Q,J,P,{torso:t},.004*Q.s),{w:.09,dy:-.03}),mat:'sport'}]}},
 jeogoriF:{label:'저고리 (여)',slot:'top',b:(Q,J,P,o)=>hanbokTop(Q,J,P,o,.84,true)},
 jeogoriM:{label:'저고리 (남)',slot:'top',b:(Q,J,P,o)=>hanbokTop(Q,J,P,o,.3,false)},
 durumagi:{label:'두루마기',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const top=W.shell(Q,J,P,{torso:torsoY(Q,.3,1.03),ua:[0,1.1],fa:[0,.98]},.03*s,{neck:1,flareFa:1.5});
  const skirt=W.flare(Q,J,P,Q.crotch+T*.35,J.anL[1]+.12*s,{flare:.5,th:.012*s});return[{f:neckHole(Q,J,p=>C.smin(top(p),skirt(p),.02*s),{w:.07,v:.12}),mat:'ramie'}]}},
 // bottoms
 pants:{label:'바지',slot:'bottom',b:(Q,J,P,o)=>[{f:W.shell(Q,J,P,{torso:torsoY(Q,-.1,.4),th:[0,1],shn:[0,.98]},.012*Q.s,{straight:1}),mat:o.mat||'cotton'}]},
 jeans:{label:'청바지',slot:'bottom',b:(Q,J,P,o)=>[{f:W.shell(Q,J,P,{torso:torsoY(Q,-.1,.38),th:[0,1],shn:[0,.98]},.009*Q.s,{}),mat:'denim'}]},
 bellbottom:{label:'나팔바지 (1970s)',slot:'bottom',b:(Q,J,P,o)=>[{f:W.shell(Q,J,P,{torso:torsoY(Q,-.1,.38),th:[0,1],shn:[0,1.02]},.009*Q.s,{flare:1.6}),mat:o.mat||'denim'}]},
 shorts:{label:'반바지',slot:'bottom',b:(Q,J,P,o)=>[{f:W.shell(Q,J,P,{torso:torsoY(Q,-.1,.38),th:[0,.45]},.012*Q.s,{wide:1}),mat:'cotton'}]},
 baji:{label:'한복 바지 (대님)',slot:'bottom',b:(Q,J,P,o)=>{const s=Q.s;return[{f:W.shell(Q,J,P,{torso:torsoY(Q,-.1,.42),th:[0,1],shn:[0,.9]},.02*s,{wide:2.2,flare:.4}),mat:'ramie'},
  {f:p=>{let d=1e9;for(const L of['L','R']){const a=J['an'+L];d=Math.min(d,C.rcone(p,[a[0],a[1]+.05*s,a[2]],[a[0],a[1]+.075*s,a[2]],.04*s*(1+Q.fat*.2),.04*s*(1+Q.fat*.2)))}return d},color:o.daenim||'#4a5a8a',mat:'silk',name:'daenim',res:.0025}]}},
 skirt:{label:'A라인 스커트',slot:'bottom',b:(Q,J,P,o)=>{const T=Q.neckBase-Q.crotch;return[{f:W.flare(Q,J,P,Q.crotch+T*.38,J.knL[1]+(o.len||0)*Q.s,{flare:o.flare||.35,pleat:o.pleat||0,np:o.np||22,th:.012*Q.s}),mat:o.mat||'cotton'}]}},
 pleated:{label:'주름 치마',slot:'bottom',b:(Q,J,P,o)=>W.CAT.skirt.b(Q,J,P,Object.assign({pleat:1.6,flare:.4,np:26,len:.04},o))},
 longskirt:{label:'롱스커트',slot:'bottom',b:(Q,J,P,o)=>W.CAT.skirt.b(Q,J,P,Object.assign({len:-(J.knL[1]-J.anL[1])*.8/Q.s,flare:.45},o))},
 chima:{label:'치마 (한복)',slot:'bottom',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const top=Q.crotch+T*.83;
  return[{f:W.flare(Q,J,P,top,.03*s,{flare:.55,bell:1.2,pleat:.8,np:30,th:.012*s,base:.01*s}),mat:'silk'}]}},
 // one-piece
 dress:{label:'원피스',slot:'top',full:1,b:(Q,J,P,o)=>{const T=Q.neckBase-Q.crotch,s=Q.s;const top=W.shell(Q,J,P,{torso:torsoY(Q,.32,1.02),ua:[0,o.sleeve!=null?o.sleeve:.4]},.008*s,{neck:1});
  const sk=W.flare(Q,J,P,Q.crotch+T*.42,J.knL[1]-(o.len||.05)*s,{flare:o.flare||.4,th:.01*s});return[{f:neckHole(Q,J,p=>C.smin(top(p),sk(p),.015*s),{w:.08}),mat:o.mat||'cotton'}]}},
 // shoes
 sneakers:{label:'운동화',slot:'shoes',b:(Q,J,P,o)=>shoe(Q,J,P,o,0,'#f2f2ee')},
 boots:{label:'부츠',slot:'shoes',b:(Q,J,P,o)=>shoe(Q,J,P,o,.45,'#2a1f1a')},
 loafers:{label:'구두',slot:'shoes',b:(Q,J,P,o)=>shoe(Q,J,P,o,-.02,'#1e1a18',true)},
 gomusin:{label:'고무신',slot:'shoes',b:(Q,J,P,o)=>shoe(Q,J,P,o,-.05,o.color||'#f0eee8',true,true)},
 socks:{label:'양말',slot:'socks',b:(Q,J,P,o)=>[{f:W.shell(Q,J,P,{shn:[.62,1],ft:1},.004*Q.s,{}),mat:'cotton'}]},
 jipsin:{label:'짚신 (조선)',slot:'shoes',b:(Q,J,P,o)=>shoe(Q,J,P,o,-.06,'#c9ad72',true,true).map(x=>Object.assign(x,{mat:'linen'}))},
 cardigan:{label:'가디건',slot:'outer',b:(Q,J,P,o)=>W.CAT.jacket.b(Q,J,P,Object.assign({mat:'knit',btn:'#e8e0d0'},o)).map((x,i)=>i===0?x:x)},
 hivis:{label:'안전 조끼 (형광)',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const base=W.CAT.vest.b(Q,J,P,{mat:'synthetic'})[0].f;
  const strip=p=>{let d=1e9;for(const f of[.3,.5])d=Math.min(d,Math.abs(p[1]-(Q.crotch+T*f))-.012*s);return C.smax(base(p)-.003*s,d,.002*s)};
  return[{f:base,mat:'synthetic'},{f:strip,mat:'sport',color:'#d8dcd8',name:'strip'}]}},
 chefcoat:{label:'조리복',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const T=Q.neckBase-Q.crotch;const r=W.CAT.gakuran.b(Q,J,P,o);const ys=[];for(let i=0;i<4;i++)ys.push(Q.neckBase-.04*s-i*T*.18);
  return[{f:r[0].f,mat:'cotton'},buttons(Q,J,ys.map(y=>y),y=>frontZ(Q,P,y)+.024*s,'#ddd8cc',.008)]}},
 jumper:{label:'점퍼 (패딩)',slot:'outer',b:(Q,J,P,o)=>{const s=Q.s;const t=torsoY(Q,.12,1.05);const f=neckHole(Q,J,W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.95]},.036*s,{neck:1}),{w:.07,dy:.02});
  const T=Q.neckBase-Q.crotch;const q=p=>{const d=f(p);const ph=(p[1]-Q.crotch)/(T*.16);return d+.006*s*Math.pow(Math.abs(Math.sin(ph*Math.PI)),.5)-.003*s};return[{f:q,mat:'synthetic'}]}},
 onesie:{label:'우주복 (유아)',slot:'top',full:1,b:(Q,J,P,o)=>[{f:neckHole(Q,J,W.shell(Q,J,P,{torso:torsoY(Q,-.12,1.03),ua:[0,1.1],fa:[0,.95],th:[0,1],shn:[0,1]},.018*Q.s,{neck:1}),{w:.08}),mat:'knit'}]},
 techsuit:{label:'테크 슈트 (미래)',slot:'top',full:1,b:(Q,J,P,o)=>{const s=Q.s;const f=neckHole(Q,J,W.shell(Q,J,P,{torso:torsoY(Q,-.1,1.03),ua:[0,1.1],fa:[0,.95],th:[0,1],shn:[0,.95]},.007*s,{neck:1}),{w:.06,dy:.03});
  const T=Q.neckBase-Q.crotch;const line=p=>C.smax(f(p)-.002*s,Math.abs(p[0]-.04*s*Math.sign(p[0]||1))-.004*s+(p[2]<0?.0:0),.002*s);
  return[{f,mat:'sport'},{f:line,mat:'metal',color:o.accent||'#5fd3e6',name:'line'}]}}};
function hanbokTop(Q,J,P,o,len,fem){const s=Q.s;const T=Q.neckBase-Q.crotch;const t=[Q.crotch+T*(fem?.74:.28),Q.neckBase+.005*s];
 const base=W.shell(Q,J,P,{torso:t,ua:[0,1.1],fa:[0,.98]},.016*s,{neck:1,flareFa:2.4});
 const f=neckHole(Q,J,base,{w:.07,v:fem?.08:.12});
 // git (collar band) and dongjeong (white strip), crossing right over left
 const gy0=Q.neckBase+.01*s,gy1=Q.crotch+T*(fem?.79:.6);
 const git=p=>{let d=1e9;const a=[.035*s,gy0,frontZ(Q,P,gy0-.03*s)+.012*s],b=[-.03*s,gy1,frontZ(Q,P,gy1)+.02*s];d=C.rcone(p,a,b,.012*s,.012*s);const a2=[-.035*s,gy0,a[2]],b2=[0,gy1+.03*s,b[2]];d=Math.min(d,C.rcone(p,a2,b2,.011*s,.011*s));return d};
 const dong=p=>{const a=[.03*s,gy0+.006*s,frontZ(Q,P,gy0-.03*s)+.022*s],b=[-.01*s,gy0-.06*s,frontZ(Q,P,gy0-.06*s)+.025*s];return C.rcone(p,a,b,.006*s,.006*s)};
 const gy=Q.crotch+T*(fem?.78:.55),gz=frontZ(Q,P,gy,-.03*s)+.025*s;
 const goreum=p=>{let d=C.ell(p,[-.03*s,gy,gz],[.025*s,.018*s,.012*s]);d=Math.min(d,C.box(p,[-.025*s,gy-(fem?.13:.08)*s,gz+.004*s],[.016*s,(fem?.13:.08)*s,.004*s],.003*s),C.box(p,[-.05*s,gy-(fem?.1:.06)*s,gz+.002*s],[.013*s,(fem?.1:.06)*s,.004*s],.003*s));return d};
 return[{f:p=>C.smin(f(p),git(p),.004*s),mat:'silk'},{f:dong,color:'#fbfaf6',mat:'cotton',name:'dongjeong',res:.002},{f:goreum,color:o.goreum||(fem?'#b02a3a':'#5a4a3a'),mat:'silk',name:'goreum',res:.0025}]}
function shoe(Q,J,P,o,boot,sole,low,boat){const s=Q.s*(1+Q.kid*.1);
 const up=p=>{let d=1e9;for(const L of['L','R']){let u=P['ft'+L](p)-.012*s;if(boot>0){const tt=limbT(p,J['kn'+L],J['an'+L]);const sh=C.smax(P['shn'+L](p)-.012*s,band(tt,1-boot,1.2)*len(sub(J['an'+L],J['kn'+L])),.003);u=C.smin(u,sh,.02*s)}
   if(low)u=C.smax(u,p[1]-(J['an'+L][1]-.005*s+(boat?-.012*s:0)),.006*s);d=Math.min(d,u)}return C.smax(d,.012*s-p[1],.003)};
 const so=p=>{let d=1e9;for(const L of['L','R']){const a=J['an'+L],t=J['to'+L];const c=[(a[0]+t[0])/2,.008*s,(a[2]-.03*s+t[2]+.012*s)/2];const ln=(t[2]+.012*s-(a[2]-.035*s))/2;
   d=Math.min(d,C.box(p,c,[.04*s*(1+Q.fat*.1),.009*s,ln],.007*s));if(boat){d=C.smin(d,C.ell(p,[t[0],.02*s,t[2]+.006*s],[.02*s,.012*s,.03*s]),.01*s)}}return d};
 return[{f:up,mat:boot>0||low?'leather':'synthetic',name:'upper'},{f:so,color:sole,mat:'rubber',name:'sole',res:.003}]}
// --- headwear (head-local, metres; hf = head field) ---
W.HATS={
 cap:{label:'야구모자',f:(hf,o)=>{const h=hf.h;const c=[0,hf.cr[1]+.02*h,hf.cr[2]];const R=[hf.crR[0]+.07*h,hf.crR[1]+.06*h,hf.crR[2]+.06*h];
  const dome=C=>p=>G.C.smax(Math.abs(G.C.ell(p,c,R))-.012*h,(.66*h)-p[1],.01*h);const brim=p=>G.C.smax(G.C.ell(p,[0,.66*h,.42*h],[.3*h,.018*h,.3*h]),-(p[2]-.12*h),.01*h);return p=>Math.min(dome()(p),brim(p))}},
 gat:{label:'갓 (조선)',f:(hf,o)=>{const h=hf.h;const y0=.86*h;return p=>{const brim=G.C.smax(Math.abs(p[1]-y0-.005*h*Math.hypot(p[0],p[2])/h)-.006*h,Math.hypot(p[0],p[2]-hf.cr[2])-.9*h,.01*h);
  const crown=G.C.smax(G.C.rcone(p,[0,y0,hf.cr[2]],[0,y0+.45*h,hf.cr[2]],.26*h,.22*h),-(G.C.rcone(p,[0,y0-.1*h,hf.cr[2]],[0,y0+.4*h,hf.cr[2]],.24*h,.2*h)),.005*h);return Math.min(brim,crown)}},alpha:.85},
 fedora:{label:'중절모',f:(hf,o)=>{const h=hf.h;const y0=.8*h;return p=>{const brim=G.C.smax(Math.abs(p[1]-y0+.03*h*Math.pow(Math.hypot(p[0],p[2]-hf.cr[2])/(.55*h),2))-.008*h,Math.hypot(p[0]*.95,p[2]-hf.cr[2])-.6*h,.01*h);
  let cr=G.C.ell(p,[0,y0+.12*h,hf.cr[2]],[hf.crR[0]+.06*h,.27*h,hf.crR[2]+.04*h]);cr=G.C.smax(cr,y0-p[1],.01*h);cr=G.C.smax(cr,-G.C.ell(p,[0,y0+.4*h,hf.cr[2]],[.08*h,.06*h,.25*h]),.03*h);
  const band2=G.C.smax(Math.abs(G.C.ell(p,[0,y0+.12*h,hf.cr[2]],[hf.crR[0]+.07*h,.3*h,hf.crR[2]+.05*h]))-.004*h,Math.abs(p[1]-y0-.04*h)-.03*h,.002*h);return Math.min(brim,cr)}}},
 beanie:{label:'비니',f:(hf,o)=>{const h=hf.h;const c=[0,hf.cr[1]+.03*h,hf.cr[2]];return p=>G.C.smax(Math.abs(G.C.ell(p,c,[hf.crR[0]+.07*h,hf.crR[1]+.08*h,hf.crR[2]+.07*h]))-.02*h,.62*h-p[1],.01*h)}},
 helmet:{label:'안전모',f:(hf,o)=>{const h=hf.h;const c=[0,hf.cr[1]+.02*h,hf.cr[2]];return p=>{const d=G.C.smax(Math.abs(G.C.ell(p,c,[hf.crR[0]+.1*h,hf.crR[1]+.1*h,hf.crR[2]+.1*h]))-.02*h,.7*h-p[1],.01*h);
  const rim=G.C.smax(G.C.ell(p,[0,.72*h,c[2]+.03*h],[hf.crR[0]+.16*h,.02*h,hf.crR[2]+.2*h]),-G.C.ell(p,[0,.72*h,c[2]],[hf.crR[0]+.05*h,.05*h,hf.crR[2]+.05*h]),.01*h);const ridge=G.C.ell(p,[0,c[1]+hf.crR[1]+.1*h,c[2]],[.05*h,.04*h,.4*h]);return Math.min(G.C.smin(d,ridge,.03*h),rim)}}},
 policecap:{label:'경찰 모자',f:(hf,o)=>{const h=hf.h;const y0=.8*h;return p=>{let top=G.C.smax(G.C.ell(p,[0,y0+.2*h,hf.cr[2]+.03*h],[.5*h,.09*h,.52*h]),-(p[1]-y0-.15*h),.01*h);
  const band2=G.C.smax(G.C.rcone(p,[0,y0,hf.cr[2]],[0,y0+.18*h,hf.cr[2]],hf.crR[0]+.04*h,hf.crR[0]+.07*h),-G.C.rcone(p,[0,y0-.05*h,hf.cr[2]],[0,y0+.2*h,hf.cr[2]],hf.crR[0],hf.crR[0]+.03*h),.005*h);
  const visor=G.C.smax(G.C.ell(p,[0,y0+.01*h,.38*h],[.28*h,.015*h,.2*h]),-(p[2]-.25*h),.01*h);return Math.min(top,band2,visor)}}},
 schoolcap:{label:'학생모 (1970s)',f:(hf,o)=>W.HATS.policecap.f(hf,o)},
 swimcap:{label:'수영모',f:(hf,o)=>{const h=hf.h;const c=[0,hf.cr[1]+.01*h,hf.cr[2]];return p=>G.C.smax(Math.abs(G.C.ell(p,c,[hf.crR[0]+.045*h,hf.crR[1]+.05*h,hf.crR[2]+.045*h]))-.008*h,.64*h-p[1]-(p[2]>.1*h?0:.1*h),.02*h)}},
 strawhat:{label:'밀짚모자',f:(hf,o)=>{const h=hf.h;const y0=.8*h;return p=>{const r=Math.hypot(p[0],p[2]-hf.cr[2]);const brim=G.C.smax(Math.abs(p[1]-y0+.06*h*Math.pow(r/(.7*h),2))-.008*h,r-.75*h,.01*h);
  const cr=G.C.smax(G.C.ell(p,[0,y0+.08*h,hf.cr[2]],[hf.crR[0]+.06*h,.25*h,hf.crR[2]+.05*h]),y0-p[1],.01*h);return Math.min(brim,cr)}}},
 hachimaki:{label:'머리띠',f:(hf,o)=>{const h=hf.h;return p=>G.C.smax(Math.abs(G.C.ell(p,[0,hf.cr[1],hf.cr[2]],[hf.crR[0]+.06*h,hf.crR[1]+.06*h,hf.crR[2]+.06*h]))-.008*h,Math.abs(p[1]-.78*h-.1*h*(p[2]<0?-p[2]/h*.2:0))-.03*h,.004*h)}}};
W.bbox=function(Q,J,slot,full){const s=Q.s,T=Q.neckBase-Q.crotch;const X=.8*s,Z=.5*s;
 if(slot==='shoes'||slot==='socks')return[[-X,0,-Z],[X,J.knL[1]+.05*s,Z]];
 if(slot==='bottom')return[[-X,0,-Z],[X,Q.crotch+T*.9,Z]];
 return[[-X,full?0:0,-Z],[X,Q.neckBase+.2*s,Z]]};
G.WEAR=W})(typeof window!=='undefined'?window:globalThis);
