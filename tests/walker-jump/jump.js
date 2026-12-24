// visible walkers within 40 m: count single-frame jumps over 0.9 m (on screen), 4 eras x 3 busy spots
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const SEC=+(process.env.SEC||40);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8824)+'/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const R={};let tot=0;
for(const era of ['now','1897','1950','1970']){if(era!=='now'){await E(e=>__T.era(e),era);await p.waitForTimeout(4000)}R[era]=[];
 const spots=await E(()=>{const A=__T.A();const L=A.npcs.filter(n=>n.path);return [.2,.5,.8].map(f=>{const n=L[Math.floor(L.length*f)];return [n.g.position.x,n.g.position.z]})});
 for(const [x,z] of spots){await E(([x,z])=>N11.tp(x,z),[x,z]);await p.waitForTimeout(1500);
  const r=await E(async([SEC])=>{const A=__T.A();const L=[...new Set([...A.npcs,...A.EWALK,...A.plazaWalkers])];const M=new Map();const o={jumps:0,ex:[],frames:0};const P=__P();
   const t0=performance.now();while(performance.now()-t0<SEC*1000){await new Promise(r=>requestAnimationFrame(r));o.frames++;
    for(const n of L){if(!n.g)continue;const g=n.g.position,vis=n.g.visible&&Math.hypot(g.x-P.pos.x,g.z-P.pos.z)<40&&__V(g.x,g.z);const q=M.get(n);
     if(q&&q.vis&&vis&&q.era===__E()){const d=Math.hypot(g.x-q.x,g.z-q.z);if(d>.9){o.jumps++;if(o.ex.length<5)o.ex.push({d:+d.toFixed(2),k:n.w8?'era':n.path?'path':'plaza',dist:+Math.hypot(g.x-P.pos.x,g.z-P.pos.z).toFixed(1)})}}
     M.set(n,{x:g.x,z:g.z,vis,era:__E()})}}
   o.sum=window.JP21?JP21.sum():null;return o},[SEC]);R[era].push(r);tot+=r.jumps;console.log(era,JSON.stringify(r))}}
R.total=tot;R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('total',tot,'errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
