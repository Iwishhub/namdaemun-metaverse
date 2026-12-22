
// ========== v10.174 DS14: today's star '다시봄' busks on the Sungnyemun plaza (dev build only) ==========
// '다시봄' is a made-up girl group: no real person's name, face, voice or song. It carries a trend of the week
// (an old song coming back through short videos, a group reuniting after years) in its story, clothes and moves.
// Four members in matching pastel retro stage wear set up with two speakers in front of the gate, greet, play an
// original 128 bpm song made here (D major, I-V-vi-IV verse, IV-V-iii-vi chorus), and a crowd gathers, films,
// copies the moves and claps. After the song they ask the player for a photo. Off: localStorage ndm-ds14="off".
const DS14={on:localStorage.getItem('ndm-ds14')!=='off',S:null,next:0,wait:0,btn:null,M:[],X:[],props:null,mk:0,n:0};window.DS14=DS14;
Object.assign(I18N.CT,{
 "⭐ 오늘의 스타 '다시봄'이 숭례문 광장에서 깜짝 버스킹을 한대요!":["⭐ Today's star DASIBOM is about to busk on Sungnyemun Plaza!","⭐ 今日のスター「タシボム」が崇礼門広場でサプライズ路上ライブ!","⭐ 今日明星「再见春天」将在崇礼门广场快闪路演!"],
 "다시봄":["DASIBOM","タシボム","再见春天"],"보러 가기":["Go and watch","見に行く","去看看"],"지금 공연 중":["Playing now","ライブ中","正在演出"],"곧 시작":["Starting soon","まもなく開始","即将开始"],
 "숭례문 광장으로 자동 이동해요 · 조이스틱을 움직이면 멈춰요":["Walking you to Sungnyemun Plaza · move the joystick to take over","崇礼門広場へ自動で向かいます · スティックで止まります","正在自动前往崇礼门广场 · 移动摇杆即可停止"],
 "도착했어요! '다시봄' 버스킹을 즐겨 보세요":["You are here! Enjoy DASIBOM's busking","到着!タシボムのライブをお楽しみください","到了!请欣赏「再见春天」的路演"],
 "'다시봄'과 함께 찰칵! 기념 사진을 남겼어요":["Snap with DASIBOM! Your photo is saved","タシボムと一緒にパチリ!記念写真を残しました","和「再见春天」合影!已留下纪念照"],
 "⭐ 오늘의 스타 기록: '다시봄' 광장 버스킹을 봤어요":["⭐ Star log: you watched DASIBOM busk on the plaza","⭐ スター記録:タシボムの広場ライブを見ました","⭐ 明星记录:看过「再见春天」的广场路演"]});
const DSM=[{v:'f11',top:'#f2a3b6'},{v:'f3',top:'#9bd6c0'},{v:'f8',top:'#f4d585'},{v:'f10',top:'#bfaee0'}];
const DSX=[['#d8d2c4','#3d4656',1],['#41506b','#2a2a2e',0],['#b8443e','#2f3540',1],['#e8e2d6','#5a6a7a',1],['#2e3a2f','#c9c0ae',0],['#7f8fa6','#2a2a2e',1],['#f0e9dc','#3b3b40',0],['#5b4a6e','#2b2b30',1],['#c99a5a','#36404c',1],['#26303d','#8a8478',0],['#e6b8a2','#2f2f35',1],['#6f8a7a','#2a2a2e',0]];
function ds14Geo(){const f=FP.gate;let dx=f.px-GC[0],dz=f.pz-GC[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const R=40,LT=7;return{dx,dz,lx:dz,lz:-dx,x:GC[0]+dx*R+dz*LT,z:GC[1]+dz*R-dx*LT,ry:Math.atan2(dx,dz)}}
function ds14At(G,f,s){return[G.x+G.dx*f+G.lx*s,G.z+G.dz*f+G.lz*s]}
// a little spring-flower pin on the side of the hair, placed from the head's own size so it fits every hairstyle
function ds14Pin(P,col){try{P.g.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(P.head),g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.018,6,5),L(col));const a=i/5*6.283;m.position.set(0,Math.cos(a)*.02,Math.sin(a)*.02);g.add(m)}const c=new THREE.Mesh(new THREE.SphereGeometry(.012,6,5),L('#fff4b0'));c.position.x=.006;g.add(c);
 const w=new THREE.Vector3(B.max.x-.012,B.max.y-(B.max.y-B.min.y)*.3,(B.min.z+B.max.z)/2+.02);P.head.worldToLocal(w);g.position.copy(w);P.head.add(g)}catch(e){}}
