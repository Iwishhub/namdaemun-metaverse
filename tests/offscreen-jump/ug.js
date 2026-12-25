// UG26 undo storm check: which walkers get undone, how often, and do they stay stuck on screen
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||60);
const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${process.env.PL||'main'}'];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);let off=0;performance.now=()=>now0()+off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};
const U=new Map();const UGs=typeof UG26!=="undefined"?UG26.st:{undo:0};const u0=UGs.undo;const H=new Map();let stuckSeen=0,stuckMax=0;const rr=renderer.render;
for(let i=0;i<${SEC}*30;i++){off+=1000/30;tickBody();
 if(i%15===0)for(const n of npcs){if(!n||!n.g||!n.path||!n.g.visible)continue;const g=n.g.position;let h=H.get(n);if(!h){H.set(n,h={x:g.x,z:g.z,t:0});continue}if(Math.hypot(g.x-h.x,g.z-h.z)<.4){h.t+=.5}else{h.x=g.x;h.z=g.z;h.t=0}if(h.t>=5&&e9InView(g.x,g.z)&&!(n.stop>0&&n.cer8)){stuckSeen++;if(h.t>stuckMax)stuckMax=h.t;if(!h.w){h.w=[Math.round(g.x),Math.round(g.z),Math.round(Math.hypot(g.x-pos.x,g.z-pos.z))]}}}}
renderer.render=rr;const W=[...H.entries()].filter(([n,h])=>h.t>=5&&e9InView(n.g.position.x,n.g.position.z)).map(([n,h])=>[h.t,...(h.w||[]),n.act||'',n.stop>0?1:0]);
return JSON.stringify({undo:UGs.undo-u0,st:UGs,stuckNow:W.length,stuckSeen,stuckMax,W:W.slice(0,12)})})()`);
console.log(r);await b.close()})();
