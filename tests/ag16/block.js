// ---------- v10.201 AG16: the market remembers your yesterday (NPC stage 4 prep, strategy team step 2026-12-24) ----------
// A small day journal kept in this browser only (localStorage 'ndm-ag16', last 7 days, nothing leaves the device):
// what you bought (item and kind of stall), which old eras you visited, a docent tour, the plaza busking.
// Stage-4 skeleton, three steps: know(V) = only what this listener could have heard (a modern keeper hears market talk:
// what you bought at other stalls, that you went "back in time", a tour, the busking; never what you did in their own stall,
// which MEM14 already says), plan(V) = the facts scored by salience (recent, fits their trade, not yet told today, a little chance),
// say = one line, once per keeper per visit, at most 2 a visit and one every 40 s. A later LLM step would replace only plan/say.
const AG16={on:1,k:'ndm-ag16',d:null,said:new Set(),n:0,mt:0,nt:0,seenShow:0,st:{rec:0,said:0,skip:0},last:null,ms:0};window.AG16=AG16;
function agDay(off){const d=new Date(Date.now()-(off||0)*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function agLoad(){if(AG16.d)return AG16.d;let d=null;try{d=JSON.parse(localStorage.getItem(AG16.k)||'null')}catch(e){}if(!d||typeof d!=='object')d={};d.days=d.days||{};d.told=d.told||{};return AG16.d=d}
function agSave(){const d=agLoad();const K=Object.keys(d.days).sort();while(K.length>7)delete d.days[K.shift()];for(const k of Object.keys(d.told))if(k!==agDay())delete d.told[k];try{localStorage.setItem(AG16.k,JSON.stringify(d))}catch(e){}}
function agToday(){const d=agLoad(),k=agDay();return d.days[k]||(d.days[k]={eras:[],buys:[],tour:0,show:0})}
function agRec(kind,v){if(!AG16.on)return;const T=agToday();
 if(kind==='era'){if(v!=='now'&&!T.eras.includes(v))T.eras.push(v);else return}
 else if(kind==='buy'){if(!v||!v.n)return;if(T.buys.length>=12)T.buys.shift();T.buys.push(v)}
 else if(kind==='tour'){if(T.tour)return;T.tour=1}else if(kind==='show'){if(T.show)return;T.show=1}
 AG16.st.rec++;agSave()}
// the most recent earlier day (within the 7 kept)
function agPrev(){const d=agLoad(),today=agDay();const K=Object.keys(d.days).filter(k=>k<today).sort();if(!K.length)return null;const k=K[K.length-1];return{k,gap:Math.round((Date.parse(today)-Date.parse(k))/864e5),D:d.days[k]}}
const AGL={ko:{y:'어제',p:'지난번에',food:'{t} {0} 드셨다면서요? 오늘은 우리 집 것도 맛보세요~',goods:'{t} {0} 사셨다면서요? 시장에 소문났어요~',
  era:'{t} 옛날 남대문 다녀오셨다면서요? 그땐 어땠어요?',e97:'{t} 1897년 남대문까지 다녀오셨다고요? 그땐 성벽도 있었다던데!',tour:'{t} 해설 들으며 한 바퀴 도셨죠? 오늘은 천천히 구경하세요.',show:'{t} 광장 공연 보셨어요? 사람 엄청 많았죠!'},
 en:{y:'yesterday',p:'last time',food:'I hear you had {0} {t}? Try ours today~',goods:'I hear you bought {0} {t}? Word gets around the market~',
  era:'I hear you went back to old Namdaemun {t}? What was it like?',e97:'You went all the way back to 1897 {t}? They say the city wall still stood then!',tour:'You did the guided walk {t}, right? Take it slow today.',show:'Did you catch the show on the plaza {t}? What a crowd!'},
 ja:{y:'昨日',p:'この前',food:'{t}{0}を食べたんだって?今日はうちのも味見してね〜',goods:'{t}{0}を買ったんだって?市場で評判だよ〜',
  era:'{t}昔の南大門に行ってきたんだって?どうだった?',e97:'{t}1897年の南大門まで行ったって?その頃は城壁もあったらしいね!',tour:'{t}ガイドと一回りしたよね?今日はゆっくり見てってね。',show:'{t}広場のライブ見た?すごい人だったね!'},
 zh:{y:'昨天',p:'上次',food:'听说你{t}吃了{0}?今天也尝尝我们家的吧~',goods:'听说你{t}买了{0}?市场里都传开了~',
  era:'听说你{t}去了从前的南大门?那时候怎么样?',e97:'你{t}一直回到1897年的南大门了?听说那时还有城墙呢!',tour:'你{t}跟着讲解转了一圈吧?今天慢慢逛。',show:'你{t}看了广场的演出吗?人可多了!'}};
function agL(){return AGL[LANG]||AGL.ko}
function agVend(V){return V&&(V.act==='vend'||V.act==='cook'||V.act==='staff')}
// step 1, know: what this keeper could have heard about you
function agKnow(V,P){const F=[];const D=P.D,k=V.k14||null;
 for(const b of D.buys){if(k&&b.k===k)continue;F.push({id:'buy:'+b.n,kind:b.c==='food'?'food':'goods',arg:b.n,rel:(b.c==='food')===(V.act==='cook')?.5:.2})}
 for(const e of D.eras)F.push({id:'era:'+e,kind:e==='1897'?'e97':'era',rel:.35});
 if(D.tour)F.push({id:'tour',kind:'tour',rel:.25});if(D.show)F.push({id:'show',kind:'show',rel:.45});return F}
// step 2, plan: score by salience
function agPlan(V,P){const told=agLoad().told[agDay()]||[];let best=null,bs=-1;const rec=P.gap<=1?.5:P.gap<4?.3:.15;
 for(const f of agKnow(V,P)){if(told.includes(f.id))continue;const s=rec+f.rel+rnd()*.2;if(s>bs){bs=s;best=f}}return best}
// step 3, say
function agSay(V,f,P){const L=agL(),t=P.gap<=1?L.y:L.p;let s=L[f.kind].replace('{t}',t);if(f.arg)s=s.replace('{0}',typeof TC==='function'?TC(f.arg):f.arg);
 try{rx10Do(V,'face',3,0);rx10Do(V,'nod',1.1,.3)}catch(e){}V.pk='offer';V.pt=2.5;emote(V,s,2.6,1);
 const d=agLoad(),k=agDay();(d.told[k]=d.told[k]||[]).push(f.id);agSave();AG16.st.said++;AG16.n++;AG16.last=s;try{if(window.DR15)DR15.told.add(V)}catch(e){}}
function ag16Tick(){if(!AG16.on||!player)return;const now=Date.now();if(now<AG16.nt)return;AG16.nt=now+500;const t0=performance.now();
 try{if(window.DS14&&DS14.S&&DS14.M&&DS14.M[0]&&DS14.M[0].g.visible&&!agToday().show){const q=DS14.M[0].g.position;if(Math.hypot(q.x-pos.x,q.z-pos.z)<28)agRec('show')}}catch(e){}
 if(era!=='now'||drive||ride||window.__in||(typeof tour!=='undefined'&&tour)||AG16.n>=2||now<AG16.mt)return;
 const P=agPrev();if(!P)return;let best=null,bd=4.2;
 for(const V of idlers){if(!agVend(V)||!V.g.visible||AG16.said.has(V))continue;const p=V.g.position,d=Math.hypot(p.x-pos.x,p.z-pos.z);if(d<bd){bd=d;best=V}}
 if(!best)return;AG16.said.add(best);
 if(best.k14&&window.MEM14&&MEM14.seen.has(best.k14)){AG16.st.skip++;return}
 const f=agPlan(best,P);if(!f){AG16.st.skip++;return}AG16.mt=now+40000;setTimeout(()=>SAFE(()=>{if(best.g.visible)agSay(best,f,P)}),700);AG16.ms=performance.now()-t0}
{const _e=emo9Tick;emo9Tick=function(dt,t){_e(dt,t);SAFE(()=>ag16Tick())}}
{const _s=setEra;setEra=function(id){const r=_s.apply(this,arguments);try{agRec('era',id)}catch(e){}return r}}
{const _t=startTour;startTour=function(){const r=_t.apply(this,arguments);try{agRec('tour')}catch(e){}return r}}
function agShop(){try{if(typeof openPos!=='undefined'&&openPos){let best=null,bd=6;for(const n of idlers){if(!agVend(n)||!n.g.visible)continue;const dd=Math.hypot(n.g.position.x-openPos[0],n.g.position.z-openPos[1]);if(dd<bd){bd=dd;best=n}}return best}}catch(e){}return null}
function agBuy(id){const V=agShop();const n=rawName(id);if(!n)return;agRec('buy',{n,k:V?(V.k14||((V.era8||era)+':'+Math.round(V.g.position.x)+','+Math.round(V.g.position.z))):'',c:V&&V.act==='cook'?'food':'goods'})}
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b.apply(this,arguments);try{if(wallet<w0)agBuy(id)}catch(e){}return r}}
{const _c=buyCart;buyCart=function(){const ids=typeof selIds==='function'?selIds():[],w0=wallet;const r=_c.apply(this,arguments);try{if(wallet<w0)ids.forEach(agBuy)}catch(e){}return r}}
if(typeof h50Buy==='function'){const _h=h50Buy;h50Buy=function(id){const w0=wallet;const r=_h.apply(this,arguments);try{if(wallet<w0)agBuy(id)}catch(e){}return r}}
// test hooks: AG16.fake(gap) writes a past day, AG16.reset() clears this visit's limits
AG16.fake=(gap,D)=>{const d=agLoad();d.days[agDay(gap||1)]=D||{eras:['1897'],buys:[{n:'호떡',k:'x',c:'food'},{n:'스카프',k:'y',c:'goods'}],tour:1,show:1};d.told={};agSave()};
AG16.reset=()=>{AG16.said.clear();AG16.n=0;AG16.mt=0;AG16.nt=0;try{MEM14.seen.clear()}catch(e){}};AG16.dump=()=>agLoad();AG16.sum=()=>({st:AG16.st,last:AG16.last,today:agToday(),ms:+AG16.ms.toFixed(3)});
