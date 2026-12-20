const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=!!process.env.MOBILE;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=MOB?await b.newContext({viewport:{width:412,height:860},isMobile:true,hasTouch:true}):await b.newContext({viewport:{width:1280,height:720}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx|404/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8821/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);await E(()=>__T.era('1897'));await W(5000);
await E(()=>N11.tp(-171,-9));await W(4000);const R={forced:{}};
for(const k of ['meet','yield','regular','vchat','pause','choose','gat','turn','fidget']){R.forced[k]=await E(k=>N13.test(k),k);await W(1200);await p.screenshot({path:`${OUT}/${k}.png`});await W(3000)}
R.nat=[];for(let i=0;i<12;i++){await W(10000);R.nat.push(await E(()=>({s:N13.sum(),nan:N11.people().filter(P=>P.head&&!isFinite(P.head.rotation.y)).length,stuck:__T.A().EWALK.filter(P=>P.g.visible&&P.w8.wait>12).length})));if(i===6)await p.screenshot({path:`${OUT}/natural.png`})}
// back to now: nothing left acting
await E(()=>__T.era('now'));await W(3000);R.afterNow=await E(()=>({act:N13.act.size,n12:N12.sum().act}));
R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify({forced:R.forced,last:R.nat[R.nat.length-1],afterNow:R.afterNow,errs}));await b.close()})();
