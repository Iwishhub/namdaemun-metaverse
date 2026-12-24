// path walkers near the player, every frame: how far they move backwards (against the way they face) while not stopped; jumps on screen
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const SEC=+(process.env.SEC||25);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8824)+'/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const R={tot:{back:0,backEp:0,jump:0}};
for(const era of ['now','1897','1950','1970']){if(era!=='now'){await E(e=>__T.era(e),era);await p.waitForTimeout(4000)}
 const spots=await E(()=>{const A=__T.A();const L=A.npcs.filter(n=>n.path);return [.15,.45,.75].map(f=>{const n=L[Math.floor(L.length*f)];return [n.g.position.x,n.g.position.z]})});
 for(const [x,z] of spots){await E(([x,z])=>N11.tp(x,z),[x,z]);await p.waitForTimeout(1500);
  const r=await E(async([SEC])=>{const A=__T.A();const L=A.npcs.filter(n=>n.path);const M=new Map();const o={back:0,backEp:0,jump:0};const P=__P();
   const t0=performance.now();while(performance.now()-t0<SEC*1000){await new Promise(r=>requestAnimationFrame(r));
    for(const n of L){const g=n.g.position;const vis=n.g.visible&&Math.hypot(g.x-P.pos.x,g.z-P.pos.z)<40&&__V(g.x,g.z);const q=M.get(n);
     if(q&&q.vis&&vis){const dx=g.x-q.x,dz=g.z-q.z,d=Math.hypot(dx,dz);if(d>.9)o.jump++;else{const fx=Math.sin(n.g.rotation.y),fz=Math.cos(n.g.rotation.y),fw=dx*fx+dz*fz;if(fw<-.02&&!(n.stop>0)){o.back+=-fw;q.br=(q.br||0)+(-fw)}else{if((q.br||0)>.5)o.backEp++;q.br=0}}}
     M.set(n,{x:g.x,z:g.z,vis,br:q?q.br:0})}}
   o.back=+o.back.toFixed(2);o.sum=window.JP21?JP21.sum():null;return o},[SEC]);for(const k of['back','backEp','jump'])R.tot[k]+=r[k];console.log(era,JSON.stringify(r))}}
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('TOTAL',JSON.stringify(R.tot),'errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
