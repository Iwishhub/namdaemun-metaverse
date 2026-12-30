// PS34 window-shopping: fixed-step 60 s at the market; how many stopped, where (lat vs width), distance to the stall
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
for(const pl of ['main','west']){
console.log(await E(`(()=>{const f=FEAT.find(f=>f.id==='${pl}');const q=openSpot(f.px,f.pz);pos.x=q[0];pos.z=q[1];const rr=renderer.render;renderer.render=()=>{};const s0=PS34.st.shop;const ev=[];
 for(let i=0;i<60*30;i++){__off+=1000/30;tickBody();if(i%15===0)for(const n of npcs){if(n&&n.ps34w&&!n.__seen&&performance.now()/1000<n.ps34w.until){n.__seen=1;ev.push({lat:+(n.lat||0).toFixed(2),w:n.path.w,d:+Math.hypot(n.ps34w.x-n.g.position.x,n.ps34w.z-n.g.position.z).toFixed(2),stop:+n.stop.toFixed(1)})}}}
 renderer.render=rr;return JSON.stringify({pl:'${pl}',shop:PS34.st.shop-s0,ev:ev.slice(0,8),err:PS34.err||''})})()`))}
console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
