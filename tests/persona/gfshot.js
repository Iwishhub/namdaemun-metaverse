// screenshot walking groups (GF35), following them from behind
const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:800,height:500}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
for(const kind of (process.env.K||'cowork,friends,elder,shop2,tour').split(',')){
 const r=await E(`(()=>{const M=npcs.filter(n=>n.gt9==='${kind}'&&n.path);if(!M.length)return 'none';const L=M[0];window.__fl=L;const f=()=>{const[x,z,dx,dz]=walkPos(L);const d=L.dir;pos.x=x-dx*d*4.5+dz*1.2;pos.z=z-dz*d*4.5-dx*1.2;heading=Math.atan2(dx*d,dz*d)};window.__ff=f;f();return M.length})()`);
 if(r==='none'){console.log(kind,'none');continue}
 for(let i=0;i<6;i++){await p.waitForTimeout(1500);await E(`__ff&&__ff()`)}
 await p.screenshot({path:OUT+'/'+kind+'.jpg',type:'jpeg',quality:82});
 console.log(kind,r,await E(`JSON.stringify(npcs.filter(n=>n.g9===__fl.g9).map(n=>[+n.lat.toFixed(2),+(n.s-__fl.s).toFixed(2),n.gf?n.gf.dl:null,n.gf?n.gf.ds:null]))`))}
await b.close()})();
