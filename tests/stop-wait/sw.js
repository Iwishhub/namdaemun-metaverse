// SW30: stand near bus stops, run fixed-step 90 s game time; count acts, lines, errors, cost; force a long wait and a bus.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
await E(`(()=>{window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);window.__off=0;performance.now=()=>now0()+__off;clock.getDelta=()=>{clock.elapsedTime+=1/30;return 1/30};return 1})()`);
for(const si of (process.env.STOPS||'5,1,2').split(',').map(Number)){
 const r=await E(`(()=>{const S=PT30.S[${si}];pos.x=S.x+4*S.uz;pos.z=S.z-4*S.ux;const q=openSpot(pos.x,pos.z);pos.x=q[0];pos.z=q[1];
 const rr=renderer.render;renderer.render=()=>{};const st0=JSON.stringify(SW30.st);let maxMs=0,sum=0,n=0,ryMax=0,buses=0,etaMin=1e9;const say=[];const _e=emote;emote=function(P,t){if(PT30.PP.includes(P))say.push(t);return _e.apply(this,arguments)};
 for(let i=0;i<90*30;i++){__off+=1000/30;tickBody();if(i===300&&S.sw30)S.sw30.t0-=120;maxMs=Math.max(maxMs,SW30.ms);sum+=SW30.ms;n++;
  if(S.bus)buses++;if(S.sw30&&S.sw30.eta)etaMin=Math.min(etaMin,S.sw30.eta.t);
  for(const P of S.w||[]){if(P.st==='wait'&&P.sw30&&P.sw30.ry!=null){let d=P.g.rotation.y-P.sw30.ry;d=Math.atan2(Math.sin(d),Math.cos(d));ryMax=Math.max(ryMax,Math.abs(d))}}}
 emote=_e;renderer.render=rr;const st1=SW30.st,dif={};for(const k in st1)dif[k]=st1[k]-JSON.parse(st0)[k];
 return JSON.stringify({stop:${si},nm:S.nm,w:(S.w||[]).map(P=>P.st),dif,say,busFrames:buses,etaMin:etaMin<1e9?+etaMin.toFixed(0):null,ryMaxDeg:+(ryMax*57.3).toFixed(0),msAvg:+(sum/n).toFixed(3),msMax:+maxMs.toFixed(2),err:SW30.err||''})})()`);console.log(r)}
console.log('tick',await E('typeof SW30.tick'),JSON.stringify(await E('SW30.sum()')));console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
