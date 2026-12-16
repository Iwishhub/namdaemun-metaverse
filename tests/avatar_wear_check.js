// Avatar wear check: dress all six characters in every kind of shop item and save front, side and back pictures.
// Run after any change to the player characters: node tests/avatar_wear_check.js  (needs playwright and Chrome)
// THREE=path/to/three.min.js uses a local copy instead of the CDN; OUT=folder for the pictures (default /tmp/wearcheck).
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const OUT=process.env.OUT||'/tmp/wearcheck';fs.mkdirSync(OUT,{recursive:true});
let html=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8').replace('// ---------- loop ----------','window.__E=s=>eval(s);\n// ---------- loop ----------');
if(process.env.THREE)html=html.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file://'+path.resolve(process.env.THREE));
const page=path.resolve(__dirname,'../.wearcheck.html');fs.writeFileSync(page,html);process.on('exit',()=>{try{fs.unlinkSync(page)}catch(e){}});
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:1100,height:680}});await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'));localStorage.setItem('ndm-era',JSON.stringify('now'))});
const p=await c.newPage();p.on('pageerror',x=>console.log('ERR',x.message));
await p.goto('file://'+page);await p.waitForTimeout(3000);await p.locator('#loading button[data-w]').nth(3).click();await p.waitForTimeout(4000);
const ev=s=>p.evaluate(s=>__E(s),s);const W=ms=>p.waitForTimeout(ms);
p.on('console',x=>{if(x.type()==='error')console.log('CE',x.text().slice(0,300))});
// one item id for each kind of wearable
const ids=JSON.parse(await ev(`(()=>{const o={};for(const k in CAT)CAT[k].forEach((v,i)=>{const id=k+'#'+i,kd=itemKind(rawName(id));if(kd[0]==='eat')return;const key=kd[0]+':'+(kd[0]==='top'||kd[0]==='shoes'?kd[1].replace(/[^가-힣]/g,'').slice(0,4):kd[1]||'');if(!o[key])o[key]=id});return JSON.stringify(o)})()`));
console.log(Object.keys(ids).join(' '));
const pick=(...ks)=>{const w={};for(const k of ks){const id=Object.entries(ids).find(([kk])=>kk.startsWith(k));if(id)w[k.split(':')[0]]=id[1]}return w};
const combos=[pick('hat:cap','glasses:sun','scarf','bag:pack'),pick('hat:beanie','glasses:clear','ear','bag:cross','ring','hand:flower'),pick('hat:bucket','bag:tote','cam','hand:umbrella','top:','shoes:')];
let n=0;
for(const k of ['gy','by','ga','ba','gk','bk']){await ev(`setWho('${k}')`);
 for(let ci=0;ci<3;ci++){await ev(`Object.keys(wear).forEach(x=>delete wear[x]);Object.assign(wear,${JSON.stringify(combos[ci])});applyWear(player);heading=0;yaw=${ci===0?'0':ci===1?'0.8':'0'};pitch=.05;dist=2.4`);await W(500);await p.screenshot({path:`${OUT}/w_${k}_${ci}.png`,clip:{x:350,y:170,width:400,height:460}})}
 await ev(`yaw=Math.PI;`);await W(400);await p.screenshot({path:`${OUT}/w_${k}_3.png`,clip:{x:350,y:170,width:400,height:460}})}
await ev(`Object.keys(wear).forEach(x=>delete wear[x]);applyWear(player)`);
console.log(JSON.stringify(combos));await b.close()})();
