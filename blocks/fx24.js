// ---- v10.2xx FX24: moods show on faces (user card 2026-12-24 "기분이 얼굴에 드러나기") ----
// The drawn faces of the new bodies already pick happy / laugh / sad / wow from a person's feeling (P.em8: v = glad..sad,
// a = calm..excited), but only the plaza crowd's feeling was ever set. FX24 feeds the other feelings in:
//  - the market's mood (MD18, per person P.md18) leans the faces of everyone near the player a little;
//  - a keeper's warmth toward the player (RP17) shows when the player comes close: a regular gets a smile,
//    someone who haggled hard gets a short sulky face first;
//  - being greeted by the player, or a purchase, gives a few seconds of a real smile.
// Panel (psychology, anthropology, staging, game design, engineering): people in a Korean street keep a calm face most of the
// time and smile at an exchange, so the mood only leans faces (most stay calm); the strong faces come from contact with the
// player and last seconds; elders show less, children more; sad faces are rare and short; only people within 25 m are
// touched (a face is too small to read further off), at most 40, twice a second; no new face pictures (the same moods).
const FX24={on:1,st:{greet:0,buy:0,reg:0,sulk:0,lean:0},ms:0,n:0};window.FX24=FX24;
function fx24K(P){return P.age8==='old'||P.old?.6:P.age8==='child'||P.kid?1.3:1}
function fx24Pulse(P,v,a,sec){if(!P||P===player)return;P.fx24p={v,a,until:performance.now()/1000+sec}}
function fx24Tick(){if(!FX24.on||!player||typeof mdPeople!=='function')return;const now=performance.now()/1000;if(now<(FX24.nt||0))return;FX24.nt=now+.5;const t0=performance.now();
 const L=[];for(const P of mdPeople()){if(P===player||P.dj||P.ev9||P.dg10)continue;const d=Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z);if(d<25)L.push([P,d])}
 L.sort((a,b)=>a[1]-b[1]);
 for(const[P,d]of L.slice(0,40)){const k=fx24K(P);const ex=P.em8?P.em8.ex:(P.fx24x||(P.fx24x=.3+rnd()*.7));const m=P.md18||0;let bias=m*(m>0?.4:.55)*k*(.5+ex);// expressive people show more
  // a keeper close by: what they feel about you
  if(typeof rpVend==='function'&&rpVend(P)){const w=rpW(P);if(d<7){if(w>=.45){bias+=.45*k;if(!P.fx24r){P.fx24r=1;FX24.st.reg++}}else if(w<=-.2){if(!P.fx24s||now-P.fx24s>60){P.fx24s=now;fx24Pulse(P,-.4,.35,4);FX24.st.sulk++}}else bias+=w*.4}else P.fx24r=0}
  const p=P.fx24p&&now<P.fx24p.until?P.fx24p:null;
  if(P.em8&&P.em8w){// the plaza crowd: their own feeling keeps running; the lean moves where it settles
   const E=P.em8;if(P.fx24b===undefined)P.fx24b=E.v0;E.v0=Math.max(-.6,Math.min(.8,P.fx24b+bias));E.v+=(E.v0-E.v)*.15;if(p){E.v+=(p.v-E.v)*.6;E.a+=(p.a-E.a)*.6}}
  else{const E=P.em8||(P.em8={v:0,a:.3,v0:.05,a0:.3,ex:.3+rnd()*.7,clap:0,st:0});
   const tv=p?p.v:.05+bias,ta=p?p.a:.3+((P.me18===undefined?.5:P.me18)-.5)*.4;E.v+=(tv-E.v)*(p?.7:.3);E.a+=(ta-E.a)*(p?.7:.3)}
  if(Math.abs(bias)>.15)FX24.st.lean++}
 FX24.ms=performance.now()-t0}
// greeting someone: a smile back for a few seconds (after they answer)
{const _g=rx9Greet;rx9Greet=function(n,t){const r=_g.apply(this,arguments);try{if(n&&n!==player){fx24Pulse(n,.62*fx24K(n),.4,6);FX24.st.greet++}}catch(e){}return r}}
// buying: the keeper you bought from beams
{const _b=buyNow;buyNow=function(id){const w0=wallet;const r=_b.apply(this,arguments);try{if(wallet<w0){let best=null,bd=6;for(const P of idlers){if(!P||!P.g||!P.g.visible||!rpVend(P))continue;const d=Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z);if(d<bd){bd=d;best=P}}if(best){fx24Pulse(best,.75,.62,5);FX24.st.buy++}}}catch(e){}return r}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{fx24Tick()}catch(e){FX24.err=String(e)}return _r(s,c)}}
FX24.face=P=>P&&P.nb3?(P.nb3.md||''):null;
FX24.sum=()=>{const L=mdPeople().filter(P=>P!==player&&P.nb3&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)<12);const c={};for(const P of L){const f=P.nb3.md||'calm';c[f]=(c[f]||0)+1}return{near:L.length,faces:c,st:FX24.st,ms:+FX24.ms.toFixed(3),err:FX24.err}};
