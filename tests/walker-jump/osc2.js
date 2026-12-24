const {chromium}=require('playwright');
const SPOTS=JSON.parse(process.env.SPOTS||'[["1950",44.7,-82.7],["1897",26.5,-51.2]]');const RENDER=process.env.RENDER!=='0';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:200,height:120}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
for(const [era,x,z] of SPOTS){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(4000);
 const r=await p.evaluate(([x,z,RENDER])=>(()=>{const tickBody=__EV2('tickBody'),openSpot=__EV2('openSpot'),clock=__EV2('clock'),renderer=__EV2('renderer'),scene=__EV2('scene'),camera=__EV2('camera'),pos=__EV2('pos'),crowd=__EV2('crowd');window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);let off=0;performance.now=()=>now0()+off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};
  const q=openSpot(x+4,z+4);pos.x=q[0];pos.z=q[1];
  const H=new Map();const A=__T.A();for(let f=0;f<900;f++){off+=1000/30;tickBody();if(RENDER)renderer.render(scene,camera);
   const seen=new Set();for(const L of[A.npcs,A.idlers,A.EWALK,A.plazaWalkers])for(const P of L){if(!P||seen.has(P)||!P.g||!P.g.visible)continue;seen.add(P);const g=P.g.position;if(Math.hypot(g.x-x,g.z-z)>10)continue;let h=H.get(P);if(!h)H.set(P,h={p:[],k:A.npcs.includes(P)?(crowd.includes(P)?'crowd':'npc'):A.EWALK.includes(P)?'ewalk':A.idlers.includes(P)?'idler':'plaza'});h.p.push([g.x,g.z,P.dir,P.s,P.lat,P.stop,P.stk,P.w8&&P.w8.u,P.w8&&P.w8.dir,P.w8&&P.w8.wait])}}
  const out=[];for(const[P,h]of H){let rev=0,amp=0;const ps=h.p;let pv=null;for(let i=1;i<ps.length;i++){const d=[ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]];const m=Math.hypot(d[0],d[1]);if(m<.08)continue;if(pv&&d[0]*pv[0]+d[1]*pv[1]<0){rev++;amp=Math.max(amp,m)}pv=d}
   if(rev>=8){const L=ps.slice(-9).map(q=>q.map(v=>typeof v==='number'?+v.toFixed(2):v));out.push({k:h.k,rev,amp:+amp.toFixed(2),x:+ps.at(-1)[0].toFixed(1),z:+ps.at(-1)[1].toFixed(1),last:L})}}
  return{people:H.size,osc:out.slice(0,4),sum:JP21P.sum()}})(),[x,z,RENDER]);console.log(era,JSON.stringify(r).slice(0,3000))}
console.log('errs',errs.slice(0,3));await b.close()})();
