// cnt.js <site> : 물체 수·프로그램 수·텍스처 수(사람 빼고) — 전후가 같은지
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));pg.on('console',m=>{if(/THREE\.WebGLProgram|shader error|EG30/i.test(m.text()))errs.push(m.text().slice(0,300))});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+process.argv[2]+'/'+(process.env.BHASH||''));await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(5000);
const one=async tag=>console.log(tag,await pg.evaluate(()=>__ev(`(()=>{let m=0,sk=0,tri=0;const mats=new Set();scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine){if(o.isSkinnedMesh){sk++;return}let q=o,v=true;while(q){if(!q.visible)v=false;q=q.parent}if(!v||o.layers.mask===0)return;m++;mats.add(Array.isArray(o.material)?o.material[0]:o.material)}});return JSON.stringify({mesh:m,mats:mats.size,prog:renderer.info.programs.length,tex:renderer.info.memory.textures,geo:renderer.info.memory.geometries,lights:(()=>{let n=0;scene.traverse(o=>{if(o.isLight)n++});return n})(),eg:window.EG30?{n:EG30.n,err:EG30.err,on:EG30.on,up:EG30.up&&EG30.up.value}:null})})()`)));
await one('now-day');await pg.evaluate(()=>__dbg.night(true));await pg.waitForTimeout(9000);await one('now-night');
for(const e of ['1970','1950','1897']){await pg.evaluate(e=>__dbg.era(e),e);await pg.waitForTimeout(9000);await one(e+'-night')}
await pg.evaluate(()=>{__dbg.era('now');__dbg.night(false)});await pg.waitForTimeout(8000);await one('back-now-day');
console.log('errs',JSON.stringify(errs.slice(0,6)));await b.close()})();
