const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const MOB=!!process.env.MOBILE;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=MOB?await b.newContext({viewport:{width:412,height:860},isMobile:true,hasTouch:true}):await b.newContext({viewport:{width:1280,height:720}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8813/index.html#n11');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const f=await E(()=>N11.fp('hotteok'));await E(([x,z])=>N11.tp(x+3,z+3),f);await W(6000);const R={};
for(const k of ['meet','pause','fidget','choose','turn','lookup','regular','vchat','cold','wait']){R[k]=await E(k=>N12.test(k==='lookup'?'fidget':k),k);await W(1500);await p.screenshot({path:`${OUT}/${k}.png`});await W(3500)}
R.sum=await E(()=>N12.sum());R.chk=await E(()=>N11.chk());R.nan=await E(()=>N11.people().filter(P=>P.head&&!isFinite(P.head.rotation.y)).length);R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,1500));await b.close()})();
