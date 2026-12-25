// rob.js <site> : 시대·밤·비·실내를 오가며 PK25가 풀리는지, NL25·BG17 오류가 없는지, 저장된 옛 시대로 다시 열어도 되는지
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:900,height:560}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
const open=async()=>{await p.goto('http://localhost:8765/'+process.argv[2]+'/',{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(3000)}};
const st=t=>p.evaluate(()=>__ev('JSON.stringify({era,pk:PK25.n,pkerr:PK25.err,live:PK25.sets.filter(s=>!s.dead).length,nl:[NL25.err,NL25.k.value,NL25.n.draws],bg:[BG17.err,BG17.err2,BG17.err3,BG17.err4,BG17.errN],nw:NOWALK.length})')).then(s=>console.log(t,s));
await open();await st('열기');
for(const e of ['1897','1950','1970','now','1897','now']){await p.evaluate(e=>__dbg.era(e),e);await p.waitForTimeout(2500)}await st('시대 왕복');
await p.evaluate(()=>__dbg.night(true));await p.waitForTimeout(1500);await p.click('#bRain').catch(()=>{});await p.waitForTimeout(3000);await st('밤·비');
await p.evaluate(()=>{__dbg.era('1970');});await p.waitForTimeout(3000);await st('1970 밤·비');
await p.evaluate(()=>NDMGame.go('gate'));await p.waitForTimeout(8000);await st('숭례문 8초');
// 저장된 1897로 다시 열기(밤)
await p.evaluate(()=>{localStorage.setItem('ndm-era',JSON.stringify('1897'))});await open();await p.evaluate(()=>__dbg.night(true));await p.waitForTimeout(4000);await st('1897로 다시 열기·밤');
console.log('lamp vis',await p.evaluate(()=>__ev('JSON.stringify([NL25.halo&&NL25.halo.visible,NL25.um.value===NL25.lm,ERA_G["1897"].children.filter(m=>/^(nl25|pk25)/.test(m.name)).map(m=>m.name+":"+m.visible)])')));
console.log('errs',JSON.stringify(errs.slice(0,6)));await b.close()})();
