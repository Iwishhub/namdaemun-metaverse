// ---------- SF13 sound effects (sound team, 2026-12-24): recorded effects instead of beeps and noise, plus the sounds that were missing ----------
// Runs inside the main script's scope through the one-time hook window.__SF13 (see build.py). Nothing here loads before the first touch or key.
// Packs: vox/sfx13_fx.mp3 (events, steps) and vox/sfx13_bed.mp3 (rain, crowd, traffic… only when street sound is on or while driving).
// All clips are levelled to the same loudness, so the numbers in SF.G are the whole mix. If a pack does not load, the drum, shell horn, car horn, claps, hand bell, engine and street noise keep their old sound; the rest stay silent.
{const SF={T:/*TABLE*/,B:{},P:{},cur:0,cap:COARSE?10:18,st:{},on:1,err:0,
 // gain per sound; 1 = -26 dBFS over the loudest 0.1 s at volume 0.5 (the docent is about -20)
 G:{step_stone:.13,step_dirt:.12,step_wood:.11,step_wet:.12,land:.24,coin:.23,earn:.26,shutter:.42,wind:.16,click:.42,horn:.42,dang:.36,buk:.62,nagak:.4,siren:.018,meow:.26,purr:.2,crunch:.2,chew:.13,sip:.24,door:.3,tap:.06,paper:.12,chime:.16,win:.34,stamp:.3,magpie:.5,bird:.42}};
window.SF13=SF;
const fxOn=()=>SND.sfx!==false&&SND.vol>0;
// --- loading: bytes once per pack, each clip decoded the first time it is needed
function sfPack(p){return SF.P[p]||(SF.P[p]=fetch('vox/sfx13_'+p+'.mp3?v='+SF.T[p].n).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>{const x=b.byteLength-SF.T[p].n;if(x<0)throw new Error('short '+p);return x?b.slice(x):b})// a file store may put a tag in front
 .catch(e=>{SF.err++;console.warn('sfx13',p,e);setTimeout(()=>{SF.P[p]=null},30000);return null}))}
function sfBuf(k,i){const id=k+i,h=SF.B[id];if(h)return h.b||null;const p=SF.T.fx.c[k]?'fx':'bed',c=SF.T[p].c[k][i],o=SF.B[id]={b:null};
 sfPack(p).then(a=>a&&new Promise((y,n)=>{const q=AC.decodeAudioData(a.slice(c[0],c[0]+c[1]),y,n);if(q&&q.catch)q.catch(n)})).then(b=>{if(b){o.b=b;if(o.w)o.w()}else setTimeout(()=>delete SF.B[id],30000)}).catch(e=>{SF.err++;console.warn('sfx13',id,e)});return null}
const sfWarm=(...L)=>{for(const k of L)for(let i=0;i<(SF.T.fx.c[k]||SF.T.bed.c[k]).length;i++)sfBuf(k,i)};
// a random take, never the same one twice in a row
function sfPick(k){const n=SF.T.fx.c[k].length;let i=Math.floor(Math.random()*n);if(n>1&&i===SF.st[k])i=(i+1)%n;SF.st[k]=i;let b=sfBuf(k,i);for(let j=0;!b&&j<n;j++)b=(SF.B[k+j]||{}).b||null;return b}
function sfBus(){if(!SF.bus){SF.bus=AC.createGain();SF.bus.gain.value=fxOn()?SND.vol:0;SF.bus.connect(AC._comp||AC.destination)}return SF.bus}
// one sound. o: g extra gain, r pitch, dl delay, to node, x/z place in the world, ref distance of full loudness, max distance of silence
const sfV=new THREE.Vector3();
function sfAt(x,z,ref,max){const d=Math.hypot(x-pos.x,z-pos.z);return d<=ref?1:d>=max?0:Math.pow(1-(d-ref)/(max-ref),1.6)}
function sfPan(x,z){camera.getWorldDirection(sfV);const dx=x-camera.position.x,dz=z-camera.position.z,l=Math.hypot(dx,dz)||1;return Math.max(-.7,Math.min(.7,(dx*-sfV.z+dz*sfV.x)/l))}
function sfx(k,o){o=o||{};if(!AC||AC.state!=='running'||!o.to&&!fxOn()||SF.cur>=SF.cap)return false;let g=(o.g==null?1:o.g)*(o.raw?1:SF.G[k]||.3);if(o.x!=null)g*=sfAt(o.x,o.z,o.ref||6,o.max||40);if(g<.002)return true;
 const b=sfPick(o.clip||k);if(!b){// first time: the clip is still being decoded; play it as soon as it is there, unless that is too late to belong to the moment
  const h=SF.B[(o.clip||k)+SF.st[o.clip||k]],t=performance.now();if(h&&!o.re&&!o.t0&&!/^step/.test(k))h.w=()=>{h.w=null;if(performance.now()-t<700)sfx(k,{...o,re:1})};return false}const s=AC.createBufferSource(),e=AC.createGain();s.buffer=b;s.playbackRate.value=o.r||1;e.gain.value=g;s.connect(e);let n=e;
 if(o.x!=null&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=sfPan(o.x,o.z);e.connect(p);n=p}n.connect(o.to||sfBus());SF.cur++;s.onended=()=>{SF.cur--;try{n.disconnect()}catch(x){}};s.start(Math.max(o.t0||0,AC.currentTime+(o.dl||0)));return true}
