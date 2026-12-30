// screenshots: the two people at a stop, normal / watch / look / sigh (forced), new body
const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:800,height:500}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html',{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
await E(`(()=>{const S=PT30.S[2];window.__S=S;pos.x=S.x+3.5*S.uz-1.5*S.ux;pos.z=S.z-3.5*S.ux-1.5*S.uz;return 1})()`);await p.waitForTimeout(8000);
for(const a of ['none','watch','look','sigh']){
 await E(`(()=>{const S=__S;SW30.on=${a==='none'?0:1};for(const P of S.w){if(!P.sw30)continue;P.sw30.a='${a==='none'?'':a}';P.sw30.t1=performance.now()/1e3+1e6;P.sw30.nx=1e12}
  /* camera: look at the stop people */const P=S.w[0];if(window.cam8)0;return 1})()`).catch(e=>console.log(e.message));
 // hold the act at its full pose: t1 far in game time
 await E(`(()=>{const S=__S;const t=(typeof NOW==='function'?NOW():0);for(const P of S.w)if(P.sw30&&P.sw30.a){P.sw30.t1=1e9;P.sw30.nx=1e9}return 1})()`).catch(()=>{});
 await p.waitForTimeout(3500);
 await p.screenshot({path:OUT+'/stop-'+a+'.jpg',type:'jpeg',quality:80});
 console.log(a,await E(`JSON.stringify(__S.w.map(P=>({st:P.st,a:P.sw30&&P.sw30.a,ry:+P.g.rotation.y.toFixed(2),ax:+P.arms[0].rotation.x.toFixed(2),el:+P.arms[0].el.rotation.x.toFixed(2),vis:P.g.visible})))`))}
await b.close()})();
