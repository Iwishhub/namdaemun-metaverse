// 남대문 메타버스 앱 층 (APP1): 설치형 웹앱(PWA) 등록, 실행 환경 판별, 보상형 광고 '덤 받기'.
// 광고 계정이 없으면 덤 버튼은 숨는다. 시험할 때는 주소 끝에 ?adtest=1 을 붙이면 5초짜리 가짜 광고가 나온다.
// 실제 광고를 켜려면 index.html 에서 이 파일보다 먼저 window.NDM_ADS={h5:'ca-pub-...'} 를 넣는다(Google H5 게임 광고).
(()=>{
const Q=new URLSearchParams(location.search);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// 1) 설치형 웹앱: https 에서만 서비스 워커를 등록한다(파일로 열 때는 건너뜀).
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

// 2) 실행 환경: 웹 / 설치형 웹앱 / 토스 미니앱 / 앱(Capacitor)
const platform=window.Capacitor?'capacitor':/AppsInToss|TossApp/i.test(navigator.userAgent)?'toss':(matchMedia('(display-mode: standalone)').matches||navigator.standalone)?'pwa':'web';

// 3) 광고 공급자. 하나만 고른다.
const CFG=window.NDM_ADS||{};
// 시험용 가짜 광고: 공개판(github.io)에서는 절대 켜지지 않는다. 개발판(그 밖의 주소)은 진짜 광고 계정이 없으면 기본으로 켜진다.
const isPublic=/github\.io$/.test(location.hostname);
const testMode=!isPublic&&(Q.get('adtest')==='1'||LS.get('ndm-adtest',false)||!(CFG.h5&&/^ca-pub-\d+$/.test(CFG.h5)));
let provider=null;
if(testMode)provider='mock';
else if(CFG.h5&&/^ca-pub-\d+$/.test(CFG.h5)){
  provider='h5';
  const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+CFG.h5;
  s.dataset.adFrequencyHint=CFG.freq||'120s';
  if(CFG.test)s.dataset.adbreakTest='on';
  document.head.appendChild(s);
  window.adsbygoogle=window.adsbygoogle||[];
  window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};
  adConfig({preloadAdBreaks:'on',sound:'on'});
}

// 4) 덤 규칙(EC1, 2026-12-19 사용자 결정 '가격 유지, 수입 조정'): 하루 5번, 한 번에 5,000원, 다음 덤까지 2분. 어린이 캐릭터에게는 광고를 권하지 않는다.
const RULE={reward:5000,daily:5,cool:120e3,allowance:5000,fullPlays:3,afterRate:1/3};
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
const st=()=>{const s=LS.get('ndm-dum',{});if(s.day!==today())return{day:today(),n:0,last:0};return s};
const G=()=>window.NDMGame||{};
const kid=()=>{try{return !!(G().kid&&G().kid())}catch(e){return false}};
const lang=()=>{try{return G().lang()}catch(e){return 'ko'}};
const T={
 btn:['🎁 덤','🎁 Bonus','🎁 おまけ','🎁 赠品'],
 title:['광고 보고 덤 받기','Watch an ad for a bonus','広告を見ておまけをもらう','看广告领赠品'],
 ask:['상인이 덤을 챙겨 줘요. 짧은 광고를 끝까지 보면 게임 돈 {0}을 받아요. 오늘 {1}번 남았어요.','A merchant has a bonus for you. Watch a short ad to the end to get {0} in game money. {1} left today.','商人がおまけをくれます。短い広告を最後まで見るとゲームのお金{0}がもらえます。今日はあと{1}回。','商人送你赠品。看完一段短广告可得游戏币{0}。今天还剩{1}次。'],
 note:['게임 돈은 진짜 돈으로 바꿀 수 없어요.','Game money cannot be exchanged for real money.','ゲームのお金は本物のお金に換えられません。','游戏币不能兑换真钱。'],
 go:['광고 보기','Watch ad','広告を見る','看广告'],no:['다음에','Not now','あとで','下次吧'],
 wait:['다음 덤은 {0}초 뒤에 받을 수 있어요.','Next bonus in {0} s.','次のおまけまであと{0}秒。','{0}秒后可再领。'],
 done:['오늘 덤은 다 받았어요. 내일 또 와요.','That is all the bonuses for today. Come back tomorrow.','今日のおまけは全部もらいました。また明日。','今天的赠品领完了，明天再来。'],
 none:['지금은 보여 줄 광고가 없어요. 잠시 뒤에 다시 해 보세요.','No ad is available right now. Try again later.','今は広告がありません。しばらくして試してください。','现在没有广告，请稍后再试。'],
 skip:['광고를 끝까지 보지 않아 덤은 다음 기회에.','The ad was closed early, so no bonus this time.','広告を最後まで見なかったので、おまけはまた今度。','广告没看完，下次再领。'],
 why:['광고 덤','Ad bonus','広告のおまけ','广告赠品'],
 askLow:['돈이 모자라요. 상인이 덤을 챙겨 준대요. 짧은 광고를 끝까지 보면 {0}을 받아요. 오늘 {1}번 남았어요.','Not enough money. A merchant offers a bonus: watch a short ad to the end for {0}. {1} left today.','お金が足りません。商人がおまけをくれます。短い広告を最後まで見ると{0}。今日はあと{1}回。','钱不够。商人送你赠品：看完一段短广告可得{0}。今天还剩{1}次。'],
 dblT:['미션 보상 두 배로','Double the mission reward','ミッション報酬を2倍に','任务奖励翻倍'],
 dbl:['미션 보상 {0}을 받았어요. 짧은 광고를 끝까지 보면 {0}을 한 번 더 받아요.','You got {0} for the mission. Watch a short ad to the end to get {0} more.','ミッション報酬{0}をもらいました。短い広告を最後まで見るともう{0}もらえます。','任务奖励{0}已到账。看完一段短广告可再得{0}。'],
 dblWhy:['미션 보상 두 배','Mission reward doubled','ミッション報酬2倍','任务奖励翻倍'],
 allow:['오늘의 장보기 용돈','Today\'s shopping allowance','今日のお小遣い','今日零花钱'],
 mock:['광고 자리 (시험용)','Ad slot (test)','広告枠（テスト）','广告位（测试）'],
 close:['닫기','Close','閉じる','关闭']};
const L=()=>({ko:0,en:1,ja:2,zh:3}[lang()]??0);
const t=(k,...a)=>T[k][L()].replace(/\{(\d)\}/g,(m,i)=>a[i]);
const wonS=n=>{try{return G().won(n)}catch(e){return n.toLocaleString()+'원'}};

function mockAd(){return new Promise(res=>{
  const o=document.createElement('div');o.id='dumAd';
  o.innerHTML=`<div class="dumAdBox"><b>${t('mock')}</b><span id="dumAdT">5</span><button id="dumAdX">${t('close')}</button></div>`;
  document.body.appendChild(o);const t0=Date.now();let ok=false;
  const iv=setInterval(()=>{const n=5-Math.floor((Date.now()-t0)/1000);const e=o.querySelector('#dumAdT');if(e)e.textContent=n>0?n:'✓';if(n<=0){ok=true;clearInterval(iv)}},250);
  o.querySelector('#dumAdX').onclick=()=>{clearInterval(iv);o.remove();res(ok||Date.now()-t0>=5000?'viewed':'dismissed')};
})}
function h5Ad(){return new Promise(res=>{let shown=false,out='none';
  adBreak({type:'reward',name:'dum',
    beforeReward(show){shown=true;show()},
    adViewed(){out='viewed'},adDismissed(){out='dismissed'},
    adBreakDone(){res(shown?out:'none')}});
})}
function showRewarded(){return provider==='mock'?mockAd():provider==='h5'?h5Ad():Promise.resolve('none')}

function toast(msg){const d=document.createElement('div');d.className='dumToast';d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
function canAd(){const s=st();return provider&&!kid()&&s.n<RULE.daily&&Date.now()>=s.last+RULE.cool}
// o: {title, body, amount, why, count:false면 하루 덤 횟수에 넣지 않음}
function ask(o){o=o||{};const amt=o.amount||RULE.reward;
  const s=st();if(o.count!==false){if(s.n>=RULE.daily)return toast(t('done'));
  const left=Math.ceil((s.last+RULE.cool-Date.now())/1000);if(left>0)return toast(t('wait',left))}
  const opt=o;o=document.createElement('div');o.id='dumAsk';
  o.innerHTML=`<div class="dumBox"><h3>${opt.title||t('title')}</h3><p>${opt.body||t('ask',wonS(amt),RULE.daily-s.n)}</p><small>${t('note')}</small><div><button class="pri" id="dumGo">${t('go')}</button><button id="dumNo">${t('no')}</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#dumNo').onclick=()=>o.remove();
  o.querySelector('#dumGo').onclick=async()=>{o.remove();
    // 광고 동안 게임 소리(배경음악·대사)를 멈췄다가 되돌린다.
    let ac=null;try{const a=G().ac&&G().ac();ac=a&&a.state==='running'?a:null;if(ac)ac.suspend();speechSynthesis&&speechSynthesis.cancel()}catch(e){}
    const r=await showRewarded();
    try{if(ac)ac.resume()}catch(e){}
    if(r==='viewed'){if(opt.count!==false){const s2=st();s2.n++;s2.last=Date.now();LS.set('ndm-dum',s2)}try{G().earn(amt,opt.why||t('why'))}catch(e){}}
    else toast(t(r==='dismissed'?'skip':'none'));refresh()};
}
// 5) 후원 버튼: window.NDM_SUPPORT=[{label:'토스로 후원',url:'https://toss.me/...'},{label:'Ko-fi',url:'https://ko-fi.com/...'}].
//    링크가 없으면 공개판에서는 숨고, 개발판에서는 '준비 중' 안내로 보인다. 후원은 게임 속 혜택과 관계없다.
const SUP=(window.NDM_SUPPORT||[]).filter(x=>x&&/^https:\/\//.test(x.url));
Object.assign(T,{sbtn:['💛 후원','💛 Support','💛 応援','💛 支持'],
 stitle:['남대문 메타버스 응원하기','Support Namdaemun Metaverse','南大門メタバースを応援','支持南大门元宇宙'],
 sbody:['재미있게 둘러보셨다면 후원으로 응원해 주세요. 더 많은 골목과 시대를 만드는 데 씁니다. 후원해도 게임 속 혜택은 없어요.','If you enjoyed the walk, you can support us. It helps build more alleys and eras. Support gives no in-game perks.','楽しんでいただけたら応援してください。路地や時代を増やすのに使います。ゲーム内の特典はありません。','如果喜欢，欢迎支持我们，用于制作更多街巷和年代。支持不会带来游戏内奖励。'],
 snone:['(개발판 시험) 후원 링크를 아직 넣지 않았어요.','(Dev test) No support link yet.','（開発版テスト）応援リンクはまだありません。','（开发版测试）还没有支持链接。']});
function support(){const o=document.createElement('div');o.id='dumAsk';
  const links=SUP.map(x=>`<a class="pri" href="${x.url.replace(/"/g,'&quot;')}" target="_blank" rel="noopener">${x.label.replace(/[<>&]/g,'')}</a>`).join('');
  o.innerHTML=`<div class="dumBox"><h3>${t('stitle')}</h3><p>${t('sbody')}</p>${links?'':`<small>${t('snone')}</small>`}<div>${links}<button id="dumNo">${t('close')}</button></div></div>`;
  document.body.appendChild(o);o.onclick=e=>{if(e.target===o||e.target.id==='dumNo'||e.target.tagName==='A')o.remove()}}