SF.play=sfx;SF.warm=sfWarm;const vary=a=>1-a+Math.random()*a*2;
// --- the old beeps, by name: same callers, recorded sound; the old one plays while a clip is still loading (never for voices)
// the camera and the mascot photo now follow the volume slider and the mute
shutter=function(){sfx('shutter');sfx('wind',{dl:.8})};
mClick=function(){sfx('click');sfx('stamp',{dl:.32,g:.7})};
{const _p=h50Pick;h50Pick=function(j){const m=mClick;mClick=()=>sfx('stamp',{g:.6});try{return _p(j)}finally{mClick=m}}}// picking up scrap is not a photo
{const _h=honk;honk=function(d){const g=Math.pow(Math.max(.05,1-d/45),1.3),D=typeof drive!=='undefined'&&drive;if(D&&D.c.g.userData.tram){sfx('dang',{g});sfx('dang',{g:g*.9,dl:.3});return}if(!sfBuf('horn',0)&&SF.err){_h(d);return}const r=.92+Math.random()*.16;sfx('horn',{g,r});sfx('horn',{g:g*.9,r,dl:.34})}}
siren=function(sec){if(!AC||!fxOn())return;const g=AC.createGain(),lp=AC.createBiquadFilter(),o=AC.createOscillator(),n=AC.currentTime,v=SF.G.siren;lp.type='lowpass';lp.frequency.value=1500;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+1.2);g.gain.setValueAtTime(v,n+sec-1.5);g.gain.linearRampToValueAtTime(0,n+sec);
 o.type='triangle';o.frequency.setValueAtTime(880,n);for(let k=0;k<sec*1.6;k++)o.frequency.setTargetAtTime(k%2?660:880,n+k/1.6,.018);o.connect(lp);lp.connect(g);g.connect(sfBus());o.onended=()=>g.disconnect();o.start(n);o.stop(n+sec)};
// the gate ceremony: drum and shell horn come from the gate
{const at={x:GC[0],z:GC[1],ref:18,max:95};const _d=cerDrum,_c=conch;cerDrum=function(){if(!sfBuf('buk',0)&&AC&&fxOn()){_d();return}for(let k=0;k<3;k++)sfx('buk',{...at,dl:k*.55,g:k===2?1:.85,r:vary(.015)})};conch=function(){if(!sfBuf('nagak',0)&&AC&&fxOn()){_c();return}sfx('nagak',at)}}
// crowd reactions: real hands, real laughter, a quiet sniffle, a hand bell. They keep their old switches (performance / street sound)
{const _c=e9Clap;e9Clap=function(t0,G){if(!sfBuf('clap',0)){_c(t0,G);return}sfx('clap',{to:G,raw:1,g:SF.G.clap*vary(.2),r:vary(.09),t0})}}
SF.G.clap=.85;SF.G.laugh=2.2;SF.G.sniff=1;SF.G.handbell=4.5;
e9Laugh=function(P,dl){const p=P.g.position,G=e9Out(p.x,p.z,.9,1);if(!G)return;const w=P.fem||P.age8==='child'?'laugh_f':'laugh_m';sfx(w,{to:G,raw:1,g:SF.G.laugh,r:P.age8==='child'?1.14:P.age8==='senior'?.95:vary(.04),dl:dl||0});EMO9.st.laugh++};
e9Sob=function(P){const p=P.g.position,G=e9Out(p.x,p.z,.35,1);if(!G)return;sfx('sniff',{to:G,raw:1,g:SF.G.sniff});sfx('sniff',{to:G,raw:1,g:SF.G.sniff*.7,dl:1.3});EMO9.st.sob++};
{const _b=e9Bell;e9Bell=function(x,z){if(!sfBuf('handbell',0)){_b(x,z);return}const G=e9Out(x,z,1.1);if(G)sfx('handbell',{to:G,raw:1,g:SF.G.handbell})}}
{const _c=confetti;confetti=function(){_c.apply(this,arguments);const n=performance.now();if(n-(SF.wt||0)>2500&&!(wL!=null&&wallet<wL)){// a plain purchase has its coins already
SF.wt=n;sfx('win')}}}
// --- engine: a real idling engine, faster and brighter with speed; the old hum only until it has loaded
{const _e=engine;let E=null;engine=function(on,v=0){if(!on){if(E){const q=E;E=null;q.g.gain.setTargetAtTime(0,AC.currentTime,.12);setTimeout(()=>{try{q.s.stop();q.g.disconnect()}catch(e){}},700)}_e(false);return}
 if(!AC||!fxOn()){if(E)E.g.gain.setTargetAtTime(0,AC.currentTime,.1);return}
 if(!E){const b=sfBuf('engine',0);if(!b){_e(true,v);return}_e(false);const s=sfLoop(b,'engine'),g=AC.createGain();g.gain.value=0;s.connect(g);g.connect(sfBus());E={s,g}}
 const n=AC.currentTime;E.s.playbackRate.setTargetAtTime(Math.min(2.1,.8+v*.07),n,.15);E.g.gain.setTargetAtTime(.07+Math.min(.08,v*.007),n,.15)}}
