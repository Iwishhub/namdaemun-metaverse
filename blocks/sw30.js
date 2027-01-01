// ---- v10.2xx SW30: people waiting at the bus stops act out the wait (user card 2026-12-30 "정류장 기다림 연기") ----
// The PT30 shelters (transit thread) put two people at each stop who stand still until a bus comes. SW30 only reads PT30
// (PT30.S stops, S.w people, S.bus, PT30.arrive) and adds, after PT30's own tick, small acts while a person is in st 'wait':
//  - glance up the road where buses come from, check the wrist watch, now and then;
//  - a long wait (no bus for a while, or the next one far off): a sigh line and a glum face;
//  - the two at one stop sometimes turn to each other: "which bus?" / "the 472";
//  - a bus coming close: both face it, "here it comes"; the one who stays when it leaves: "not my bus".
// Panel (environmental psychology, sociology, staging, game design, engineering): waiting is the commonest public act and is
// read at a glance from the head and the wrist; strangers at a Korean stop rarely talk, so chat is rare and short; the strong
// signals (bus coming) come from the real bus state so they are never wrong; lines only within 16 m of the player and at most
// one per stop per 20 s. Cost: only stops within 75 m (PT30 shows people only there), 2 people each; arrive() once a second
// for the nearest two stops. Switch off: SW30.on=0. Stats: SW30.st. Present era only (PT30 is).
window.SW30={on:1,st:{watch:0,look:0,sigh:0,chat:0,ready:0,notmine:0,say:0},ms:0};
{const SWL={ko:{sigh:['버스가 왜 이렇게 안 오지','아직 멀었나…'],ready:['왔다, 왔다!','저기 온다'],notmine:['제 버스는 아니네요','이건 아니고…'],q:['몇 번 기다리세요?'],a:['{r}번이요'],eta:['{n}분 남았네']},
 en:{sigh:["Where's the bus…","Still not here…"],ready:['Here it comes!','There it is'],notmine:['Not my bus.','Not this one…'],q:['Which bus are you waiting for?'],a:['The {r}.'],eta:['{n} more minutes.']},
 ja:{sigh:['バス、なかなか来ないな','まだかな…'],ready:['来た来た!','あ、来た'],notmine:['私のバスじゃないな','これじゃない…'],q:['何番を待ってますか?'],a:['{r}番です'],eta:['あと{n}分か']},
 zh:{sigh:['公交车怎么还不来','还要等多久…'],ready:['来了来了!','车来了'],notmine:['不是我等的车','不是这辆…'],q:['您等几路车?'],a:['{r}路。'],eta:['还有{n}分钟']}};
 const swL=k=>{const L=SWL[typeof LANG==='string'&&SWL[LANG]?LANG:'ko'];const a=L[k];return a[Math.floor(Math.random()*a.length)]};
 const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
 const turn=(P,ty,dt,r)=>{const g=P.g,d=wrap(ty-g.rotation.y),m=r*dt;g.rotation.y+=Math.abs(d)<m?d:Math.sign(d)*m};
 const near=(P,d)=>Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)<d;
 const sw_say=function(S,P,txt,t){if(P.L&&(P.L.fx||P.L.kd))return;/* a foreign tourist or a child: not these Korean small-talk lines */if(!near(P,16)||t<(S.sw30s||0))return;S.sw30s=t+20;try{emote(P,txt,2.4,1);SW30.st.say++}catch(e){}}
 const sw_face=function(P,v,a,dur,t){if(!P.nb3)return;const E=P.em8||(P.em8={v:0,a:.3,v0:.05,a0:.3,ex:.5,clap:0,st:0});P.sw30f={v,a,until:t+dur}}
 // the stop's state: next bus (from the real buses) and how long these people have waited
 const sw_info=function(S,t){const I=S.sw30||(S.sw30={t0:t,ck:0,eta:null,bus0:null,busC:null});
  if(S.bus&&!I.bus0){I.bus0=S.bus}if(!S.bus&&I.bus0){I.left=I.bus0;I.bus0=null;I.t0=t;I.leftT=t;I.nmD=0}
  if(t>I.ck){I.ck=t+1;I.eta=null;I.busC=null;try{const A=PT30.arrive(S);if(A&&A.length){I.eta=A[0];I.busC=A[0].c}}catch(e){}}
  return I}
 const sw_act=function(S,P,I,t,dt,k){const R=P.sw30||(P.sw30={nx:t+2+Math.random()*6,a:'',t1:0,ry:P.g.rotation.y});
  if(P.st!=='wait'){R.a='';R.ry=null;return}
  if(R.ry==null)R.ry=P.g.rotation.y;if(R.a!==R.pa){R.pa=R.a;R.t0=t}
  const ux=S.ux,uz=S.uz;let want=null;
  // a bus pulling in or standing at the stop: face it
  const c=S.bus||(I.busC&&I.eta&&I.eta.d<38?I.busC:null);
  if(c&&c.g){const dx=c.g.position.x-P.g.position.x,dz=c.g.position.z-P.g.position.z;want=Math.atan2(dx,dz);
   if(R.a!=='ready'){R.a='ready';R.t1=t+999;SW30.st.ready++;if(!S.bus&&k===0)sw_say(S,P,swL('ready'),t);sw_face(P,.45,.55,3,t)}}
  else if(R.a==='ready'){R.a='';R.nx=t+3+Math.random()*4}
  // the one who stayed when the bus left
  if(I.leftT&&t-I.leftT<1.5&&!R.nm&&!I.nmD){R.nm=1;I.nmD=1;SW30.st.notmine++;sw_say(S,P,swL('notmine'),t);sw_face(P,-.25,.3,3,t)}
  if(I.leftT&&t-I.leftT>3)R.nm=0;
  if(R.a!=='ready'){
   if(R.a&&t>R.t1){R.a='';R.nx=t+4+Math.random()*7}
   if(!R.a&&t>R.nx){const waited=t-I.t0,far=!I.eta||I.eta.t>70,O=S.w[1-k];
    const r=Math.random();
    if(waited>75&&far&&r<.35){R.a='sigh';R.t1=t+2.6;SW30.st.sigh++;sw_say(S,P,swL('sigh'),t);sw_face(P,-.45,.25,4,t)}
    else if(O&&O.st==='wait'&&O.sw30&&!O.sw30.a&&r<.3&&t>(S.sw30c||0)&&near(P,20)){S.sw30c=t+90;R.a='chat';R.t1=t+3.4;R.o=O;O.sw30.a='chat2';O.sw30.t1=t+3.4;O.sw30.o=P;SW30.st.chat++;
     sw_say(S,P,swL('q'),t);setTimeout(()=>{try{if(O.st==='wait'&&near(O,16)&&!(O.L&&(O.L.fx||O.L.kd))){const rt=(I.eta&&I.eta.r)||(S.r&&S.r[0])||'';emote(O,swL('a').replace('{r}',rt),2.2,1);sw_face(O,.3,.35,2.5,t+1.3)}}catch(e){}},1300)}
    else if(r<.75){R.a='look';R.t1=t+2.2+Math.random()*1.2;SW30.st.look++}
    else{R.a='watch';R.t1=t+2;SW30.st.watch++;if(I.eta&&I.eta.t>90&&Math.random()<.4)sw_say(S,P,swL('eta').replace('{n}',Math.max(2,Math.round(I.eta.t/60))),t)}}
   if(R.a==='look')want=Math.atan2(-ux,-uz);
   else if((R.a==='chat'||R.a==='chat2')&&R.o)want=Math.atan2(R.o.g.position.x-P.g.position.x,R.o.g.position.z-P.g.position.z);}
  // body: turn toward what they look at (never more than 110 deg off their own spot), back when done
  let ty=R.ry;if(want!=null){const d=wrap(want-R.ry);ty=R.ry+Math.max(-1.9,Math.min(1.9,d))}
  turn(P,ty,dt,R.a==='ready'?3.2:2.2);
  // arms (after PT30's animate reset them; the new body copies these before drawing)
  const A=P.arms;if(A&&A[0]&&A[0].el){
   if(R.a==='watch'){const k2=Math.max(0,Math.min(1,(R.t1-t)/.3,(t-R.t0)/.3));A[0].rotation.x=-.5*k2;A[0].rotation.z=.35*k2;A[0].el.rotation.x=-1.75*k2}
   else if(R.a==='sigh'){const f=Math.max(0,Math.min(1,(R.t1-t)/.4,(t-R.t0)/.4));A[0].rotation.z=-.12*f;A[1].rotation.z=.12*f;A[0].el.rotation.x=A[1].el.rotation.x=-.05}}
  // face
  if(P.sw30f&&P.em8){const E=P.em8,p=P.sw30f;if(t<p.until){E.v+=(p.v-E.v)*.2;E.a+=(p.a-E.a)*.2}else{E.v+=(.05-E.v)*.05;if(t>p.until+3)P.sw30f=null}}}
 const sw_sw30Tick=function(dt,t){if(!SW30.on||era!=='now'||!PT30.S)return;const t0=performance.now();
  for(const S of PT30.S){if(!S.w||!S.w.length||!S.sh)continue;if(Math.abs(S.x-pos.x)+Math.abs(S.z-pos.z)>75)continue;
   const I=sw_info(S,t);for(let k=0;k<S.w.length;k++){const P=S.w[k];if(!P||!P.g||!P.g.visible)continue;sw_act(S,P,I,t,dt,k)}}
  SW30.ms=performance.now()-t0}
 if(window.PT30&&PT30.TICK){PT30.TICK.push((dt,t)=>{try{sw_sw30Tick(Math.min(dt,.1),t)}catch(e){if(!SW30.err){SW30.err=String(e&&e.stack||e)}}})}
 SW30.sum=()=>({...SW30.st,ms:+SW30.ms.toFixed(3),err:SW30.err||''});SW30.tick=sw_sw30Tick;}
