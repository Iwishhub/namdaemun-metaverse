const {chromium}=require('playwright');const site=process.argv[2],three=process.argv[3];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const pg=await b.newPage({viewport:{width:640,height:360}});
const errs=[];pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,200)));pg.on('console',m=>{const t=m.text();if(m.type()==='error'||/THREE\.|ERROR|shader/i.test(t))errs.push(t.slice(0,700))});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:three,contentType:'text/javascript'}));await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/');await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(9000);
const seen=new Set(),u=[];for(const e of errs){const k=e.slice(0,160);if(!seen.has(k)){seen.add(k);u.push(e)}}
console.log(site,await pg.evaluate(()=>THREE.REVISION),errs.length,'errors;',u.length,'distinct');for(const e of u.slice(0,6))console.log('--',e);await b.close()})();