function ds14Build(){if(DS14.mk>=DSM.length+DSX.length+1)return true;const i=DS14.mk++;
 if(i<DSM.length){const d=DSM[i],P=person(d.top,'#fbf7ee',1,true,false,{v:d.v});P.age8='young';P.g.visible=false;scene.add(P.g);ds14Pin(P,['#ff8fb0','#ffffff','#ff9fc0','#ffd0e0'][i]);P.ds14m=i;DS14.M.push(P);return false}
 if(i<DSM.length+DSX.length){const d=DSX[i-DSM.length];if(COARSE&&i-DSM.length>=8)return false;const P=person(d[0],d[1],.97+rnd()*.06,!!d[2]);P.age8='young';P.g.visible=false;scene.add(P.g);P.ph=rnd()*6;DS14.X.push(P);return false}
 // set: two speakers and a stand sign
 const grp=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 for(const s of[-1,1]){const sp=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(.42,.7,.36),L('#25262b'));bx.position.y=.35;sp.add(bx);for(const[y,r]of[[.5,.1],[.24,.13]]){const cn=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.02,14),L('#55575e'));cn.rotation.x=Math.PI/2;cn.position.set(0,y,.185);sp.add(cn)}sp.userData.s=s;grp.add(sp)}
 const st=new THREE.Group();const pole=new THREE.Mesh(new THREE.BoxGeometry(.05,1.1,.05),L('#d9d2c4'));pole.position.y=.55;st.add(pole);sign('다시봄 · 8년 만의 버스킹','#fff3f6','#d0577a',1.5,.62,st,0,1.35,.03,0);const bk=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.62),L('#f6d6df'));bk.position.set(0,1.35,.02);bk.rotation.y=Math.PI;st.add(bk);st.userData.s=0;grp.add(st);
 grp.visible=false;scene.add(grp);DS14.props=grp;return true}
function ds14Ready(){return DS14.mk>=DSM.length+DSX.length+1}
function ds14OK(){return DS14.on&&era==='now'&&player&&!FEST.on&&!(WX8&&WX8.rain)&&!cerAct&&!tour&&!drive&&!ride&&!window.__in&&!(typeof AT9!=='undefined'&&AT9.on)}
// --- the song: four bars of drums, bass, chord stabs and lead per scheduling call, all on the performance bus
const DSB=60/128,DSBAR=DSB*4;
const DSCH={D:[50,[62,66,69]],A:[45,[61,64,69]],Bm:[47,[62,66,71]],G:[43,[62,67,71]],Fm:[42,[61,66,69]]};
const DSPROG=['D','A','Bm','G','D','A','Bm','G','G','A','Fm','Bm','G','A','D','D'];
const DSMEL=[[[74,1],[74,.5],[76,.5],[78,1],[76,1]],[[73,1.5],[71,.5],[69,2]],[[71,1],[73,.5],[74,.5],[76,1],[74,1]],[[73,1],[71,1],[69,2]],
 [[74,.5],[74,.5],[76,.5],[78,.5],[81,1],[78,1]],[[76,1],[78,.5],[76,.5],[73,2]],[[71,1],[73,1],[74,1],[76,1]],[[78,3],[0,1]],
 [[81,1.5],[78,.5],[81,1],[83,1]],[[81,1],[78,1],[76,2]],[[78,1.5],[76,.5],[78,1],[81,1]],[[78,1],[74,1],[71,2]],
 [[81,1.5],[78,.5],[81,1],[83,1]],[[85,1],[83,1],[81,2]],[[78,1],[81,1],[83,1],[81,.5],[78,.5]],[[74,4]]];
