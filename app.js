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
function refresh(){if(sbtn){sbtn.textContent=t('sbtn');sbtn.title=t('stitle');sbtn.hidden=!SUP.length&&isPublic}
  if(!btn)return;btn.textContent=t('btn');btn.title=t('title');btn.hidden=!provider||kid()||st().n>=RULE.daily}
function mount(){const w=document.getElementById('bWallet');if(!w||btn)return;
  btn=document.createElement('button');btn.id='bDum';btn.onclick=()=>ask();w.after(btn);
  sbtn=document.createElement('button');sbtn.id='bSup';sbtn.onclick=support;btn.after(sbtn);refresh();setInterval(refresh,4000)}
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
//  - 하루 첫 방문(두 번째 날부터): 장보기 용돈 5,000원.
const REPEAT=new Set(['호떡 굽기','도떼기 경매','군복 염색','지게 배달','전차 운행','가게 찾기','사진 스탬프','달리기 성공']);
let inFilter=false;
window.NDMEarnFilter=function(n,why){if(inFilter)return n;
  if(REPEAT.has(why)){const g=LS.get('ndm-ec1',{});if(g.day!==today()){g.day=today();g.c={}}g.c[why]=(g.c[why]||0)+1;LS.set('ndm-ec1',g);
    if(g.c[why]>RULE.fullPlays)n=Math.max(100,n*RULE.afterRate)}
  if(why==='미션 완료'&&canAd()){const amt=Math.round(n/100)*100;setTimeout(()=>{if(!document.getElementById('dumAsk'))ask({title:t('dblT'),body:t('dbl',wonS(amt)),amount:amt,why:t('dblWhy'),count:false})},1800)}
  return n};
// 돈이 모자라다는 안내가 뜨면 덤을 권한다(강요 없음, 하루 덤 횟수 안에서).
function watchToast(){const e=document.getElementById('toast');if(!e)return setTimeout(watchToast,1500);let last=0;
  new MutationObserver(()=>{const x=e.textContent||'';if(/돈이 모자라|Not enough money|お金が足りません|钱不够/.test(x)&&canAd()&&Date.now()-last>60e3&&!document.getElementById('dumAsk')){last=Date.now();setTimeout(()=>ask({body:t('askLow',wonS(RULE.reward),RULE.daily-st().n)}),900)}}).observe(e,{childList:true,characterData:true,subtree:true})}
watchToast();
function allowance(){const g=G();if(!g.earn)return setTimeout(allowance,2000);const d=LS.get('ndm-visit',null),now=today();
  if(d!==now){LS.set('ndm-visit',now);if(d)setTimeout(()=>{inFilter=true;try{g.earn(RULE.allowance,t('allow'))}finally{inFilter=false}},6000)}}
allowance();

window.NDMApp={platform,support,provider:()=>provider,showRewarded,rule:RULE,state:st};
})();
