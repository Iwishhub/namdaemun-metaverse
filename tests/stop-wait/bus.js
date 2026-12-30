// SW30 with a real bus (transit thread SIM helper): face the bus, board, the one who stays says "not my bus"
const {chromium}=require('playwright');const fs=require('fs');
const SIMDEF=fs.readFileSync('/mnt/project-files/namdaemun/transit-pt30/도구/시험/simdef.js','utf8');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
await E(SIMDEF);
for(let run=0;run<+(process.env.N||4);run++){
const r=await E(`(()=>{const S=PT30.S.find(s=>s.id==='02122')||PT30.S[5];const q=S.P(1,-.9);pos.x=q[0];pos.z=q[1];const say=[];const _e=emote;emote=function(P,t){if(PT30.PP.includes(P))say.push(t);return _e.apply(this,arguments)};
 const s0=JSON.stringify(SW30.st);SIM(3);const w=SIM(240,()=>!S.bus);const atStop=!!S.bus;
 const faceErr=(S.w||[]).map(P=>{if(P.st!=='wait')return P.st;const c=S.bus.g.position;let d=Math.atan2(c.x-P.g.position.x,c.z-P.g.position.z)-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));return +(Math.abs(d)*57.3).toFixed(0)});
 SIM(1.5);const faceErr2=(S.w||[]).map(P=>{if(P.st!=='wait'||!S.bus)return P.st;const c=S.bus.g.position;let d=Math.atan2(c.x-P.g.position.x,c.z-P.g.position.z)-P.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));return +(Math.abs(d)*57.3).toFixed(0)});
 const sts=[];SIM(20,()=>{sts.push((S.w||[]).map(P=>P.st).join('/'));});
 emote=_e;const a=SW30.st,o=JSON.parse(s0),dif={};for(const k in a)dif[k]=a[k]-o[k];
 return JSON.stringify({waited:w,atStop,faceDeg:faceErr,faceDeg15:faceErr2,states:[...new Set(sts)],dif,say,err:SW30.err||''})})()`);console.log(r)}
console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close()})();
