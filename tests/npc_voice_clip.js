const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const reqs=[];p.on('request',r=>{if(r.url().includes('vox/'))reqs.push(r.url())});
await p.route(/cdnjs/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js'}));
await p.route(/fonts\.|emqx/,r=>r.abort());
await p.goto('http://localhost:8817/index.html');await p.waitForTimeout(4000);
await p.click('button[data-l=ko]');await p.waitForTimeout(1500);
await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const r=await p.evaluate(async()=>{const ab=await (await fetch('vox/ko.mp3?v=154')).arrayBuffer();const AC=new OfflineAudioContext(1,24000,24000);const out={size:ab.byteLength};
 const M={'다시 일어서야지요':0,'깡통 하나라도 팔아야지':0};const src=document.documentElement.innerHTML;
 for(const t in M){const m=src.match(new RegExp(t+'":\\{"fa":\\[(\\d+),(\\d+)\\],"ma":\\[(\\d+),(\\d+)\\]'));const n=m.slice(1).map(Number);
  for(const [k,o,l] of [['fa',n[0],n[1]],['ma',n[2],n[3]]]){const a=await AC.decodeAudioData(ab.slice(o,o+l));out[t+k]=a.duration.toFixed(2)}}
 return out});
console.log(JSON.stringify(r),'ver',await p.textContent('#ver'),'reqs',reqs,'errs',errs.slice(0,5));await b.close()})();