function ds14Tone(G,type,f,t0,d,g,lp,f2){const o=AC.createOscillator(),e=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d*.9);e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(g,t0+.008);e.gain.exponentialRampToValueAtTime(.001,t0+d);let n=o;if(lp){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=lp;o.connect(b);n=b}n.connect(e);e.connect(G);o.start(t0);o.stop(t0+d+.05)}
function ds14Noise(G,t0,d,g,type,f){const s=AC.createBufferSource();s.buffer=AC._hb||(AC._hb=noiseBuf('white'));const b=AC.createBiquadFilter();b.type=type;b.frequency.value=f;const e=AC.createGain();e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(g,t0+.003);e.gain.exponentialRampToValueAtTime(.001,t0+d);s.connect(b);b.connect(e);e.connect(G);s.start(t0,Math.random()*1.5);s.stop(t0+d+.02)}
function ds14Bar(x,z,bar,t0){const G=e9Out(x,z,.9,0,1);if(!G)return;const C=DSCH[DSPROG[bar]],ch=bar>=8,last=bar===15;
 for(let b=0;b<4;b++){const tb=t0+b*DSB;if(!(last&&b>0)){ds14Tone(G,'sine',150,tb,.28,.95,0,45);if(b%2)ds14Noise(G,tb,.16,.55,'bandpass',1500)}
  if(!last)for(const h of[.5])ds14Noise(G,tb+h*DSB,.05,ch?.22:.15,'highpass',7000);
  if(!last||b===0){ds14Tone(G,'sawtooth',mtof(C[0]),tb,DSB*.45,.22,520);ds14Tone(G,'sawtooth',mtof(C[0]+12),tb+DSB*.5,DSB*.4,.16,520)}
  if((b===1||b===3)&&!last)for(const m of C[1])ds14Tone(G,'square',mtof(m),tb+DSB*.5,DSB*.35,.035,2400)}
 if(last)for(const m of C[1])ds14Tone(G,'triangle',mtof(m),t0,DSBAR*1.2,.12,3000);
 let tm=t0;for(const[m,d]of DSMEL[bar]){if(m){ds14Tone(G,'square',mtof(m),tm,d*DSB*.92,ch?.12:.1,ch?3200:2600);ds14Tone(G,'triangle',mtof(m+12),tm,d*DSB*.8,.04,0)}tm+=d*DSB}}
