// ltime2.js <site>... : 여는 시간(문서 load까지)과 첫 여덟 프레임 시각. 번갈아 여러 번 넣어 잴 것
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const R={};
for(const site of process.argv.slice(2)){const c=await b.newContext({viewport:{width:1100,height:680}});const pg=await c.newPage();await c.routeWebSocket(/.*/,ws=>ws.close());
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(e=>{if(e)localStorage.setItem('ndm-era',JSON.stringify(e));window.__F=[];let n=0;const f=()=>{window.__F.push(Math.round(performance.now()));if(++n<8)requestAnimationFrame(f)};requestAnimationFrame(f)},process.env.ERA||'');
const t0=Date.now();await pg.goto('http://localhost:8765/'+site+'/',{timeout:180000,waitUntil:'load'});const tl=Date.now()-t0;await pg.waitForTimeout(5000);const F=await pg.evaluate(()=>window.__F);
console.log(site,'load',tl,'ms','frames',JSON.stringify(F));(R[site]=R[site]||[]).push([tl,F[1],F[7]]);await c.close()}
for(const k in R){const m=i=>Math.round(R[k].map(r=>r[i]).sort((a,b)=>a-b)[Math.floor(R[k].length/2)]);console.log('중앙값',k,'load',m(0),'둘째 프레임',m(1),'여덟째 프레임',m(2))}
await b.close()})();
