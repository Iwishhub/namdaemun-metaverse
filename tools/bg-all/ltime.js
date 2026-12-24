const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const site of process.argv.slice(2)){const pg=await b.newPage({viewport:{width:1100,height:680}});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{window.__F=[];let n=0;const f=()=>{window.__F.push(Math.round(performance.now()));if(++n<8)requestAnimationFrame(f)};requestAnimationFrame(f)});const t0=Date.now();await pg.goto('http://localhost:8765/'+site+'/',{timeout:180000,waitUntil:'load'});const tl=Date.now()-t0;await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(6000);
const T=await pg.evaluate(()=>window.__T);let prev=T[0][1];console.log('##',site,'load',tl,'ms','frames',JSON.stringify(await pg.evaluate(()=>window.__F)));for(const[n,t]of T){console.log('  ',n.padEnd(22),Math.round(t),'(+'+Math.round(t-prev)+')');prev=t}await pg.close()}
await b.close()})();
