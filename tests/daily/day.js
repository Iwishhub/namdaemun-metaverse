// daily NPC stage-3 round: per era, SEC game seconds in fixed 1/30 s steps; page errors, tick cost, and each NPC block's own summary
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||60);
for(const[era,pl]of [['now','main'],['now','gate'],['1897','main']]){if(era!=='now'){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(6000)}
 const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${pl}']||FEAT[0];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
 if(!window.__fx){window.__fx=1;window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30}}
 const t=[];let err=null;const rr=renderer.render;renderer.render=()=>{};for(let i=0;i<${SEC}*30;i++){__off+=1000/30;const a=performance.now();try{tickBody()}catch(x){err=err||String(x.stack).slice(0,200)}t.push(performance.now()-a)}renderer.render=rr;t.sort((a,b)=>a-b);
 const S={};for(const k of ['N11','N12','N13','RP17','MD18','FX24','JP21','JP21P','UG26','XW25','TK19','DR15','MEM14','AG16']){const o=window[k];if(!o)continue;try{S[k]=o.sum?o.sum():(o.st||'-')}catch(e){S[k]='ERR '+e.message}}
 return JSON.stringify({era:"${era}",pl:"${pl}",err,tick:{med:+t[t.length>>1].toFixed(2),p95:+t[Math.floor(t.length*.95)].toFixed(2)},S})})()`);
 console.log(r.slice(0,1800))}
console.log('errs',errs.length,errs.slice(0,4));await b.close()})();
