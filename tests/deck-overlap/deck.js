// SK26: people on the 서울로 7017 deck standing inside each other. Counts pairs closer than 0.6 m (walkers + rim sitters)
// and on-screen lane jumps (> 0.6 m sideways between samples), sampled every 0.25 s for SECS.
const {chromium}=require('playwright');const SECS=+(process.env.SECS||90);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
await p.evaluate(()=>{N11.tp(SKW.LIFT[0]+3,SKW.LIFT[1]+3)});await p.waitForTimeout(6000);
const r=await p.evaluate(async(SECS)=>{const K=SKW.sk26;if(!K)return{err:'no sk26'};const all=()=>[...K.W,...K.S8].filter(q=>q.g.visible);
 let close=0,smp=0,minD=9,jumps=0,worst=[];const last=new Map();const t0=performance.now();
 while(performance.now()-t0<SECS*1000){await new Promise(r=>setTimeout(r,250));smp++;const A=all();
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const d=Math.hypot(A[i].g.position.x-A[j].g.position.x,A[i].g.position.z-A[j].g.position.z);if(d<minD)minD=d;if(d<.6){close++;if(worst.length<6)worst.push([+d.toFixed(2),A[i].sit?'sit':'walk',A[j].sit?'sit':'walk',Math.round(A[i].g.position.x),Math.round(A[i].g.position.z)])}}
  for(const q of K.W){const o=last.get(q),x=q.g.position.x,z=q.g.position.z;if(o){const d=Math.hypot(x-o[0],z-o[1]);if(d>.6+q.sp*.35)jumps++}last.set(q,[x,z])}}
 return{smp,vis:all().length,W:K.W.length,S8:K.S8.length,close,minD:+minD.toFixed(2),jumps,worst}},SECS);
console.log(JSON.stringify(r),'errs',errs.slice(0,3));await b.close()})();
