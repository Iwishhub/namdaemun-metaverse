const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8822/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
await p.evaluate(()=>N11.tp(28,-8));await p.waitForTimeout(3000);
for(let i=0;i<5;i++){console.log(await p.evaluate(()=>{const I=__T.A().idlers.filter(q=>q.g.visible&&Math.hypot(q.g.position.x-30,q.g.position.z+11)<1.5);return JSON.stringify({sp:__T.SP().n,I:I.map(q=>[q.act,q.g.position.x.toFixed(2),q.g.position.z.toFixed(2),q.g.parent&&q.g.parent.type,!!q.sit8,!!q.w8])})}));await p.waitForTimeout(1500)}
await b.close()})();
