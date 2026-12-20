const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8821/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);await E(()=>__T.era('1897'));await p.waitForTimeout(5000);
await E(()=>N11.tp(-171,-9));await p.waitForTimeout(3000);
for(let i=0;i<40;i++){await p.waitForTimeout(1500);console.log(JSON.stringify(await E(()=>{const A=__T.A(),S=new Set();for(const k in A)for(const q of A[k])if(q&&q.g&&q.g.visible&&q.g.parent)S.add(q);const L=[...S],P=N11.at();const near=L.filter(q=>Math.hypot(q.g.position.x-P.x,q.g.position.z-P.z)<25);const out=[];
 const tag=q=>(q.sit8?'SIT':'')+(q.w8?'w8':'')+(q.act||'')+(q.sit8?'S':'')+(q.dir!=null?'path':'');
 for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){const a=near[i].g.position,c=near[j].g.position,d=Math.hypot(a.x-c.x,a.z-c.z);if(d<.4)out.push([d.toFixed(2),tag(near[i]),tag(near[j]),+a.x.toFixed(1),+a.z.toFixed(1)])}return{n:near.length,out}})))}
await p.screenshot({path:'/mnt/project-files/namdaemun/npc3-daily/2026-12-20/1897-pc/overlap_check.png'});await b.close()})();
