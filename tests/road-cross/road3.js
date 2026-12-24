const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const r=await p.evaluate(()=>__EV2(`(()=>{const onCW=(x,z)=>CW.some(([a,b])=>segDist(x,z,a,b)[0]<2.6);
 // walk paths: stretches on the carriageway, not on a crosswalk
 const segs=[];walkPaths.forEach((w,wi)=>{let run=null;for(let s=0;s<=w.L;s+=.5){const[x,z]=walkPos({path:w,s,lat:0,dir:1});const bad=onRoad(x,z)&&!onCW(x,z);if(bad){if(!run)run=[s,s];run[1]=s}else if(run){const[mx,mz]=walkPos({path:w,s:(run[0]+run[1])/2,lat:0,dir:1});segs.push({wi,len:+(run[1]-run[0]+.5).toFixed(1),x:Math.round(mx),z:Math.round(mz),t:roadNet.find(n=>n.pts===w.P)?.r?.t});run=null}}});
 const users=npcs.filter(n=>n.path).reduce((m,n)=>{const i=walkPaths.indexOf(n.path);m[i]=(m[i]||0)+1;return m},{});
 return JSON.stringify({n:segs.length,segs:segs.slice(0,60),users})})()`));console.log(r.slice(0,6000));await b.close()})();
