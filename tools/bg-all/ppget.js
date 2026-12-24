const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:900,height:560}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());
const p=await c.newPage();p.on('pageerror',e=>console.error('ERR',e.message.slice(0,200)));
await p.goto('http://localhost:8765/'+process.argv[2]+'/',{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(3000)}
for(const e of ['1897','1950','1970']){await p.evaluate(e=>__dbg.era(e),e);await p.waitForTimeout(2500)}
console.log(await p.evaluate(()=>JSON.stringify({pp:BG17.pp,n:BG17.n,err:[BG17.err,BG17.err2,BG17.err3,BG17.err4]})));await b.close()})();
