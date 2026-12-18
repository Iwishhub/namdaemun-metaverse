const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.addInitScript(()=>{const oc=AudioNode.prototype.connect;window.__an=null;AudioNode.prototype.connect=function(t,...r){const res=oc.call(this,t,...r);try{if(t instanceof AudioDestinationNode){const c=this.context;if(!c.__an){c.__an=c.createAnalyser();c.__an.fftSize=2048;window.__an=c.__an;window.__ac=c}oc.call(this,c.__an)}}catch(e){}return res};
 window.__rms=()=>{const a=window.__an;if(!a)return -1;const d=new Float32Array(a.fftSize);a.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/d.length)};
 window.__band=()=>{const a=window.__an;if(!a)return null;const f=new Float32Array(a.frequencyBinCount);a.getFloatFrequencyData(f);return f};});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8812)+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
await p.mouse.click(640,400);await p.waitForTimeout(1500);
const st=await p.evaluate(()=>({ac:window.__ac&&window.__ac.state,ver:document.getElementById('ver').textContent,snd:localStorage.getItem('ndm-snd')}));console.log('state',JSON.stringify(st));
await p.evaluate(()=>{const f=N11.fp('hotteok');N11.tp(f[0]+3,f[1]+3)});await p.waitForTimeout(5000);
const samp=async(n,lab)=>{const r=[];for(let i=0;i<n;i++){let m=0;for(let k=0;k<5;k++){m+=await p.evaluate(()=>__rms());await p.waitForTimeout(200)}const e=await p.evaluate(()=>[!!(window.E9P&&E9P.G),E9P.duck.toFixed(2),N11.at().t.toFixed(0)]);r.push((m/5).toFixed(4)+'/'+e.join(','))}console.log(lab,r.join(' '));return r};
await samp(5,'base');
const ok=await p.evaluate(()=>N11.ev9('busk'));console.log('ev',ok);
await samp(+(process.env.N||40),'busk');
await p.screenshot({path:(process.env.OUT||'/tmp')+'/busk.jpg',quality:70,type:'jpeg'});
if(process.env.OFF){await p.click('#bSnd');await p.waitForTimeout(500);await p.uncheck('#sperf');await p.waitForTimeout(500);console.log('perf off',await p.evaluate(()=>localStorage.getItem('ndm-snd')));await p.click('#sndClose');await samp(10,'off');}
console.log('errs',errs);await b.close()})();
