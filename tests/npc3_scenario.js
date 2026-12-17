const {chromium}=require('playwright');
const OUT=process.env.OUT||'/tmp/n11shots';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(process.env.MOBILE?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:1}:{viewport:{width:1280,height:720},deviceScaleFactor:1});
const errs=[];p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))errs.push(m.text().slice(0,300))});p.on('pageerror',e=>errs.push('PE '+e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|mqtt/,r=>r.abort());
await p.goto('http://localhost:8811/index.html'+(process.env.HASH||'#n11'));await p.waitForTimeout(12000);
await p.click('button[data-l=ko]');await p.waitForTimeout(300);
await p.getByText('여자 청년').first().click();await p.waitForTimeout(9000);
const R={};const W=ms=>p.waitForTimeout(ms);const E=(f,a)=>p.evaluate(f,a);const shot=async n=>{await p.screenshot({path:`${OUT}/${n}.png`});};
// close any overlay
await p.keyboard.press('Escape');await W(500);
R.start=await E(()=>N11.at());await E(()=>{const f=N11.fp('hotteok');N11.tp(f[0]+3,f[1]+3)});await W(6000);
// find the busiest spot among walkers
const spot=await E(()=>{const L=N11.people().filter(P=>P.dir!=null&&P.path&&P.g.visible);let best=null,bn=0;for(const P of L){const x=P.g.position.x,z=P.g.position.z;let n=0;for(const Q of L)if(Math.hypot(Q.g.position.x-x,Q.g.position.z-z)<12)n++;if(n>bn){bn=n;best=[x,z,P.g.rotation.y]}}return{best,bn,total:L.length}});
R.spot=spot;
if(spot.best){await E(([x,z,h])=>N11.tp(x+2,z+2,h),spot.best)}
await W(5000);await shot('01_시작_층표시');
R.cost0=await E(()=>N11.cost());
// 1. a synthetic busker event 7 m ahead: the wave and the five reactions
await E(()=>N11.test('busk',0,7));await W(400);await shot('02_사건_파동_0.4초');await W(1200);await shot('03_사건_반응_1.6초');await W(3000);await shot('04_사건_구경_4.6초');
R.busk=await E(()=>N11.evs());R.st1=await E(()=>JSON.parse(JSON.stringify(N11.st)));
await W(6000);
// 2. real street events from the director, including the new quarrel that blows over
for(const k of ['quarrel','balloon','cart','sale']){const r=await E(k=>N11.ev9(k),k).catch(e=>'x '+e.message);R['ev_'+k]=r;await W(2500);await shot('05_'+k);await W(6000);}
R.evs2=await E(()=>N11.evs());
// 3. a lead (C): look at someone for a while, show them an event, leave, come back
const lead=await E(()=>{const L=N11.people().filter(P=>P.g.visible&&P.dir!=null&&P.path);const a=N11.at();L.sort((A,B)=>Math.hypot(A.g.position.x-a.x,A.g.position.z-a.z)-Math.hypot(B.g.position.x-a.x,B.g.position.z-a.z));const P=L[0];if(!P)return null;N11.lead(P);P.stop=40;const M=N11.mem1(P);M.n.so=.9;M.rap=.4;M.met=1;window.__L=P;return{age:P.age8,x:P.g.position.x,z:P.g.position.z}});
R.lead=lead;
if(lead){await E(()=>{const P=window.__L;N11.tp(P.g.position.x+2.5,P.g.position.z+2.5)});await W(1500);
 await E(()=>{const P=window.__L;const ev=N11.test('dog',0,5);return ev&&ev.n});await W(4000);await shot('06_주인공_사건봄');
 R.leadMem=await E(()=>{const M=N11.mem1(window.__L);return{seen:M.seen.map(s=>s.k),n:M.n,rap:M.rap}});
 await W(9000);await shot('07_주인공_말걸기');
 R.talk=await E(()=>N11.st.talk);
 await E(()=>{const P=window.__L;N11.tp(P.g.position.x+40,P.g.position.z)});await W(4000);
 await E(()=>{const P=window.__L;P.stop=30;N11.tp(P.g.position.x+2,P.g.position.z+1.5)});await W(2500);await shot('08_다시_만남');
 R.greet=await E(()=>N11.st.greet);}
// 4. applause grain
await E(()=>{const L=N11.people().filter(P=>P.g.visible&&P.em8&&P.dir!=null);const a=N11.at();const near=L.filter(P=>Math.hypot(P.g.position.x-a.x,P.g.position.z-a.z)<10).slice(0,8);near.forEach((P,i)=>{P.stop=12;P.em8.clapAt=N11.at().t+.2+i*.3;P.em8.clap=8});return near.length});
await W(3000);await shot('09_박수_결');R.grain=await E(()=>N11.grain());
await W(5000);
R.cost=await E(()=>N11.cost());R.cfg=await E(()=>({rB:N11.rB,C:N11.C.length,coarse:matchMedia('(pointer:coarse)').matches}));R.st=await E(()=>JSON.parse(JSON.stringify(N11.st)));R.errs=errs;
require('fs').writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1).slice(0,6000));await b.close()})();
