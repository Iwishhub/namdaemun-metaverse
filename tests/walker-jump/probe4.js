const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
for(const era of ['now','1950','1970','1897']){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(6000);
 const r=await p.evaluate(async(era)=>{const out={snap:[],tot:0,vis:0};for(let k=0;k<8;k++){await new Promise(r=>setTimeout(r,1500));let tot=0,vis=0;const eg=[];for(const n of npcs){if(!n.path)continue;const[x,z]=walkPos(n);const h=NOWALK.hit(x,z,era);if(h){tot++;if(n.g.visible){vis++;if(eg.length<4)eg.push([Math.round(x),Math.round(z),h.k,!!(n.stop>0),n.jpl==null?'-':n.jpl,crowd.includes(n)?'c':'n'].join(' '))}}}out.snap.push([tot,vis,eg])}
  return out},era);console.log(era,JSON.stringify(r).slice(0,900))}
await b.close()})();
