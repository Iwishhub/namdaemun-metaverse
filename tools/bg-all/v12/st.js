// st.js <site> : 시대별 BG17·NL25 상태와 큰 필지 목록
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:900,height:560}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.log('C',m.text().slice(0,200))});
await p.goto('http://localhost:8765/'+process.argv[2]+'/'+(process.env.BHASH||''),{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(3000)}
for(const e of ['1897','1950','1970']){await p.evaluate(e=>__dbg.era(e),e);await p.waitForTimeout(1500);await p.evaluate(()=>__dbg.night(true));await p.waitForTimeout(2500);
 console.log(e,JSON.stringify(await p.evaluate(()=>__ev('({bg:BG17.n,err:[BG17.err,BG17.err2,BG17.err3,BG17.err4,BG17.errN],nl:NL25.n,nlerr:NL25.err,pk:window.PK25&&[PK25.n,PK25.err],nwn:window.NOWALK&&NOWALK.n,k:NL25.k&&NL25.k.value,lit:ENV9.lit,tri:renderer.info.render.triangles,nw:window.NOWALK&&NOWALK.length})'))))}
console.log(JSON.stringify(await p.evaluate(()=>__ev('blds.map((b,i)=>[i,Math.round(area(b.p)),Math.round(b.cx),Math.round(b.cz),pip(b.cx,b.cz,market)?1:0]).filter(q=>q[1]>450).sort((a,b)=>b[1]-a[1]).slice(0,40)'))));
await b.close()})();
