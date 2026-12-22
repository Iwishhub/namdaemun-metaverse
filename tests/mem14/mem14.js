const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const said=[];await p.exposeFunction('__said',t=>said.push(t));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
const boot=async()=>{await p.goto('http://localhost:8821/index.html');await p.waitForTimeout(12000);if(await p.locator('button[data-l=ko]').isVisible().catch(()=>false))await p.click('button[data-l=ko]');if(await p.getByText('여자 청년').first().isVisible().catch(()=>false))await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
 await p.evaluate(()=>{const _e=window.emoteHook;});};
await boot();const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);const R={};
// a vendor near the hotteok shop
const f=await E(()=>{const V=__T.A().idlers.filter(v=>v.act==='cook'&&!v.era8);const v=V[0];return [v.g.position.x,v.g.position.z]});await E(([x,z])=>N11.tp(x+1.5,z+1.5),f);await W(3000);
R.vend=await E(()=>{const V=__T.A().idlers.filter(v=>v.act==='vend'||v.act==='cook'||v.act==='staff').map(v=>Math.hypot(v.g.position.x-N11.at().x,v.g.position.z-N11.at().z)).sort((a,b)=>a-b);return V.slice(0,3)});
const cases=[[1,'호떡'],[3,null],[10,'꿀호떡'],[0,null]];R.cases=[];
for(const [d,w] of cases){const r=await E(([d,w])=>MEM14.test(d,w),[d,w]);await W(4500);const st=await E(()=>Object.assign({},MEM14.st));await p.screenshot({path:`${OUT}/days${d}.png`});R.cases.push({d,w,r,st})}
// real record path: greet a vendor via rx9Greet and buy via buyNow-wrapped path
R.rec=await E(()=>{localStorage.removeItem('ndm-mem14');MEM14.d=null;if(!MEM14.greetNear())return 'no vendor';return JSON.parse(localStorage.getItem('ndm-mem14'))});
// reload next day: shift the stored day back one day, reload, walk to the same vendor
await E(()=>{const d=JSON.parse(localStorage.getItem('ndm-mem14'));for(const k in d.v){d.v[k].d=(()=>{const x=new Date(Date.now()-864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')})();d.v[k].t-=864e5}localStorage.setItem('ndm-mem14',JSON.stringify(d))});
await boot();await E(([x,z])=>N11.tp(x+1.5,z+1.5),f);await W(5000);R.afterReload=await E(()=>({st:MEM14.st,keys:Object.keys(MEM14.dump().v)}));await p.screenshot({path:`${OUT}/reload.png`});
R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,2500));await b.close()})();