function ds14Claps(x,z,n,dur){const G=e9Out(x,z,.7,0,1);if(!G)return;const t0=AC.currentTime+.05;for(let i=0;i<n;i++){let t=t0+Math.random()*.3;while(t<t0+dur){e9Clap(t,G);t+=.24+Math.random()*.12}}}
// --- moves: each member's arms by section; A[1] is the right arm as pose() sees it
function ds14Arms(P){return P.nc?[P.arms[1],P.arms[0]]:P.arms}
function ds14Dance(P,i,u,G,ry){const A=ds14Arms(P),bt=u/DSB,bar=Math.floor(bt/4),b4=bt%4,b8=bt%8,s=Math.sin(Math.PI*bt),c=Math.cos(Math.PI*bt);
 A.forEach(a=>{a.rotation.set(0,0,0);if(a.el)a.el.rotation.set(-.2,0,0)});P.legs.forEach(l=>{l.rotation.x=0;if(l.kn)l.kn.rotation.x=0});P.b.rotation.set(0,0,0);P.b.position.y=0;
 P.head.rotation.set(0,0,0);let face=ry;
 if(bar<8){// verse: step-touch, swinging bent arms; at the end of every second bar a point to the sky
  P.b.rotation.z=.1*s;P.b.position.y=.03*Math.abs(c);P.legs[0].rotation.x=.25*Math.max(0,s);P.legs[1].rotation.x=.25*Math.max(0,-s);
  if(b8>=6){const k=Math.min(1,(b8-6)*3);A[1].rotation.x=-2.7*k;A[1].rotation.z=.35*k;A[0].rotation.x=-.3;A[0].rotation.z=-.2;if(A[0].el)A[0].el.rotation.x=-1.4;P.head.rotation.x=-.15*k;face=ry+(i%2?.25:-.25)*k}
  else{A[0].rotation.x=-.5-.45*s;A[1].rotation.x=-.5+.45*s;A.forEach(a=>{if(a.el)a.el.rotation.x=-1.25});A[0].rotation.z=-.15;A[1].rotation.z=.15;P.head.rotation.z=.06*s}}
 else if(bar<15){// chorus: the 'bloom' — hands under the chin, then opened up and out like a flower, a hop, then rolling arms with a turn
  if(b4<1.2){const k=Math.min(1,b4*2);A.forEach((a,j)=>{a.rotation.x=-1.35*k;a.rotation.z=(j?-.55:.55)*k;if(a.el)a.el.rotation.x=-1.9*k});P.head.rotation.x=.1*k}
  else if(b4<2.2){const k=Math.min(1,(b4-1.2)*3);A.forEach((a,j)=>{a.rotation.x=-1.35-1.35*k;a.rotation.z=(j?.55:-.55)*k;if(a.el)a.el.rotation.x=-1.9*(1-k)-.15});P.b.position.y=.09*Math.sin(Math.min(1,(b4-1.2))*Math.PI);P.head.rotation.x=-.18*k}
  else{const r=(b4-2.2)/1.8*Math.PI*2;A[0].rotation.x=-1.3+.7*Math.sin(r);A[1].rotation.x=-1.3+.7*Math.sin(r+Math.PI);A[0].rotation.z=-.35-.2*Math.cos(r);A[1].rotation.z=.35+.2*Math.cos(r);A.forEach(a=>{if(a.el)a.el.rotation.x=-.8});face=ry+.45*Math.sin((b4-2.2)/1.8*Math.PI)*(i%2?1:-1);P.b.rotation.z=.08*Math.sin(r)}
  P.legs[0].rotation.x=.2*Math.max(0,s);P.legs[1].rotation.x=.2*Math.max(0,-s)}
 else{// final pose: lead in front with both hands up, the others framing her
  const k=Math.min(1,(bt-60)*2);if(i===0){A.forEach((a,j)=>{a.rotation.x=-2.8*k;a.rotation.z=(j?.45:-.45)*k})}else{A[1].rotation.x=-1.6*k;A[1].rotation.z=(i%2?.6:-.2)*k;A[0].rotation.x=-.2;if(A[1].el)A[1].el.rotation.x=-.3}P.head.rotation.x=-.1*k}
 P.g.rotation.y+=wrapA(face-P.g.rotation.y)*.35}
function ds14Slot(i,bar,G){// verse: a line; chorus: a diamond with the lead in front
 const line=[[0,-1.95],[0,-.65],[0,.65],[0,1.95]],dia=[[.9,0],[0,-1.35],[0,1.35],[-.8,0]],o=bar>=8&&bar<16?dia[i]:i===0&&bar>=15?[.9,0]:line[[1,0,2,3][i]];return ds14At(G,o[0],o[1])}
// --- the invitation chip
function ds14Btn(txt){if(!DS14.btn){const b=document.createElement('button');b.id='ds14b';b.style.cssText='position:fixed;left:50%;top:118px;transform:translateX(-50%);z-index:41;padding:8px 14px;border-radius:20px;border:0;background:#d0577a;color:#fff;font:600 13px/1.3 inherit;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;max-width:92vw';b.onclick=e=>{e.stopPropagation();ds14Go()};document.body.appendChild(b);DS14.btn=b}
 const b=DS14.btn;if(txt==null){b.hidden=true;return}b.hidden=false;if(b.textContent!==txt)b.textContent=txt;
 let top=118;try{const c=document.getElementById('ht9chip');if(c&&!c.hidden&&getComputedStyle(c).display!=='none'){const r=c.getBoundingClientRect();if(r.bottom>0&&r.height>0)top=Math.max(top,r.bottom+8)}}catch(e){}const tp=Math.round(top)+'px';if(b.style.top!==tp)b.style.top=tp}