let sbtn=null;
let btn=null;
function refresh(){if(tbtn)tbtn.textContent=t('tbtn');if(sbtn){sbtn.textContent=t('sbtn');sbtn.title=t('stitle');sbtn.hidden=!SUP.length&&isPublic}
  if(!btn)return;btn.textContent=t('btn');btn.title=t('title');btn.hidden=!provider||kid()||st().n>=RULE.daily}
function mount(){const w=document.getElementById('bWallet');if(!w||btn)return;
  btn=document.createElement('button');btn.id='bDum';btn.onclick=()=>ask();w.after(btn);
  sbtn=document.createElement('button');sbtn.id='bSup';sbtn.onclick=support;btn.after(sbtn);
  tbtn=document.createElement('button');tbtn.id='bToday';tbtn.onclick=()=>TD.open();w.before(tbtn);refresh();setInterval(refresh,4000)}
const css=document.createElement('style');css.textContent=`#bDum{color:#a66f00;font-weight:700}#bSup{color:#c4302b}#bDum[hidden],#bSup[hidden]{display:none}.dumBox a{flex:1;padding:10px;border-radius:10px;text-align:center;text-decoration:none;background:#c4302b;color:#fff}
#dumAsk,#dumAd{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#0006}
.dumBox{background:#fff;border-radius:14px;padding:18px 20px;width:min(340px,88vw);box-shadow:0 10px 30px #0004}.dumBox h3{margin:0 0 6px;font-size:17px}.dumBox p{margin:0 0 6px}.dumBox small{color:#6f6c66}.dumBox div{display:flex;gap:8px;margin-top:12px}.dumBox button{flex:1;padding:10px;border-radius:10px;background:#f0eee9}.dumBox .pri{background:#c4302b;color:#fff}
.dumAdBox{background:#222;color:#fff;border-radius:12px;width:min(420px,90vw);aspect-ratio:16/9;display:grid;place-items:center;gap:6px;padding:14px}.dumAdBox span{font-size:34px;font-weight:900}.dumAdBox button{padding:8px 16px;border-radius:8px;background:#fff;color:#111}
.dumToast{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:61;background:#111d;color:#fff;padding:9px 14px;border-radius:10px;font-size:14px;max-width:86vw}`;
document.head.appendChild(css);
if(document.readyState==='loading')addEventListener('DOMContentLoaded',mount);else mount();

