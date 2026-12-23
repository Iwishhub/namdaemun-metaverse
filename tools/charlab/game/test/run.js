// node run.js page.html steps.js  (steps exports async (p,E,shot))
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const era=process.env.ERA||'now';const c=await b.newContext({viewport:{width:+(process.env.W||900),height:+(process.env.H||600)}});await c.addInitScript(e=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-era',JSON.stringify(e));localStorage.setItem('ndm-avatar','"ba"')},era);
const p=await c.newPage();const seen={};p.on('pageerror',x=>{seen[x.message]=(seen[x.message]||0)+1;if(seen[x.message]===1)console.log('ERR',x.message,(x.stack||'').split('\n').slice(1,3).join('|').slice(0,200))});p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&!seen[m.text()]){seen[m.text()]=1;console.log('CON',m.text().slice(0,300))}});
await p.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'commit'});await p.waitForFunction(()=>window.__E&&__E('typeof player!=="undefined"&&!!player'),null,{timeout:90000});
const E=s=>p.evaluate(s=>__E(s),s);try{await require(path.resolve(process.argv[3]))(p,E)}catch(e){console.log('FAIL',e.message.slice(0,600))}await b.close()})();
