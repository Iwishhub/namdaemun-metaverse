// screenshot a chatting pair close up (PS34 on vs off)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:800,height:500}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
console.log(await E(`(()=>{const C=idlers.filter(P=>P&&P.g&&P.act==='chat');let best=null;for(const P of C)for(const Q of C){if(P!==Q&&Math.hypot(P.g.position.x-Q.g.position.x,P.g.position.z-Q.g.position.z)<2.2){best=[P,Q];break}}if(!best)return 'none';
 window.__pair=best;const [P,Q]=best;const mx=(P.g.position.x+Q.g.position.x)/2,mz=(P.g.position.z+Q.g.position.z)/2;const dx=Q.g.position.x-P.g.position.x,dz=Q.g.position.z-P.g.position.z,l=Math.hypot(dx,dz);
 const q=openSpot(mx-dz/l*3.2,mz+dx/l*3.2);pos.x=q[0];pos.z=q[1];return JSON.stringify([mx,mz,q])})()`));
await p.waitForTimeout(8000);
for(const k of [0,1,2,3]){await E(`PS34.on=${k===0?0:1}`);await p.waitForTimeout(2500);await p.screenshot({path:OUT+'/talk-'+k+'.jpg',type:'jpeg',quality:82});
 console.log(k,await E(`JSON.stringify(__pair.map(P=>({tk:P.ps34s&&P.ps34s.tk,ax:+P.arms.map(a=>a.rotation.x).join(',').length})))`))}
await b.close()})();
