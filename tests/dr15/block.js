// ---------- v10.189 DR15: the market's day (NPC 3-3, user pick 2026-12-23 "시장의 하루 일과") ----------
// The game had no clock, only the day / dusk / night button. A market clock now runs while it is day: it starts at the player's own
// hour (8–17; outside that, 10 o'clock) and moves one hour every 150 s, stopping at 17. Dusk is closing time (18 h), night is after hours,
// and coming back to day from night is the next morning (8 h). Stall keepers do the work of the hour, one small thing at a time near you:
// open (set out goods, greet the neighbour, the day's first sale "마수걸이"), lunch (ask if you have eaten, take turns to eat),
// the afternoon lull (stretch, yawn), dusk (clear-out calls "떨이요"), night (count the takings, "내일 또 오세요").
// Busy hours change nothing (the normal market). Stage 4: this is the time-of-day goal a slower mind would plan around.
const DR15={on:1,log:[],h:8,ph:'',nt:0,cd:new Map(),told:new Set(),first:new Set(),last:'',st:{open:0,lunch:0,lull:0,close:0,night:0,me:0,masu:0,toast:0},ms:0};window.DR15=DR15;
{const d=new Date(),hr=d.getHours()+d.getMinutes()/60;DR15.h=hr>=8&&hr<17?hr:10}
const DRL={
 ko:{now:{open:['자, 오늘 장사 시작합니다!','물건 좀 내놓고요…','오늘도 잘 부탁해요~'],nb:'일찍 나오셨네요!',me:'어서 오세요, 오늘 첫 손님이세요?',masu:'마수걸이 고마워요! 오늘 장사 잘 되겠네.',
   lunch:['교대로 밥 먹고 올게요~','점심 뭐 시켜 먹지?','밥 먹고 합시다!'],lme:'점심은 드셨어요?',lkid:'밥은 먹었니?',lull:['아함~ 한가하네.','손님이 좀 뜸하네요.','잠깐 허리 좀 펴고…'],
   close:['떨이요, 떨이!','마지막이에요, 싸게 드려요!','이제 정리합니다~'],cme:'떨이니까 싸게 드릴게요!',night:['오늘 장사 끝!','하나, 둘… 오늘 얼마 벌었나.','이제 들어가야지.'],nme:'오늘은 끝났어요, 내일 또 오세요!'},
  e1897:{open:['자, 장 섰소!','물건 펼쳐 놓고…','오늘도 잘 팔려야 할 텐데.'],nb:'일찍 나왔구려!',me:'어서 오시오, 첫 손님이시구려.',masu:'마수걸이 고맙소! 오늘 장사 잘되겠소.',
   lunch:['요기 좀 하고 하세.','국밥이나 한 그릇 할까.','밥 먹고 합시다.'],lme:'요기는 하셨소?',lkid:'밥은 먹었느냐?',lull:['아함, 한가하구먼.','손님이 뜸하오.','허리 좀 펴고…'],
   close:['떨이요, 떨이!','파장이오, 싸게 드리리다!','이제 거둬야겠소.'],cme:'파장이니 싸게 드리리다.',night:['오늘 장 끝났소.','하나, 둘… 엽전을 세어 보세.','이제 들어가야지.'],nme:'장 파했소, 내일 또 오시오.'},
  old:{open:['자, 장사 시작합니다!','물건 좀 내놓고요…','오늘도 잘 부탁해요~'],nb:'일찍 나왔네요!',me:'어서 와요, 오늘 첫 손님이네.',masu:'마수걸이 고마워요! 오늘 잘 되겠네.',
   lunch:['교대로 밥 먹고 올게요.','국수나 한 그릇 할까.','밥 먹고 합시다!'],lme:'점심은 먹었어요?',lkid:'밥은 먹었니?',lull:['아함~ 한가하네.','손님이 뜸하네요.','허리 좀 펴고…'],
   close:['떨이요, 떨이!','마지막이에요, 싸게 줄게요!','이제 정리합니다~'],cme:'떨이니까 싸게 줄게요!',night:['오늘 장사 끝!','하나, 둘… 오늘 얼마 벌었나.','이제 들어가야지.'],nme:'오늘은 끝났어요, 내일 또 와요!'}},
 en:{open:['Right, open for business!','Setting out the goods…','Here\'s to a good day!'],nb:'You\'re early today!',me:'Welcome, my first customer today?',masu:'My first sale of the day, thank you! It\'ll be a good day.',
  lunch:['Taking turns for lunch~','What shall we order for lunch?','Let\'s eat first!'],lme:'Have you had lunch?',lkid:'Have you eaten, kiddo?',lull:['Yawn~ quiet today.','Not many customers now.','Just stretching my back…'],
  close:['Clearance! Everything must go!','Last ones, cheap!','Packing up now~'],cme:'Closing time, I\'ll give you a good price!',night:['That\'s it for today!','One, two… how did we do today?','Time to head home.'],nme:'We\'re closed, come back tomorrow!'},
 ja:{open:['さあ、今日も開店!','品物を並べて…','今日もよろしく〜'],nb:'早いですね!',me:'いらっしゃい、今日の最初のお客さん?',masu:'今日の初売り、ありがとう!いい日になりそう。',
  lunch:['交代でお昼に行ってきます〜','お昼、何にしよう?','まずは腹ごしらえ!'],lme:'お昼は食べました?',lkid:'ごはん食べた?',lull:['ふあ〜、ひまだね。','お客さんが少ないね。','ちょっと腰を伸ばして…'],
  close:['売り尽くし、売り尽くし!','最後だよ、安くするよ!','そろそろ片付けます〜'],cme:'閉店前だから安くするよ!',night:['今日の商売はおしまい!','ひとつ、ふたつ…今日の売り上げは。','そろそろ帰ろう。'],nme:'今日はおしまい、また明日ね!'},
 zh:{open:['来,今天开张啦!','先把货摆出来…','今天也多多关照~'],nb:'今天来得真早!',me:'欢迎,是今天第一位客人吗?',masu:'今天的头一笔生意,谢谢!今天准顺。',
  lunch:['轮流去吃午饭~','午饭吃什么呢?','先吃饭再说!'],lme:'吃过午饭了吗?',lkid:'小朋友吃饭了吗?',lull:['哈~今天真清闲。','客人少了点。','伸伸腰…'],
  close:['清仓啦,清仓!','最后几个,便宜卖!','准备收摊啦~'],cme:'快收摊了,给你便宜点!',night:['今天的生意结束啦!','一、二…今天赚了多少。','该回家了。'],nme:'今天收摊了,明天再来!'}};
