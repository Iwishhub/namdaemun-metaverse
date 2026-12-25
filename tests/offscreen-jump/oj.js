// v12 item 2: path walkers moving 1.4-3.1 m at once out of sight. Fixed 1/FPS game steps; every frame each path walker's drawn spot
// is compared with the last; a move > 1.2 m is logged with its cause (unstick from the stuck clock / the 6 s no-progress check /
// path end; JP21 undo; other) and whether either spot was on screen. env PL (FEAT id) ERA SEC FPS
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
if(process.env.ERA&&process.env.ERA!=='now'){await p.evaluate(e=>__T.era(e),process.env.ERA);await p.waitForTimeout(5000)}
const FPS=+(process.env.FPS||30),SEC=+(process.env.SEC||60);
await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${process.env.PL||'main'}']||FEAT[0];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
 window.__UT=new Map();const _u=unstick;unstick=function(n){__UT.set(n,(new Error().stack.match(/:(\\d+):\\d+\\)?\\s*$/m)||[])[0]);n.__uf=window.__fr;return _u.apply(this,arguments)};return 1})()`);
const out=await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);let off=0;performance.now=()=>now0()+off;clock.getDelta=()=>{clock.elapsedTime+=1/${FPS};return 1/${FPS}};
const L=new Map(),J=[];let err=null,u0=JP21.st.undo;const C={};
for(let i=1;i<=${SEC*FPS};i++){window.__fr=i;off+=1000/${FPS};try{tickBody()}catch(x){err=err||String(x.stack).slice(0,300)}
 for(const n of npcs){if(!n||!n.g||!n.path)continue;const g=n.g.position,o=L.get(n);if(o&&o.e===era){const d=Math.hypot(g.x-o.x,g.z-o.z);if(d>1.2){const seen=e9InView(o.x,o.z)||e9InView(g.x,g.z);const cause=n.__uf===i?'unstick':(Math.abs(n.s-o.s)>.9&&(n.s<=.01||n.s>=n.path.L-.01))?'pathEnd':(n.dj?'dj':'other');C[cause+(seen?'_seen':'_off')]=(C[cause+(seen?'_seen':'_off')]||0)+1;if(J.length<30)J.push([i,+d.toFixed(2),cause,seen?'seen':'off',Math.round(Math.hypot(g.x-pos.x,g.z-pos.z)),+(n.s-o.s).toFixed(2),+(n.lat-o.lat).toFixed(2),n.g.visible?1:0])}}L.set(n,{x:g.x,z:g.z,s:n.s,lat:n.lat,e:era})}}
return JSON.stringify({err,walkers:L.size,C,jp21undo:JP21.st.undo-u0,J})})()`);
console.log(out);console.log('errs',errs.slice(0,3));await b.close()})();
