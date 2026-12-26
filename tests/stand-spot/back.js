// walking backwards: a visible path walker whose s keeps moving against its facing (dir) for over 0.5 s. Per era, market, SEC s.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||40);
await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
for(const era of ['now','1950','1897']){if(era!=='now'){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(6000)}
 const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['main'];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
 const rr=renderer.render;renderer.render=()=>{};const L=new Map();let back=0,ev=0,maxB=0;
 for(let i=0;i<${SEC}*30;i++){__off+=1000/30;tickBody();for(const fn of ['jp21Pass','ss27Pass','ss28Pass'])try{eval(fn+'()')}catch(e){}
  for(const n of npcs){if(!n||!n.path||!n.g.visible)continue;const o=L.get(n);if(o&&o.p===n.path&&o.d===n.dir){if((n.s-o.s)*n.dir<-.004){o.b=(o.b||0)+1/30;if(o.b>.5){back+=1/30;if(o.b-1/30<=.5)ev++;if(o.b>maxB)maxB=o.b}}else o.b=0;o.s=n.s}else L.set(n,{s:n.s,d:n.dir,p:n.path,b:0})}}
 renderer.render=rr;return JSON.stringify({era:'${era}',backSec:+back.toFixed(1),events:ev,maxB:+maxB.toFixed(1)})})()`);console.log(r)}
await b.close()})();