const DRT={ko:{open:'🕗 아침, 가게들이 문을 여는 시간이에요',lunch:'🍚 점심때, 상인들이 교대로 밥을 먹어요',lull:'☕ 오후, 시장이 잠깐 한가해요',close:'🌇 파장 무렵, 떨이를 외쳐요',night:'🌙 장이 파했어요. 상인들이 하루를 정리해요'},
 en:{open:'🕗 Morning: the stalls are opening',lunch:'🍚 Lunchtime: keepers take turns to eat',lull:'☕ Afternoon: a quiet spell in the market',close:'🌇 Closing time: clearance calls',night:'🌙 The market is closed; keepers wrap up the day'},
 ja:{open:'🕗 朝、お店が開く時間です',lunch:'🍚 お昼、商人たちが交代で食事します',lull:'☕ 午後、市場が少しひまになります',close:'🌇 閉店前、売り尽くしの声',night:'🌙 市場が閉まり、商人たちが一日を締めくくります'},
 zh:{open:'🕗 早上,店铺开门了',lunch:'🍚 午饭时间,商贩轮流吃饭',lull:'☕ 下午,市场有点清闲',close:'🌇 快收摊了,大声清仓',night:'🌙 市场关门了,商贩们在收拾一天'}};
function drSay(V,s,d,g){emote(V,s,d,g);DR15.log.push(s);if(DR15.log.length>30)DR15.log.shift()}
function drLines(){const L=LANG!=='ko'&&DRL[LANG];if(L)return L;const K=DRL.ko;return era==='1897'?K.e1897:era==='now'?K.now:K.old}
function drPhase(){if(night||ENV9.nightK>.5)return'night';if(ENV9.duskT)return'close';const h=DR15.h;return h<10.5?'open':h<12?'busy':h<13.5?'lunch':h<15?'lull':'busy'}
function drVend(V){return V&&(V.act==='vend'||V.act==='cook'||V.act==='staff')}
function drPose(V,ks){const M=MODES[V.act];const k=ks[Math.floor(rnd()*ks.length)];if(M&&M.includes(k)){V.pk=k;V.pt=3+rnd()*2}}
const drPick=a=>a[Math.floor(rnd()*a.length)];
function drKid(){try{return rx11Me().k==='kid'}catch(e){return false}}
// clock and phase; one small piece of the hour's work near the player every 7–12 s (phone 10–15 s)
function dr15Tick(dt){if(!DR15.on||!player)return;const t0=performance.now();
 if(!night&&!ENV9.duskT)DR15.h=Math.min(17,DR15.h+dt/150);
 if(night&&!DR15.wasN)DR15.wasN=1;if(!night&&DR15.wasN&&ENV9.nightK<.5){DR15.wasN=0;DR15.h=8;DR15.first.clear()}
 const ph=drPhase();if(ph!==DR15.ph){const old=DR15.ph;DR15.ph=ph;DR15.told.clear();
  if(old&&ph!=='busy'&&!(typeof tour!=='undefined'&&tour)&&!window.__in){const T=DRT[LANG]||DRT.ko;try{toast(T[ph]);DR15.st.toast++}catch(e){}}}
 if(drive||ride||window.__in||(typeof tour!=='undefined'&&tour))return;
 const now=Date.now();
 // the player walks up to a keeper: a word for the hour, once per keeper per phase and at most one every 12 s (1897 stalls stand close) (not when MEM14 just greeted them)
 if(ph!=='busy'&&ph!=='lull'){let best=null,bd=4.2;for(const V of idlers){if(!drVend(V)||!V.g.visible)continue;const p=V.g.position,d=Math.hypot(p.x-pos.x,p.z-pos.z);if(d<bd&&!DR15.told.has(V)){bd=d;best=V}}
  if(best&&now>(DR15.mt||0)){DR15.mt=now+12000;DR15.told.add(best);const k14=best.k14;if(!(k14&&window.MEM14&&MEM14.seen.has(k14))){const L=drLines(),s=ph==='open'?(DR15.first.has(best)?null:L.me):ph==='lunch'?(drKid()?L.lkid:L.lme):ph==='close'?L.cme:L.nme;
   if(s){try{rx10Do(best,'face',2.6,0);rx10Do(best,'nod',1.1,.3)}catch(e){}drSay(best,s,2.3,1);DR15.st.me++}}}}
 if(now<DR15.nt)return;DR15.nt=now+(COARSE?10000:7000)+rnd()*5000;if(ph==='busy')return;
 const C=[];for(const V of idlers){if(!drVend(V)||!V.g.visible||V.n13||V.ev9)continue;const p=V.g.position,d=Math.hypot(p.x-pos.x,p.z-pos.z);if(d<26&&d>2&&now>(DR15.cd.get(V)||0))C.push(V)}
 if(!C.length){DR15.ms=performance.now()-t0;return}const V=drPick(C);DR15.cd.set(V,now+55000+rnd()*30000);const L=drLines();
 if(ph==='open'){drPose(V,['fold','count','offer']);if(rnd()<.35){let nb=null,nd=12;for(const W of C){if(W===V)continue;const d=W.g.position.distanceTo(V.g.position);if(d<nd){nd=d;nb=W}}
   if(nb){drSay(V,L.nb,2,0);setTimeout(()=>SAFE(()=>{try{rx10Do(nb,'nod',1.1,0)}catch(e){}}),900)}else drSay(V,drPick(L.open),2,0)}else drSay(V,drPick(L.open),2,0)}
 else if(ph==='lunch'){drPose(V,['chin','look']);drSay(V,drPick(L.lunch),2,0)}
 else if(ph==='lull'){drPose(V,['chin','fold','look']);drSay(V,drPick(L.lull),2,0)}
 else if(ph==='close'){drPose(V,['call','fold','offer']);drSay(V,drPick(L.close),2.1,0)}
 else{drPose(V,['count','fold']);drSay(V,drPick(L.night),2,0)}
 DR15.st[ph]++;DR15.last=ph;DR15.ms=performance.now()-t0}
{const _e=emo9Tick;emo9Tick=function(dt,t){_e(dt,t);SAFE(()=>dr15Tick(Math.min(dt,.1)))}}
// the day's first sale at a stall in the morning: "마수걸이"
function drShop(){try{if(typeof openPos!=='undefined'&&openPos){let best=null,bd=6;for(const n of idlers){if(!drVend(n)||!n.g.visible)continue;const dd=Math.hypot(n.g.position.x-openPos[0],n.g.position.z-openPos[1]);if(dd<bd){bd=dd;best=n}}return best}}catch(e){}return null}
function drBought(V){if(!V||!DR15.on)return;if(drPhase()==='open'&&!DR15.first.has(V)){DR15.first.add(V);DR15.told.add(V);setTimeout(()=>SAFE(()=>{if(V.g.visible){try{rx10Do(V,'bow',1.3,0,{deep:.3})}catch(e){}drSay(V,drLines().masu,2.6,1);DR15.st.masu++}}),2700)}else DR15.first.add(V)}
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b.apply(this,arguments);try{if(wallet<w0)drBought(drShop())}catch(e){}return r}}
{const _c=buyCart;buyCart=function(){const w0=wallet;const r=_c.apply(this,arguments);try{if(wallet<w0)drBought(drShop())}catch(e){}return r}}
if(typeof h50Buy==='function'){const _h=h50Buy;h50Buy=function(id){const w0=wallet;const r=_h.apply(this,arguments);try{if(wallet<w0)drBought(drShop()||(typeof h50VendorAt==='function'&&h50VendorAt()))}catch(e){}return r}}
// test hooks
DR15.set=h=>{DR15.h=h;DR15.ph='';DR15.nt=0};DR15.force=()=>{DR15.nt=0;DR15.cd.clear()};DR15.near=()=>{DR15.told.clear();DR15.first.clear()};DR15.buy=()=>{const V=idlers.filter(drVend).filter(v=>v.g.visible).sort((a,b)=>a.g.position.distanceTo(pos)-b.g.position.distanceTo(pos))[0];drBought(V);return!!V};
DR15.sky=k=>{if(k==='night'){ENV9.duskT=0;setNight(true)}else{setNight(false);ENV9.duskT=k==='dusk'?1:0;ENV9.lab=''}};DR15.sum=()=>({h:+DR15.h.toFixed(2),ph:drPhase(),st:DR15.st,ms:+DR15.ms.toFixed(3)});
