// DR15 market day: each phase near a vendor (now era cook, 1897 vend), toast, lines, 마수걸이, cost; PC or MOBILE=1
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8823)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={start:await E(()=>DR15.sum()),eras:{}};
const toasts=[];setInterval(async()=>{try{const t=await p.evaluate(()=>{const e=document.querySelector('#toast');return e&&e.textContent});if(t&&toasts[toasts.length-1]!==t)toasts.push(t)}catch(e){}},400);
for(const era of ['now','1897']){if(era==='1897'){await E(()=>__T.era('1897'));await W(5000)}
 const f=await E(e=>{const V=__T.A().idlers.filter(v=>(e==='now'?(v.act==='cook'||v.act==='staff')&&!v.era8:v.act==='vend'&&v.g.visible));const v=V[0];return [v.g.position.x,v.g.position.z]},era);
 const R2={};for(const [ph,set] of [['open',8.5],['lunch',12.5],['lull',14],['close','dusk'],['night','night'],['back','day']]){
  await E(set=>{if(set==='dusk')DR15.sky('dusk');else if(set==='night')DR15.sky('night');else if(set==='day')DR15.sky('day');else{DR15.sky('day');DR15.set(set)}},set);
  await W(2500);await E(([x,z])=>N11.tp(x+6,z+6),f);await W(1500);await E(()=>{DR15.force();DR15.near();DR15.mt=0});await E(([x,z])=>N11.tp(x+1.6,z+1.6),f);await W(4000);
  if(ph==='open')await E(()=>DR15.buy());await W(3500);await E(()=>DR15.force());await W(1200);
  R2[ph]=await E(()=>({...DR15.sum(),log:DR15.log.slice(-5)}));await p.screenshot({path:`${OUT}/${era}_${ph}${MOB?'_m':''}.png`})}
 R.eras[era]=R2}
// cost over 30 s of normal running near vendors
await E(()=>__T.era('now'));await W(4000);let mx=0;for(let i=0;i<15;i++){await W(2000);mx=Math.max(mx,await E(()=>DR15.ms))}R.msMax=mx;
R.toasts=toasts;R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,4000));await b.close();process.exit(0)})();
