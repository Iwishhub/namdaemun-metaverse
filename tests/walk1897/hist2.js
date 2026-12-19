const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+process.env.PORT+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
await p.evaluate(()=>__T.era('1897'));await p.waitForTimeout(3000);
await p.evaluate(()=>{const [GC,GU,GV]=__T.GC();N11.tp(GC[0]+GU[0]*20,GC[1]+GU[1]*20)});await p.waitForTimeout(2000);
await p.evaluate(()=>__T.tour());
const r=await p.evaluate(async(N)=>{const W=__T.A().EWALK,H=new Map(),out=[];
 for(let i=0;i<N;i++){await new Promise(r=>setTimeout(r,250));const a=N11.at();for(const q of W){if(!q.g.visible)continue;const g=q.g.position;if(Math.hypot(g.x-a.x,g.z-a.z)>25)continue;const w=q.w8,x=w.a[0]+(w.b[0]-w.a[0])*w.u,z=w.a[1]+(w.b[1]-w.a[1])*w.u,e0=Math.hypot(g.x-x,g.z-z);
  const h=H.get(q)||[];h.push([i,+w.u.toFixed(3),w.dir,+w.wait.toFixed(2),+e0.toFixed(2),q.stop!=null?+(+q.stop).toFixed(2):null,q.n11?q.n11.r:null,q.n12?Object.keys(q.n12).join('/'):null,q.__sp!=null?+q.__sp.toFixed(2):null]);if(h.length>12)h.shift();H.set(q,h);
  const pv=q.__pv;q.__pv=[g.x,g.z];const mv=pv?Math.hypot(g.x-pv[0],g.z-pv[1]):0;h[h.length-1].push(+mv.toFixed(2),w.wait>0?'W':'',+g.x.toFixed(2),+g.z.toFixed(2));if(w.wait>0&&mv>.12&&out.length<3&&!out.some(o=>o.q===q)){out.push({q,h:h.slice()})}}}
 return out.map(o=>o.h)},+(process.env.N||240));
console.log(JSON.stringify(r));console.log('errs',errs.slice(0,3));await b.close()})();