function ds14Go(){const G=ds14Geo(),[x,z]=ds14At(G,9,0);if(!window.AD10)return;DS14.nav=1;AD10.go({x,z});if(AD10.on)toast(TC('숭례문 광장으로 자동 이동해요 · 조이스틱을 움직이면 멈춰요'))}
{const _st=AD10.stop;AD10.stop=function(msg){if(DS14.nav){DS14.nav=0;if(msg&&/^도착/.test(msg))msg="도착했어요! '다시봄' 버스킹을 즐겨 보세요"}return _st(msg)}}
// --- the show
function ds14Start(t){const G=ds14Geo();const S={G,t0:t,ph:0,tp:t,bar:-1,R:[],X:[],nx:0};DS14.S=S;DS14.n++;
 DS14.M.forEach((P,i)=>{const[sx,sz]=e9Spawn(G.x,G.z,16,24);P.g.position.set(sx,0,sz);P.g.visible=true;P.ph=rnd()*6;P.dsIn=t+i*.7});
 const p=DS14.props;p.visible=true;p.children.forEach(o=>{const s=o.userData.s;const[x,z]=s?ds14At(G,-.7,s*3.1):ds14At(G,.6,-4.2);o.position.set(x,0,z);o.rotation.y=s?G.ry:G.ry-.5});
 const n=DS14.X.length,rx=pos.x-G.x,rz=pos.z-G.z,pa=Math.atan2(rx*G.lx+rz*G.lz,rx*G.dx+rz*G.dz),gap=Math.abs(pa)<1.2&&Math.hypot(rx,rz)<40;
 DS14.X.forEach((P,i)=>{let a=(-1+2*i/Math.max(1,n-1))*1.05;if(gap){a=a*.82;if(Math.abs(a-pa)<.26)a=pa+(a<pa?-.26:.26)}const r=5.4+(i%3)*1.15+rnd()*.4;let[x,z]=ds14At(G,r*Math.cos(a)+1,r*Math.sin(a));[x,z]=nearFree(x,z,3);const[sx,sz]=e9Spawn(x,z,16,26);P.g.position.set(sx,0,sz);P.g.visible=true;
  P.dx={x,z,sx,sz,at:t+3+i*1.6+rnd()*1.5,film:rnd()<.5,copy:0,cp:rnd()};S.X.push(P)});
 EV9.next=Math.max(EV9.next||0,t+120);return S}
