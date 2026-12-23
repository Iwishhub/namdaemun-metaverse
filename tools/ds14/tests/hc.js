// harness: node h.js <html> <script.js>  — script exports async (p,ev,W)=>{}
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const src=process.argv[2],job=require(path.resolve(process.argv[3]));
let html=fs.readFileSync(src,'utf8').replace('// ---------- loop ----------','window.__E=s=>eval(s);\n// ---------- loop ----------').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js');
const dir=path.dirname(path.resolve(src)),page=path.join(dir,'.h'+process.pid+'.html');fs.writeFileSync(page,html);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:+(process.env.VW||1100),height:+(process.env.VH||680)},deviceScaleFactor:+(process.env.DPR||1),isMobile:!!process.env.MOB,hasTouch:!!process.env.MOB});
await c.addInitScript(()=>{const R=requestAnimationFrame.bind(window),D=Date.now.bind(Date),P=performance.now.bind(performance),OD=Date;window.__q=[];window.__man=0;window.__off=0;window.__ms=0;window.__p0=0;
 window.requestAnimationFrame=f=>window.__man?(window.__q.push(f),window.__q.length):R(f);
 const now=()=>window.__man?window.__ms:D()+window.__off;performance.now=()=>window.__man?window.__p0+window.__ms-window.__m0:P();
 window.Date=class extends OD{constructor(...a){a.length?super(...a):super(now())}static now(){return now()}};
 window.__start=ms=>{window.__p0=P();window.__m0=window.__ms=ms;window.__man=1};
 window.__pump=(n,dt)=>{for(let i=0;i<n;i++){window.__ms+=dt*1000;const L=window.__q;window.__q=[];for(const f of L)f(performance.now())}}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'));localStorage.setItem('ndm-era',JSON.stringify('now'))});
const p=await c.newPage();p.on('pageerror',x=>console.log('ERR',x.message));p.on('console',x=>{if(x.type()==='error'&&!/404|Failed to load/.test(x.text()))console.log('CE',x.text().slice(0,300))});
await p.goto('http://127.0.0.1:8899/'+path.basename(page));await p.waitForTimeout(3000);await p.evaluate(w=>{const b=[...document.querySelectorAll('button[data-w="'+w+'"]')].find(b=>b.offsetParent);if(b)b.click();else console.log('nochar')},process.env.WHO||'gy');await p.waitForTimeout(4000);
const ev=s=>p.evaluate(s=>{try{const r=__E(s);return typeof r==='object'?JSON.stringify(r):String(r)}catch(e){return 'EX '+e.message}},s);const W=ms=>p.waitForTimeout(ms);
try{await job(p,ev,W)}catch(e){console.log('JOBERR',e.message)}await b.close()})();
