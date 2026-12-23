// ---------- v10.2xx RP17: how each keeper feels about you builds up (NPC emotion next step, proposal 2026-12-24) ----------
// A warmth value per stall keeper, kept in this browser only (localStorage 'ndm-rp17', keyed like MEM14: era:x,z), from -1 to 1.
// Greeting +.12, buying +.22, a modest haggle (5–10 %) +.03, a hard one (20 %) -.12 if it worked / -.05 if not. Each new day it
// drifts a tenth back toward 0. What changes: a warm keeper (≥ .45) looks up and waves when you come within 12 m (once a visit);
// up close, a regular (≥ .6) calls you "단골" and offers a little extra (words only, prices unchanged); a hurt keeper (≤ -.2) is a
// little sulky ("아까는 너무 깎으셨어요~") and softens (+.1) each time you come back. One line a keeper a visit, never on top of
// MEM14, DR15 or AG16 lines (waits 6 s after any of them), at most one every 15 s.
const RP17={on:1,k:'ndm-rp17',d:null,wav:new Set(),said:new Set(),nt:0,mt:0,st:{up:0,down:0,wave:0,reg:0,sulk:0},ms:0};window.RP17=RP17;
function rpDay(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function rpLoad(){if(RP17.d)return RP17.d;let d=null;try{d=JSON.parse(localStorage.getItem(RP17.k)||'null')}catch(e){}if(!d||typeof d!=='object')d={};d.w=d.w||{};
 // each day away, a tenth of the feeling fades
 const today=rpDay();if(d.day&&d.day!==today){const gap=Math.max(1,Math.round((Date.parse(today)-Date.parse(d.day))/864e5)),f=Math.pow(.9,gap);for(const k in d.w){d.w[k]*=f;if(Math.abs(d.w[k])<.03)delete d.w[k]}}d.day=today;return RP17.d=d}
function rpSave(){const d=rpLoad();const K=Object.keys(d.w);if(K.length>120){K.sort((a,b)=>Math.abs(d.w[a])-Math.abs(d.w[b]));for(const k of K.slice(0,K.length-120))delete d.w[k]}try{localStorage.setItem(RP17.k,JSON.stringify(d))}catch(e){}}
function rpVend(V){return V&&(V.act==='vend'||V.act==='cook'||V.act==='staff')}
function rpKey(V){if(!V||!V.g)return null;if(V.k14)return V.k14;const p=V.g.position;return V.k14=(V.era8||era)+':'+Math.round(p.x)+','+Math.round(p.z)}
function rpW(V){const k=rpKey(V);return k?(rpLoad().w[k]||0):0}
function rpAdd(V,dv){if(!RP17.on||!rpVend(V))return;const d=rpLoad(),k=rpKey(V);d.w[k]=Math.max(-1,Math.min(1,(d.w[k]||0)+dv));RP17.st[dv>0?'up':'down']++;rpSave()}
const RPL={ko:{now:{reg:['우리 단골 왔네! 하나 더 얹어 드릴게요~','단골손님 오셨어요? 오늘도 잘해 드릴게요!'],sulk:['아까는 너무 깎으셨어요~ 그래도 또 와 줬네요.','에이, 그렇게 깎으시면 남는 게 없어요~'],wave:'어, 왔어요?'},
  e1897:{reg:['단골 손님 오셨구려! 덤 하나 얹어 드리리다.','또 왔구려, 반갑소!'],sulk:['아까는 너무 깎았소, 그래도 또 왔구려.','그리 깎으면 남는 게 없소.'],wave:'어, 왔소?'},
  old:{reg:['단골 왔네! 하나 더 얹어 줄게요.','단골손님 오셨네, 반가워요!'],sulk:['아까는 너무 깎았어요~ 그래도 또 왔네.','그렇게 깎으면 남는 게 없어요~'],wave:'어, 왔어요?'}},
 en:{reg:['My regular is here! I\'ll throw in a little extra~','Welcome back, my favourite customer!'],sulk:['You drove a hard bargain earlier~ but you came back.','Haggle like that and I make nothing~'],wave:'Oh, hello again!'},
 ja:{reg:['常連さんだ!ちょっとおまけしとくね〜','いつもありがとう、常連さん!'],sulk:['さっきは値切りすぎだよ〜 でもまた来てくれたね。','あんなに値切られたら儲けがないよ〜'],wave:'あ、いらっしゃい!'},
 zh:{reg:['老主顾来啦!给你多加一点~','老顾客来了,今天也给你实惠!'],sulk:['刚才砍得太狠啦~ 不过你又来了。','这么砍价我可没赚头啦~'],wave:'哎,来啦?'}};
function rpLines(){const L=LANG!=='ko'&&RPL[LANG];if(L)return L;const K=RPL.ko;return era==='1897'?K.e1897:era==='now'?K.now:K.old}
function rp17Tick(){if(!RP17.on||!player)return;const now=Date.now();if(now<RP17.nt)return;RP17.nt=now+500;
 // other keeper lines (MEM14 greeting, DR15 word, AG16 remark) just said: wait 6 s so two lines never stack
 {let c=0;try{c=(window.MEM14?MEM14.st.greet:0)+(window.DR15?DR15.st.me+DR15.st.masu:0)+(window.AG16?AG16.st.said:0)}catch(e){}if(c!==RP17.oc){RP17.oc=c;RP17.oT=now}}
 if(drive||ride||window.__in||(typeof tour!=='undefined'&&tour))return;const t0=performance.now();const d=rpLoad();
 let wv=null,wd=12,cl=null,cd=4;
 for(const V of idlers){if(!rpVend(V)||!V.g.visible)continue;const k=rpKey(V),w=d.w[k];if(w===undefined)continue;const p=V.g.position,dd=Math.hypot(p.x-pos.x,p.z-pos.z);
  if(w>=.45&&dd<wd&&dd>4.5&&!RP17.wav.has(V)){wd=dd;wv=V}
  if(dd<cd&&!RP17.said.has(V)&&(w>=.6||w<=-.2)){cd=dd;cl=V}}
 if(wv){RP17.wav.add(wv);try{rx10Do(wv,'face',2.4,0);rx10Do(wv,'nod',1,.3)}catch(e){}if(MODES[wv.act]&&MODES[wv.act].includes('wave')){wv.pk='wave';wv.pt=2}emote(wv,'👋',1.6,0);RP17.st.wave++}
 if(cl&&now>RP17.mt){RP17.said.add(cl);const k=rpKey(cl);
    const taken=now-(RP17.oT||0)<6000;
  if(!taken){const w=d.w[k],L=rpLines();RP17.mt=now+15000;
   if(w>=.6){try{rx10Do(cl,'face',3,0);rx10Do(cl,'nod',1.1,.3)}catch(e){}cl.pk='offer';cl.pt=2.5;emote(cl,L.reg[Math.floor(rnd()*L.reg.length)],2.4,1);RP17.st.reg++}
   else{try{rx10Do(cl,'face',2.6,0);rx10Do(cl,'shake',1,.3)}catch(e){}emote(cl,L.sulk[Math.floor(rnd()*L.sulk.length)],2.4,1);RP17.st.sulk++;d.w[k]=Math.min(1,w+.1);rpSave()}
   try{if(window.DR15)DR15.told.add(cl)}catch(e){}}}
 RP17.ms=performance.now()-t0}
{const _e=emo9Tick;emo9Tick=function(dt,t){_e(dt,t);SAFE(()=>rp17Tick())}}
// what moves the feeling
function rpShop(){try{if(typeof openPos!=='undefined'&&openPos){let best=null,bd=6;for(const n of idlers){if(!rpVend(n)||!n.g.visible)continue;const dd=Math.hypot(n.g.position.x-openPos[0],n.g.position.z-openPos[1]);if(dd<bd){bd=dd;best=n}}return best}}catch(e){}return null}
{const _g=rx9Greet;rx9Greet=function(n){const r=_g.apply(this,arguments);try{if(rpVend(n))rpAdd(n,.12)}catch(e){}return r}}
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b.apply(this,arguments);try{if(wallet<w0)rpAdd(rpShop(),.22)}catch(e){}return r}}
{const _c=buyCart;buyCart=function(){const w0=wallet;const r=_c.apply(this,arguments);try{if(wallet<w0)rpAdd(rpShop(),.22)}catch(e){}return r}}
if(typeof h50Buy==='function'){const _h=h50Buy;h50Buy=function(id){const w0=wallet;const r=_h.apply(this,arguments);try{if(wallet<w0)rpAdd(rpShop()||(typeof h50VendorAt==='function'&&h50VendorAt()),.22)}catch(e){}return r}}
// a haggle button in a shop card: read the outcome right after the shop's own handler has run
document.addEventListener('click',e=>{const o=e.target&&e.target.closest&&e.target.closest('[data-off]');if(!o)return;const off=+o.dataset.off,V=rpShop();if(!V)return;
 setTimeout(()=>SAFE(()=>{const msg=(document.querySelector('#toast')||{}).textContent||'';const ok=/%|off|引き|便宜/.test(msg);rpAdd(V,off>=20?(ok?-.12:-.05):.03)}),60)},true);
// test hooks
RP17.set=w=>{const V=idlers.filter(rpVend).filter(v=>v.g.visible).sort((a,b)=>a.g.position.distanceTo(pos)-b.g.position.distanceTo(pos))[0];if(!V)return null;const d=rpLoad();d.w[rpKey(V)]=w;rpSave();return rpKey(V)};
RP17.reset=()=>{RP17.wav.clear();RP17.said.clear();RP17.mt=0;RP17.nt=0;try{MEM14.seen.clear();DR15.told.clear();AG16.said.clear();AG16.n=0}catch(e){}};RP17.dump=()=>rpLoad();RP17.sum=()=>({st:RP17.st,ms:+RP17.ms.toFixed(3)});
