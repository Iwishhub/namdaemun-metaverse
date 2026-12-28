// spectators: forced N11 events beside path walkers every 8 s; watcher seconds in the middle half of the path vs at the side, and passer seconds held up behind a watcher (<0.2 m in 0.5 s, watcher 0-2.5 m ahead within 1.2 m sideways).
// old header: walking backwards as seen: a visible path walker whose body moves against the way it faces (rotation.y) for over 0.5 s; plus 180-degree turns (and turns within 3 s of the last). Per era, market, SEC s.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||40);
await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
for(const pl of (process.env.PL||'main,gate').split(',')){
 const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${pl}'];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
 const rr=renderer.render;renderer.render=()=>{};let watchS=0,midS=0,edgeS=0,blockS=0,ev=0,slide=0;const K=['busk','dog','birthday','hotteok','tourist'];const L=new Map();
 const isW=n=>n.stop>0&&((n.n11&&(n.n11.r==='watch'||n.n11.r==='approach'))||n.sc29);
 for(let i=0;i<${SEC}*30;i++){__off+=1000/30;
  if(i%240===60){const V=npcs.filter(n=>n&&n.path&&n.g.visible&&Math.hypot(n.g.position.x-pos.x,n.g.position.z-pos.z)<30);if(V.length){const a=V[Math.floor(Math.random()*V.length)],[x,z,dx,dz]=walkPos(a);const sd=Math.random()<.5?1:-1;try{n11Emit(K[ev%K.length],x-dz*sd*4,z+dx*sd*4);ev++}catch(e){}}}
  tickBody();for(const fn of ['jp21Pass','ss27Pass','ss28Pass','sc29Pass'])try{eval(fn+'()')}catch(e){}
  if(i%15)continue;const W=[];
  for(const n of npcs){if(!n||!n.path||!n.g.visible)continue;if(isW(n)){W.push(n);watchS+=.5;const hw=(n.path.w||3)/2;if(Math.abs(n.lat)<hw*.5)midS+=.5;else edgeS+=.5}}
  for(const n of npcs){if(!n||!n.path||!n.g.visible||isW(n))continue;const g=n.g.position,o=L.get(n);L.set(n,[g.x,g.z]);if(!o)continue;if(Math.hypot(g.x-o[0],g.z-o[1])>.2)continue;if(n.stop>0&&!n.yield8)continue;
   const[dx,dz]=walkPos(n).slice(2);if(W.some(w=>{const ax=w.g.position.x-g.x,az=w.g.position.z-g.z,f=ax*dx+az*dz;return f>0&&f<2.5&&Math.abs(ax*dz-az*dx)<1.2}))blockS+=.5}}
 renderer.render=rr;return JSON.stringify({sc29:window.SC29?SC29.st:null,pl:'${pl}',events:ev,watchS,midS,edgeS,blockS})})()`);console.log(r)}
await b.close()})();
