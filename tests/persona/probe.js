const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
console.log(await p.evaluate(()=>__EV2(`(()=>{const n=npcs.find(n=>n&&n.path)||{};const n0=npcs[0];const sp=npcs.filter(n=>n&&n.path).map(n=>n.sp);
const shops=FEAT.filter(f=>f.px!=null).slice(0,3).map(f=>({id:f.id,k:f.k,t:f.t,cat:f.cat,keys:Object.keys(f).slice(0,25)}));
return JSON.stringify({keys:Object.keys(n),k0:n0&&Object.keys(n0).slice(0,60),np:npcs.length,sp:[Math.min(...sp),Math.max(...sp),sp.length],w:n.path&&n.path.w,shops,nF:FEAT.length})})()`)));await b.close()})();
