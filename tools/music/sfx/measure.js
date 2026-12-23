// Loudness of every sound the game makes, rendered offline from the game's own code at one volume setting.
// Usage: node measure.js index.html out.json [volume .5]   Needs playwright. Writes peak dBFS and RMS dBFS (loudest 100 ms).
const fs=require('fs'),{chromium}=require('playwright');
const L=fs.readFileSync(process.argv[2],'utf8').split('\n'),VOL=+(process.argv[4]||.5);
const line=re=>{const i=L.findIndex(l=>re.test(l));if(i<0)throw new Error('missing '+re);return i};
const cut=(re,n)=>{const i=line(re);return L.slice(i,i+n).join('\n')};
const src=[
 'const pos={x:0,z:0},E9P={on:0,duck:1,G:null},EMO9={st:{},hush:0},era="now",rnd=Math.random;window.E9P=E9P;const camera={position:{x:0,z:0},getWorldDirection:v=>{v.x=0;v.z=1}},THREE={Vector3:class{}},toast=()=>{},cars=[],market=[],pip=()=>1,ENV9={rain:1},STALLS=[{x:1,z:0}],idlers=[],MK={};',
 `const SND={bgm:true,amb:true,voice:true,perf:true,vol:${VOL}};let AC=null,bgmG,ambG,mur,trf;const curT=0;`,
 cut(/^function noiseBuf/,2),cut(/^const mtof=/,1),cut(/^function cerDrum/,1),cut(/^function conch/,2),cut(/^function honk/,3),cut(/^function siren/,2),cut(/^function e9PerfBus/,1),cut(/^function e9Out/,2),cut(/^function e9Clap\(/,1),cut(/^function e9Bell/,1),cut(/^function e9Notes/,1),cut(/^function shutter/,1),cut(/^function mClick/,3),cut(/^let engO=/,3),
 fs.existsSync(process.argv[5]||'')?fs.readFileSync(process.argv[5],'utf8'):'',
].join('\n');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent('<p>x</p>');await p.addScriptTag({content:src});
const JOBS={ '카메라 셔터':'shutter()','마스코트 사진 찰칵':'mClick()','파수의식 북':'cerDrum()','파수의식 나발':'conch()','자동차 경적 (3m)':'honk(3)','자동차 경적 (25m)':'honk(25)','사이렌':'siren(4)','차 엔진 (탈 때)':'engine(true,8)','박수 한 번':'{const G=e9Out(2,0,.7,0,1);e9Clap(AC.currentTime+.1,G)}','종소리':'e9Bell(3,0)','버스킹 선율':'e9Notes(4,0,[[72,1],[76,1],[79,2]],100,"triangle",.8,1)',
 '시장 웅성거림':'loop("m")','차 소리 바탕':'loop("t")','빗소리':'loop("r")','철판 지글거림':'loop("s")','엿장수 가위':'yeot()'};
const out={};for(const[k,c]of Object.entries(JOBS)){out[k]=await p.evaluate(async c=>{const O=new OfflineAudioContext(2,48000*5,48000);
 // the game reads AC.state and AC.currentTime; an offline context is "suspended" until rendered
 AC=new Proxy(O,{get:(t,q)=>q==='state'?'running':typeof t[q]==='function'?t[q].bind(t):t[q],set:(t,q,v)=>{t[q]=v;return true}});window.__actx=AC;E9P.G=null;engO=null;
 const comp=O.createDynamicsCompressor();comp.connect(O.destination);O._comp=comp;ambG=O.createGain();ambG.gain.value=.1*SND.vol;ambG.connect(comp);
 const nz=(type,f,q,kind,g)=>{const b=O.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;const e=O.createGain();e.gain.value=g;b.connect(e);e.connect(ambG);loopNoise(kind,b)};
 const loop=k=>{if(k==='m'){nz('bandpass',520,1.2,'white',.2);nz('bandpass',1150,2.2,'white',.2)}if(k==='t')nz('lowpass',260,0,'brown',1);if(k==='r'){nz('bandpass',3600,.45,'white',.32);nz('lowpass',700,0,'brown',.5)}if(k==='s')nz('highpass',4200,0,'white',.22)};
 const yeot=()=>{const vol=SND.vol*1.6*(1-3/16);for(const[dl,v]of[[0,1],[.16,.8],[.42,1]]){const n=O.sampleRate*.035|0,b=O.createBuffer(1,n,O.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,6);const s=O.createBufferSource();s.buffer=b;const f=O.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=2.5;const g=O.createGain();g.gain.value=vol*v;s.connect(f).connect(g).connect(O.destination);s.start(dl)}};
 eval(c);const B=await O.startRendering(),x=B.getChannelData(0),y=B.getChannelData(1);let pk=0,mx=0,n=4800;for(let i=0;i+n<=x.length;i+=n/2){let s=0;for(let j=i;j<i+n;j++){const v=Math.max(Math.abs(x[j]),Math.abs(y[j]));pk=Math.max(pk,v);s+=(x[j]*x[j]+y[j]*y[j])/2}mx=Math.max(mx,s/n)}
 const d=v=>v>0?+(20*Math.log10(v)).toFixed(1):-99;return{peak:d(pk),rms:d(Math.sqrt(mx))}},c)}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));console.log(out);await b.close()})();
