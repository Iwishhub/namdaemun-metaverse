const {chromium}=require('playwright');
const site=process.argv[2],hash=process.argv[3]||'';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1280,height:720}});
pg.on('console',m=>{if(/^HRM/.test(m.text()))console.log(m.text())});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/'+hash);await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.evaluate(()=>{ENV9.next=1e9;if(window.ST1){ST1.ft=[];ST1.acc=-1e9;ST1.tier='hi'}__dbg.night(false);__dbg.pos.set(-166,0,-22);__dbg.set(Math.atan2(-20,30),.08,13)});
await pg.waitForTimeout(5000);
const meas=()=>pg.evaluate(()=>new Promise(res=>{const I=__dbg.renderer.info;I.autoReset=false;I.reset();let f=0;const st=()=>{f++;if(f<9)requestAnimationFrame(st);else{const c=I.render.calls/8|0,t=I.render.triangles/8|0;I.autoReset=true;res([c,t])}};requestAnimationFrame(st)}));
console.log('all',await meas(),await pg.evaluate(()=>JSON.stringify(HR14.n)));
const cats=await pg.evaluate(()=>{const n=HR14.n,out=[];window.__hm={};__dbg.scene.traverse(o=>{if(o.isInstancedMesh){for(const k of['shrub','tall','rock','hedge','bed','lamp'])if(o.count===n[k]){__hm[k]=o}}});return Object.keys(__hm)});
for(const k of cats){await pg.evaluate(k=>{__hm[k].visible=false},k);await pg.waitForTimeout(600);console.log('hide +'+k,await meas())}
await pg.evaluate(()=>{for(const k in __hm)__hm[k].visible=true});await pg.waitForTimeout(600);console.log('all again',await meas());
await b.close()})();
