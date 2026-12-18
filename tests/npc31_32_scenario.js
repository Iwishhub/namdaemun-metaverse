const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.env.OUT||'/tmp/t12';fs.mkdirSync(OUT,{recursive:true});const MOB=!!process.env.MOBILE;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=MOB?await b.newContext({viewport:{width:412,height:860},isMobile:true,hasTouch:true,deviceScaleFactor:1}):await b.newContext({viewport:{width:1280,height:720}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8813)+'/index.html#n11');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={ver:await E(()=>document.getElementById('ver').textContent)};
const spots=(process.env.SPOTS||'hotteok').split(',');R.samples=[];
for(const sp of spots){let f;if(sp==='busy'){const S=await E(()=>{const L=N11.people().filter(P=>P.dir!=null&&P.path&&P.g.visible);let best=null,bn=0;for(const P of L){const x=P.g.position.x,z=P.g.position.z;let n=0;for(const Q of L)if(Math.hypot(Q.g.position.x-x,Q.g.position.z-z)<14)n++;if(n>bn){bn=n;best=[x,z,P.g.rotation.y]}}return{best,bn}});R.busy=S;f=S.best}else f=await E(k=>N11.fp(k),sp);if(!f){R.samples.push({sp,miss:1});continue}await E(([x,z,h])=>N11.tp(x+2,z+2,h),f);
 for(let i=0;i<8;i++){await W(10000);const s=await E(()=>({pr:N12.probe(),sum:N12.sum(),chk:N11.chk(),t:+N11.at().t.toFixed(0),nanHead:N11.people().filter(P=>P.head&&!isFinite(P.head.rotation.y)).length}));R.samples.push({sp,...s});if(i===3||i===7)await p.screenshot({path:`${OUT}/${sp}_${i}.png`})}}
// quarrel -> makeup
R.q=await E(()=>N11.ev9('quarrel'));await W(16000);R.after=await E(()=>N12.sum());await p.screenshot({path:`${OUT}/quarrel.png`});
R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));const L=R.samples[R.samples.length-1];console.log(JSON.stringify({ver:R.ver,last:L,q:R.q,after:R.after.st,errs},null,0).slice(0,3000));await b.close()})();
