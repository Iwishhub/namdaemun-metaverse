// MY29: force a busk/sale N11 event 9 m ahead in view; did someone say why and point at it (aim error in rad near the end of the gesture)?
// old header: walking backwards as seen: a visible path walker whose body moves against the way it faces (rotation.y) for over 0.5 s; plus 180-degree turns (and turns within 3 s of the last). Per era, market, SEC s.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const SEC=+(process.env.SEC||40);
await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
const out=[];
for(let k=0;k<+(process.env.N||6);k++){
 const r=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['main'];const q=openSpot(f.px+${k}*3,f.pz);pos.x=q[0];pos.z=q[1];
 const rr=renderer.render;renderer.render=()=>{};MD18.free();for(let i=0;i<60;i++){__off+=1000/30;tickBody();try{my29Pass()}catch(e){}}
 const a=camera.getWorldDirection(new THREE.Vector3());const ex=pos.x+a.x*9+(Math.random()-.5)*6,ez=pos.z+a.z*9+(Math.random()-.5)*6;
 N11.ev.length=0;MD18.free();MY29.k='';const s0=JSON.stringify(MY29.st);const kind=${k}%2?'sale':'busk';n11Emit(kind,ex,ez);let ang=[],why0='';
 for(let i=0;i<5*30;i++){__off+=1000/30;tickBody();try{my29Pass()}catch(e){};if(i===45)why0=MD18.why+'/'+(MD18.src?1:0);
  for(const P of MY29.A){const R=P.my29;if(R&&performance.now()/1000<R.t1-.4){const w=Math.atan2(R.x-P.g.position.x,R.z-P.g.position.z);let d=w-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));ang.push(Math.abs(d))}}}
 const late=ang.slice(-20);renderer.render=rr;return JSON.stringify({k:kind,why:why0,before:JSON.parse(s0),after:MY29.st,aimErrLast:late.length?+Math.max(...late).toFixed(2):null})})()`);console.log(r)}
await b.close()})();
