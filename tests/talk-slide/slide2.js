// road/market walkers (npcs with dir & s): go near one, talk, measure motion per frame while answering
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
const ERAS=(process.env.ERAS||'now,1897,1950,1970').split(',');const N=+(process.env.N||8);const KIND=process.env.KIND||'talk';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8824)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={};
for(const era of ERAS){if(era!=='now'){await E(e=>__T.era(e),era);await W(5000)}R[era]=[];
 const idx=await E(([N])=>{const A=__T.A();const L=A.npcs.map((n,i)=>[n,i]).filter(([n])=>n.dir!=null&&n.s!=null&&n.path&&!(n.foreign&&__E()!=='now'));const out=[];const step=Math.max(1,Math.floor(L.length/(N*3)));for(let j=0;j<L.length&&out.length<N*3;j+=step)out.push(L[j][1]);return out},[N]).catch(async e=>{return await E(([N])=>{const A=__T.A();const L=A.npcs.map((n,i)=>[n,i]).filter(([n])=>n.dir!=null&&n.s!=null&&n.path);const out=[];const step=Math.max(1,Math.floor(L.length/(N*3)));for(let j=0;j<L.length&&out.length<N*3;j+=step)out.push(L[j][1]);return out},[N])});
 let done=0;for(const i of idx){if(done>=N)break;
  const r=await E(async([i,KIND])=>{const n=__T.A().npcs[i];const wait=ms=>new Promise(r=>setTimeout(r,ms));
   N11.tp(n.g.position.x+4,n.g.position.z+4);await wait(1200);if(!n.g.visible||n.stop>0)return null;
   const p0=[n.g.position.x,n.g.position.z];await wait(500);const mv0=Math.hypot(n.g.position.x-p0[0],n.g.position.z-p0[1]);if(mv0<.15)return null;
   const h=n.g.rotation.y;const x=n.g.position.x+Math.sin(h)*1.5,z=n.g.position.z+Math.cos(h)*1.5;N11.tp(x,z);const P=__P();P.player.g.rotation.y=h+Math.PI;await wait(60);
   const tag={grp:n.g9!=null,carry:!!(n.carry||n.carry8||n.porter),kid:n.age8,sp:+(n.sp||0).toFixed(2)};
   if(KIND==='talk')__G(n,1);else if(KIND==='greet')__G(n,0);
   const tr=[];const t0=performance.now();while(performance.now()-t0<4500){await new Promise(r=>requestAnimationFrame(r));const q=n.g.position;tr.push([performance.now()-t0,q.x,q.z,n.stop,n.s,n.lat])}
   let talk=0,all=0,ds=0,dl=0;let first=null;for(let j=1;j<tr.length;j++){const d=Math.hypot(tr[j][1]-tr[j-1][1],tr[j][2]-tr[j-1][2]);all+=d;if(tr[j][0]>300&&tr[j][0]<3600){talk+=d;ds+=Math.abs(tr[j][4]-tr[j-1][4]);dl+=Math.abs(tr[j][5]-tr[j-1][5]);if(d>.003&&first==null)first=[Math.round(tr[j][0]),+tr[j][3].toFixed(2)]}}
   const pp=__P().pos;const want=Math.atan2(pp.x-n.g.position.x,pp.z-n.g.position.z);
   return {tag,mv0:+mv0.toFixed(2),talk:+talk.toFixed(2),all:+all.toFixed(2),ds:+ds.toFixed(2),dlat:+dl.toFixed(2),firstMove:first,frames:tr.length}},[i,KIND]);
  if(r){r.i=i;R[era].push(r);done++}await W(800)}
}
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));
for(const e of ERAS){console.log(e);for(const r of R[e]||[])console.log(' ',JSON.stringify(r))}console.log('errs',R.errs.slice(0,3));await b.close();process.exit(0)})();
