// path walkers near the player: seconds spent walking (legs moving, not stopped) while getting under 0.25 m in 0.7 s
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const SEC=+(process.env.SEC||30);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8824)+'/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const R={};let tot=0,longest=0;
for(const era of ['now','1897','1950','1970']){if(era!=='now'){await E(e=>__T.era(e),era);await p.waitForTimeout(4000)}R[era]=[];
 const spots=await E(()=>{const A=__T.A();const L=A.npcs.filter(n=>n.path);return [.15,.45,.75].map(f=>{const n=L[Math.floor(L.length*f)];return [n.g.position.x,n.g.position.z]})});
 for(const [x,z] of spots){await E(([x,z])=>N11.tp(x,z),[x,z]);await p.waitForTimeout(1500);
  const r=await E(async([SEC])=>{const A=__T.A();const L=A.npcs.filter(n=>n.path);const M=new Map();const o={grind:0,long:0,ep:0};const P=__P();
   const t0=performance.now();while(performance.now()-t0<SEC*1000){await new Promise(r=>setTimeout(r,150));
    for(const n of L){const g=n.g.position;const vis=n.g.visible&&Math.hypot(g.x-P.pos.x,g.z-P.pos.z)<40;const q=M.get(n)||{run:0,mx:0};
     if(vis&&(n.stk||0)>q.mx)q.mx=n.stk||0;if(vis&&(n.stk||0)>1.2&&!q.hit){q.hit=1;o.ep++}if((n.stk||0)<.2)q.hit=0;o.long=Math.max(o.long,q.mx||0);
     q.x=g.x;q.z=g.z;M.set(n,q)}}
   o.grind=+o.grind.toFixed(1);o.long=+o.long.toFixed(1);o.sum=window.JP21?JP21.sum():null;return o},[SEC]);R[era].push(r);tot+=r.ep;longest=Math.max(longest,r.long);console.log(era,JSON.stringify(r))}}
R.episodes=tot;R.longest=longest;R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('episodes>=1.4s',tot,'longest',longest,'errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
