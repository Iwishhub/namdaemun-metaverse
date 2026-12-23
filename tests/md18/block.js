// ---------- v10.2xx MD18: the market's mood (NPC emotion next step, user pick 2026-12-24 with RP17) ----------
// One market mood, valence v (-1 gloomy … 1 cheerful) and energy e (0 drowsy … 1 bustling), read each second from what is going on:
// the rain (WX8/RAIN), the hour (DR15: opening, lunch rush, afternoon lull, clearance, night), the plaza busking (DS14), the
// small market events (N11: a sale cheers, a lost child worries) and your own buying. The market follows it slowly (about 20 s).
// Each person near you catches it in turn, a few every second, and more strongly near where it started (the busking stage, the
// sale), so a change spreads outward like a ripple. What it changes: walking pace (±12 %), how often people near you chat, and
// what shows: laughter and smiles when cheerful, sighs and "비 오니 손님이 없네" when gloomy. Nothing is drawn; no saved records.
const MD18={on:1,v:0,e:.5,tv:0,te:.5,src:null,nt:0,i:0,lt:0,buy:0,st:{talk:0,laugh:0,sigh:0,pace:0},ms:0,why:''};window.MD18=MD18;
const MDL={ko:{now:{up:['오늘 시장 북적북적하네!','와, 사람 많다!','기분 좋은 날이네~'],down:['비 오니까 손님이 없네…','에휴, 오늘은 좀 조용하네.','날이 꾸물꾸물하네.'],busk:['저기 공연한대!','노래 좋다~'],rush:['점심때라 정신없네!'],calm:['한가하니 좋네~'],sale:['저기 떨이 한대요!']},
  e1897:{up:['오늘 장이 흥청거리는구먼!','사람이 많구려.'],down:['비가 오니 장이 썰렁하구먼.','에헴, 오늘은 한산하오.'],busk:['저기 놀이판이 벌어졌구려!'],rush:['한창 붐비는구먼!'],calm:['한가하니 좋구먼.'],sale:['저기 떨이를 한다오!']},
  old:{up:['오늘 시장 북적거리네!','사람 많다~'],down:['비 오니 손님이 없네…','오늘은 좀 조용하네.'],busk:['저기 공연하나 봐!'],rush:['점심때라 바쁘네!'],calm:['한가하니 좋네.'],sale:['저기 떨이 한대!']}},
 en:{up:['The market\'s buzzing today!','Wow, what a crowd!','Nice day, isn\'t it~'],down:['No customers in this rain…','Quiet today, huh.','Gloomy weather.'],busk:['There\'s a show over there!','Great song~'],rush:['Lunch rush, so busy!'],calm:['Nice and quiet~'],sale:['They\'re clearing stock over there!']},
 ja:{up:['今日は市場がにぎやかだね!','わあ、人が多い!','いい日だね〜'],down:['雨でお客さんがいないね…','今日は静かだね。','どんよりした天気だね。'],busk:['あっちでライブだって!','いい歌〜'],rush:['お昼どきで大忙し!'],calm:['のんびりでいいね〜'],sale:['あっちで売り尽くしだって!']},
 zh:{up:['今天市场好热闹!','哇,人真多!','今天心情真好~'],down:['下雨了没什么客人…','今天有点冷清。','天阴沉沉的。'],busk:['那边有演出!','歌真好听~'],rush:['午饭时间忙死了!'],calm:['清闲点也好~'],sale:['那边在清仓呢!']}};
function mdLines(){const L=LANG!=='ko'&&MDL[LANG];if(L)return L;const K=MDL.ko;return era==='1897'?K.e1897:era==='now'?K.now:K.old}
// what the market feels right now (targets), with the strongest reason kept for the lines
function mdRead(t){let v=.1,e=.5,why='',src=null;const R=Math.max(window.RAIN||0,(window.WX8&&WX8.rain)||0);
 if(R>.1){v-=.55*R;e-=.3*R;why='down'}
 const ph=window.DR15&&DR15.on?(typeof drPhase==='function'?drPhase():''):'';
 if(ph==='open'){e+=.1;v+=.1}else if(ph==='lunch'){e+=.3;why=why||'rush'}else if(ph==='lull'){e-=.25;why=why||'calm'}else if(ph==='close'){e+=.2;v+=.05}else if(ph==='night'){e-=.4}
 try{if(window.DS14&&DS14.S&&DS14.M&&DS14.M[0]&&DS14.M[0].g.visible){const q=DS14.M[0].g.position;v+=.5;e+=.35;why='busk';src={x:q.x,z:q.z,r:40}}}catch(x){}
 try{if(window.N11&&N11.ev)for(const E of N11.ev){if(t-E.t0>40)continue;if(E.k==='sale'||E.k==='busk'||E.k==='star'){v+=.2;e+=.15;why=why||'sale';src=src||{x:E.x,z:E.z,r:30}}else if(E.k==='lost'){v-=.15}}}catch(x){}
 if(MD18.buy>0){v+=Math.min(.2,MD18.buy*.07);MD18.buy=Math.max(0,MD18.buy-.02)}
 if(!why)why=v>.35?'up':v<-.15?'down':'';MD18.why=why;MD18.src=src;MD18.tv=Math.max(-1,Math.min(1,v));MD18.te=Math.max(0,Math.min(1,e))}
