// PS34: rendering on, at a few places; PS34 on vs off: NB3.ms, PS34.ms, frame time, counts, errors
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
for(const pl of (process.env.PL||'main,gate').split(',')){
 for(const on of (process.env.SEQ||'1,0,1').split(',').map(Number)){
  await E(`(()=>{const f=FEAT.find(f=>f.id==='${pl}');const q=openSpot(f.px,f.pz);pos.x=q[0];pos.z=q[1];PS34.on=${on};NB3.__a=[];PS34.__a=[];window.__ft=[];if(!window.__mon){window.__mon=1;const _r=renderer.render;renderer.render=function(s,c){const t0=performance.now();const r=_r.apply(this,arguments);if(s===scene)__ft.push(performance.now()-t0);if(s===scene&&NB3.__a){NB3.__a.push(NB3.ms);PS34.__a.push(PS34.ms)}return r}}return 1})()`);
  await p.waitForTimeout(+(process.env.W||15000));
  console.log(await E(`(()=>{const a=NB3.__a.slice(3),c=PS34.__a.slice(3),f=(window.__ft||[]).slice(3),av=x=>x.length?+(x.reduce((s,v)=>s+v,0)/x.length).toFixed(2):0;return JSON.stringify({pl:'${pl}',on:${on},frames:a.length,nb3ms:av(a),ps34ms:av(c),frame:av(f),sum:PS34.sum()})})()`))}}
console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