function ds14Free(S){S.R.forEach(Q=>{if(e9Walk(Q))Q.stop=.01;Q.dsR=0;if(Q.b)Q.b.rotation.z=0});S.R=[]}
function ds14End(){const S=DS14.S;if(!S)return;ds14Free(S);DS14.M.forEach(P=>{P.g.visible=false;phoneOf(P,false)});DS14.X.forEach(P=>{P.g.visible=false;phoneOf(P,false)});if(DS14.props)DS14.props.visible=false;DS14.S=null;e9Duck(1);DS14.next=(EMO9.t||0)+480}
function ds14Look(P,x,z){e9Look(P,x,z,.3)}
function ds14Tick(dt,t){if(!DS14.on||(DS14.manual&&!DS14.mc))return;if(!ds14Ready()){if(era==='now'&&player)ds14Build();return}
 if(!DS14.next)DS14.next=t+35;const S=DS14.S;
 if(!S){if(t<DS14.next||!ds14OK()){if(DS14.wait&&!ds14OK())DS14.wait=0;if(!DS14.wait)ds14Btn(null);return}
  const G=ds14Geo(),d=Math.hypot(G.x-pos.x,G.z-pos.z);
  if(d<45){DS14.wait=0;ds14Btn(null);ds14Start(t);return}
  if(!DS14.wait){DS14.wait=t;toast(TC("⭐ 오늘의 스타 '다시봄'이 숭례문 광장에서 깜짝 버스킹을 한대요!"))}
  if(t-DS14.wait>150){DS14.wait=0;ds14Btn(null);DS14.next=t+300;return}
  ds14Btn(`⭐ ${TC('다시봄')} · ${TC('곧 시작')} · ${Math.round(d)}m · ${TC('보러 가기')}`);return}
 const G=S.G,d=Math.hypot(G.x-pos.x,G.z-pos.z),u=t-S.tp;
 if(era!=='now'||!player){ds14End();return}
 if(S.ph<4&&!ds14OK()&&S.ph!==5){S.ph=5;S.tp=t;emote(DS14.M[0],'다음에 또 만나요~',1.6,1);ds14Free(S)}
 ds14Btn(d>45&&S.ph<3?`⭐ ${TC('다시봄')} · ${TC('지금 공연 중')} · ${Math.round(d)}m · ${TC('보러 가기')}`:null);
 EV9.next=Math.max(EV9.next||0,t+30);
 const M=DS14.M,lead=M[0];
 // crowd extras: walk in at their own time, then watch; at the end they drift away
 for(const P of S.X){const D=P.dx;if(S.ph===5){const ar=e9StepTo(P,D.sx,D.sz,1.3,dt,.6);phoneOf(P,false);if(ar||(!e9InView(P.g.position.x,P.g.position.z)&&Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z)>18))P.g.visible=false;continue}
  if(t<D.at){animate(P,0,dt);continue}if(!D.in){if(e9StepTo(P,D.x,D.z,1.35,dt,.35))D.in=1;continue}
  const w=Math.atan2(G.x-P.g.position.x,G.z-P.g.position.z);P.g.rotation.y+=wrapA(w-P.g.rotation.y)*Math.min(1,dt*3);ds14Look(P,G.x,G.z);
  if(S.ph===2&&D.copy){ds14Copy(P,t-S.tp)}else if(S.ph===3){pose(P,'clap',t*1.4+D.cp*3)}else if(S.ph===2&&D.film){pose(P,'film',t)}else{pose(P,'look',t);if(S.ph===2&&P.b)P.b.rotation.z=.05*Math.sin(Math.PI*(t-S.tp)/DSB+D.cp)}}
 // real passers-by near the plaza stop and turn to the music while it plays
 if(S.ph===2&&S.R.length<6&&(S.nx||0)<t){S.nx=t+2;for(const[Q,dq]of e9Near2(G.x,G.z,20)){if(S.R.length>=6)break;if(!Q.dsR&&e9Walk(Q)&&!Q.cv9&&rnd()<.6){Q.dsR=1;Q.stop=40;S.R.push(Q)}}}
 for(const Q of S.R){if(!Q.g.visible)continue;const w=Math.atan2(G.x-Q.g.position.x,G.z-Q.g.position.z);Q.g.rotation.y+=wrapA(w-Q.g.rotation.y)*Math.min(1,dt*2);e9Look(Q,G.x,G.z);pose(Q,S.ph===3?'clap':'look',t)}
 if(S.ph===0){// members walk up to their line, one after another
  let all=1;M.forEach((P,i)=>{if(t<P.dsIn){all=0;return}const[x,z]=ds14Slot(i,0,G);if(!e9StepTo(P,x,z,1.45,dt,.3))all=0;else{P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4);pose(P,'look',t)}});
  if(all||u>28){S.ph=1;S.tp=t;M.forEach((P,i)=>{const[x,z]=ds14Slot(i,0,G);P.g.position.set(x,0,z);P.g.rotation.y=G.ry})}return}
 if(S.ph===1){// hello: a bow, two lines, a wave
  M.forEach((P,i)=>{pose(P,u<1.6?'bow':u>3.2?'wave':'look',t+i*.3);P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*4)});
  if(u>.3&&!S.h1){S.h1=1;emote(lead,'안녕하세요, 다시봄입니다!',2,1)}if(u>2.2&&!S.h2){S.h2=1;emote(M[2],'8년 만에 다시 모였어요!',2,1)}
  if(u>4.6){S.ph=2;S.tp=t+.25;S.bar=-1}return}
 if(S.ph===2){// the song, 16 bars at 128 bpm (30 s)
  const bar=Math.floor(u/DSBAR);if(u>=0&&bar!==S.bar&&bar<16){S.bar=bar;if(AC&&AC.state==='running'){try{ds14Bar(G.x,G.z,bar,AC.currentTime+.04)}catch(e){}}
   if(bar===0)M.forEach(P=>e9Icon(P,'🎵',1));if(bar===8||bar===12)emote(lead,'다시, 봄!',1.4,1);if(bar===4)emote(M[3],'♪',1,1);
   // the copying spreads: one dancer first, then more each bar (short-video craze), up to about 40%
   const C=S.X.filter(P=>P.dx.in&&!P.dx.copy);if(bar>=3&&C.length){const want=Math.min(Math.round(S.X.length*.42),bar-2);let n=S.X.filter(P=>P.dx.copy).length;for(const P of C){if(n>=want)break;P.dx.copy=1;phoneOf(P,false);n++}}}
  {const dd=Math.hypot(G.x-pos.x,G.z-pos.z);e9Duck(u<30?.3+.7*Math.min(1,Math.max(0,(dd-8)/22)):1)}
  const bb=Math.max(0,Math.floor(Math.max(0,u)/DSBAR));M.forEach((P,i)=>{const[x,z]=ds14Slot(i,bb,G),g=P.g.position;g.x+=(x-g.x)*Math.min(1,dt*3.5);g.z+=(z-g.z)*Math.min(1,dt*3.5);if(u<0){pose(P,'look',t);return}ds14Dance(P,i,u,G,G.ry)});
  if(u>16*DSBAR+.6){S.ph=3;S.tp=t;e9Duck(1)}return}
 if(S.ph===3){// thanks and applause
  M.forEach((P,i)=>{pose(P,u<2?'bow':'wave',t+i*.4);P.g.rotation.y+=wrapA(G.ry-P.g.rotation.y)*Math.min(1,dt*3)});
  if(!S.e1){S.e1=1;emote(lead,'고맙습니다! 다시봄이었어요~',2.2,1);ds14Claps((G.x+pos.x)/2,(G.z+pos.z)/2,8,3.2);try{EMO8.sig.push({x:G.x,z:G.z,r:22,k:'clap',t0:t})}catch(e){}S.R.forEach(Q=>e9Clap1(Q,t,3));
   if(d<30){const L=JSON.parse(localStorage.getItem('ndm-ds14-log')||'[]');L.push(Date.now());localStorage.setItem('ndm-ds14-log',JSON.stringify(L.slice(-50)));setTimeout(()=>toast(TC("⭐ 오늘의 스타 기록: '다시봄' 광장 버스킹을 봤어요")),2600)}}
  if(u>4.5){ds14Free(S);if(d<12&&!drive&&!ride){S.ph=4;S.tp=t;emote(lead,'우리 같이 사진 찍어요!',1.8,1);{const a=Math.atan2(pos.x-G.x,pos.z-G.z);S.pa=a;heading=a;yaw=a;pitch=.1;dist=6.5}}else{S.ph=5;S.tp=t}}return}
 if(S.ph===4){// photo: the members step in beside the player, facing the camera, three-two-one
  const fx=Math.sin(S.pa),fz=Math.cos(S.pa),rx=fz,rz=-fx,ry=S.pa;const off=[-.75,.75,-1.45,1.45];
  if(S.px0==null){S.px0=pos.x;S.pz0=pos.z}let arr=0;
  M.forEach((P,i)=>{const x=pos.x+rx*off[i]-fx*.25*(i>1?1:0),z=pos.z+rz*off[i]-fz*.25*(i>1?1:0);if(e9StepTo(P,x,z,1.8,dt,.2)){arr++;P.g.rotation.y+=wrapA(ry-P.g.rotation.y)*Math.min(1,dt*5);pose(P,S.cd!=null&&i%2?'cheer':'wave',t*.2)}});
  if(S.cd==null&&(arr===M.length||u>9))S.cd=t;const c=S.cd==null?-1:t-S.cd;
  if(c>.4&&!S.c3){S.c3=1;toast('3')}if(c>1&&!S.c2){S.c2=1;toast('2')}if(c>1.6&&!S.c1){S.c1=1;toast('1')}
  if(c>2.2&&!S.sn){S.sn=1;snapReq=1;setTimeout(()=>toast(TC("'다시봄'과 함께 찰칵! 기념 사진을 남겼어요")),300)}
  if(c>3.6||u>14||Math.hypot(pos.x-S.px0,pos.z-S.pz0)>3){S.ph=5;S.tp=t}return}
 // leave: wave, walk off out of sight, then pack away
 if(!S.ex){S.ex=M.map(P=>e9Spawn(P.g.position.x,P.g.position.z,18,26,1));M.forEach(P=>emote(P,'👋',1,1))}
 let gone=1;M.forEach((P,i)=>{if(!P.g.visible)return;if(u<1.2){pose(P,'wave',t);return}const ar=e9StepTo(P,S.ex[i][0],S.ex[i][1],1.35,dt,.5),g=P.g.position;if(ar||(!e9InView(g.x,g.z)&&Math.hypot(g.x-pos.x,g.z-pos.z)>16))P.g.visible=false;else gone=0});
 if(DS14.props.visible&&!e9InView(G.x,G.z))DS14.props.visible=false;
 if((gone&&S.X.every(P=>!P.g.visible))||u>40)ds14End()}
