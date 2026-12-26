// where do path walkers get stuck? Per era (ERAS), with the player at PL, SEC game seconds at 30 fps (painting skipped, JP21 pass run
// by hand). Every 0.5 s: a walker who has moved < 0.4 m in the last 5 s is stuck; cells of 2 m count stuck samples and unstick calls.
// For the worst cells, a sample of why (stop, act, free ahead, a walker in the way, lane width).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||60);
await E(`(()=>{window.__HU=[];const _u=unstick;unstick=function(n){try{const g=n.g.position;__HU.push([g.x,g.z])}catch(e){}return _u.apply(this,arguments)};
window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
for(const era of (process.env.ERAS||'now,1970,1950,1897').split(',')){if(era!=='now'){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(6000)}
 for(const pl of (process.env.PL||'main,gate').split(',')){
 const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${pl}']||FEAT[0];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];__HU.length=0;
 const rr=renderer.render;renderer.render=()=>{};const H=new Map(),C=new Map(),why=new Map();const key=(x,z)=>Math.round(x/2)*2+','+Math.round(z/2)*2;let walkers=0;
 for(let i=0;i<${SEC}*30;i++){__off+=1000/30;tickBody();try{jp21Pass()}catch(e){}try{ss27Pass()}catch(e){}try{ss28Pass()}catch(e){}
  if(i%15)continue;for(const n of npcs){if(!n||!n.g||!n.path||!n.g.visible)continue;const g=n.g.position;let h=H.get(n);if(!h){H.set(n,h={x:g.x,z:g.z,t:0});continue}
   if(Math.hypot(g.x-h.x,g.z-h.z)<.4)h.t+=.5;else{h.x=g.x;h.z=g.z;h.t=0}
   if(h.t>=5&&Math.hypot(g.x-pos.x,g.z-pos.z)<80){const k=key(g.x,g.z);C.set(k,(C.get(k)||0)+1);if(!why.has(k)){const ah=walkPos({...n,s:n.s+n.dir*1.2});let fl=0;for(let c=-3;c<=3;c+=.5){if(free(...walkPos({...n,lat:c})))fl++}
     why.set(k,{stop:+(n.stop||0).toFixed(1),act:n.act||'',stk:+(n.stk||0).toFixed(1),wt8:+(n.wt8||0).toFixed(1),yield8:n.yield8||0,freeAhead:free(ah[0],ah[1])?1:0,npcAhead:npcAt(ah[0],ah[1],n)?1:0,freeLanes:fl,w:n.path.w,s:+n.s.toFixed(1),L:+n.path.L.toFixed(0),lat:+n.lat.toFixed(1),talk:(typeof TK19!=='undefined'&&TK19.P.has(n))?1:0,cd10:n.cd10h?1:0,dj:n.dj?1:0})}}}}
 renderer.render=rr;const U=new Map();for(const[x,z]of __HU){const k=key(x,z);U.set(k,(U.get(k)||0)+1)}
 const ss28=typeof SS28!=='undefined'?SS28.st:null;const top=[...C.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,c])=>[k,c/2+'s',U.get(k)||0,why.get(k)]);
 return JSON.stringify({era:'${era}',pl:'${pl}',ss28,stuckSec:[...C.values()].reduce((a,b)=>a+b,0)/2,unstick:__HU.length,topUnstick:[...U.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5),top})})()`);
 console.log(r)}}
console.log('errs',errs.length,errs.slice(0,3));await b.close()})();
