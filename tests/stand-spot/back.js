// walking backwards as seen: a visible path walker whose body moves against the way it faces (rotation.y) for over 0.5 s; plus 180-degree turns (and turns within 3 s of the last). Per era, market, SEC s.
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
 const rr=renderer.render;renderer.render=()=>{};const L=new Map();let back=0,ev=0,maxB=0,bp=0,fl=0,rap=0;
 for(let i=0;i<${SEC}*30;i++){__off+=1000/30;tickBody();for(const fn of ['jp21Pass','ss27Pass','ss28Pass'])try{eval(fn+'()')}catch(e){}
  for(const n of npcs){if(!n||!n.path||!n.g.visible)continue;const g=n.g.position,r=n.g.rotation.y;const o=L.get(n);if(o){const mx=g.x-o.x,mz=g.z-o.z,m=Math.hypot(mx,mz);if(m>.1/30&&m<.5&&(mx*Math.sin(r)+mz*Math.cos(r))/m<-.3){o.b+=1/30;if(o.b>.5){back+=1/30;if(o.b-1/30<=.5)ev++;if(o.b>maxB)maxB=o.b}}else o.b=0;let dr=Math.abs(r-o.r)%(2*Math.PI);if(dr>Math.PI)dr=2*Math.PI-dr;if(dr>2.5){fl++;if(i-o.fi<90)rap++;o.fi=i}o.x=g.x;o.z=g.z;o.r=r}else L.set(n,{x:g.x,z:g.z,r,b:0,fi:-999})}}
 renderer.render=rr;return JSON.stringify({era:'${era}',backSec:+back.toFixed(1),events:ev,maxB:+maxB.toFixed(1),bp:+bp.toFixed(1),turns:fl,rapid:rap})})()`);console.log(r)}
await b.close()})();
