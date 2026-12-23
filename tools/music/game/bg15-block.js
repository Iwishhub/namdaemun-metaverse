// ========== BG15: place music. One recorded piece per era and mood (calm / lane / busy), swapped as you walk ==========
// Files bgm/<era>_<mood>.mp3 load only when needed, after the first touch; the old generated music plays until then, and stays if a file fails.
// Off switch: localStorage ndm-bg15 = "off".
const BG15={on:1,cur:null,want:null,since:0,buf:{},busy:{},bad:{},out:null,lp:null,talk:0,lv:0,rest:0,t0:0,
 // bar = seconds a bar, len = loop length; every file carries .1 s of its own loop before and after, so the seam is never heard
 T:/*BG15T*/{},PAD:.1};window.BG15=BG15;
try{if(localStorage.getItem('ndm-bg15')==='off')BG15.on=0;const c=navigator.connection;if(c&&c.saveData)BG15.on=0}catch(e){}
const BG15N={'1897_calm':'숭례문의 아침','1897_lane':'장터 가는 길','1897_busy':'창내장 큰 장날','1950_calm':'저녁 골목의 하모니카','1950_lane':'천막 사이로','1950_busy':'다시 여는 시장',
 '1970_calm':'늦은 오후의 상가','1970_lane':'도깨비시장 골목','1970_busy':'북적이는 중앙상가',now_calm:'광장에 부는 바람',now_lane:'먹자골목 산책',now_busy:'오늘의 남대문'};
Object.assign(I18N.CT,{'숭례문의 아침':['Morning at Sungnyemun','崇礼門の朝','崇礼门的早晨'],'장터 가는 길':['On the way to market','市へ行く道','赶集的路上'],'창내장 큰 장날':['Big market day at Changnaejang','倉内場の大市','仓内场大集'],
 '저녁 골목의 하모니카':['Harmonica in the evening alley','夕暮れ路地のハーモニカ','傍晚小巷的口琴'],'천막 사이로':['Between the tents','テントの間を','帐篷之间'],'다시 여는 시장':['The market reopens','ふたたび開く市場','重新开张的市场'],
 '늦은 오후의 상가':['Late afternoon at the arcade','昼下がりの商街','午后的商街'],'도깨비시장 골목':['Dokkaebi Market alley','トッケビ市場の路地','鬼怪市场小巷'],'북적이는 중앙상가':['Busy Central Arcade','にぎわう中央商街','热闹的中央商街'],
 '광장에 부는 바람':['Breeze over the plaza','広場に吹く風','广场上的风'],'먹자골목 산책':['A stroll down food alley','食べ歩き横丁の散歩','美食小巷漫步'],'오늘의 남대문':['Namdaemun today','今日の南大門','今日南大门']});
const BG15F=[['galchi',24],['kal',26],['optic',22],['mandu',18],['bwon',16],['hotteok',12],['kids',26],['camera',20],['dokkaebi',18],['e97_chil',45],['e50_abai',26],['e50_dye',24],['e50_dok',20],['e70_dok',22],['e70_kids',30]];
// what this spot should sound like: mood, level, low-pass (Hz)
function bg15Spot(){const x=pos.x,z=pos.z,d=(a,b)=>Math.hypot(x-a,z-b);let m,g=1,lp=18000;
 if(window.__in)return['lane',.75,2600];
 if(typeof QT9!=='undefined'&&QT9.on)m='calm',g=.7;
 else if(d(GC[0],GC[1])<52||(era==='1897'&&(d(-118,-29)<22||d(-149,-12)<26)))m='calm';
 else if(era==='now'&&FEST.on&&d(FP.fest.px,FP.fest.pz)<34)m='busy';
 else if(BG15F.some(([k,r])=>FP[k]&&inEra(FP[k])&&d(FP[k].x,FP[k].z)<r))m='lane';
 else if(pip(x,z,market))m='busy';
 else m='lane',g=.8;
 const fest=era==='now'&&FEST.on&&d(FP.fest.px,FP.fest.pz)<34,rain=(window.WX8&&WX8.rain)||0,dusk=window.ENV9?ENV9.duskT||0:0;
 if(night&&!fest){if(m==='busy')m='lane';else if(m==='lane'&&era==='1897')m='calm';g*=.85;lp=5200}
 else if(dusk>.5)lp=8000;
 if(rain>.2){lp=Math.min(lp,2200);g*=.75}
 return[m,g,lp]}
