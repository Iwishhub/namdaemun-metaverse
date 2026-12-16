const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const job=process.argv[2],out=process.argv[3];const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=4096']});const p=await b.newPage();
p.on('pageerror',e=>console.log('E:',e.message));p.on('crash',()=>console.log('CRASH'));p.on('console',m=>{const t=m.text();if(!/GL Driver/.test(t))console.log('C:',t)});
await p.goto('http://localhost:8766/bake.html#'+job);await p.waitForFunction(()=>window.DONE,null,{timeout:1800000,polling:2000});
const n=await p.evaluate(()=>{console.log(LOG.join('\n'));return OUT.length});const fd=fs.openSync(out,'w');fs.writeSync(fd,'[');
for(let i=0;i<n;i++){const s=await p.evaluate(i=>{const s=JSON.stringify(OUT[i]);OUT[i]=null;return s},i);fs.writeSync(fd,(i?',':'')+s)}fs.writeSync(fd,']');fs.closeSync(fd);await b.close()})();
