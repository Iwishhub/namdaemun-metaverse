const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT||'/tmp/xw';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const R={};
for(const era of ['now','1970','1950']){if(era!=='now'){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(4000)}
 for(let i=0;i<60;i++){const s=await p.evaluate(()=>JP21P.sum());if(s.left===0&&s.scan>0)break;await p.waitForTimeout(1000)}
 R[era]=await p.evaluate(async(era)=>{const X=__EV2('({e9Spawn,onRoad,ds14Geo,walkPaths})');const out={};
  // runs found on paths (now includes road crossings)
  out.runs=[];for(const[w,Rr]of JP21P.B)for(const[s0,s1]of Rr){const[x,z]=walkPos({path:w,s:(s0+s1)/2,lat:0,dir:1});out.runs.push([+(s1-s0).toFixed(1),Math.round(x),Math.round(z)])}
  // spawn from targets beside roads: does the walk-in cross?
  const T=[[-201,11],[-205,0],[12,172],[-99,58],[-110,-38],[30,-150]];let bad=0,n=0;for(const[tx,tz]of T)for(let k=0;k<15;k++){const s=X.e9Spawn(tx,tz,18,26,0);n++;if(s&&XW25.cross(s[0],s[1],tx,tz))bad++}out.spawn={n,bad};
  // routes: across the big road behind the stage, and across 소월로 at the gate crosswalk
  out.r1=XW25.route(-225,-20,-201,11);out.r2=XW25.route(-125,-50,-95,-38);out.r3=XW25.route(-112,-55,-108,-30);
  // walkers on the road (off crosswalks), path walkers anywhere on the map by walkPos, 30 s
  let on=0,smp=0;const where={};const t0=performance.now();while(performance.now()-t0<30000){await new Promise(r=>setTimeout(r,500));smp++;for(const n of npcs){if(!n.path)continue;const[x,z]=walkPos(n);if(XW25.road(x,z)){on++;const k=Math.round(x/10)*10+','+Math.round(z/10)*10;where[k]=(where[k]||0)+1}}}
  out.onRoad={samples:smp,on,where:Object.entries(where).sort((a,b)=>b[1]-a[1]).slice(0,8)};out.st=XW25.st;out.sum=JP21P.sum();return out},era);
 console.log(era,JSON.stringify(R[era]).slice(0,1600))}
R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('errs',errs.slice(0,3));await b.close()})();
