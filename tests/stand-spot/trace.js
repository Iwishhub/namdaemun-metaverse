// follow walkers stuck near a point: per frame s, dir, lat, stop, free(spot), free(ahead), position. env ERA X Z WARM(s) N(frames)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);const era=process.env.ERA||'now';if(era!=='now'){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(6000)}
const r=await E(`(()=>{const X=${process.env.X},Z=${process.env.Z};const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['main'];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
window.__U=0;const _u=unstick;unstick=function(n){if(n===window.__TN)__U++;return _u.apply(this,arguments)};
window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);let off=0;performance.now=()=>now0()+off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};
const rr=renderer.render;renderer.render=()=>{};const st=()=>{try{jp21Pass()}catch(e){}try{ss27Pass()}catch(e){}};
let n=null;const HH=new Map();for(let i=0;i<${process.env.WARM||40}*30&&!n;i++){off+=1000/30;tickBody();st();if(i%15===0){for(const m of npcs){if(!m||!m.path||!m.g.visible)continue;const g=m.g.position;if(Math.hypot(g.x-X,g.z-Z)>5){HH.delete(m);continue}let h=HH.get(m);if(!h||Math.hypot(g.x-h.x,g.z-h.z)>.4){HH.set(m,{x:g.x,z:g.z,t:i});continue}if(i-h.t>=150){n=m;break}}}}if(!n)return 'none';window.__TN=n;{let d=n.dir;window.__DS={};Object.defineProperty(n,'dir',{configurable:true,get(){return d},set(v){if(v!==d){const st=(new Error().stack||'').split('\\n').slice(2,4).map(x=>x.replace(/.*index.html:/,'').replace(/[)]$/,'')).join('<');__DS[st]=(__DS[st]||0)+1}d=v}})}
const L=[];for(let i=0;i<${process.env.N||90};i++){off+=1000/30;tickBody();st();const g=n.g.position,[x,z]=walkPos(n),ah=walkPos({...n,s:n.s+n.dir*1.2});if(i%3===0)L.push([i,+n.s.toFixed(2),n.dir,+n.lat.toFixed(2),+(n.lat0??0).toFixed(2),+(n.stop||0).toFixed(2),free(x,z)?1:0,free(ah[0],ah[1])?1:0,+g.x.toFixed(2),+g.z.toFixed(2),__U,+(n.stk||0).toFixed(2),+(n.wt8||0).toFixed(1),+(n.sp||0).toFixed(2),n.g.visible?1:0,(typeof TK19!=="undefined"&&TK19.P.has(n))?1:0,n.act||"",n.sit8?1:0])}
renderer.render=rr;return JSON.stringify({w:n.path.w,L:n.path.L,DS:window.__DS,rows:L.slice(0,4)})})()`);
console.log(r);await b.close()})();