// 6) 수입 조정(EC1). index.html의 earn() 첫머리가 window.NDMEarnFilter를 부른다.
//  - 반복해서 할 수 있는 미니게임 보상: 하루 같은 게임 처음 3판은 그대로, 그 뒤로는 1/3.
//  - 미션 완료: 광고를 보면 같은 금액을 한 번 더(하루 덤 횟수와 별개, 어린이 제외).
//  - 하루 첫 방문 용돈은 7) 출석 도장판이 맡는다.
const REPEAT=new Set(['호떡 굽기','도떼기 경매','군복 염색','지게 배달','전차 운행','가게 찾기','사진 스탬프','달리기 성공']);
let inFilter=false;
window.NDMEarnFilter=function(n,why){if(inFilter)return n;
  if(REPEAT.has(why)){const g=LS.get('ndm-ec1',{});if(g.day!==today()){g.day=today();g.c={}}g.c[why]=(g.c[why]||0)+1;LS.set('ndm-ec1',g);
    if(g.c[why]>RULE.fullPlays)n=Math.max(100,n*RULE.afterRate)}
  if(why==='미션 완료'&&canAd()){const amt=Math.round(n/100)*100;setTimeout(()=>{if(!document.getElementById('dumAsk'))ask({title:t('dblT'),body:t('dbl',wonS(amt)),amount:amt,why:t('dblWhy'),count:false})},1800)}
  try{TD.onEarn(why)}catch(e){}
  return n};
// 돈이 모자라다는 안내가 뜨면 덤을 권한다(강요 없음, 하루 덤 횟수 안에서).
function watchToast(){const e=document.getElementById('toast');if(!e)return setTimeout(watchToast,1500);let last=0;
  new MutationObserver(()=>{const x=e.textContent||'';if(/돈이 모자라|Not enough money|お金が足りません|钱不够/.test(x)&&canAd()&&Date.now()-last>60e3&&!document.getElementById('dumAsk')){last=Date.now();setTimeout(()=>ask({body:t('askLow',wonS(RULE.reward),RULE.daily-st().n)}),900)}}).observe(e,{childList:true,characterData:true,subtree:true})}
watchToast();

// 7) 1주 차 묶음(DY1, 2026-12-20 사용자 "만들어줘"): '📅 오늘' 창 = 오늘의 부탁 3개 · 출석 도장판 · 행사 시간표 · 광고로 받는 힌트/바로 가기.
Object.assign(T,{
 tbtn:['📅 오늘','📅 Today','📅 今日','📅 今天'],ttitle:['오늘의 남대문','Namdaemun today','今日の南大門','今天的南大门'],
 req:['오늘의 부탁','Today\'s requests','今日のお願い','今日请求'],reqNote:['상인들이 매일 다른 부탁을 해요. 하나에 {0}, 셋 다 하면 {1} 더.','Merchants ask for something new every day. {0} each, {1} more for all three.','商人が毎日違うお願いをします。1つ{0}、3つ全部で{1}追加。','商人每天有不同的请求。每个{0}，全部完成再加{1}。'],
 reqDone:['부탁 들어줌','Request done','お願い達成','请求完成'],reqAll:['오늘의 부탁 모두 완료','All of today\'s requests','今日のお願いを全部達成','今日请求全部完成'],
 stamp:['출석 도장','Daily stamps','出席スタンプ','签到'],stampNote:['매일 들르면 도장을 찍어 줘요. 7일째에는 큰 용돈.','Drop by every day for a stamp. A big allowance on day 7.','毎日来るとスタンプ。7日目は大きなお小遣い。','每天来盖章，第7天有大红包。'],
 stampWhy:['출석 도장 {0}일째','Stamp day {0}','スタンプ{0}日目','签到第{0}天'],
 gapT:['도장 이어 붙이기','Keep your stamps','スタンプをつなぐ','续上签到'],gap:['어제 못 들르셔서 도장이 끊길 뻔했어요. 짧은 광고를 끝까지 보면 이어서 {0}일째 도장을 찍어 드려요. 그냥 넘기면 1일째부터 다시 시작해요.','You missed yesterday. Watch a short ad to the end to keep going with day {0}. Otherwise you start again at day 1.','昨日来られなかったのでスタンプが途切れそうです。短い広告を最後まで見ると{0}日目に続きます。見ないと1日目から。','昨天没来，签到快断了。看完短广告可续到第{0}天，否则从第1天重新开始。'],
 sched:['오늘의 행사','Today\'s events','今日の行事','今日活动'],schedNote:['숭례문 파수의식은 실제 한국 시간에 맞춰 열려요(월요일 쉼).','The Sungnyemun guard ceremony follows real Korean time (no ceremony on Mondays).','崇礼門の守門儀式は実際の韓国時間に合わせて行われます（月曜休み）。','崇礼门守门仪式按韩国实际时间举行（周一休息）。'],
 now:['지금','Now','今','现在'],soon:['{0}분 뒤','In {0} min','{0}分後','{0}分钟后'],over:['끝남','Over','終了','已结束'],monday:['오늘은 월요일이라 파수의식이 쉬어요.','No guard ceremony today (Monday).','今日は月曜日なので守門儀式はお休み。','今天周一，守门仪式休息。'],
 fest:['달빛축제(숭례문 광장, 밤)','Moonlight Festival (plaza, at night)','月明かり祭り（広場、夜）','月光节（广场，夜晚）'],festGo:['밤으로 바꿔 보기','Switch to night','夜にする','切换到夜晚'],
 help:['광고 보고 도움 받기','Help for an ad','広告を見て助けてもらう','看广告获得帮助'],
 hintB:['🐈 가장 가까운 고양이·복주머니 방향 (1분)','🐈 Nearest cat or lucky pouch (1 min)','🐈 一番近い猫・福袋の方向（1分）','🐈 最近的猫或福袋方向（1分钟）'],
 goB:['🚶 원하는 곳으로 바로 가기','🚶 Go straight to a place','🚶 行きたい場所へすぐ行く','🚶 直接去想去的地方'],
 left:['오늘 {0}번 남음','{0} left today','今日あと{0}回','今天还剩{0}次'],
 hintNone:['찾을 고양이와 복주머니가 남아 있지 않아요.','No cats or pouches left to find.','探す猫も福袋も残っていません。','没有可找的猫和福袋了。'],
 hintIn:['시대나 실내에서는 힌트를 쓸 수 없어요. 지금 시대 바깥에서 써 주세요.','Hints work outdoors in the present day only.','ヒントは現在の屋外でだけ使えます。','提示只能在现代的室外使用。'],
 cat:['고양이','Cat','猫','猫'],bok:['복주머니','Lucky pouch','福袋','福袋'],
 dirs:[['앞','오른쪽 앞','오른쪽','오른쪽 뒤','뒤','왼쪽 뒤','왼쪽','왼쪽 앞'],['ahead','ahead right','right','behind right','behind','behind left','left','ahead left'],['前','右前','右','右後ろ','後ろ','左後ろ','左','左前'],['前方','右前方','右边','右后方','后方','左后方','左边','左前方']],
 pv:['개인정보처리방침','Privacy policy','プライバシーポリシー','隐私政策'],
 pick:['어디로 갈까요?','Where to?','どこへ行きますか？','去哪里？'],close2:['닫기','Close','閉じる','关闭']});
