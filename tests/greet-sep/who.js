const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8822/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);await p.evaluate(i=>window.__IDX=i,+(process.env.IDX||3));
const r=await p.evaluate(async()=>{const L=__T.A().plazaWalkers.filter(n=>n.g.visible);const n=L[+(window.__IDX||3)];const g=n.g.position,a=n.g.rotation.y;const x=g.x+Math.sin(a)*1.8,z=g.z+Math.cos(a)*1.8;N11.tp(x,z,Math.atan2(g.x-x,g.z-z));await new Promise(r=>setTimeout(r,400));
 const st={};const v=n.g.position;for(const ax of['x','z']){let val=v[ax];Object.defineProperty(v,ax,{get(){return val},set(q){if(Math.abs(q-val)>.005){const s=(new Error().stack||'').split('\n').slice(2,5).map(l=>l.trim().replace(/\(.*index\.html:\d+:/,'(:')).join(' < ');st[s]=(st[s]||0)+1}val=q},configurable:true})}
 __T.g(n,0);const h0=n.rx12h,now=performance.now()/1000;await new Promise(r=>setTimeout(r,4000));return {h:h0-now,st}});
console.log(JSON.stringify(r,null,1));await b.close()})();
