const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
console.log(await p.evaluate(()=>__EV2(`JSON.stringify(NB3R.filter(P=>P.g9).slice(0,12).map(P=>[P.g9,Math.round(P.g.position.x),Math.round(P.g.position.z),P.g.visible?1:0,P.path?1:0]))`)));
for(const pl of [0,1,2]){
await p.evaluate(src=>__EV2(src),`(()=>{const G=NB3R.filter(P=>P.g9&&P.path);const P=G[${pl*7}%G.length];pos.x=P.g.position.x+3;pos.z=P.g.position.z+3;window.__fol=P;return 1})()`);
for(let i=0;i<6;i++){await p.waitForTimeout(2500);await p.evaluate(()=>__EV2(`(()=>{const P=__fol;pos.x=P.g.position.x+2.5;pos.z=P.g.position.z+2.5;return 1})()`))}
console.log(await p.evaluate(()=>__EV2(`(()=>{const g=NB3R.filter(P=>P.g9);const near=NB3R.filter(P=>P.g.visible&&Math.hypot(P.g.position.x-camera.position.x,P.g.position.z-camera.position.z)<16);
const ng=near.filter(P=>P.g9);const by={};for(const P of ng)by[P.g9]=(by[P.g9]||0)+1;
const npg=npcs.filter(n=>n.g9).length,cg=(typeof crowd!=='undefined'?crowd.filter(c=>c&&c.g9).length:-1);
return JSON.stringify({allG9:g.length,near:near.length,nearG9:ng.length,groups:by,npcsG9:npg,crowdG9:cg,v:ng.slice(0,6).map(P=>P.ps34s?+P.ps34s.v.toFixed(2):null),sum:window.PS34&&PS34.sum()})})()`)))}
await b.close()})();
