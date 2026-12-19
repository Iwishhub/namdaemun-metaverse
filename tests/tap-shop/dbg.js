const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8824/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
for(const nm of ['남대문종합상가','테마패션멀티스토어']){
 const r=await p.evaluate(async nm=>{const s=__T.shops().find(s=>s.n===nm);const n=s.edge.n;N11.tp(s.px+n[0]*5+n[1]*1.5,s.pz+n[1]*5-n[0]*1.5,Math.atan2(-n[0],-n[1]));await new Promise(r=>setTimeout(r,1800));const c=__T.cam(),v=new __T.V(s.px-n[0]*1.7,1.6,s.pz-n[1]*1.7).project(c);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight;const dc=new __T.V(s.px-n[0]*1.7,1.6,s.pz-n[1]*1.7).distanceTo(c.position);
  const near=__T.shops().filter(q=>q!==s&&Math.hypot(q.px-s.px,q.pz-s.pz)<4).map(q=>q.n);return{nm,sx,sy,dc:+dc.toFixed(1),near,d:__T.dbg(sx,sy),px:[s.px,s.pz],x:[s.x,s.z]}},nm);console.log(JSON.stringify(r))}
await b.close()})();
