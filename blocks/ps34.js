// ---- v10.3xx PS34: everyone near you moves like their own person (user 2026-12-30 "NPC들의 자연스럽고 자유스러운 개별 인격을 가지고 있는 듯한 움직임") ----
// Every new body (NB3R) gets a small, fixed temperament from its seed: energy, curiosity, sociability, posture and tempo.
// For the nearest people only (PS34.N within PS34.R m of the camera), just before drawing, it adds what a still figure lacks:
//  - standing or sitting (bus and train passengers, shop people, people waiting): the head goes somewhere every few seconds
//    (a look round, out of the window, down at the hands or the phone, at a neighbour, a short glance at the player), and the
//    weight shifts now and then; how often and how far follows the temperament;
//  - a pair talking takes turns: the talker moves a hand (bigger with energy), the listener nods; someone standing alone
//    now and then checks the watch, a tired one stretches (not children, not keepers at work, not a hand that holds something);
//  - people walking together (same group) take turns talking: the talker turns to a mate and moves a hand, the others look at
//    the talker and nod, now and then they laugh together;
//  - walking: arm swing and lean follow energy and posture, a curious walker glances at the shops now and then;
//  - a curious walker in a side lane, passing a stall, floor goods (NOWALK) or a keeper beside it, stops for 1.5-2.8 s and
//    looks at it (window-shopping; at most once in 40 s each, never in the middle lane).
// Nothing is stored in the game: offsets are added right before drawing and taken back right after (other systems keep their
// own poses), and a head someone else is already turning is left alone. Changes are slow and come in short moves, so the new
// body re-poses only while someone is moving (cost stays near zero for the rest).
// Panel (psychology: temperament shows in tempo and gaze; ethology: idle scanning and glancing at the nearest other;
// anthropology: strangers in Korean public transport look out, down or at a phone rather than at each other; staging: a few
// clear moves read as a person, constant jitter reads as a machine; engineering: nearest N only, nothing kept between frames).
// Switch off: PS34.on=0. Stats: PS34.sum().
window.PS34={on:1,N:(typeof COARSE!=="undefined"&&COARSE)?8:12,R:16,ws:1,st:{look:0,down:0,peer:0,you:0,shift:0,glance:0,skip:0,shop:0,talk:0,nod:0,watch:0,stretch:0,wtalk:0,wlook:0,laugh:0},ms:0,n:0};
{let ps34K=0;
 const ps34Rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const ps34Mk=P=>{const r=ps34Rnd(((P.nb3g&&P.nb3g.seed!=null)?P.nb3g.seed:++ps34K)*7919+13);const old=P.age8==='senior',kid=P.age8==='child';
  return{id:(P.nb3g&&P.nb3g.seed!=null)?P.nb3g.seed:ps34K,en:Math.min(1,Math.max(0,r()*.8+.1+(kid?.25:0)-(old?.25:0))),cu:r(),so:r(),po:(r()-.5)*2-(old?.5:0),tp:.75+r()*.6,ph:r()*6}};
 const ps34Skip=P=>P===player||P.star||P.ds14m||P.cer8||P.cer||P.fig||P.eb8&&P.eb8.hero;
 const SV=[];let last=0;const SN=11;
 const ps34Save=(P)=>{const h=P.head.rotation,b=P.b.rotation,A=P.arms;SV.push(P,h.x,h.y,b.x,b.z,A[0].rotation.x,A[1].rotation.x,A[0].rotation.z,A[1].rotation.z,A[0].el?A[0].el.rotation.x:0,A[1].el?A[1].el.rotation.x:0)};
 const ps34Held=a=>!a.el||a.el.children.some(c=>c.visible&&c.userData&&c.userData.held);
 const ps34Before=()=>{SV.length=0;if(!PS34.on||typeof NB3R==='undefined')return;const t0=performance.now(),now=t0/1000,dt=Math.min(.1,Math.max(0,now-(last||now)));last=now;
  const cx=camera.position.x,cz=camera.position.z,R2=PS34.R*PS34.R,C=[];
  for(const P of NB3R){if(!P.nb3||!P.g||!P.g.visible||!P.head||!P.b||!P.arms||!P.arms[1])continue;const m=P.g.matrixWorld.elements,dx=m[12]-cx,dz=m[14]-cz,d=dx*dx+dz*dz;if(d<R2&&!ps34Skip(P))C.push([d,P])}
  C.sort((a,b)=>a[0]-b[0]);const L=C.slice(0,PS34.N);PS34.n=L.length;
  for(const[,P]of L){const H=P.L||P;/* a reused body (transit passengers) carries its person in P.L */if(P.ps34H!==H){P.ps34H=H;P.ps34s=null}const T=H.ps34||(H.ps34=ps34Mk(P)),S=P.ps34s||(P.ps34s={hy:0,hx:0,ty:0,tx:0,sh:0,ts:0,nx:now+1+Math.random()*3,x:0,z:0,v:0,until:0});
   const m=P.g.matrixWorld.elements,x=m[12],z=m[14];const sp=dt>0?Math.hypot(x-S.x,z-S.z)/dt:0;S.x=x;S.z=z;S.v+=(Math.min(sp,4)-S.v)*Math.min(1,dt*5);
   const walk=S.v>.35,fx=m[8],fz=m[10],face=Math.atan2(fx,fz);
   const busy=Math.abs(P.head.rotation.y)>.15||Math.abs(P.head.rotation.x)>.3;
   const W=P.ps34w;if(W&&now<W.until&&!busy){S.ty=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(Math.atan2(W.x-x,W.z-z)-face),Math.cos(Math.atan2(W.x-x,W.z-z)-face))));S.tx=.12;S.until=W.until;S.nx=W.until+.5}
   else if(now>S.nx){const r=Math.random(),gap=(walk?4:3)+(1-T.en)*4;S.nx=now+(gap+Math.random()*gap)/T.tp;S.ty=0;S.tx=0;S.until=0;
    if(walk){if(r<.25+.4*T.cu){S.ty=(Math.random()<.5?-1:1)*(.25+.3*T.cu);S.tx=.08;S.until=now+.8+Math.random()*.8;PS34.st.glance++}}
    else{let peer=null,pd=2.6;if(r<.25+.35*T.so){for(const[,Q]of C){if(Q===P)continue;const q=Q.g.matrixWorld.elements,d=Math.hypot(q[12]-x,q[14]-z);if(d<pd){pd=d;peer=q}}}
     const yd=Math.hypot(pos.x-x,pos.z-z);
     if(peer){S.ty=Math.atan2(peer[12]-x,peer[14]-z)-face;S.tx=.05;S.until=now+1.2+Math.random()*1.5;PS34.st.peer++}
     else if(yd<6&&yd>1.2&&Math.random()<.2+.3*T.cu){S.ty=Math.atan2(pos.x-x,pos.z-z)-face;S.tx=-.02;S.until=now+1+Math.random();PS34.st.you++}
     else if(Math.random()<.45-.25*T.en){S.ty=(Math.random()-.5)*.3;S.tx=.32+.1*Math.random();S.until=now+1.5+Math.random()*2.5;PS34.st.down++}
     else{S.ty=(Math.random()<.5?-1:1)*(.2+.4*T.cu*Math.random()+.1);S.tx=(Math.random()-.6)*.12;S.until=now+1.2+Math.random()*2;PS34.st.look++}
     if(Math.random()<.35+.3*T.en){S.ts=(Math.random()<.5?-1:1)*(.02+.02*T.en);PS34.st.shift++}}
    S.ty=Math.atan2(Math.sin(S.ty),Math.cos(S.ty));S.ty=Math.max(-.6,Math.min(.6,S.ty))}
   if(now>S.until){S.ty=0;S.tx=0}
   const k=Math.min(1,dt*(2.5+2*T.en));S.hy+=(S.ty-S.hy)*k;S.hx+=(S.tx-S.hx)*k;S.sh+=(S.ts-S.sh)*Math.min(1,dt*1.5);
   if(Math.abs(S.ty-S.hy)<.004)S.hy=S.ty;if(Math.abs(S.tx-S.hx)<.004)S.hx=S.tx;if(Math.abs(S.ts-S.sh)<.002)S.sh=S.ts;
   ps34Save(P);const h=P.head.rotation,b=P.b.rotation;
   if(busy){PS34.st.skip++}else{h.y+=S.hy;h.x+=S.hx}
   b.z+=S.sh;
   if(walk){b.x+=T.po*.035;const a=.75+.5*T.en;P.arms[0].rotation.x*=a;P.arms[1].rotation.x*=a;
    // walking together (same group g9 within 3 m): take turns; the talker turns to a mate and moves a hand, the others turn
    // to the talker now and then and nod; sometimes they laugh together
    if(P.g9){const M=[];for(const[,O]of C){if(O!==P&&O.g9===P.g9&&Math.abs(O.g.position.x-x)+Math.abs(O.g.position.z-z)<3.5)M.push(O)}
     if(M.length){const G=[P,...M].map(O=>{const OH=O.L||O;return OH.ps34||(OH.ps34=ps34Mk(O))});const ids=G.map(g=>g.id).sort((a,b)=>a-b),sum=ids.reduce((a,b)=>a+b,0),per=3.5+(sum%3),
       spk=ids[Math.floor((now+(sum%5))/per)%ids.length],me=spk===T.id,quiet=Math.sin(now*.37+(sum%9))<-.55;
      let tgt=M[0];if(!me){const Sp=M.find(O=>(O.L||O).ps34.id===spk);if(Sp)tgt=Sp}
      const q=tgt.g.position,yaw=Math.atan2(q.x-x,q.z-z)-face,yw=Math.atan2(Math.sin(yaw),Math.cos(yaw));
      const look=quiet?0:me?Math.max(-.5,Math.min(.5,yw))*(.55+.3*Math.max(0,Math.sin(now*1.3+T.ph))):(Math.sin(now*.8+T.ph)>.1?Math.max(-.45,Math.min(.45,yw))*(.5+.4*T.so):0);
      S.gy=(S.gy||0)+(look-(S.gy||0))*Math.min(1,dt*4);if(!busy)h.y+=S.gy-S.hy;
      if(me&&!quiet){const lx=(q.x-x)*Math.cos(face)-(q.z-z)*Math.sin(face),ai=lx<0?0:1,ar=P.arms[ai];
       if(ar.el&&!ps34Held(ar)){const e=.5+.5*T.en,w=Math.sin(now*(2.6+T.tp)+T.ph);ar.rotation.x=ar.rotation.x*.35-(.3+.15*e)*(.75+.25*w);ar.el.rotation.x+=-(.45+.3*e)*(.8+.2*Math.sin(now*3.4+T.ph))}
       if(!S.wt){S.wt=1;PS34.st.wtalk++}}else{S.wt=0;if(!me&&Math.abs(look)>.05){const n=Math.max(0,Math.sin(now*2.3+T.ph));h.x+=.06*n*(.5+.5*T.so);if(!S.wl){S.wl=1;PS34.st.wlook++}}else S.wl=0}
      if(me&&!quiet&&now>(S.lg||0)&&Math.random()<dt*.04*(.4+T.so)){S.lg=now+25;PS34.st.laugh++;if(typeof fx24Pulse==='function'){for(const O of [P,...M])try{fx24Pulse(O,.75,.65,2.5)}catch(e){}}
       if(typeof emote==='function'&&Math.random()<.5)try{emote(M[0],'😄',1.6)}catch(e){}}}}}
   else b.x+=T.po*.02;
   // hands and nods (standing only, never a working keeper, a seated person or a hand that holds something)
   const A=P.arms,sit=Math.abs(P.legs[0].rotation.x)>.9&&Math.abs(P.legs[1].rotation.x)>.9;
   if(!walk&&!sit&&A[0].el&&A[1].el&&P.act!=='vend'&&P.act!=='cook'&&P.act!=='staff'){
    const fa=Math.abs(A[0].el.rotation.x)<=Math.abs(A[1].el.rotation.x)?0:1,a=A[fa];
    const grp=P.g9&&!P.act;if(P.act==='chat'||grp){// a conversation (a chat pair, or a walking group standing still): find the partner, take turns (4-7 s), the talker moves a hand, the listener nods
     const ok=O=>grp?O.g9===P.g9:O.act==='chat';let Q=S.pq;if(!Q||!Q.g||!Q.g.visible||!ok(Q)||Math.abs(Q.g.position.x-P.g.position.x)+Math.abs(Q.g.position.z-P.g.position.z)>3){Q=null;let bd=2.6;for(const[,O]of C){if(O===P||!ok(O))continue;const d=Math.hypot(O.g.position.x-P.g.position.x,O.g.position.z-P.g.position.z);if(d<bd){bd=d;Q=O}}S.pq=Q}
     if(Q){const QH=Q.L||Q,TQ=QH.ps34||(QH.ps34=ps34Mk(Q)),me=T.id<TQ.id,per=4+((T.id+TQ.id)%4),turn=Math.floor((now+(T.id%7))/per)%2===(me?0:1);
      if(turn&&!ps34Held(a)){const e=.55+.45*T.en,w=Math.sin(now*(2.4+T.tp)+T.ph);a.rotation.x+=-(.25+.25*e)*(.7+.3*w);a.el.rotation.x+=-(.55+.35*e)*(.8+.2*Math.sin(now*3.3+T.ph));a.rotation.z+=(fa?-1:1)*.08*e;if(!S.tk){S.tk=1;PS34.st.talk++}}
      else{S.tk=0;const n=Math.max(0,Math.sin(now*2.1+T.ph))*Math.max(0,Math.sin(now*.45+T.ph*2));h.x+=.09*n*(.6+.6*T.so);if(n>.5&&!S.nd){S.nd=1;PS34.st.nod++}else if(n<.1)S.nd=0}}}
    else if(S.g&&now<S.g.until&&!ps34Held(a)){const g=S.g,k2=Math.max(0,Math.min(1,(now-g.t0)/.35,(g.until-now)/.35));
     if(g.k==='watch'){a.rotation.x+=-.5*k2;a.rotation.z+=(fa?-1:1)*.3*k2;a.el.rotation.x+=-1.6*k2;h.x+=.25*k2}
     else if(g.k==='stretch'&&!ps34Held(A[1-fa])){A[0].rotation.x+=-2.6*k2;A[1].rotation.x+=-2.6*k2;A[0].el.rotation.x+=-.4*k2;A[1].el.rotation.x+=-.4*k2;h.x+=-.25*k2;b.x+=-.06*k2}}
    else if(now>(S.gn||(S.gn=now+4+Math.random()*10))){S.gn=now+(10+Math.random()*16)/T.tp;const r=Math.random();
     if(r<.12+.15*(1-T.en)&&P.age8!=='child'){S.g={k:'stretch',t0:now,until:now+2.2};PS34.st.stretch++}
     else if(r<.45){S.g={k:'watch',t0:now,until:now+1.8};PS34.st.watch++}}}}
  PS34.ms=performance.now()-t0};
 const ps34After=()=>{for(let i=0;i<SV.length;i+=SN){const P=SV[i],h=P.head.rotation,b=P.b.rotation,A=P.arms;h.x=SV[i+1];h.y=SV[i+2];b.x=SV[i+3];b.z=SV[i+4];A[0].rotation.x=SV[i+5];A[1].rotation.x=SV[i+6];A[0].rotation.z=SV[i+7];A[1].rotation.z=SV[i+8];if(A[0].el)A[0].el.rotation.x=SV[i+9];if(A[1].el)A[1].el.rotation.x=SV[i+10]}SV.length=0};
 {const _r=renderer.render;renderer.render=function(s,c){if(s!==scene)return _r.apply(this,arguments);try{ps34Before()}catch(e){SV.length=0;if(!PS34.err)PS34.err=String(e&&e.stack||e)}try{return _r.apply(this,arguments)}finally{try{ps34After()}catch(e){}}}}

 // window-shopping: curious walkers at the edge stop briefly at a stall (game tick, every 0.5 s, near the player only)
 let wsT=0;const ps34Shop=(dt)=>{if(!PS34.on||!PS34.ws||typeof npcs==='undefined'||typeof idlers==='undefined')return;wsT-=dt;if(wsT>0)return;wsT=.5;const now=performance.now()/1000;
  const V=[];for(const Q of idlers){if(Q&&Q.g&&Q.g.visible&&(Q.act==='vend'||Q.act==='cook'||Q.act==='staff')&&Math.abs(Q.g.position.x-pos.x)+Math.abs(Q.g.position.z-pos.z)<45)V.push([Q.g.position.x,Q.g.position.z])}
  if(Array.isArray(window.NOWALK))for(const q of NOWALK){if(q&&(q.era===era||q.era==='all')&&Math.abs(q.x-pos.x)+Math.abs(q.z-pos.z)<45)V.push([q.x,q.z])}if(!V.length)return;
  for(const n of npcs){if(!n||!n.path||!n.g||!n.g.visible||n.stop>0||n.ev9||n.w8||n.n12||n.my29)continue;const x=n.g.position.x,z=n.g.position.z;if(Math.abs(x-pos.x)+Math.abs(z-pos.z)>40)continue;
   const T=n.ps34||(n.ps34=ps34Mk(n));if(T.cu<.55||now<(n.ps34c||0))continue;if(Math.random()>.05*T.cu)continue;
   if(Math.abs(n.lat||0)<.45)continue;const ry=n.g.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry);
   let best=null,bd=4.5;for(const q of V){const dx=q[0]-x,dz=q[1]-z,d=Math.hypot(dx,dz);if(d<bd&&d>.8){const c=(fx*dx+fz*dz)/d;if(c<.8&&c>-.6){bd=d;best=q}}}if(!best)continue;
   const st=1.5+1.3*T.cu*Math.random();n.stop=st;n.ps34c=now+40;n.ps34w={x:best[0],z:best[1],until:now+st};PS34.st.shop++}};
 /* v10.315 pace: temperament shows in the walk. Energetic people walk a little faster (up to +16%) and step out
    to pass a slower walker ahead on the same path; easy-going people walk slower (down to -14%). Groups (g9) keep
    the group's pace. Only visible walkers near the player, only while they are really walking. */
 PS34.pace=1;PS34.st.pass=0;PS34.st.fast=0;PS34.st.slow=0;let ps34PT=0;
 const ps34Pace=function(dt){if(!PS34.on||!PS34.pace||!player||!window.npcs&&typeof npcs==='undefined')return;
  const pp=player.g.position,now=performance.now()/1000,chk=now>ps34PT;if(chk)ps34PT=now+.25;let nf=0,ns=0;
  for(const n of npcs){if(!n.g||!n.g.visible||n.stop>0||n.g9||n.rx12h||n.ps34w&&n.ps34w.until>now||!n.path||ps34Skip(n))continue;
   const gx=n.g.position.x-pp.x,gz=n.g.position.z-pp.z;if(gx*gx+gz*gz>2025)continue;
   const T=n.ps34||(n.ps34=ps34Mk(n)),f=.86+.3*T.en;if(f>1.04)nf++;else if(f<.96)ns++;
   if((n.stk||0)<.4)n.s+=n.dir*n.sp*dt*(f-1);
   /* passing */
   const O=n.ps34o;
   if(O){if(now>O.until||Math.abs(n.lat)>2.15)n.ps34o=null;else{const d=O.lat-n.lat;n.lat+=Math.sign(d)*Math.min(Math.abs(d),dt*1.1)}}
   else if(chk&&T.en>.6){for(const m of npcs){if(m===n||m.path!==n.path||m.dir!==n.dir||!m.g.visible)continue;
     const ds=(m.s-n.s)*n.dir;if(ds<.5||ds>2.4||Math.abs(m.lat-n.lat)>.7)continue;
     const Tm=m.ps34||(m.ps34=ps34Mk(m));if(m.stop>0||m.g9||m.sp*(.86+.3*Tm.en)>=n.sp*f*.97)continue;
     let side=n.lat>=m.lat?1:-1,tl=m.lat+side*.9;if(Math.abs(tl)>2){side=-side;tl=m.lat+side*.9}if(Math.abs(tl)>2)break;
     n.ps34o={lat:tl,until:now+2.2+ds/Math.max(.3,n.sp)};PS34.st.pass++;break}}
  }
  if(chk){PS34.st.fast=nf;PS34.st.slow=ns}};
 if(typeof emo9Tick==='function'){const _e=emo9Tick;emo9Tick=function(dt,t){_e.apply(this,arguments);try{ps34Shop(dt);ps34Pace(dt)}catch(e){if(!PS34.err)PS34.err=String(e&&e.stack||e)}}}
 PS34.sum=()=>({...PS34.st,n:PS34.n,ms:+PS34.ms.toFixed(3),err:PS34.err||''});}
