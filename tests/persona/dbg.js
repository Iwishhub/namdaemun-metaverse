const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
console.log(await p.evaluate(()=>__EV2(`JSON.stringify({nk:Object.keys(NOWALK),L:(NOWALK.L||NOWALK.list||[]).length,t:typeof NOWALK,isA:Array.isArray(NOWALK),first:JSON.stringify(Array.isArray(NOWALK)?NOWALK[0]:(NOWALK.L||NOWALK.R||null)).slice(0,300)})`)));
console.log(await p.evaluate(()=>__EV2(`(()=>{const f=FEAT.find(f=>f.id==='main');pos.x=f.px;pos.z=f.pz;
 const acts={};for(const Q of idlers){if(!Q||!Q.g)continue;acts[Q.act]=(acts[Q.act]||0)+1}
 const V=idlers.filter(Q=>Q&&Q.g&&(Q.act==='vend'||Q.act==='cook'||Q.act==='staff')&&Math.abs(Q.g.position.x-pos.x)+Math.abs(Q.g.position.z-pos.z)<45);
 const W=npcs.filter(n=>n&&n.path&&n.g&&Math.abs(n.g.position.x-pos.x)+Math.abs(n.g.position.z-pos.z)<40);
 const edge=W.filter(n=>Math.abs(n.lat||0)>=(n.path.w||4)/2-1.3);
 let md=[];for(const n of W){let bd=99;for(const Q of V)bd=Math.min(bd,Math.hypot(Q.g.position.x-n.g.position.x,Q.g.position.z-n.g.position.z));md.push(+bd.toFixed(1))}
 return JSON.stringify({acts,V:V.length,vis:V.filter(Q=>Q.g.visible).length,W:W.length,wvis:W.filter(n=>n.g.visible).length,nb3:W.filter(n=>n.nb3).length,edge:edge.length,lats:W.slice(0,10).map(n=>[+(n.lat||0).toFixed(1),n.path.w]),md:md.sort((a,b)=>a-b).slice(0,12)})})()`)));await b.close()})();
