// MD18: force cheerful / gloomy, watch spread, pace, chatter; then natural reading (rain on) ; PC or MOBILE=1
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8823)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={start:await E(()=>MD18.sum())};
const pace=()=>E(()=>{const A=__T.A();const L=[...A.npcs,...A.crowd].filter(q=>q.sp0&&q.g.visible&&Math.hypot(q.g.position.x-N11.at().x,q.g.position.z-N11.at().z)<40);let s=0;for(const q of L)s+=q.sp/q.sp0;return{n:L.length,ratio:L.length?+(s/L.length).toFixed(3):0}});
await E(()=>N11.tp(-20,-60));await W(2000);
for(const [v,e,why] of [[.8,.9,'up'],[-.7,.15,'down']]){await E(([v,e,w])=>MD18.force(v,e,w),[v,e,why]);await W(12000);R[why]={...(await E(()=>MD18.sum())),pace:await pace()};await p.screenshot({path:`${OUT}/${why}${MOB?'_m':''}.png`})}
await E(()=>{MD18.free();MD18.v=0;MD18.e=.5;ENV9.raining=true;ENV9.rainEnd=performance.now()/1000+120});await W(30000);R.rainNatural={...(await E(()=>MD18.sum())),pace:await pace()};
let mx=0;for(let i=0;i<8;i++){await W(1000);mx=Math.max(mx,await E(()=>MD18.ms+RP17.ms))}R.msMax=+mx.toFixed(3);
R.keys=await E(()=>Object.keys(localStorage).filter(k=>/^ndm-/.test(k)).length);
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,2500));await b.close();process.exit(0)})();