// a fan copying the moves: simpler and a little behind the beat
function ds14Copy(P,u){const A=ds14Arms(P),bt=u/DSB-.25,bar=Math.floor(bt/4),b4=((bt%4)+4)%4,s=Math.sin(Math.PI*bt);A.forEach(a=>{a.rotation.set(0,0,0);if(a.el)a.el.rotation.set(-.2,0,0)});P.b.rotation.set(0,0,0);phoneOf(P,false);
 if(bar>=8&&b4>1.2&&b4<2.4){A.forEach((a,j)=>{a.rotation.x=-2.4;a.rotation.z=j?.45:-.45})}else if(bar>=8&&b4<1.2){A.forEach((a,j)=>{a.rotation.x=-1.2;a.rotation.z=j?-.45:.45;if(a.el)a.el.rotation.x=-1.6})}
 else{A[0].rotation.x=-.4-.35*s;A[1].rotation.x=-.4+.35*s;A.forEach(a=>{if(a.el)a.el.rotation.x=-1.1});P.b.rotation.z=.07*s}}
{const _e9d=emo9Tick;emo9Tick=function(dt,t){_e9d(dt,t);SAFE(()=>ds14Tick(dt,t))}}
{const _se=typeof setEra==='function'?setEra:null;if(_se){setEra=function(...a){try{if(DS14.S)ds14End();ds14Btn(null);DS14.wait=0}catch(e){}return _se.apply(this,a)}}}
DS14.go=()=>{DS14.next=1;DS14.wait=0;return 'ok'};
// test hook: DS14.manual=1, then DS14.step(sec) runs the show on its own clock at 30 steps a second
DS14.step=function(sec){DS14.mt=DS14.mt||(EMO9.t||0);DS14.mc=1;try{for(let i=0;i<sec*30;i++){DS14.mt+=1/30;ds14Tick(1/30,DS14.mt)}}finally{DS14.mc=0}return DS14.S?DS14.S.ph:'-'};DS14.end=ds14End;
