const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
await p.evaluate(e=>__T.era(e),'1950');await p.waitForTimeout(6000);
const r=await p.evaluate(async()=>{N11.tp(30,-70);await new Promise(r=>setTimeout(r,5000));const A=__T.A();const o=[];const seen=new Set();for(const L of[A.idlers,A.EWALK,A.plazaWalkers,crowd])for(const P of L){if(!P||seen.has(P)||!P.g||!P.g.visible||P.path)continue;seen.add(P);const g=P.g.position;const h=NOWALK.hit(g.x,g.z,'1950');if(h&&P.act!=='vend'&&!P.sit8)o.push([P.act,Math.round(g.x),Math.round(g.z),h.k,A.idlers.includes(P)?'i':A.EWALK.includes(P)?'e':'p'].join(' '))}return{err:JP21P.err,sum:JP21P.sum(),o:o.slice(0,12),n:o.length}});console.log(JSON.stringify(r));await b.close()})();