const TQ={cat:{n:['고양이 1마리 찾기','Find 1 cat','猫を1匹見つける','找到1只猫'],need:1,why:['고양이를 찾았어요'],ok:g=>g.cats&&g.cats().length>=1},
 bok:{n:['복주머니 2개 찾기','Find 2 lucky pouches','福袋を2つ見つける','找到2个福袋'],need:2,why:['복주머니'],ok:g=>g.bags&&g.bags().length>=2},
 quiz:{n:['정보 카드 퀴즈 2문제 맞히기','Answer 2 quiz questions','クイズに2問正解','答对2道题'],need:2,why:['퀴즈 정답']},
 game:{n:['미니게임 한 판 하기','Play a mini-game','ミニゲームを1回','玩一局小游戏'],need:1,why:[...REPEAT]},
 buy:{n:['가게나 노점에서 두 번 사기','Buy twice at shops or stalls','店や屋台で2回買う','在店铺或摊位买两次'],need:2,ev:'buy'},
 era:{n:['다른 시대 둘러보기','Visit another era','別の時代を訪ねる','去另一个年代看看'],need:1,ev:'era'},
 station:{n:['회현역 5번 출구까지 걸어가 보기','Walk to Hoehyeon Station','会賢駅まで歩く','走到会贤站'],need:1,ev:'station'},
 mission:{n:['미션 하나 끝내기','Finish a mission','ミッションを1つ完了','完成一个任务'],need:1,why:['미션 완료']}};
