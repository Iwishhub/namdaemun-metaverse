const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp/pond';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+process.env.PORT+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
await p.evaluate(()=>__T.era('1897'));await p.waitForTimeout(4000);
console.log('ver',await p.evaluate(()=>document.getElementById('ver').textContent));
const pc=await p.evaluate(()=>__T.pc());const [cx,cz]=pc.c;
await p.evaluate(([x,z,gu])=>N11.tp(x+gu[0]*11,z+gu[1]*11),[cx,cz,pc.gu]);await p.waitForTimeout(3000);
const stat={},worst={};let samples=0;
for(let i=0;i<+(process.env.N||80);i++){await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const P=__T.pc(),A=__T.A(),out=[];for(const k in A)for(const q of A[k]){if(!q||!q.g||!q.g.visible||q.sit8)continue;const g=q.g.position,dx=g.x-P.c[0],dz=g.z-P.c[1],al=Math.abs(dx*P.gv[0]+dz*P.gv[1]),ac=Math.abs(dx*P.gu[0]+dz*P.gu[1]);
   // distance outside the rim's outer box (12.4 x 7.1)
   const ox=Math.max(0,al-12.4),oz=Math.max(0,ac-7.1);let d=Math.hypot(ox,oz);if(al<12.4&&ac<7.1)d=-Math.min(12.4-al,7.1-ac);if(d<1.5)out.push([k,+d.toFixed(2),q.act||'',q.fem?1:0])}return out});
 samples++;for(const [k,d,act] of r){const key=k+':'+act;stat[key]=stat[key]||{n:0,over:0,inside:0,min:9};stat[key].n++;if(d<.35)stat[key].over++;if(d<0)stat[key].inside++;stat[key].min=Math.min(stat[key].min,d)}}
console.log('samples',samples,JSON.stringify(stat,null,0));
let over=0;for(const k in stat)over+=stat[k].over;console.log('TOTAL over(<0.35m from rim)',over);
await p.screenshot({path:OUT+'/pond.jpg',quality:70,type:'jpeg'});
console.log('errs',errs.slice(0,3));await b.close()})();
