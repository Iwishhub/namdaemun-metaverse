// count 1897 people whose body cuts into the city wall (true wall axis = gate axis GV, half width 2.2 m + 0.25 body)
const {chromium}=require('playwright');const MOB=process.env.MOBILE==='1',PORT=process.env.PORT||8821;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true,deviceScaleFactor:1}:{viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+PORT+'/index.html');await p.waitForTimeout(12000);const kb=p.locator('button[data-l=ko]');if(await kb.isVisible().catch(()=>false))await kb.click();const g=p.getByText('남자 어른').first();if(await g.isVisible().catch(()=>false))await g.click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);await E(()=>__T.era('1897'));await p.waitForTimeout(4000);
const spots=[[22],[40],[60],[-30],[-55]];const res=[];
for(const [a] of spots){await E(a=>{const[GC,GU,GV]=__T.GC();const s=Math.sign(a),A=Math.abs(a)+16.8;const nx=-GV[1],nz=GV[0];const x=GC[0]+GV[0]*A*s+nx*6,z=GC[1]+GV[1]*A*s+nz*6;N11.tp(x,z)},a);
 let worst=9,cnt=0,ids=new Set();for(let i=0;i<30;i++){await p.waitForTimeout(1000);const r=await E(()=>{const[GC,GU,GV]=__T.GC();const A=__T.A(),S=new Set();for(const k in A)for(const q of A[k])if(q&&q.g&&q.g.visible&&q.g.parent)S.add(q);let w=9,n=0,id=[];for(const q of S){const dx=q.g.position.x-GC[0],dz=q.g.position.z-GC[1],al=dx*GV[0]+dz*GV[1],aw=-dx*GV[1]+dz*GV[0];if(Math.abs(al)<16.3||Math.abs(al)>147)continue;const m=Math.abs(aw);if(m<w)w=m;if(m<2.45){n++;id.push((q.act||'')+(q.w8?'w8':'')+':'+q.g.position.x.toFixed(1)+','+q.g.position.z.toFixed(1))}}return{w,n,id}});worst=Math.min(worst,r.w);cnt+=r.n;r.id.forEach(x=>ids.add(x.split(':')[0]))}
 res.push({a,worst:+worst.toFixed(2),inWall:cnt,kinds:[...ids]});
 await p.screenshot({path:(process.env.OUT||'/tmp')+'/wall_'+a+(MOB?'_m':'')+'.png'})}
const pl=await E(()=>{const[GC,GU,GV]=__T.GC();const P=N11.at();return{x:P.x,z:P.z}});
console.log(JSON.stringify({res,errs:errs.filter(e=>!/404/.test(e))}));await b.close()})();
