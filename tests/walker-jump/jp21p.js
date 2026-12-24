// JP21 part 2: blocked stretches found per era, walkers entering them (should be 0), fake NOWALK mats: nobody stands/walks inside
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=(f,a)=>p.evaluate(f,a);const R={};
for(const era of ['now','1897','1950','1970']){if(era!=='now'){await E(e=>__T.era(e),era);await p.waitForTimeout(3000)}
 for(let i=0;i<60;i++){const s=await E(()=>JP21P.sum());if(s.left===0&&s.scan>0)break;await p.waitForTimeout(1000)}
 const runs=await E(()=>{const o=[];for(const[w,R]of JP21P.B)for(const[s0,s1]of R){const[x,z]=walkPos({path:w,s:(s0+s1)/2,lat:0,dir:1});o.push({len:+(s1-s0).toFixed(1),x:Math.round(x),z:Math.round(z)})}return o});
 // watch the walkers on blocked paths: how many step into a blocked stretch from outside
 const w=await E(async()=>{let enter=0,on=0;const M=new Map();const t0=performance.now();while(performance.now()-t0<25000){await new Promise(r=>setTimeout(r,200));for(const n of npcs){const R=JP21P.B.get(n.path);if(!R)continue;let inn=false;for(const[s0,s1]of R)if(n.s>=s0+.3&&n.s<=s1-.3)inn=true;const q=M.get(n);if(q===false&&inn)enter++;M.set(n,inn);if(inn)on++}}return{enter,onSamples:on,turn:JP21P.st.turn}});
 R[era]={runs,watch:w,sum:await E(()=>JP21P.sum())};console.log(era,JSON.stringify(R[era]).slice(0,600))}
// real NOWALK list (background team NW18): count people standing/walking inside, each era
R.mat={};for(const era of ['now','1897','1950','1970']){await E(e=>__T.era(e),era);await p.waitForTimeout(4000);
 for(let i=0;i<60;i++){const s=await E(()=>JP21P.sum());if(s.left===0)break;await p.waitForTimeout(1000)}
 const m=await E(async(era)=>{const A=__T.A();const M=(window.NOWALK||[]).filter(r=>r.era===era);if(!M.length)return{mats:0};
  // stand next to the busiest spot of rects
  const T0=era==='1897'?[-165,4]:[30,-70];N11.tp(T0[0],T0[1]);await new Promise(r=>setTimeout(r,3000));let inside=0,samples=0,near=0;const who=new Set();const t0=performance.now();
  while(performance.now()-t0<20000){await new Promise(r=>setTimeout(r,250));samples++;const seen=new Set();for(const L of[A.npcs,crowd,A.idlers,A.EWALK,A.plazaWalkers])for(const P of L){if(!P||seen.has(P)||!P.g||!P.g.visible||P.sit8||P.act==='vend'||P.act==='cook'||P.act==='staff'||P.vend)continue;seen.add(P);const g=P.path?(()=>{const[x,z]=walkPos(P);return{x,z}})():P.g.position;if(Math.hypot(g.x-pos.x,g.z-pos.z)<40)near++;{const h=NOWALK.hit(g.x,g.z,era);if(h&&!(h.k==='table'&&P.act==='eat')){inside++;who.add(P)}}}}
  return{mats:M.length,insideSamples:inside,people:who.size,nearSamples:near,samples,sum:JP21P.sum()}},era).catch(e=>({err:String(e).slice(0,200)}));
 R.mat[era]=m;console.log('mat',era,JSON.stringify(m))}
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
