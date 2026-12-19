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
// 시험용 가짜 광고는 공개판(github.io)에서는 켜지지 않는다.
const testMode=!/github\.io$/.test(location.hostname)&&(Q.get('adtest')==='1'||LS.get('ndm-adtest',false));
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

// 4) 덤 규칙: 하루 5번, 한 번에 3,000원, 다음 덤까지 2분. 어린이 캐릭터에게는 광고를 권하지 않는다.
const RULE={reward:3000,daily:5,cool:120e3};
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
 mock:['광고 자리 (시험용)','Ad slot (test)','広告枠（テスト）','广告位（测试）'],
 close:['닫기','Close','閉じる','关闭']};
const L=()=>({ko:0,en:1,ja:2,zh:3}[lang()]??0);
const t=(k,...a)=>T[k][L()].replace(/\{(\d)\}/g,(m,i)=>a[i]);
const wonS=n=>{try{return G().won(n)}catch(e){return n.toLocaleString()+'원'}};

function mockAd(){return new Promise(res=>{
  const o=document.createElement('div');o.id='dumAd';
  o.innerHTML=`<div class="dumAdBox"><b>${t('mock')}</b><span id="dumAdT">5</span><button id="dumAdX">${t('close')}</button></div>`;
  document.body.appendChild(o);let n=5,ok=false;
  const iv=setInterval(()=>{n--;const e=o.querySelector('#dumAdT');if(e)e.textContent=n>0?n:'✓';if(n<=0){ok=true;clearInterval(iv)}},1000);
  o.querySelector('#dumAdX').onclick=()=>{clearInterval(iv);o.remove();res(ok?'viewed':'dismissed')};
})}
function h5Ad(){return new Promise(res=>{let shown=false,out='none';
  adBreak({type:'reward',name:'dum',
    beforeReward(show){shown=true;show()},
    adViewed(){out='viewed'},adDismissed(){out='dismissed'},
    adBreakDone(){res(shown?out:'none')}});
})}
function showRewarded(){return provider==='mock'?mockAd():provider==='h5'?h5Ad():Promise.resolve('none')}

function toast(msg){const d=document.createElement('div');d.className='dumToast';d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
function ask(){
  const s=st();if(s.n>=RULE.daily)return toast(t('done'));
  const left=Math.ceil((s.last+RULE.cool-Date.now())/1000);if(left>0)return toast(t('wait',left));
  const o=document.createElement('div');o.id='dumAsk';
  o.innerHTML=`<div class="dumBox"><h3>${t('title')}</h3><p>${t('ask',wonS(RULE.reward),RULE.daily-s.n)}</p><small>${t('note')}</small><div><button class="pri" id="dumGo">${t('go')}</button><button id="dumNo">${t('no')}</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#dumNo').onclick=()=>o.remove();
  o.querySelector('#dumGo').onclick=async()=>{o.remove();
    // 광고 동안 게임 소리(배경음악·대사)를 멈췄다가 되돌린다.
    let ac=null;try{const a=G().ac&&G().ac();ac=a&&a.state==='running'?a:null;if(ac)ac.suspend();speechSynthesis&&speechSynthesis.cancel()}catch(e){}
    const r=await showRewarded();
    try{if(ac)ac.resume()}catch(e){}
    if(r==='viewed'){const s2=st();s2.n++;s2.last=Date.now();LS.set('ndm-dum',s2);try{G().earn(RULE.reward,t('why'))}catch(e){}}
    else toast(t(r==='dismissed'?'skip':'none'));refresh()};
}
let btn=null;
function refresh(){if(!btn)return;btn.textContent=t('btn');btn.title=t('title');btn.hidden=!provider||kid()||st().n>=RULE.daily}
function mount(){const w=document.getElementById('bWallet');if(!w||btn)return;
  btn=document.createElement('button');btn.id='bDum';btn.onclick=ask;w.after(btn);refresh();setInterval(refresh,4000)}
const css=document.createElement('style');css.textContent=`#bDum{color:#a66f00;font-weight:700}#bDum[hidden]{display:none}
#dumAsk,#dumAd{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#0006}
.dumBox{background:#fff;border-radius:14px;padding:18px 20px;width:min(340px,88vw);box-shadow:0 10px 30px #0004}.dumBox h3{margin:0 0 6px;font-size:17px}.dumBox p{margin:0 0 6px}.dumBox small{color:#6f6c66}.dumBox div{display:flex;gap:8px;margin-top:12px}.dumBox button{flex:1;padding:10px;border-radius:10px;background:#f0eee9}.dumBox .pri{background:#c4302b;color:#fff}
.dumAdBox{background:#222;color:#fff;border-radius:12px;width:min(420px,90vw);aspect-ratio:16/9;display:grid;place-items:center;gap:6px;padding:14px}.dumAdBox span{font-size:34px;font-weight:900}.dumAdBox button{padding:8px 16px;border-radius:8px;background:#fff;color:#111}
.dumToast{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:61;background:#111d;color:#fff;padding:9px 14px;border-radius:10px;font-size:14px;max-width:86vw}`;
document.head.appendChild(css);
if(document.readyState==='loading')addEventListener('DOMContentLoaded',mount);else mount();

window.NDMApp={platform,provider:()=>provider,showRewarded,rule:RULE,state:st};
})();