// loops carry 0.12 s of themselves on both ends, so the decoder's padding never lands on the seam
function sfLoop(b,k){const s=AC.createBufferSource(),L=SF.T.bed.c[k][0][2];s.buffer=b;s.loop=true;s.loopStart=.12;s.loopEnd=L-.12;s.start(0,.12+Math.random()*(L-.3));return s}
// --- street sound: recorded beds take over from the filtered noise, each following the level the game already computes
const BD={crowd:{g:1.1,of:()=>mur.gain.value*.75+(E9S.on?E9S.crowd.gain.value*1.6:0)},traffic:{g:.8,of:()=>trf.gain.value},rain:{g:1.9,of:()=>ENV9.rain*(window.__in?.25:1)},fry:{g:5,of:()=>E9S.on?E9S.sizzle.gain.value:0},cricket:{g:.25,of:()=>window.__in||ENV9.rain>.2?0:ENV9.nightK*(pip(pos.x,pos.z,market)?.35:1)}};
const sfOld={crowd:()=>{mur.disconnect();if(E9S.on)E9S.crowd.disconnect()},traffic:()=>trf.disconnect(),rain:()=>{E9S.rainHi.disconnect();E9S.rainLo.disconnect()},fry:()=>E9S.sizzleW.disconnect()};
function sfBeds(){const n=AC.currentTime;for(const k in BD){const D=BD[k];let v=0;if(SND.amb&&!document.hidden)try{v=D.of()}catch(e){}
  if(!D.n){if(v<.004||(k!=='traffic'&&k!=='cricket'&&!E9S.on))continue;const b=sfBuf(k,0);if(!b)continue;const s=sfLoop(b,k),g=AC.createGain();g.gain.value=0;s.connect(g);g.connect(ambG);D.n=g;D.s=s;D.z=0;if(sfOld[k]&&!D.off){D.off=1;try{sfOld[k]()}catch(e){}}}
  D.n.gain.setTargetAtTime(v*D.g,n,.25);
  // a loop nobody hears is stopped, not left running
  if(v<.004){if((D.z+=.25)>4){try{D.s.stop();D.n.disconnect()}catch(e){}D.n=null}}else D.z=0}}
// --- small things a street needs: steps, coins, bites, doors, cats, birds
let sfL='',phL=null,yL=0,wL=null,eraL=era,inL=!!window.__in,eatL=null,eatN=0,evL=null,cat0=catGot.size,birdN=20;
function sfSurf(){if(window.__in)return'step_wood';if((ENV9.wet||0)>.35||ENV9.rain>.35)return'step_wet';if(era==='1897'||era==='1950'&&!onAsp(pos.x,pos.z,0))return'step_dirt';return'step_stone'}
function sfFrame(){requestAnimationFrame(sfFrame);if(document.hidden||!player||!AC||AC.state!=='running'||!fxOn())return;try{
 const fl=window.SKW&&SKW.on?SKW.y:0,h=pos.y-fl;
 if(yL>.25&&h<=.02&&!drive&&!ride)sfx('land',{clip:sfSurf(),r:.82});if(h<.02||h>yL||h>.25)yL=h;
 // one step each time a leg reaches its furthest swing
 if(drive||ride||h>.05){phL=null;return}const q=Math.floor(player.ph/Math.PI+.5);if(phL!=null&&q!==phL&&Math.abs(q-phL)<3){const n=performance.now();if(n-(SF.sn||0)>170){const run=n-(SF.sn||0)<330;SF.sn=n;const k=sfSurf();sfx(k,{g:vary(.18)*(run?1.25:1),r:vary(.05)})}}phL=q}catch(e){if(!SF.err++)console.warn('sfx13 frame',e)}}
