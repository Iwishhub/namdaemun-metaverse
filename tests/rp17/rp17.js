// RP17: set warmth on the nearest keeper, check wave (far), regular line / sulk (near), recovery, and the greeting path
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=process.env.MOBILE==='1';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(MOB?{viewport:{width:412,height:860},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8823)+'/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={};await E(()=>{try{DR15.on=0;AG16.on=0}catch(e){}});
const V=await E(()=>__T.A().idlers.filter(v=>(v.act==='cook'||v.act==='staff')&&!v.era8).slice(0,3).map(v=>[v.g.position.x,v.g.position.z]));
R.cases=[];for(const [w,i] of [[.8,0],[-.5,1]]){const [x,z]=V[i];await E(([x,z])=>N11.tp(x+1.2,z+1.2),[x,z]);await W(1500);const key=await E(w=>RP17.set(w),w);await E(()=>RP17.reset());
 await E(([x,z])=>N11.tp(x+7,z+7),[x,z]);await W(2500);const far=await E(()=>RP17.sum());await E(([x,z])=>N11.tp(x+1.5,z+1.5),[x,z]);await W(2500);await p.screenshot({path:`${OUT}/w${w}${MOB?'_m':''}.png`});
 R.cases.push({w,key,far:far.st,near:(await E(()=>RP17.sum())).st,after:await E(k=>RP17.dump().w[k],key)})}
R.greet=await E(()=>{localStorage.removeItem('ndm-rp17');RP17.d=null;return MEM14.greetNear()});R.afterGreet=await E(()=>RP17.dump().w);
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,2000));await b.close();process.exit(0)})();
