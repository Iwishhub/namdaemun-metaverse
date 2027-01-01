// GF35: follow walking groups one by one; sample shape (lateral gaps, along spread, farthest from centre, middle-behind for 3s) with GF35 on/off
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
const NG=+(process.env.NG||8);
for(const on of (process.env.SEQ||'1,0').split(',').map(Number)){
 await E(`GF35.on=${on};window.__R=[];1`);
 for(let gi=0;gi<NG;gi++){
  await E(`(()=>{const m=new Map();for(const n of npcs)if(n.g9&&n.path)(m.get(n.g9)||m.set(n.g9,[]).get(n.g9)).push(n);const G=[...m.entries()].filter(([g,M])=>M.length>=2);if(!G.length)return 0;const e=G[(${gi}*5)%G.length];window.__fg=e[0];const P=e[1][0];pos.x=P.g.position.x+3;pos.z=P.g.position.z+3;return 1})()`);
  for(let i=0;i<8;i++){await p.waitForTimeout(1200);
   await E(`(()=>{const M=npcs.filter(n=>n.g9===__fg);if(M.length<2)return 0;const L=M[0];pos.x=L.g.position.x+2.5;pos.z=L.g.position.z+2.5;if(${i}<3)return 0;
    const W=M.filter(n=>n.path===L.path&&n.dir===L.dir&&!(n.stop>0));if(W.length<2)return 0;const ls=W.map(n=>n.lat).sort((a,b)=>a-b),gaps=ls.slice(1).map((v,i)=>v-ls[i]);
    const ss=W.map(n=>n.s*n.dir);let cx=0,cz=0;for(const n of W){cx+=n.g.position.x;cz+=n.g.position.z}cx/=W.length;cz/=W.length;
    const far=Math.max(...W.map(n=>Math.hypot(n.g.position.x-cx,n.g.position.z-cz)));let mid=null;if(W.length===3){const o=W.slice().sort((a,b)=>a.lat-b.lat);mid=+(((o[0].s+o[2].s)/2-o[1].s)*L.dir).toFixed(2)}
    let close=9;for(const a of W)for(const c of npcs){if(a===c||!c.g.visible)continue;const d=Math.hypot(a.g.position.x-c.g.position.x,a.g.position.z-c.g.position.z);if(d<close)close=d}
    __R.push({g:__fg,n:W.length,k:L.gt9||L.cat,gap:+Math.min(...gaps).toFixed(2),wid:+(ls[ls.length-1]-ls[0]).toFixed(2),along:+(Math.max(...ss)-Math.min(...ss)).toFixed(2),far:+far.toFixed(2),mid,close:+close.toFixed(2)});return 1})()`)}}
 console.log(await E(`(()=>{const R=__R,av=f=>{const v=R.map(f).filter(x=>x!=null);return v.length?+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2):null};
  const by={};for(const r of R){const k=r.n+'_'+r.k;(by[k]=by[k]||[]).push(r)}
  return JSON.stringify({on:${on},samples:R.length,gap:av(r=>r.gap),wid:av(r=>r.wid),along:av(r=>r.along),far:av(r=>r.far),farMax:Math.max(...R.map(r=>r.far)),mid3:av(r=>r.mid),close:av(r=>r.close),closeMin:Math.min(...R.map(r=>r.close)),
   byKind:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,{n:v.length,wid:+(v.reduce((a,r)=>a+r.wid,0)/v.length).toFixed(2),along:+(v.reduce((a,r)=>a+r.along,0)/v.length).toFixed(2)}])),sum:GF35.sum(),kinds:GF35.kinds})})()`))}
console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
