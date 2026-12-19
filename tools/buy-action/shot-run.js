const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const file=process.argv[2],out=process.argv[3],steps=require(process.argv[4]);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({locale:'ko-KR',viewport:{width:+(process.env.VW||1000),height:+(process.env.VH||700)},isMobile:!!process.env.MOB,hasTouch:!!process.env.MOB});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.route('**/cdnjs.cloudflare.com/**',r=>r.fulfill({path:'/tmp/w/npm/package/build/three.min.js',contentType:'text/javascript'}));
await p.goto('http://localhost:8123/'+file+(process.env.HASH||''));await p.waitForTimeout(4000);

await p.screenshot({path:out+'/pre.png'});await p.locator('text='+(process.env.WHO||'여자 청년')).first().click();await p.waitForTimeout(8000);
await steps(p,out);await b.close()})();
