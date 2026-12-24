// every stopped path walker near the player: how far does it move while stop>0 (should be 0). Several spots, all eras.
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
const ERAS=(process.env.ERAS||'now,1897,1950,1970').split(',');const SEC=+(process.env.SEC||25);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8824)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.evaluate(()=>document.querySelector('button[data-l=ko]').click());if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().evaluate(e=>e.click());await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={};
for(const era of ERAS){if(era!=='now'){await E(e=>__T.era(e),era);await W(5000)}
 const spots=await E(()=>{const A=__T.A();const L=[...A.npcs,...A.EWALK].filter(n=>n.g);const o=[];for(let k=0;k<4;k++){const n=L[Math.floor(L.length*(k+.5)/4)];if(n)o.push([n.g.position.x,n.g.position.z])}return o});
 R[era]=[];
 for(const [x,z] of spots){await E(([x,z])=>N11.tp(x,z),[x,z]);await W(1500);
  const r=await E(async([SEC])=>{const A=__T.A();const L=[...new Set([...A.npcs,...A.plazaWalkers,...A.EWALK])];const st=new Map();const res={n:0,slid:0,max:0,ds:0,dlat:0,ex:[],talkSlid:0,talkN:0,kinds:{}};const held=n=>(n.stop>0)||(n.w8&&n.w8.wait>0)||((n.rx12h||0)>performance.now()/1000);
   // greet some walkers too, to include the talk case
   const pp=__P().pos;const near=L.filter(n=>n.g.visible&&Math.hypot(n.g.position.x-pp.x,n.g.position.z-pp.z)<8&&!held(n));for(const n of near.slice(0,3)){n.__tt=performance.now();__G(n,1)}
   const t0=performance.now();while(performance.now()-t0<SEC*1000){await new Promise(r=>setTimeout(r,100));
    for(const n of L){if(!n.g.visible)continue;const h=held(n);const q=n.g.position;const prev=st.get(n);if(h&&prev&&prev.h){const d=Math.hypot(q.x-prev.x,q.z-prev.z);if(!((n.__sp||0)>.05))prev.acc+=d;else prev.walk=(prev.walk||0)+d;if(n.s!=null&&prev.s!=null){res.ds+=Math.abs(n.s-prev.s);res.dlat+=Math.abs(n.lat-prev.lat)}}
     if(prev&&prev.h&&!h){const tk=n.__tt&&prev.hs<=n.__tt+400&&prev.hs>=n.__tt-400;res.n++;const k=n.w8?'era':n.dir!=null?'path':'plaza';res.kinds[k]=res.kinds[k]||{n:0,slid:0};res.kinds[k].n++;if(tk)res.talkN++;if(prev.acc>.15){res.slid++;res.kinds[k].slid++;if(tk)res.talkSlid++;if(res.ex.length<6)res.ex.push({k,acc:+prev.acc.toFixed(2),talk:tk})}res.max=Math.max(res.max,prev.acc)}
     st.set(n,{x:q.x,z:q.z,h,s:n.s,lat:n.lat,acc:h?(prev&&prev.h?prev.acc:0):0,hs:h?(prev&&prev.h?prev.hs:performance.now()):0,walk:h?(prev&&prev.h?prev.walk||0:0):0})}}
   res.ds=+res.ds.toFixed(2);res.dlat=+res.dlat.toFixed(2);res.max=+res.max.toFixed(2);return res},[SEC]);
  R[era].push(r);console.log(era,JSON.stringify(r))}
}
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