function mdPeople(){const L=[];for(const A of[npcs,idlers,typeof plazaWalkers!=='undefined'?plazaWalkers:[],typeof crowd!=='undefined'?crowd:[],typeof EWALK!=='undefined'?EWALK:[]])for(const P of A)if(P&&P.g&&P.g.visible)L.push(P);return L}
// pace follows the person's own mood; another system changing speed is respected (the base is taken again)
function mdPace(P,m){const k=1+.12*m;if(P.w8){const w=P.w8;if(w.md!==undefined&&w.sp!==w.md)w.sp0=w.sp;if(w.sp0===undefined)w.sp0=w.sp;w.sp=w.md=w.sp0*k;return}
 if(typeof P.sp!=='number')return;if(P.md!==undefined&&P.sp!==P.md)P.sp0=P.sp;if(P.sp0===undefined)P.sp0=P.sp;P.sp=P.md=P.sp0*k}
function md18Tick(dt){if(!MD18.on||!player)return;const t=EMO9.t||0,now=Date.now();
 if(now>=MD18.nt){MD18.nt=now+1000;mdRead(t)}
 // the market itself follows slowly
 const a=Math.min(1,dt/20);MD18.v+=(MD18.tv-MD18.v)*a;MD18.e+=(MD18.te-MD18.e)*a;
 if(now<MD18.lt)return;MD18.lt=now+(COARSE?400:250);const t0=performance.now();
 // a few people near the player catch the mood each step (round robin), more strongly near its source
 // the people within 40 m are listed again once a second
 if(!MD18.L||now>(MD18.lT||0)){MD18.lT=now+1000;MD18.L=mdPeople().filter(P=>Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)<40)}
 const L=MD18.L,n=L.length;if(!n)return;const S=MD18.src,step=Math.min(n,COARSE?6:10);
 for(let j=0;j<step;j++){const P=L[(MD18.i++)%n];if(!P.g.visible||P.ev9||P.dg10)continue;const p=P.g.position;
  let tv=MD18.v,te=MD18.e;if(S){const ds=Math.hypot(p.x-S.x,p.z-S.z);if(ds<S.r){const k=1-ds/S.r;tv+=.35*k;te+=.25*k}}
  P.md18=(P.md18===undefined?0:P.md18)+(tv-(P.md18||0))*.35;P.me18=(P.me18===undefined?.5:P.me18)+(te-(P.me18===undefined?.5:P.me18))*.35;
  mdPace(P,Math.max(-1,Math.min(1,(P.me18-.5)*1.6+P.md18*.3)));MD18.st.pace++;
  // standing people show it now and then: a laugh or a sigh (pose only when their activity has it)
  if(!P.w8&&P.act&&P.act!=='vend'&&P.act!=='cook'&&P.act!=='staff'&&rnd()<.06){const M=MODES[P.act];
   if(P.md18>.35&&M&&M.includes('laugh')){P.pk='laugh';P.pt=2;MD18.st.laugh++}else if(P.md18<-.25&&M&&(M.includes('look')||M.includes('chin'))){P.pk=M.includes('chin')?'chin':'look';P.pt=2.5;MD18.st.sigh++}}}
 // chatter near you: more when the market is busy, a line that fits why it feels so
 if(now>(MD18.ct||0)&&MD18.why){const gap=(COARSE?22:15)*(1.6-MD18.e);MD18.ct=now+gap*1000*(.7+rnd()*.6);
  const C=L.filter(P=>P.g.visible&&!P.w8&&P.act&&P.act!=='vend'&&P.act!=='cook'&&P.act!=='staff'&&!P.ev9&&!P.n12&&P.g.position.distanceTo(pos)<18&&P.g.position.distanceTo(pos)>2.5);
  if(C.length){const P=C[Math.floor(rnd()*C.length)],Ls=mdLines()[MD18.why];if(Ls){emote(P,Ls[Math.floor(rnd()*Ls.length)],2,0);MD18.st.talk++}}}
 MD18.ms=performance.now()-t0}
{const _e=emo9Tick;emo9Tick=function(dt,t){_e(dt,t);SAFE(()=>md18Tick(Math.min(dt,.1)))}}
// your own shopping lifts the stalls around a little
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b.apply(this,arguments);try{if(wallet<w0)MD18.buy=Math.min(3,MD18.buy+1)}catch(e){}return r}}
// test hooks: MD18.force(v,e,why) sets the market at once
MD18.force=(v,e,why)=>{MD18.v=MD18.tv=v;MD18.e=MD18.te=e;MD18.why=why||'';MD18.nt=Date.now()+60000;MD18.ct=0};MD18.free=()=>{MD18.nt=0};
MD18.sum=()=>{const L=mdPeople().filter(P=>P.md18!==undefined&&P.g.position.distanceTo(pos)<40);let a=0;for(const P of L)a+=P.md18;return{v:+MD18.v.toFixed(2),e:+MD18.e.toFixed(2),why:MD18.why,people:L.length,avg:L.length?+(a/L.length).toFixed(2):0,st:MD18.st,ms:+MD18.ms.toFixed(3)}};
