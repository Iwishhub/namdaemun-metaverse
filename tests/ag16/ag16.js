// AG16: write a past day, stand by modern keepers, check the remark, the limits, recording of eras, and the reload path
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
const boot=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8823)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000)};
await boot();const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={};
const V=await E(()=>__T.A().idlers.filter(v=>(v.act==='cook'||v.act==='staff')&&!v.era8).slice(0,4).map(v=>[v.g.position.x,v.g.position.z,v.act]));R.V=V;
R.cases=[];for(const [gap,i] of [[1,0],[3,1],[1,Math.min(2,V.length-1)]]){await E(g=>{AG16.fake(g);AG16.reset();try{DR15.on=0}catch(e){}},gap);const [x,z]=V[i];await E(([x,z])=>N11.tp(x+8,z+8),[x,z]);await W(1200);await E(([x,z])=>N11.tp(x+1.5,z+1.5),[x,z]);await W(3500);
 R.cases.push({gap,act:V[i][2],...(await E(()=>AG16.sum()))});await p.screenshot({path:`${OUT}/gap${gap}_${i}${MOB?'_m':''}.png`})}
// limits: 2 per visit
R.limit=await E(()=>AG16.n);
// recording: go to 1897 and back
await E(()=>{localStorage.removeItem('ndm-ag16');AG16.d=null});await E(()=>__T.era('1897'));await W(3000);await E(()=>__T.era('now'));await W(2000);R.rec=await E(()=>AG16.dump());
// reload next day: shift today's record back a day, reload, walk to a keeper
await E(()=>{const d=JSON.parse(localStorage.getItem('ndm-ag16'));const k=Object.keys(d.days)[0];const y=new Date(Date.now()-864e5);const yk=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');d.days[yk]=d.days[k];delete d.days[k];localStorage.setItem('ndm-ag16',JSON.stringify(d))});
await boot();await E(()=>{try{DR15.on=0}catch(e){}});const [x,z]=V[0];await E(([x,z])=>N11.tp(x+1.5,z+1.5),[x,z]);await W(4500);R.afterReload=await E(()=>AG16.sum());await p.screenshot({path:`${OUT}/reload${MOB?'_m':''}.png`});
// draw calls on the plaza
R.calls=await E(()=>{try{N11.tp(-150,-30)}catch(e){}return 0});await W(3000);R.calls=await E(()=>{try{return renderer.info.render.calls}catch(e){return 'n/a'}});
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,3000));await b.close();process.exit(0)})();