function sfTick(){if(!AC||AC.state!=='running'||!player)return;try{
 const n=AC.currentTime,talk=!!VXCUR,to=fxOn()?SND.vol*(talk?.6:1):0;if(SF.bus&&SF.to!==to){SF.to=to;SF.bus.gain.setTargetAtTime(to,n,talk?.08:.35)}
 // the street steps back while someone speaks
 const am=SND.amb?.1*SND.vol*(talk?.55:1):0;if(SF.am!==am){SF.am=am;ambG.gain.setTargetAtTime(am,n,talk?.12:.5)}sfBeds();
 if(wL!=null&&wallet!==wL){if(wallet<wL){sfx('coin');sfx('paper',{dl:.22})}else sfx('earn')}wL=wallet;
 {const k=sfSurf();if(k!==sfL){sfL=k;sfWarm(k)}}if(era!==eraL){eraL=era;sfx('chime')}const I=!!window.__in;if(I!==inL){inL=I;sfx('door')}
 if(catGot.size>cat0){sfx('meow');sfx('purr',{dl:.9})}cat0=catGot.size;
 const S=EV9.cur;if(S!==evL){evL=S;if(S&&S.k==='cat'){const g=S.g||S.c&&S.c.g;const p=g&&g.position;sfx('meow',p?{x:p.x,z:p.z,ref:5,max:26,dl:.6}:{g:.6,dl:.6})}}
 if(eating&&player){if(eating!==eatL){eatL=eating;eatN=0;SF.ek=/drink/.test(eat10Kind(eating.n))?'sip':'crunch'}if(eating.t>eatN){const f=eatN===0;eatN+=SF.ek==='sip'?2.1:1.25;sfx(SF.ek==='sip'?'sip':f||Math.random()<.3?'crunch':'chew',{r:vary(.05)})}}else eatL=null;
 if(SND.amb&&(birdN-=.25)<0){birdN=16+Math.random()*30;if(!night&&!I&&ENV9.rain<.1&&!drive){const mk=pip(pos.x,pos.z,market),a=Math.random()*6.283,r=14+Math.random()*8;sfx(Math.random()<.35?'magpie':'bird',{to:ambG,raw:1,g:(mk?.35:1)*1.1,x:pos.x+Math.cos(a)*r,z:pos.z+Math.sin(a)*r,ref:10,max:40,r:vary(.05)})}}
 }catch(e){if(!SF.err++)console.warn('sfx13 tick',e)}}
addEventListener('ndm-rain',e=>{if(e.detail&&e.detail.on&&SND.amb&&AC&&AC.state==='running'&&!window.__in)try{const b=sfBuf('thunder',0),go=b=>{const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=2.4;s.connect(g);g.connect(ambG);s.onended=()=>g.disconnect();s.start(AC.currentTime+1.2)};if(b)go(b);else setTimeout(()=>{const c=sfBuf('thunder',0);if(c)go(c)},2500)}catch(x){}});
// buttons: a soft wooden tick, not on sliders and text
addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('button,[role=button],summary');if(!b||b.disabled)return;const n=performance.now();if(n-(SF.tn||0)>70){SF.tn=n;sfx('tap')}}catch(x){}},{capture:true,passive:true});
{const _a=applySnd;applySnd=function(){_a();SF.to=SF.am=null}}
// its own switch in the sound panel
try{Object.assign(I18N.CT,{'효과음 (발소리·동전·카메라)':['Effects (steps, coins, camera)','効果音（足音・小銭・カメラ）','音效（脚步、硬币、相机）']});const v=$('#svoice').closest('label'),l=document.createElement('label');l.className='sw';l.innerHTML='<input type="checkbox" id="ssfx"> <span></span>';v.parentNode.insertBefore(l,v);const c=l.firstChild,t=()=>{c.checked=SND.sfx!==false;l.lastChild.textContent=TC('효과음 (발소리·동전·카메라)')};t();
 c.addEventListener('change',()=>{SND.sfx=c.checked;save('ndm-snd',SND);applySnd()});const _r=renderSnd;renderSnd=function(){_r();t()}}catch(e){console.warn('sfx13 panel',e)}
sfFrame();setInterval(sfTick,250);
// the pack comes once sound may play; the clips needed first are decoded ahead, one short batch
{const go=()=>{if(!AC||AC.state!=='running'){setTimeout(go,400);return}if(fxOn())sfWarm(sfSurf(),'tap','coin','shutter','click','win','horn')};setTimeout(go,300)}
}
