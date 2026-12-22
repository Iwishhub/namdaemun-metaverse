// ---------- v10.174 MEM14: vendors remember you (NPC 3-4, user pick 2026-12-22 "어제 만난 사람 기억") ----------
// What you did with a stall keeper (a greeting, a haggle, a purchase) is kept in this browser only (localStorage 'ndm-mem14'):
// which stall, on which day, how many days you came, and the last thing you bought there. Come back another day (or later the same day)
// and the keeper knows you: "어제 오셨죠?", "며칠 만이에요", "오랜만이에요", then asks about what you bought. Once per keeper per visit.
// Vendors are found again by era and their (seeded, so stable) spot. Friend/rival changes between neighbouring vendors (N12) are kept too.
// Stage 4: this is the long-term memory a slower mind would read. Nothing personal leaves the browser.
const MEM14={on:1,k:'ndm-mem14',d:null,seen:new Set(),t0:Date.now(),nt:0,st:{greet:0,ask:0,rec:0}};window.MEM14=MEM14;
function m14Day(off){const d=new Date(Date.now()-(off||0)*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function m14Load(){if(MEM14.d)return MEM14.d;let d=null;try{d=JSON.parse(localStorage.getItem(MEM14.k)||'null')}catch(e){}if(!d||typeof d!=='object')d={};d.v=d.v||{};d.r=d.r||{};return MEM14.d=d}
function m14Save(){const d=m14Load();const K=Object.keys(d.v);if(K.length>80){K.sort((a,b)=>(d.v[a].t||0)-(d.v[b].t||0));for(const k of K.slice(0,K.length-80))delete d.v[k]}try{localStorage.setItem(MEM14.k,JSON.stringify(d))}catch(e){}}
function m14Key(V){if(!V||!V.g)return null;if(V.k14)return V.k14;const p=V.g.position;return V.k14=(V.era8||era)+':'+Math.round(p.x)+','+Math.round(p.z)}
function m14Vendor(V){return V&&(V.act==='vend'||V.act==='cook'||V.act==='staff')}
// write down a meeting with a keeper (kind: greet, haggle, buy; what: the item's own name)
function m14Rec(V,kind,what){if(!MEM14.on||!m14Vendor(V))return;const d=m14Load(),k=m14Key(V),today=m14Day();let e=d.v[k];if(!e)e=d.v[k]={n:0,d:'',t:0};
 if(e.d!==today){e.n++;e.d0=e.d;e.d=today}e.t=Date.now();if(kind==='buy'&&what)e.b=what;MEM14.seen.add(k);MEM14.st.rec++;m14Save()}
const M14L={
 ko:{now:{same:'또 오셨네요~',d1:'어제 오셨죠? 또 오셨네요!',few:'며칠 만이에요, 반가워요!',long:'아이고, 오랜만이에요!',kid:'어제 왔던 꼬마 손님이네!',ask:'지난번에 사 간 {0}, 괜찮았어요?'},
  e1897:{same:'또 왔구려',d1:'어제 왔던 손님 아니오? 또 왔구려!',few:'며칠 만이오, 반갑소',long:'아이고, 이게 얼마 만이오!',kid:'어제 왔던 아이로구나!',ask:'지난번 사 간 {0}, 쓸 만하오?'},
  old:{same:'또 왔네요~',d1:'어제 왔던 손님이네! 또 왔어요?',few:'며칠 만이네요, 반가워요',long:'아이고, 이게 얼마 만이에요!',kid:'어제 왔던 꼬마로구나!',ask:'지난번 {0}, 괜찮았어요?'}},
 en:{same:'Back again!',d1:'You came by yesterday, right? Welcome back!',few:'It\'s been a few days, good to see you!',long:'Oh, it\'s been ages!',kid:'You came yesterday, little one!',ask:'Was the {0} you bought last time all right?'},
 ja:{same:'また来てくれたね〜',d1:'昨日も来たよね?またありがとう!',few:'数日ぶりだね、うれしいよ!',long:'あら、久しぶり!',kid:'昨日来た子だね!',ask:'この前の{0}、どうだった?'},
 zh:{same:'又来啦~',d1:'你昨天来过吧?又来啦!',few:'好几天没见了,真高兴!',long:'哎呀,好久不见!',kid:'昨天来过的小朋友呀!',ask:'上次买的{0},还好吗?'}};
function m14Lines(){const L=LANG!=='ko'&&M14L[LANG];if(L)return L;const K=M14L.ko;return era==='1897'?K.e1897:era==='now'?K.now:K.old}
// a keeper close by who has met you before greets you once this visit
function m14Tick(){if(!MEM14.on||!player||drive||ride)return;const now=Date.now();if(now<MEM14.nt)return;MEM14.nt=now+500;
 if(typeof tour!=='undefined'&&tour)return;const d=m14Load();let best=null,bd=4.5;
 for(const V of idlers){if(!m14Vendor(V)||!V.g.visible)continue;const p=V.g.position,dd=Math.hypot(p.x-pos.x,p.z-pos.z);if(dd<bd){const k=m14Key(V);if(d.v[k]&&!MEM14.seen.has(k)){bd=dd;best=V}}}
 if(!best)return;const k=m14Key(best),e=d.v[k];MEM14.seen.add(k);
 // the same visit (less than 20 minutes ago, this page) is not a return
 if(e.t>MEM14.t0||now-e.t<20*60e3)return;
 const gap=Math.round((Date.parse(m14Day())-Date.parse(e.d))/864e5),L=m14Lines(),kid=typeof rx11Me==='function'&&rx11Me().k==='kid';
 const say=gap<=0?L.same:gap===1?(kid?L.kid:L.d1):gap<7?L.few:L.long;
 try{rx10Do(best,'face',3.2,0);rx10Do(best,gap>=7?'bow':'nod',1.3,.4,{deep:.3})}catch(x){}best.pk='call';best.pt=2;emote(best,say,2.2,1);MEM14.st.greet++;
 if(e.b){const nm=typeof TC==='function'?TC(e.b):e.b;setTimeout(()=>SAFE(()=>{if(best.g.visible){emote(best,L.ask.replace('{0}',nm),2.4,1);MEM14.st.ask++}}),2300)}
 e.t=now;if(e.d!==m14Day()){e.n++;e.d0=e.d;e.d=m14Day()}m14Save()}
{const _g=rx9Greet;rx9Greet=function(n,talk){const r=_g(n,talk);try{if(m14Vendor(n))m14Rec(n,'greet')}catch(e){}return r}}
function m14Shop(){try{if(typeof openPos!=='undefined'&&openPos){const sh={px:openPos[0],pz:openPos[1]};let best=null,bd=6;for(const n of idlers){if(!m14Vendor(n)||!n.g.visible)continue;const dd=Math.hypot(n.g.position.x-sh.px,n.g.position.z-sh.pz);if(dd<bd){bd=dd;best=n}}return best}}catch(e){}return null}
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b(id);try{if(wallet<w0)m14Rec(m14Shop(),'buy',rawName(id))}catch(e){}return r}}
if(typeof h50Buy==='function'){const _h=h50Buy;h50Buy=function(id){const w0=wallet;const r=_h(id);try{if(wallet<w0)m14Rec(m14Shop()||(typeof h50VendorAt==='function'&&h50VendorAt()),'buy',rawName(id))}catch(e){}return r}}
{const _c=buyCart;buyCart=function(){const ids=typeof selIds==='function'?selIds():[],w0=wallet;const r=_c.apply(this,arguments);try{if(wallet<w0&&ids.length)m14Rec(m14Shop(),'buy',rawName(ids[ids.length-1]))}catch(e){}return r}}
// N12: changes in how two neighbouring keepers get on are kept with them
{const _s=n12Set;n12Set=function(P,Q,R){try{if(MEM14.on&&m14Vendor(P)&&m14Vendor(Q)&&R){const d=m14Load(),k=[m14Key(P),m14Key(Q)].sort().join('|');if(d.r[k]!=null&&R.why==null){R.f=d.r[k];R.k=R.f>.3?'friend':R.f<-.3?'rival':'acq'}}}catch(e){}return _s(P,Q,R)}}
{const _bp=n12Bump;n12Bump=function(P,Q,dd,why){const R=_bp(P,Q,dd,why);try{if(MEM14.on&&m14Vendor(P)&&m14Vendor(Q)&&R){const d=m14Load();d.r[[m14Key(P),m14Key(Q)].sort().join('|')]=+R.f.toFixed(3);m14Save()}}catch(e){}return R}}
{const _e9m=emo9Tick;emo9Tick=function(dt,t){_e9m(dt,t);SAFE(()=>m14Tick())}}
MEM14.dump=()=>m14Load();
MEM14.greetNear=()=>{let best=null,bd=9;for(const V of idlers){if(!m14Vendor(V)||!V.g.visible)continue;const dd=Math.hypot(V.g.position.x-pos.x,V.g.position.z-pos.z);if(dd<bd){bd=dd;best=V}}if(best)rx9Greet(best);return !!best};
// test: pretend the nearest keeper met you `days` days ago (and sold you `what`), and allow a greeting again
MEM14.test=(days,what)=>{let best=null,bd=9;for(const V of idlers){if(!m14Vendor(V)||!V.g.visible)continue;const dd=Math.hypot(V.g.position.x-pos.x,V.g.position.z-pos.z);if(dd<bd){bd=dd;best=V}}if(!best)return null;
 const d=m14Load(),k=m14Key(best);d.v[k]={n:1,d:m14Day(days),t:Date.now()-Math.max(days,1)*864e5,b:what||undefined};MEM14.seen.delete(k);MEM14.nt=0;m14Save();return{k,d:bd}};
