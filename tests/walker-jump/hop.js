// on-screen hops of people right after opening each era (market spot), JP21P moves counted separately
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const R={};for(const era of ['1950','1970','1897','now']){await p.evaluate(()=>N11.tp(30,-70));await p.waitForTimeout(1500);
 R[era]=await p.evaluate(async(era)=>{__T.era(era);const A=__T.A();const prev=new Map();let hop=0,big=0;const eg=[];const t0=performance.now();
  while(performance.now()-t0<20000){await new Promise(r=>requestAnimationFrame(r));for(const L of[A.idlers,A.EWALK,A.plazaWalkers])for(const P of L){if(!P||!P.g||!P.g.visible){prev.delete(P);continue}const g=P.g.position;const q=prev.get(P);if(q){const d=Math.hypot(g.x-q[0],g.z-q[1]);if(d>.5&&(__V(g.x,g.z)||__V(q[0],q[1]))){hop++;if(d>.9)big++;if(eg.length<5)eg.push([+d.toFixed(2),Math.round(g.x),Math.round(g.z),P.act])}}prev.set(P,[g.x,g.z])}}
  return{hop,big,eg,sum:JP21P.sum()}},era);console.log(era,JSON.stringify(R[era]))}
console.log('errs',errs.slice(0,3));await b.close()})();
