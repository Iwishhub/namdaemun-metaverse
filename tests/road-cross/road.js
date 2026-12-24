// who stands or walks on the carriageway (not on a crosswalk), by kind, around the gate plaza / stage
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT||'/tmp/road';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
await p.evaluate(()=>{window.__R=__EV2('(()=>({onRoad,onCrosswalk:(x,z)=>CW.some(([a,b],i)=>(i||era!=="1970")&&segDist(x,z,a,b)[0]<2.3),CW,crossers,EV9:typeof EV9!=="undefined"?EV9:null,e9Ev:typeof e9Ev==="function"?e9Ev:null,G2W,idlers,EWALK,plazaWalkers,emoPeople:typeof emoPeople==="function"?emoPeople:null}))()')});
const scan=async(tag,sec,setup)=>{return await p.evaluate(async([tag,sec,setup])=>{const R=__R;if(setup)eval(setup);const A=__T.A();const hits={};const where={};const t0=performance.now();let n=0;
 while(performance.now()-t0<sec*1000){await new Promise(r=>setTimeout(r,300));n++;const seen=new Set();
  const lists=[['npc',A.npcs],['idler',R.idlers],['ewalk',R.EWALK],['plaza',R.plazaWalkers],['emo',R.emoPeople?R.emoPeople():[]]];
  for(const[k,L]of lists)for(const P of L){if(!P||seen.has(P)||!P.g||!P.g.visible||R.crossers.includes(P)||P===__P().player)continue;seen.add(P);const g=P.g.position;if(Math.hypot(g.x-__P().pos.x,g.z-__P().pos.z)>70)continue;if(R.onRoad(g.x,g.z)&&!R.onCrosswalk(g.x,g.z)){const kk=k+(P.ev9?':ev9':'')+(P.e9x?':extra':'')+(P.ds14?':ds14':'')+(P.dg10?':dg10':'')+(P.act?':'+P.act:'')+(P.czO||P.czT?':rite':'');hits[kk]=(hits[kk]||0)+1;if(!where[kk])where[kk]=[Math.round(g.x),Math.round(g.z)]}}}
 return{tag,samples:n,hits,where}},[tag,sec,setup])};
const R=[];
await p.evaluate(()=>{const [x,z]=__R.G2W(-86,3);N11.tp(x,z+6)});await p.waitForTimeout(3000);
R.push(await scan('stage-idle',40));
R.push(await scan('stage-busk',40,"if(R.e9Ev)R.e9Ev('busk')"));
R.push(await scan('stage-ds14',60,"try{DS14.go()}catch(e){}"));
await p.evaluate(()=>N11.tp(-100,-30));await p.waitForTimeout(3000);
R.push(await scan('gate-idle',40));
R.push(await scan('gate-rite',60,"try{cerCall&&cerCall()}catch(e){};try{startCer&&startCer()}catch(e){}"));
for(const r of R)console.log(JSON.stringify(r));fs.writeFileSync(OUT+'/result.json',JSON.stringify({R,errs},null,1));console.log('errs',errs.slice(0,3));await b.close()})();
