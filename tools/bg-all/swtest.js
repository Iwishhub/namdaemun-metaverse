const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
for(const h of (process.argv[3]||'').split(',')){const c=await b.newContext({viewport:{width:900,height:560}});await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
await p.goto('http://localhost:8765/'+process.argv[2]+'/'+h,{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(3000)}
for(const e of ['1897','1950','1970','now']){await p.evaluate(e=>__dbg.era(e),e).catch(()=>{});await p.waitForTimeout(1800)}
const st=await p.evaluate(()=>JSON.stringify({bg:window.BG17&&{on:BG17.on,n:BG17.n,err:BG17.err,err2:BG17.err2},al:window.AL17&&[AL17.M,AL17.F,AL17.err],lv:window.LV17}));
console.log(JSON.stringify(h),errs.length?errs:'no errors',st.slice(0,420));await c.close()}
await b.close()})();