const TDR={each:3000,all:5000,stamps:[3000,3000,5000,3000,3000,5000,20000],hint:3,go:3,total:12};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const giveRaw=(n,why)=>{inFilter=true;try{G().earn(n,why);if(TD.last.w!=null)TD.last.w=G().wallet()}catch(e){}finally{inFilter=false}};
const adCount=k=>{const a=LS.get('ndm-ads',{});return a.day===today()?(a[k]||0):0};
const adUse=k=>{let a=LS.get('ndm-ads',{});if(a.day!==today())a={day:today()};a[k]=(a[k]||0)+1;a.all=(a.all||0)+1;LS.set('ndm-ads',a)};
const adLeft=(k,cap)=>Math.max(0,Math.min(cap-adCount(k),TDR.total-adCount('all')-st().n));
async function watch(){let ac=null;try{const a=G().ac&&G().ac();ac=a&&a.state==='running'?a:null;if(ac)ac.suspend();speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const r=await showRewarded();try{if(ac)ac.resume()}catch(e){}if(r!=='viewed')toast(t(r==='dismissed'?'skip':'none'));return r==='viewed'}
const TD={
 st(){let d=LS.get('ndm-today',null);if(!d||d.day!==today()){const g=G(),pool=Object.keys(TQ).filter(k=>!TQ[k].ok||TQ[k].ok(g));let h=hash(today());const pick=[];
   while(pick.length<3&&pool.length){const i=h%pool.length;pick.push(pool.splice(i,1)[0]);h=hash(String(h))}
   d={day:today(),q:pick.map(k=>({k,c:0,done:false})),all:false};LS.set('ndm-today',d)}return d},
 bump(test){const d=TD.st();let ch=false;for(const q of d.q){const Q=TQ[q.k];if(q.done||!test(Q,q.k))continue;q.c++;ch=true;
   if(q.c>=Q.need){q.done=true;setTimeout(()=>giveRaw(TDR.each,t('reqDone')+' · '+Q.n[L()]),400)}}
   if(ch){if(!d.all&&d.q.every(q=>q.done)){d.all=true;setTimeout(()=>giveRaw(TDR.all,t('reqAll')),2200)}LS.set('ndm-today',d);TD.render()}},
 onEarn(why){if(inFilter)return;TD.bump(Q=>Q.why&&Q.why.includes(why))},
 last:{w:null,era:'now'},
 poll(){const g=G();if(!g.wallet)return;const w=g.wallet();if(TD.last.w!=null&&w<TD.last.w)TD.bump(Q=>Q.ev==='buy');TD.last.w=w;
   const e=g.era&&g.era();if(e&&e!=='now'&&TD.last.era==='now')TD.bump(Q=>Q.ev==='era');if(e)TD.last.era=e;
   if(g.pos&&g.places&&e==='now'){const p=g.pos(),gt=g.places().find(x=>x[0]==='station');if(gt&&Math.hypot(p[0]-gt[2],p[1]-gt[3])<18)TD.bump(Q=>Q.ev==='station')}},
 // 출석: 하루 한 번. 어제 빠졌으면 광고로 이어 붙이기를 권한다.
 stamp(){const g=G();if(!g.earn)return setTimeout(TD.stamp,2000);const a=LS.get('ndm-stamp',{n:0,last:null});if(a.last===today())return;
   const y=new Date(Date.now()+9*3600e3-864e5).toISOString().slice(0,10);
   const go=keep=>{a.n=keep?(a.n%7)+1:1;a.last=today();LS.set('ndm-stamp',a);giveRaw(TDR.stamps[a.n-1],t('stampWhy',a.n));TD.render()};
   if(a.last&&a.last!==y&&a.n>0&&canAd()&&adLeft('gap',1)>0){setTimeout(()=>{const o=document.createElement('div');o.id='dumAsk';
     o.innerHTML=`<div class="dumBox"><h3>${t('gapT')}</h3><p>${t('gap',(a.n%7)+1)}</p><small>${t('note')}</small><div><button class="pri" id="dumGo">${t('go')}</button><button id="dumNo">${t('no')}</button></div></div>`;
     document.body.appendChild(o);o.querySelector('#dumNo').onclick=()=>{o.remove();go(false)};o.querySelector('#dumGo').onclick=async()=>{o.remove();const ok=await watch();if(ok)adUse('gap');go(ok)}},5000)}
   else setTimeout(()=>go(a.last===y),5000)},
 sched(){const g=G(),d=new Date(Date.now()+9*3600e3),day=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes();const rows=[];
   if(day===1)rows.push(`<li>${t('monday')}</li>`);else for(const[mm,n]of(g.cer?g.cer():[])){const hh=String(Math.floor(mm/60)).padStart(2,'0')+':'+String(mm%60).padStart(2,'0');
     const s=m>=mm&&m<mm+2?`<b class="tdNow">${t('now')}</b>`:m<mm?(mm-m<=60?`<b>${t('soon',mm-m)}</b>`:''):`<span class="tdOver">${t('over')}</span>`;rows.push(`<li><span>${hh}</span> ${g.tr?g.tr(n):n} ${s}</li>`)}
   rows.push(`<li><span>🌙</span> ${t('fest')} <button id="tdNight">${t('festGo')}</button></li>`);return rows.join('')},
 render(){const box=document.getElementById('tdBox');if(!box)return;const d=TD.st(),a=LS.get('ndm-stamp',{n:0,last:null});
   const qs=d.q.map(q=>{const Q=TQ[q.k];return`<li class="${q.done?'ok':''}">${q.done?'✅':'⬜'} ${Q.n[L()]} <small>${Math.min(q.c,Q.need)}/${Q.need}</small></li>`}).join('');
   const stamps=TDR.stamps.map((r,i)=>`<span class="${i<a.n?'on':''}">${i<a.n?'🔴':i+1}<small>${wonS(r)}</small></span>`).join('');
   const hl=adLeft('hint',TDR.hint),gl=adLeft('go',TDR.go),ads=provider&&!kid();
   box.innerHTML=`<h3>${t('ttitle')}</h3><h4>${t('req')}</h4><small>${t('reqNote',wonS(TDR.each),wonS(TDR.all))}</small><ul class="tdQ">${qs}</ul>
   <h4>${t('stamp')}</h4><small>${t('stampNote')}</small><div class="tdS">${stamps}</div>
   <h4>${t('sched')}</h4><small>${t('schedNote')}</small><ul class="tdC">${TD.sched()}</ul>
   ${ads?`<h4>${t('help')}</h4><div class="tdA"><button id="tdHint" ${hl?'':'disabled'}>${t('hintB')} <small>${t('left',hl)}</small></button><button id="tdGo" ${gl?'':'disabled'}>${t('goB')} <small>${t('left',gl)}</small></button></div>`:''}
   <div class="tdF"><button id="tdMv">${t('mvB')}</button><a id="tdPv" href="privacy.html" target="_blank" rel="noopener">${t('pv')}</a><button id="tdX">${t('close2')}</button></div>`},
 open(){let o=document.getElementById('tdWrap');if(o){o.remove();return}o=document.createElement('div');o.id='tdWrap';o.innerHTML='<div id="tdBox" class="dumBox"></div>';document.body.appendChild(o);TD.render();
   o.onclick=async e=>{const id=e.target.closest('button')?.id;if(e.target===o||id==='tdX')return o.remove();
     if(id==='tdNight'){try{G().setNight(true)}catch(_){}o.remove()}
     if(id==='tdMv'){o.remove();mvOpen()}if(id==='tdHint'){o.remove();TD.hint()}if(id==='tdGo'){o.remove();TD.goPick()}}},
 async hint(){const g=G();if(g.era()!=='now'||window.__in)return toast(t('hintIn'));const targets=[...g.cats().map(p=>[...p,'cat']),...g.bags().map(p=>[...p,'bok'])];if(!targets.length)return toast(t('hintNone'));
   if(!await watch())return;adUse('hint');const el=document.createElement('div');el.className='dumToast tdHintEl';document.body.appendChild(el);const t0=Date.now();
   const iv=setInterval(()=>{const L2=G().cats().map(p=>[...p,'cat']).concat(G().bags().map(p=>[...p,'bok']));const[x,z,h]=G().pos();
     if(!L2.length||Date.now()-t0>60e3||G().era()!=='now'){clearInterval(iv);el.remove();return}
     let b=null,bd=1e9;for(const q of L2){const dd=Math.hypot(q[0]-x,q[1]-z);if(dd<bd){bd=dd;b=q}}
     let ang=Math.atan2(b[0]-x,b[1]-z)-h;ang=((ang%(2*Math.PI))+3*Math.PI)%(2*Math.PI)-Math.PI;const k=(Math.round(-ang/(Math.PI/4))+8)%8;
     el.textContent=`${b[2]==='cat'?'🐈':'🧧'} ${t(b[2])} · ${T.dirs[L()][k]} ${Math.round(bd)}m`},400)},
 goPick(){const g=G(),ids=['gate','west','station','info','galchi','kal','hotteok','scarf','daedo','main'];const P=g.places().filter(p=>ids.includes(p[0]));
   const o=document.createElement('div');o.id='dumAsk';o.innerHTML=`<div class="dumBox"><h3>${t('pick')}</h3><div class="tdP">${P.map(p=>`<button data-go="${p[0]}">${p[1]}</button>`).join('')}</div><div><button id="dumNo">${t('close2')}</button></div></div>`;
   document.body.appendChild(o);o.onclick=async e=>{const b=e.target.closest('button');if(!b&&e.target!==o)return;if(!b||b.id==='dumNo')return o.remove();o.remove();
     if(window.__in)return toast(t('hintIn'));if(!await watch())return;adUse('go');G().go(b.dataset.go)}}};
setInterval(()=>{try{TD.poll()}catch(e){}},500);
TD.stamp();
css.textContent+=`#tdWrap{position:fixed;inset:0;z-index:59;display:grid;place-items:center;background:#0005}#tdBox{max-height:86vh;overflow:auto;width:min(420px,92vw)}#tdBox h4{margin:12px 0 2px;font-size:15px}
#tdBox ul{list-style:none;margin:6px 0;padding:0}#tdBox li{padding:4px 0;border-bottom:1px solid #eee;display:flex;gap:6px;align-items:center;flex-wrap:wrap}#tdBox li small{margin-left:auto}#tdBox li.ok{color:#2c7a3a}
.tdS{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:6px 0}.tdS span{border:1px dashed #d8c8a8;border-radius:8px;text-align:center;padding:4px 0;font-weight:700;font-size:13px;display:grid}.tdS span.on{background:#fff3e6;border-style:solid}.tdS small{font-weight:400;font-size:10px;color:#6f6c66}
.tdC li span{font-variant-numeric:tabular-nums;color:#6f6c66}.tdNow{color:#c4302b}.tdOver{color:#aaa;margin-left:auto}#tdNight{margin-left:auto;padding:4px 8px;border-radius:8px;background:#2f3a37;color:#fff;font-size:12px}
.tdA{display:grid;gap:6px;margin-top:6px}.tdA button{flex:none;text-align:left;padding:9px 10px;border-radius:10px;background:#fff7e0}.tdA button[disabled]{opacity:.45}.tdA small{color:#6f6c66}
.tdP{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.tdP button{padding:9px;border-radius:10px;background:#f0eee9}.tdHintEl{top:auto;bottom:120px;font-size:16px}
#tdBox .tdF{display:flex;gap:8px;align-items:center;margin-top:12px}#tdBox .tdF button{flex:1}#tdBox a#tdPv{flex:none;background:none;color:#6f6c66;padding:0;font-size:12px;text-decoration:underline}
#bToday{font-weight:700}#bToday[hidden]{display:none}`;
let tbtn=null;

// 8) 기기 옮기기 코드(MV1, 2026-12-23): 로그인 없이 진행(돈·소지품·도감·도장 등)을 다른 기기로 옮긴다.
//    ndm-* 저장값을 압축해 'NDM1-…-검사값' 글자로 만든다. 기기 성능 등급·충돌 기록처럼 그 기기에만 맞는 값은 뺀다.
const MV_SKIP=new Set(['ndm-tier','ndm-v105-gl','ndm-crash','ndm-err','ndm-bench','ndm-vc-first','ndm-vc-day','ndm-vc-last']);
const b64u={enc:u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
 dec:s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');const b=atob(s+'==='.slice((s.length+3)%4));return Uint8Array.from(b,c=>c.charCodeAt(0))}};
async function zip(u,inflate){if(!window.CompressionStream)return null;const st=new Blob([u]).stream().pipeThrough(inflate?new DecompressionStream('deflate-raw'):new CompressionStream('deflate-raw'));return new Uint8Array(await new Response(st).arrayBuffer())}
const ck=s=>hash('ndm-mv1|'+s).toString(16).padStart(8,'0');
async function mvExport(){const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ndm-/.test(k)&&!MV_SKIP.has(k))d[k]=localStorage.getItem(k)}
  const raw=new TextEncoder().encode(JSON.stringify({v:1,t:Date.now(),d}));const z=await zip(raw);const body=(z?'z':'r')+b64u.enc(z||raw);return 'NDM1-'+body+'-'+ck(body)}
