// The drawn cartoon faces: clear line art as SVG text, made for each person from a few numbers. Used by the game copy (nb3.js) and by faces.js (preview sheets).
// Front projection used by head.py: u = x / .26 + .5, v = (y - 1.52) / .26.  Everything below is in millimetres from the middle of the face, y up.
const NB3FACE=(()=>{
const W=768,X=x=>(x/260+.5)*W,Y=y=>(1-(y-1520)/260)*W,k=W/260,n=v=>v.toFixed(1),pt=p=>n(X(p[0]))+' '+n(Y(p[1]));
const path=a=>a.map((c,i)=>typeof c==='string'?c:pt(c)).join(' '),INK='#2b1b17';
// a tapered stroke along a quadratic curve
function brush(a,b,c,w0,w1,w2,fill,cap){const N=18,L=[],R=[];for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*a[0]+2*u*t*b[0]+t*t*c[0],y=u*u*a[1]+2*u*t*b[1]+t*t*c[1],dx=2*u*(b[0]-a[0])+2*t*(c[0]-b[0]),dy=2*u*(b[1]-a[1])+2*t*(c[1]-b[1]),l=Math.hypot(dx,dy)||1,w=(u*u*w0+2*u*t*w1+t*t*w2)/2;L.push([x-dy/l*w,y+dx/l*w]);R.unshift([x+dy/l*w,y-dx/l*w])}return`<path d="M${[...L,...R].map(pt).join('L')}Z" fill="${fill}" stroke="${fill}" stroke-width="${cap||1.2}" stroke-linejoin="round"/>`}
function eye(s,o,id){const{cx,cy,a,b}=o,T=o.tilt||0,P=(x,y)=>[s*(cx+a*x),cy+b*y+T*x],lash=o.lash,I=P(-.98,-.30),O=P(1,.10);let g='';
 if(o.shut){const d=o.shut;g+=brush(P(-.92,-.25*d),P(0,1.25*d),P(.98,-.15*d),1.2,lash*1.5,1.6,INK);return g+brush(P(.72,.12*d),P(.95,-.05*d),P(1.22,.02),1.6,1.4,.4,INK)}
 const shape=path(['M',I,'C',P(-.72,.62),P(-.25,1),P(.12,1),'C',P(.62,1),P(.90,.62),O,'C',P(.86,-.50),P(.45,-.95),P(.02,-.95),'C',P(-.42,-.95),P(-.80,-.72),I,'Z']);
 const q=P(-.04,.06),rx=o.iris*k,ry=o.iris*1.24*k,x=X(q[0]),y=Y(q[1]);
 g+=`<clipPath id="c${id}"><path d="${shape}"/></clipPath><path d="${shape}" fill="#fffdfb"/><g clip-path="url(#c${id})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${o.rim}"/><ellipse cx="${x}" cy="${y}" rx="${rx*.88}" ry="${ry*.90}" fill="url(#i)"/><ellipse cx="${x}" cy="${y-ry*.04}" rx="${rx*.42}" ry="${ry*.46}" fill="#1c0f0c"/><path d="${path(['M',P(-1.2,.55),'C',P(-.6,.98),P(.6,.98),P(1.2,.45)])} L${pt(P(1.2,2))} L${pt(P(-1.2,2))}Z" fill="#5b4660" opacity=".28"/><ellipse cx="${x-rx*.34}" cy="${y-ry*.42}" rx="${rx*.32}" ry="${ry*.27}" fill="#fff"/><circle cx="${x+rx*.38}" cy="${y+ry*.42}" r="${rx*.14}" fill="#fff" opacity=".9"/></g>`;
 // upper line: thin at the nose, full over the iris, a short wing outside
 const pts=(f,e)=>['M',P(-1.02,-.30),'C',P(-.74,.66+f*.4),P(-.26,1.02+f),P(.12,1.02+f),'C',P(.64,1.02+f),P(.96,.66+f*.8),e];
 g+=`<path d="${path([...pts(lash*.115,P(1.16,.30)),'L',P(1.02,.06),'C',P(.90,.60),P(.62,.95),P(.12,.95),'C',P(-.25,.95),P(-.70,.58),P(-1.02,-.30)])}Z" fill="${INK}"/>`;
 g+=`<path d="${path(['M',P(.96,-.06),'C',P(.84,-.54),P(.50,-.92),P(.10,-.96)])}" fill="none" stroke="${INK}" stroke-width="${o.low*k}" stroke-linecap="round" opacity=".85"/>`;
 // a heavy upper lid: skin drawn over the top of the eye
 if(o.lid){const h=1.04-o.lid*.62;g+=`<g clip-path="url(#c${id})"><path d="${path(['M',P(-1.3,h-.55),'C',P(-.6,h+.05),P(.5,h+.1),P(1.3,h-.35)])} L${pt(P(1.3,2))} L${pt(P(-1.3,2))}Z" fill="${o.lidC||'#e0b394'}"/></g>`+brush(P(-1,h-.42),P(0,h+.22),P(1.06,h-.22),1.2,lash*1.5,1.2,INK)}
 if(o.mono)return g;return g+`<path d="${path(['M',P(-.70,.86),'C',P(-.35,1.42),P(.45,1.50),P(.92,.92)])}" fill="none" stroke="#b0705c" stroke-width="${.75*k}" stroke-linecap="round" opacity=".8"/>`}
function face(o){let g='',i=0;const m=o.mouth,my=o.my;
 for(const s of[-1,1])g+=`<ellipse cx="${X(s*o.eye.cx*1.12)}" cy="${Y(o.eye.cy-31)}" rx="${15*k}" ry="${8.5*k}" fill="url(#b)" opacity="${o.blush}"/>`;
 for(const s of[-1,1]){const w=o.wink===s;g+=eye(s,{...o.eye,lidC:o.lidC,shut:o.smile?1:w?.8:o.eye.shut||0},i++);const b=o.brow,f=(w?-2:0)+(o.lift||0);g+=brush([s*b.x0,b.y0+f],[s*(b.x0+b.x1)/2,b.y1+f],[s*b.x1,b.y2+f],b.w*.75,b.w*1.35,b.w*.18,o.browC)}
 if(o.mole)g+=`<circle cx="${X(o.mole[0])}" cy="${Y(o.mole[1])}" r="${1.5*k}" fill="#5a3a30"/>`;
 if(o.freck)for(const[x,y]of[[-46,0],[-38,-4],[-52,-6],[-43,-9],[47,-1],[39,-5],[53,-5],[44,-10]])g+=`<circle cx="${X(x)}" cy="${Y(o.eye.cy-25+y)}" r="${1.1*k}" fill="#b98468" opacity=".6"/>`;
 if(o.stub)g+=`<ellipse cx="${X(0)}" cy="${Y(o.my-6)}" rx="${33*k}" ry="${23*k}" fill="url(#s)"/>`;
 if(o.age===.5){const c='#b98a72';for(const s of[-1,1])g+=brush([s*18,o.my+12],[s*24,o.my+6],[s*24,o.my],.3,1,.3,c)}else if(o.age){const c='#b98a72',l=(a,b,d,w)=>{for(const s of[-1,1])g+=brush([s*a[0],a[1]],[s*b[0],b[1]],[s*d[0],d[1]],.3,w,.3,c)};l([17,o.my+13],[23,o.my+7],[23,o.my-1],1.3);l([75,o.eye.cy+4],[80,o.eye.cy+6],[84,o.eye.cy+11],1.1);l([75,o.eye.cy-1],[80,o.eye.cy-2],[84,o.eye.cy-6],1.1);l([30,o.eye.cy-21],[44,o.eye.cy-26],[58,o.eye.cy-20],1)}
 // moustache and a short chin beard
 if(o.stache)for(const s of[-1,1])g+=brush([s*1.8,o.my+8.5],[s*8,o.my+9.6],[s*(o.mw+1),o.my+5],2.2,o.stache,.5,o.hairC);
 if(o.beard){const bw=o.beardW||17;g+=`<path d="${path(['M',[-bw,o.my-15],'Q',[0,o.my-10.5],[bw,o.my-15],'C',[bw*.9,o.my-26],[bw*.45,o.my-36],[0,o.my-44],'C',[-bw*.45,o.my-36],[-bw*.9,o.my-26],[-bw,o.my-15]])}Z" fill="${o.hairC}" opacity="${o.beardA||.92}"/>`;for(const x of[-10,-5,0,5,10])g+=brush([x*bw/17,o.my-15],[x*.9*bw/17,o.my-25],[x*.4*bw/17,o.my-38],.3,1.1,.2,o.beard)}
 {const w=o.nw||1;g+=brush([-2.6*w,o.ny],[.2,o.ny-1.9],[2.8*w,o.ny+.1],.7,1.9,.7,'#bf7c64');if(w>1.5)for(const s of[-1,1])g+=brush([s*3.1*w,o.ny+4],[s*3.7*w,o.ny+1.6],[s*2.9*w,o.ny+.2],.4,1.2,.4,'#c78a70')}
 if(m==='line'){const w=o.mw,c=o.curve===undefined?1:o.curve,f=o.lf===undefined?1:o.lf,e=my+2.7*c,q=my-3*c;g+=`<path d="${path(['M',[-w*.62,my+.2+c],'Q',[-w*.3,my+.2+3.2*f],[0,my+2*f],'Q',[w*.3,my+.2+3.2*f],[w*.62,my+.2+c],'Q',[0,my-1.2*c],[-w*.62,my+.2+c]])}Z" fill="${o.lip}" opacity=".75"/><path d="${path(['M',[-w*.58,my-.4],'Q',[0,my-8.2*f],[w*.58,my-.4],'Q',[0,my-2*c],[-w*.58,my-.4]])}Z" fill="${o.lip}"/>`+brush([-w,e],[0,q],[w,e],.9,2,.9,'#7a3530')}
 else if(m==='talk'||m==='ah'){ // speaking and chewing: a small soft opening, with teeth above and the tongue lying low inside
  const w=o.mw*(m==='ah'?.74:.80),h=m==='ah'?10.5:5,t=my+(m==='ah'?2.6:1.6),d=path(['M',[-w,t-1.2],'C',[-w*.7,t+.9],[w*.7,t+.9],[w,t-1.2],'C',[w*1.02,t-h*.75],[w*.55,t-h],[0,t-h],'C',[-w*.55,t-h],[-w*1.02,t-h*.75],[-w,t-1.2]])+'Z';
  g+=`<clipPath id="m"><path d="${d}"/></clipPath><path d="${d}" fill="#7d2b2e"/><g clip-path="url(#m)"><rect x="${X(-w)}" y="${Y(t+2)}" width="${2*w*k}" height="${(m==='ah'?4.2:3.2)*k}" fill="#fff"/><ellipse cx="${X(0)}" cy="${Y(t-h-.3)}" rx="${w*.72*k}" ry="${h*.36*k}" fill="#e2807a"/></g><path d="${d}" fill="none" stroke="${o.lipLine||'#8a3a36'}" stroke-width="${1.2*k}" stroke-linejoin="round"/>`}
 else{const w=o.mw*1.22,h=m==='wide'?13:8.5,d=path(['M',[-w,my+2.5],'Q',[0,my-.6],[w,my+2.5],'C',[w*.8,my-h*.8],[w*.35,my-h],[0,my-h],'C',[-w*.35,my-h],[-w*.8,my-h*.8],[-w,my+2.5]])+'Z';g+=`<clipPath id="m"><path d="${d}"/></clipPath><path d="${d}" fill="#7d2b2e"/><g clip-path="url(#m)"><path d="${path(['M',[-w,my+4],'L',[w,my+4],'L',[w,my-1.6],'Q',[0,my-4.6],[-w,my-1.6]])}Z" fill="#fff"/><ellipse cx="${X(0)}" cy="${Y(my-h-1)}" rx="${w*.55*k}" ry="${4.2*k}" fill="#e2807a"/></g><path d="${d}" fill="none" stroke="#6b2a28" stroke-width="${1.1*k}" stroke-linejoin="round"/>`}
 return`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}"><defs><linearGradient id="i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.i0}"/><stop offset=".55" stop-color="${o.i1}"/><stop offset="1" stop-color="${o.i2}"/></linearGradient><radialGradient id="s"><stop offset="0" stop-color="#6d6258" stop-opacity=".34"/><stop offset=".6" stop-color="#6d6258" stop-opacity=".22"/><stop offset="1" stop-color="#6d6258" stop-opacity="0"/></radialGradient><radialGradient id="b"><stop offset="0" stop-color="#f08a78" stop-opacity=".55"/><stop offset="1" stop-color="#f08a78" stop-opacity="0"/></radialGradient></defs>${g}</svg>`}
const man={eye:{cx:44,cy:1652,a:26.6,b:16.6,iris:13.4,lash:1.9,low:.75,rim:'#24130f'},brow:{x0:20,x1:69,y0:1680,y1:1690,y2:1680,w:7.6},browC:'#221a18',i0:'#2c1510',i1:'#6b3a22',i2:'#b06f3c',blush:.35,ny:1607,my:1586,mw:17,lip:'#dd9683',mouth:'line'};
const wo={eye:{cx:45.2,cy:1645,a:28.3,b:19.3,iris:15.4,lash:2.3,low:.75,rim:'#2a1510'},brow:{x0:23,x1:67,y0:1681,y1:1691,y2:1680,w:3.7},browC:'#33221e',i0:'#2f1712',i1:'#7a4326',i2:'#c98745',blush:.8,ny:1602,my:1583,mw:14,lip:'#e0776f',mouth:'line'};
// people of 1897: men (one in three with a thin moustache), old men and old women
const hm={...man,eye:{...man.eye,b:15.4},brow:{...man.brow,w:7.8},blush:.4},om={...man,age:1,eye:{...man.eye,a:25,b:13.2,iris:11.8,lash:1.6},brow:{x0:20,x1:69,y0:1678,y1:1690,y2:1674,w:6.4},browC:'#d9d6d0',hairC:'#dcd8d0',stache:4.2,beard:'#aca79d',blush:.4},ow={...wo,age:1,eye:{...wo.eye,a:26,b:15.6,iris:13.4,lash:1.9},brow:{...wo.brow,y1:1690,y2:1678,w:3.4},browC:'#a9a29a',blush:.6};
// ---- who looks like what. The player keeps the big bright eyes (HERO); people of the street are drawn plainer, each a little differently
// (a young player has rounder, brighter eyes and lighter brows; a grown-up a calmer look)
const HERO={man:{...man,eye:{...man.eye,b:man.eye.b*.93},brow:{...man.brow,w:8.2}},manY:{...man,eye:{...man.eye,b:man.eye.b*1.07,iris:man.eye.iris*1.05},brow:{...man.brow,w:6.4},blush:.5},woman:{...wo,eye:{...wo.eye,b:wo.eye.b*.93,a:wo.eye.a*1.02},lip:'#cf5f5a',blush:.55},womanY:{...wo,eye:{...wo.eye,b:wo.eye.b*1.03,iris:wo.eye.iris*1.03},blush:.95}};
// children: big round eyes set a little lower, thin brows, small nose and mouth
const kid=(o,k)=>({...o,age:0,stache:0,beard:0,stub:0,eye:{...o.eye,cy:o.eye.cy-3,a:o.eye.a*(k?1.0:1.04),b:o.eye.b*(k?1.14:1.16),iris:o.eye.iris*(k?1.08:1.10),lid:0,mono:0},brow:{...o.brow,w:o.brow.w*.62},ny:o.ny+2,nw:Math.min(o.nw||1,1),mw:o.mw*.86,blush:o.blush+.25});HERO.manK=kid(HERO.manY);HERO.womanK=kid(HERO.womanY);
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// eyes, brows, nose and mouth move together as a type, so a face reads as a person and not as noise
const EYES={round:{a:.90,b:1.0,tilt:0},long:{a:1.0,b:.72,tilt:1.2},small:{a:.80,b:.76,tilt:.3},droop:{a:.92,b:.84,tilt:-2.6},cat:{a:.95,b:.80,tilt:3},sleepy:{a:.95,b:.92,tilt:-.8,lid:.55},mono:{a:.92,b:.66,tilt:1.6,mono:1}},EK=Object.keys(EYES);
const BROWS=[[0,0,0,1],[-4,-1,1,1.15],[2,1,-4,.9],[1,-4,1,1.2],[-1,3,-2,.8],[2,0,-3,1.05]];
function gene(kind,seed,single,young,child,now,wide){const r=rng(seed*7919+kind.length*131+kind.charCodeAt(0)),B={woman:wo,hman:hm,oman:om,owoman:ow}[kind],old=kind[0]==='o',f=kind.endsWith('woman'),u=(a,b)=>a+(b-a)*r(),e=EYES[EK[seed%EK.length]],bw=BROWS[(seed*5+(seed/7|0))%BROWS.length],by=u(-2.5,2.5);
 const o={...B,W:1,eye:{...B.eye,cx:B.eye.cx+u(-2.4,2.4),cy:B.eye.cy+u(-2.5,1.5),a:B.eye.a*e.a*u(.86,.95),b:B.eye.b*e.b*u(.82,.95),iris:B.eye.iris*(f?.84:.88)*Math.min(1,.62+.38*e.b)*u(.95,1.03),lash:B.eye.lash*(f?.72:.85),tilt:e.tilt,lid:e.lid||0,mono:e.mono||(!f&&r()<.35?1:0),rim:'#2a1a15'},
  brow:{...B.brow,y0:B.brow.y0+by+bw[0],y1:B.brow.y1+by+bw[1],y2:B.brow.y2+by+bw[2],x1:B.brow.x1-u(0,7),w:B.brow.w*bw[3]*u(.85,1.1)},
  i0:'#2a1a16',i1:['#4a3024','#54382a','#3d2a22'][r()*3|0],i2:['#7a5038','#86603f','#6a4a38'][r()*3|0],blush:B.blush*u(.15,.8),ny:B.ny+u(-2.5,2),nw:f?u(.8,1.7):u(1,2.2),my:B.my+u(-2.5,2),mw:B.mw*u(.84,1.24),lf:u(.45,1.15),lip:f?['#d08a7e','#cf7f74','#c9938a'][r()*3|0]:'#cf9583',curve:[1,.8,.4,-.1,1.15][r()*5|0]};
 if(r()<.12)o.mole=[(r()<.5?-1:1)*u(18,52),o.my+u(-6,26)];if(f&&!old&&r()<.18)o.freck=1;
 if(!f&&!old){const h=r();if(h<.22){o.stache=u(2,3.4);o.hairC='#2a211e'}else if(h<.38){o.stache=2.6;o.beard='#221b18';o.hairC='#2f2622';o.beardA=.62;o.beardW=u(19,25)}else if(h<.6)o.stub=1;if(h<.45||r()<.2)o.age=.5}
 if(young){o.age=0;o.beard=0;o.eye.b*=1.07;o.brow.w*=.9;o.blush+=.12}else if(!old){o.eye.b*=.95;if(r()<.35)o.age=.5}if(single)o.stache=o.beard=o.stub=0;
 if(now&&!old&&!f){o.beard=0;if(seed%7)o.stache=0}if(child)return kid(o,1);
 
 // men of today (wide): brows, eyes, nose and mouth differ enough to tell two people apart across the street. Dice of their own, so nobody else's face changes
 if(wide&&!f&&!old&&!child){const q=rng(seed*3571+19),v=(a,b)=>a+(b-a)*q(),k=seed*3%7,t=[[1.32,-1.5,1,1.02],[.66,2.5,1.06,1.10],[1.0,-3.5,.94,.90],[.80,0,1.10,1.0],[1.45,1,.90,.94],[.72,-1,.98,.86],[1.12,3.5,1.02,1.12]][k];
  const B2=o.brow,e2=o.eye;B2.w*=t[0];for(const y of['y0','y1','y2'])B2[y]+=t[1];B2.x0+=v(-3.5,3.5);B2.x1+=v(-4,4);if(k===1||k===5)B2.y1-=2;if(k===4)B2.y0-=2;
  e2.a*=t[2];e2.b*=t[3];e2.iris*=Math.min(1.06,.5+.5*t[3]);e2.cx+=v(-2,2.6);e2.cy+=v(-3,2);B2.y0=Math.max(B2.y0,e2.cy+e2.b+5);B2.y1=Math.max(B2.y1,e2.cy+e2.b+9);B2.y2=Math.max(B2.y2,e2.cy+e2.b+4);
  o.ny+=v(-2.5,3);o.nw=[1.0,1.9,1.3,2.5,.85,1.6,2.2][(seed*5+2)%7];o.my+=v(-2.5,2);o.mw=B.mw*[.82,1.28,1.0,1.38,.90,1.15,1.05][(seed*2+1)%7];o.lip=['#cf9583','#c4806f','#d6a08c','#bd7f72'][q()*4|0];
  if(q()<.14&&!o.mole)o.mole=[(q()<.5?-1:1)*v(20,50),o.my+v(-4,26)]}
 if(old&&!f){if(r()<.35)o.beard=0;if(r()<.2)o.stache=0;else o.stache=u(3,5)}if(!old&&f&&r()<.25)o.age=.5;return o}
// one person, one mood
function mood(o,m){const e=o.eye,b=o.brow;switch(m){
 case'talk':case'ah':return{...o,mouth:m};
 case'happy':return o.W?{...o,curve:1.7,mw:o.mw*1.12,blush:o.blush+.25,lift:1.5,eye:{...e,b:e.b*.82,lid:0}}:{...o,smile:1,mouth:'open',lift:2};
 case'laugh':return{...o,smile:1,mouth:'open',lift:3,blush:o.blush+.2};
 case'beam':return{...o,mouth:'wide',lift:3};case'playful':return{...o,wink:1,mouth:'open',lift:1};
 case'sad':return{...o,curve:-1,mw:o.mw*.86,brow:{...b,y0:b.y0+5,y2:b.y2-3},eye:{...e,lid:Math.max(e.lid||0,.3)}};
 case'wow':return{...o,mouth:'talk',mw:o.mw*.72,lift:5,eye:{...e,b:e.b*1.12,lid:0,iris:e.iris*.94}};
 case'blink':return{...o,eye:{...e,shut:.35}};default:return o}}
// the four of '다시봄' (a made-up group; no real person's face): the player's bright drawing with eyes, brows and iris colours of their own
const wy=HERO.womanY,star=(e,b,o)=>({...wy,...o,eye:{...wy.eye,iris:wy.eye.iris*1.10,...e},brow:{...wy.brow,...b}});
const STAR=[star({b:wy.eye.b*1.02,tilt:-1.4},{y0:1682,y1:1691,y2:1677,w:3.4},{browC:'#8a4660',i0:'#3a1626',i1:'#a04468',i2:'#eb9ab4',lip:'#e2607c',blush:1.1,mw:14}),
 star({b:wy.eye.b*1.08,a:wy.eye.a*.97,iris:wy.eye.iris*1.13},{y0:1684,y1:1692,y2:1682,w:3.8},{browC:'#28483f',i0:'#12281f',i1:'#2e6b56',i2:'#7fc9a4',lip:'#dd6f66',blush:.9,mw:13}),
 star({b:wy.eye.b*.98,tilt:1.2},{y0:1680,y1:1692,y2:1683,w:3.9},{browC:'#8a5f22',i0:'#3a2008',i1:'#96601c',i2:'#eebb58',lip:'#e0705a',blush:.95,mw:15.5}),
 star({b:wy.eye.b*.94,a:wy.eye.a*1.05,tilt:2.4,lash:wy.eye.lash*1.08},{y0:1679,y1:1690,y2:1684,w:3.4},{browC:'#64508c',i0:'#221838',i1:'#5a4496',i2:'#b7a2ec',lip:'#d25a78',blush:.75,mw:14,mole:[30,1630]})];
return{HERO,STAR,gene,mood,svg:(o,m)=>face(mood(o,m)),W}})();
