const {chromium}=require('playwright');const fs=require('fs');const OUT='/mnt/project-files/namdaemun/busk-heritage';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8824/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const R={};
for(const era of ['now','1897','1950','1970']){if(era!=='now'){await E(e=>__T.era(e),era);await p.waitForTimeout(4000)}R[era]={};
 // spots: plaza by the gate, 30 m out, market street far away
 const spots=await E(()=>{const g=HB20.gate();const A=__T.A();const n=A.npcs.filter(n=>n.path)[Math.floor(A.npcs.length/2)];return [['gate+10',g[0]+8,g[1]+6],['gate+30',g[0]+22,g[1]+22],['market',n.g.position.x,n.g.position.z]]});
 for(const [k,x,z] of spots){await E(([x,z])=>N11.tp(x,z),[x,z]);await p.waitForTimeout(1200);
  const r=await E(()=>{const hb20Dist=(x,z)=>window.HB20D(x,z);const o={here:HB20.sum().here,tries:0,started:0,min:1e9,bad:0};for(let i=0;i<12;i++){__EE();const need=HB20.need();o.tries++;if(!need)continue;const [res,sp]=__EV('busk');if(sp){o.started++;const d=Math.min(hb20Dist(sp[0],sp[1]),hb20Dist(sp[2],sp[3]));o.min=Math.min(o.min,+d.toFixed(1));if(d<HB20.NEAR)o.bad++}}__EE();return o}).catch(e=>({err:String(e).slice(0,200)}));
  R[era][k]=r}}
R.sum=await E(()=>HB20.sum()).catch(()=>null);R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,0));await b.close()})();