async function mvImport(code){code=(code||'').replace(/\s+/g,'');const m=/^NDM1-([zr][A-Za-z0-9_-]+)-([0-9a-f]{8})$/.exec(code);if(!m||ck(m[1])!==m[2])throw new Error('bad');
  let u=b64u.dec(m[1].slice(1));if(m[1][0]==='z'){u=await zip(u,true);if(!u)throw new Error('nozip')}const o=JSON.parse(new TextDecoder().decode(u));if(o.v!==1||!o.d)throw new Error('bad');
  for(const k of Object.keys(o.d))if(/^ndm-/.test(k)&&!MV_SKIP.has(k))localStorage.setItem(k,o.d[k]);return Object.keys(o.d).length}
Object.assign(T,{mvB:['📲 기기 옮기기','📲 Move to another device','📲 機種変更','📲 换设备'],
 mvT:['다른 기기로 옮기기','Move to another device','別の機器へ移す','转移到其他设备'],
 mvOut:['이 기기의 진행(돈·소지품·도감·도장)을 담은 코드예요. 복사해서 새 기기의 같은 창에 붙여 넣으세요.','This code holds your progress (money, items, collection, stamps). Copy it and paste it into the same box on the new device.','この機器の進行（お金・持ち物・図鑑・スタンプ）のコードです。コピーして新しい機器の同じ欄に貼ってください。','这段代码包含你的进度（钱、物品、图鉴、签到）。复制后粘贴到新设备的同一位置。'],
 mvCopy:['코드 복사','Copy code','コードをコピー','复制代码'],mvCopied:['복사했어요','Copied','コピーしました','已复制'],
 mvIn:['다른 기기에서 받은 코드를 붙여 넣으면, 이 기기의 진행이 그 코드의 진행으로 바뀌어요.','Paste a code from another device to replace this device\'s progress with it.','別の機器のコードを貼ると、この機器の進行がそのコードの内容に置き換わります。','粘贴来自其他设备的代码，本设备进度将被替换。'],
 mvGo:['가져오기','Import','取り込む','导入'],mvBad:['코드가 올바르지 않아요. 처음부터 끝까지 빠짐없이 붙여 넣었는지 확인해 주세요.','That code is not valid. Check that you pasted all of it.','コードが正しくありません。全部貼り付けたか確認してください。','代码无效，请确认完整粘贴。'],
 mvOk:['가져왔어요. 다시 불러올게요.','Imported. Reloading.','取り込みました。再読み込みします。','已导入，正在重新加载。'],
 mvSure:['이 기기의 지금 진행은 사라지고 코드의 진행으로 바뀌어요. 계속할까요?','This device\'s current progress will be replaced. Continue?','この機器の今の進行は置き換わります。続けますか？','本设备当前进度将被替换。继续吗？']});