// how far the music steps back: a voice is speaking, a rite, the 2008 fire scene, a performance (E9P.duck)
function bg15Duck(now){let k=window.E9P?E9P.duck:1;
 try{if(cerAct&&Math.hypot(pos.x-GC[0],pos.z-GC[1])<60)k=Math.min(k,.12)}catch(e){}
 try{if(EMO8.src.some(S=>S.tag==='fire'&&Math.hypot(pos.x-S.x,pos.z-S.z)<S.r+4))k=0}catch(e){}
 let sp=false;try{sp=SND.voice&&(VXCUR||(window.speechSynthesis&&speechSynthesis.speaking))}catch(e){}
 if(sp)BG15.talk=now+900;if(now<BG15.talk)k=Math.min(k,.3);
 return k}
function bg15Load(k){const B=BG15;if(B.buf[k]||B.busy[k]||(B.bad[k]||0)>2)return;B.busy[k]=1;
 fetch('bgm/'+k+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n)))
 .then(b=>{B.buf[k]=b;B.busy[k]=0}).catch(e=>{console.warn('bgm',k,e);B.bad[k]=(B.bad[k]||0)+1;setTimeout(()=>B.busy[k]=0,8000)})}
function bg15Stop(c,s){const t=AC.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setValueAtTime(c.g.gain.value,t);c.g.gain.linearRampToValueAtTime(0,t+s);c.s.onended=()=>{try{c.g.disconnect()}catch(e){}};c.s.stop(t+s+.05)}
function bg15Start(k,wait){const B=BG15,I=B.T[k],s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime+wait,fade=B.cur?3:1.2;
 s.buffer=B.buf[k];s.loop=true;s.loopStart=B.PAD;s.loopEnd=B.PAD+I.len;s.connect(g);g.connect(B.lp);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fade);s.start(t,B.PAD);
 if(B.cur){const c=B.cur;setTimeout(()=>{try{bg15Stop(c,3)}catch(e){}},wait*1000)}
 B.cur={k,s,g,t};B.t0=performance.now();
 // keep only this piece and the one fading out decoded: a minute of stereo is about 23 MB
 const old=Object.keys(B.buf).filter(q=>q!==k);for(const q of old)delete B.buf[q];
 try{if(!sndEl.hidden)renderSnd()}catch(e){}}
function bg15Tick(){const B=BG15;if(!B.on||!AC||AC.state!=='running')return;const now=performance.now();
 if(!B.out){B.out=AC.createGain();B.out.gain.value=0;B.lp=AC.createBiquadFilter();B.lp.type='lowpass';B.lp.frequency.value=18000;B.lp.Q.value=.4;B.lp.connect(B.out);B.out.connect(AC._comp||AC.destination)}
 const[m,g,lp]=bg15Spot(),k=era+'_'+m,duck=bg15Duck(now);if(!B.T[k])return;
 // four minutes on, forty seconds nearly silent, so it never wears thin
 let rest=1;if(B.cur){const u=(now-B.t0)%280000;if(u>240000)rest=.25}
 const v=SND.bgm&&B.cur?.3*SND.vol*g*duck*rest:0;if(Math.abs(v-B.lv)>.002||v===0&&B.lv){B.out.gain.setTargetAtTime(v,AC.currentTime,v<B.lv?.22:.9);B.lv=v}
 if(Math.abs(lp-B.f)>50||B.f===undefined){B.lp.frequency.setTargetAtTime(lp,AC.currentTime,.8);B.f=lp}
 if(!SND.bgm)return;
 // a new mood has to hold for a moment, so walking along a border does not flip the music back and forth
 if(k!==B.want){B.want=k;B.since=now}
 if(B.cur&&B.cur.k===k)return;const eraNew=!B.cur||B.cur.k.split('_')[0]!==era;if(!eraNew&&(now-B.since<2500||now-B.t0<9000))return;
 if(!B.buf[k]){bg15Load(k);if(eraNew&&B.cur&&(B.bad[k]||0)>2){bg15Stop(B.cur,2);B.cur=null}return}
 let w=.05;if(B.cur&&!eraNew){const bar=B.T[B.cur.k].bar;w=bar-(AC.currentTime-B.cur.t)%bar;if(w<.05)w+=bar}
 bg15Start(k,w)}
if(BG15.on){setInterval(()=>{try{bg15Tick()}catch(e){if(!BG15.err){BG15.err=e.message;console.error('BG15',e)}}},250);
 // the generated tune rests while a recording plays
 const _s=schedule;schedule=function(){if(BG15.cur&&SND.bgm){seqT=AC.currentTime+.2;return}return _s()};
 const _r=renderSnd;renderSnd=function(){_r();try{if(BG15.cur){const e=$('#sthm'),o=tr(THEME_NAME[themeNow()]);e.textContent=e.textContent.replace(o,TC(BG15N[BG15.cur.k]))}}catch(e){}}}
// ========== BG15 end ==========
