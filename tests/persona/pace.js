// PS34 pace: real walking speed per temperament (ds/dt over sp), passing events, closest approach during a pass
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
for(const pl of (process.env.PL||'main,gate').split(',')){
 for(const on of (process.env.SEQ||'1,0').split(',').map(Number)){
  await E(`(()=>{const f=FEAT.find(f=>f.id==='${pl}');const q=openSpot(f.px,f.pz);pos.x=q[0];pos.z=q[1];PS34.pace=${on};PS34.st.pass=0;window.__pc={hi:[0,0],lo:[0,0],mid:[0,0],near:9,np:0};window.__ps=new Map();
   if(!window.__pm){window.__pm=1;let lt=performance.now();setInterval(()=>{const now=performance.now(),dt=(now-lt)/1000;lt=now;const pp=player.g.position;
    for(const n of npcs){if(!n.g.visible||n.stop>0||n.g9)continue;const gx=n.g.position.x-pp.x,gz=n.g.position.z-pp.z;if(gx*gx+gz*gz>2025){__ps.delete(n);continue}
     const o=__ps.get(n);const T=n.ps34;if(o&&T&&o.p===n.path&&Math.abs(n.s-o.s)<5){const k=T.en>.6?'hi':T.en<.3?'lo':'mid';__pc[k][0]+=Math.abs(n.s-o.s);__pc[k][1]+=n.sp*o.g}
     __ps.set(n,{s:n.s,p:n.path,g:0});if(n.ps34o){__pc.np++;for(const m of npcs){if(m===n||!m.g.visible)continue;const d=Math.hypot(m.g.position.x-n.g.position.x,m.g.position.z-n.g.position.z);if(d<__pc.near)__pc.near=d}}}},500);
    const _e=emo9Tick;emo9Tick=function(dt,t){_e.apply(this,arguments);if(window.__ps)for(const v of __ps.values())v.g+=dt}}return 1})()`);
  await p.waitForTimeout(+(process.env.W||20000));
  console.log(await E(`JSON.stringify({pl:'${pl}',pace:${on},hi:+(__pc.hi[0]/(__pc.hi[1]||1)).toFixed(3),mid:+(__pc.mid[0]/(__pc.mid[1]||1)).toFixed(3),lo:+(__pc.lo[0]/(__pc.lo[1]||1)).toFixed(3),pass:PS34.st.pass,passSamples:__pc.np,nearDuringPass:+__pc.near.toFixed(2),err:PS34.err||''})`))}}
console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