async function mvOpen(){const o=document.createElement('div');o.id='dumAsk';const code=await mvExport().catch(()=>'');
  o.innerHTML=`<div class="dumBox mvBox"><h3>${t('mvT')}</h3><p>${t('mvOut')}</p><textarea id="mvCode" readonly rows="3">${code}</textarea><div><button class="pri" id="mvCopy">${t('mvCopy')}</button></div>
  <p style="margin-top:14px">${t('mvIn')}</p><textarea id="mvPaste" rows="3" placeholder="NDM1-…"></textarea><div><button id="mvGo">${t('mvGo')}</button><button id="dumNo">${t('close2')}</button></div></div>`;
  document.body.appendChild(o);
  o.onclick=async e=>{const id=e.target.id;if(e.target===o||id==='dumNo')return o.remove();
   if(id==='mvCopy'){const ta=o.querySelector('#mvCode');ta.select();try{await navigator.clipboard.writeText(ta.value)}catch(_){try{document.execCommand('copy')}catch(__){}}toast(t('mvCopied'))}
   if(id==='mvGo'){const v=o.querySelector('#mvPaste').value;if(!v.trim())return;if(!confirmBox())return;
     try{await mvImport(v);toast(t('mvOk'));setTimeout(()=>location.reload(),900)}catch(err){toast(t('mvBad'))}}}
  function confirmBox(){const b=o.querySelector('#mvGo');if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent=t('mvSure');b.classList.add('pri');return false}}
css.textContent+=`.mvBox textarea{width:100%;font:12px/1.35 ui-monospace,monospace;border:1px solid #ddd;border-radius:8px;padding:6px;word-break:break-all;resize:vertical}.mvBox #mvGo.pri{background:#c4302b;color:#fff}`;


// 9) 실기기 기준선(BL1, 2026-12-23 전략팀 '같은 휴대폰·같은 12장면'): 개발판 '⏱ 성능 측정' 창에 '12장면 기준선' 버튼을 붙인다.
//    장면 = 도착 지점(smoke.js와 같은 자리) + 그래픽 스레드 hshot.js의 숭례문 광장 11장면(views.json과 같은 자리·방향·낮/노을/밤).
//    한 장면에 자리 잡기 1.5초 + 측정 3초, 모두 1분쯤. 그동안 등급 자동 조절과 소나기는 멈추고, 끝나면 원래대로 돌린다.
//    결과는 이 기기에 최근 5번 저장(ndm-bench), 클립보드 복사, 파일 저장. 표로 옮기는 도구: namdaemun/ops-prep/bench2md.py
const BL_SC=[{n:'h0_도착지점_낮',p:null,mode:'day'},
 {n:'h1_정면_낮',p:[-166,-22],t:[-146,-52],pitch:.08,dist:13,mode:'day'},{n:'h2_잔디멀리_낮',p:[-186,8],t:[-146,-52],pitch:.1,dist:10,mode:'day'},
 {n:'h3_성곽옆_낮',p:[-150,6],t:[-141,-34],pitch:.06,dist:9,mode:'day'},{n:'h4_성벽가까이_낮',p:[-146,-18],t:[-139,-22],pitch:.05,dist:6,mode:'day'},
 {n:'h5_위에서_낮',p:[-160,-20],t:[-146,-52],pitch:.95,dist:70,mode:'day'},{n:'h6_도로쪽_낮',p:[-188,-62],t:[-150,-50],pitch:.16,dist:10,mode:'day'},
 {n:'h7_정면_노을',p:[-166,-22],t:[-146,-52],pitch:.08,dist:13,mode:'dusk'},{n:'h8_정면_밤',p:[-166,-22],t:[-146,-52],pitch:.08,dist:13,mode:'night'},
 {n:'h9_사진각도_낮',p:[-174,-26],t:[-144,-50],pitch:.06,dist:15,mode:'day'},{n:'ha_박석가까이_낮',p:[-158,-44],t:[-147,-52],pitch:.35,dist:7,mode:'day'},
 {n:'hc_사진각도_밤',p:[-174,-26],t:[-144,-50],pitch:.06,dist:15,mode:'night'}];
