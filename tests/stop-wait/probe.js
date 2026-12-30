const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
console.log(await p.evaluate(()=>__EV2(`(()=>{const S=PT30.S;window.__S=S;const s=S[0];pos.x=s.x+3;pos.z=s.z+3;return JSON.stringify({n:S.length,isArr:Array.isArray(S),k:Object.keys(s),xs:S.map(q=>[+q.x.toFixed(1),+q.z.toFixed(1),q.sh?1:0,q.r&&q.r.join('/')])})})()`)));
await p.waitForTimeout(6000);
console.log(await p.evaluate(()=>__EV2(`(()=>{const s=PT30.S[0];const P=s.w&&s.w[0];const A=PT30.arrive(s).slice(0,3).map(a=>[a.r,+a.t.toFixed(1),a.at]);
let em='';try{emote(P,'시험',2,0);em='ok'}catch(e){em=String(e)}
return JSON.stringify({w:s.w&&s.w.length,near:!!PT30.near,pk:P&&Object.keys(P),nb3:!!(P&&P.nb3),A,em,ux:s.ux,uz:s.uz,bus:!!s.bus,ry:P&&P.ry})})()`)));
await b.close()})();