const BL_P0=G().pos?G().pos():null,BL_C0=G().camGet?G().camGet():null;
function gpuName(){try{const c=document.querySelector('#stage canvas')||document.querySelector('canvas');const gl=c&&(c.getContext('webgl2')||c.getContext('webgl'));const x=gl&&gl.getExtension('WEBGL_debug_renderer_info');return x?String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)).slice(0,80):''}catch(e){return''}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function bench(o={}){const g=G();if(!g.cam||!g.info||!g.place)throw new Error('no hook');if(bench.busy)return null;bench.busy=1;
 const settle=o.settle??1500,dur=o.ms??3000,on=o.onStep||(()=>{}),S=window.ST1||{},E=window.ENV9||{},nt0=!!(g.night&&g.night()),du0=E.duskT||0,nx0=E.next,acc0=S.acc;
 const P=g.pos(),C=g.camGet?g.camGet():null,R=[];
 try{E.next=1e9;S.acc=-1e9;
  for(let i=0;i<BL_SC.length;i++){const v=BL_SC[i];on(i,v);
   g.setNight(v.mode==='night');E.duskT=v.mode==='dusk'?1:0;
   if(v.p){g.place(v.p[0],v.p[1]);g.cam(Math.atan2(v.p[0]-v.t[0],v.p[1]-v.t[1]),v.pitch,v.dist)}
   else{const p0=BL_P0||P;g.place(p0[0],p0[1]);if(BL_C0)g.cam(...BL_C0)}
   await sleep(settle);
   const ms=[];let cs=0,cm=0,tm=0,f=0,last=performance.now();const t0=last;
   await new Promise(res=>{(function st(){const n=performance.now();if(f++)ms.push(n-last);last=n;const I=g.info();cs+=I.calls;cm=Math.max(cm,I.calls);tm=Math.max(tm,I.triangles);if(n-t0<dur)requestAnimationFrame(st);else res()})()});
   ms.sort((a,b)=>a-b);const avg=ms.reduce((a,b)=>a+b,0)/Math.max(1,ms.length);
   R.push({n:v.n,fps:+(1000/avg).toFixed(1),p95:+(ms[Math.floor(ms.length*.95)]||0).toFixed(1),calls:Math.round(cs/f),callsMax:cm,tris:tm,raining:!!E.raining})}
 }finally{g.setNight(nt0);E.duskT=du0;E.next=nx0;S.acc=acc0||0;g.place(P[0],P[1]);if(C)g.cam(...C);bench.busy=0}
 const sum={kind:'ndm-bench-12',ver:(document.getElementById('ver')||{}).textContent||'',when:new Date().toISOString(),
  dev:{ua:navigator.userAgent.slice(0,140),gpu:gpuName(),cores:navigator.hardwareConcurrency||0,mem:navigator.deviceMemory||0,w:innerWidth,h:innerHeight,dpr:devicePixelRatio,pr:g.pr?g.pr():0,tier:g.tier?g.tier():''},
  total:R.reduce((a,r)=>a+r.calls,0),R};
 try{const H=JSON.parse(localStorage.getItem('ndm-bench')||'[]');H.push(sum);while(H.length>5)H.shift();localStorage.setItem('ndm-bench',JSON.stringify(H))}catch(e){}
 return sum}
function benchText(s){return `남대문 12장면 기준선 ${s.ver} ${s.when.slice(0,16)}\n${s.dev.gpu||'?'} · ${s.dev.w}x${s.dev.h} 비율 ${s.dev.pr} · 등급 ${s.dev.tier} · 코어 ${s.dev.cores}\n`+
 s.R.map(r=>`${r.n} ${r.fps}fps p95 ${r.p95}ms 호출 ${r.calls}`).join('\n')+`\n합계 호출 ${s.total}\n`+JSON.stringify(s)}
function saveFile(name,text){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}catch(e){}}
async function copyText(x){try{await navigator.clipboard.writeText(x);return true}catch(e){try{const ta=document.createElement('textarea');ta.value=x;document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(_){return false}}}

// 10) 오류 자동 수집(ER1, 계정·서버 없음): index.html 머리의 작은 수집기가 처음부터 오류를 이 기기에만 모은다(ndm-err, 같은 오류는 횟수만 올림, 최대 40종).
//     여기서는 WebGL 끊김을 더하고, '⏱ 성능 측정' 창에 '오류 기록 N' 버튼으로 보여 주고 복사·파일 저장한다. 밖으로는 아무것도 보내지 않는다.
const errPut=window.__ndmErr||(()=>{});
try{const c=document.querySelector('#stage canvas')||document.querySelector('canvas');if(c){c.addEventListener('webglcontextlost',()=>errPut({m:'webgl context lost',s:''}));c.addEventListener('webglcontextrestored',()=>errPut({m:'webgl context restored',s:''}))}}catch(e){}
function errList(){try{return JSON.parse(localStorage.getItem('ndm-err')||'[]')}catch(e){return[]}}
function errText(){const a=errList(),v=(document.getElementById('ver')||{}).textContent||'';return `남대문 오류 기록 ${v} · ${navigator.userAgent.slice(0,120)}\n`+(a.length?a.map(e=>`[${e.n}회] ${e.m} @${e.s} (${e.v||'?'}, ${new Date(e.t).toISOString().slice(0,16)})${e.st?'\n   '+e.st.split('\n').slice(0,3).join('\n   '):''}`).join('\n'):'기록된 오류 없음')}

// '⏱ 성능 측정' 창(#perf1, index.html의 ST1)이 열리면 버튼 둘을 붙인다. 공개판에는 이 창도 이 파일도 없다.
function perfAddons(d){if(d.dataset.bl)return;d.dataset.bl=1;const span=d.firstChild;
 const mk=(txt,fn)=>{const b=document.createElement('button');b.type='button';b.style.cssText='font:12px monospace;margin:4px 0 0 4px';b.textContent=txt;b.onclick=e=>{e.stopPropagation();fn(b)};d.appendChild(b);return b};
 mk('12장면 기준선',async b=>{if(bench.busy)return;b.disabled=true;
  try{const s=await bench({onStep:(i,v)=>{span.textContent=`기준선 측정 중 ${i+1}/12 · ${v.n}\n화면을 그대로 두세요(모두 1분쯤)`}});const tx=benchText(s),cp=await copyText(tx);
   span.textContent=(cp?'끝 · 결과를 복사했어요. 채팅에 붙여 넣어 주세요':'끝 · 이 화면을 캡처해 보내 주세요')+`\n${s.dev.gpu||''}\n`+s.R.map(r=>`${r.n.slice(0,12)} ${r.fps}fps ${r.calls}호출`).join('\n')+`\n합계 ${s.total}`;
   mk('파일로 저장',()=>saveFile(`ndm-bench-${s.when.slice(0,10)}.txt`,tx))}catch(e){span.textContent='측정 실패: '+e.message}finally{b.disabled=false}});
 const eb=mk(`오류 기록 ${errList().length}`,async()=>{const tx=errText(),cp=await copyText(tx);span.textContent=(cp?'오류 기록을 복사했어요\n':'')+tx.split('\n').slice(0,14).join('\n');mk('오류 파일 저장',()=>saveFile('ndm-errors.txt',tx));mk('기록 비우기',x=>{localStorage.removeItem('ndm-err');x.textContent='비웠어요';eb.textContent='오류 기록 0'})})}
if(!isPublic)new MutationObserver(()=>{const d=document.getElementById('perf1');if(d)perfAddons(d)}).observe(document.body,{childList:true});
{const d=document.getElementById('perf1');if(d)perfAddons(d)}

window.NDMApp={platform,TD,mvExport,mvImport,support,provider:()=>provider,showRewarded,rule:RULE,state:st,bench,benchText,errList,errText};
})();
