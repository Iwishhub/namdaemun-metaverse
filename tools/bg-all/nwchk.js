const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];
pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,200)));pg.on('console',m=>{if(/NW18|BG17|AL17/.test(m.text()))errs.push(m.text().slice(0,300))});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+process.argv[2]+'/#nowalk=show',{timeout:180000});await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(4000);
await pg.addStyleTag({content:'body>*:not(#stage){visibility:hidden!important}#stage{visibility:visible!important}'});
const out=process.argv[3];fs.mkdirSync(out,{recursive:true});
const V={'1897':[[-176,30,-6,-176,0,-6],[-173,7,1,-173,0,-3],[38,26,-46,38,0,-46.01],[-122,18,-24,-122,0,-24.01],[5,22,-71,5,0,-71.01]],'1950':[[60,26,-86,60,0,-86.01],[5,22,-71,5,0,-71.01],[92,24,-51,92,0,-51.01]],'1970':[[31,26,-30,31,0,-30.01],[5,22,-71,5,0,-71.01],[62,24,0,62,0,.01]],'now':[[-19,22,1,-19,0,1.01],[17,22,119,17,0,119.01]]};
for(const era of ['1897','1950','1970','now']){await pg.evaluate(e=>__dbg.era(e),era);await pg.waitForTimeout(era==='now'?4000:9000);
 const info=await pg.evaluate(e=>JSON.stringify({n:NOWALK.n[e],v:NOWALK.v,err:NOWALK.err,cnt:NOWALK.filter(r=>r.era===e).length,byk:NOWALK.filter(r=>r.era===e).reduce((a,r)=>(a[r.k]=(a[r.k]||0)+1,a),{}),big:NOWALK.filter(r=>r.era===e&&r.k!=='prop').sort((a,b)=>b.hw*b.hd-a.hw*a.hd).slice(0,6).map(r=>[r.k,r.x,r.z,r.hw,r.hd])}),era);console.log(era,info);
 let i=0;for(const c of V[era]){const u=await pg.evaluate(c=>{NOWALK.show();const T=__dbg.THREE,R=__dbg.renderer,cam=new T.PerspectiveCamera(60,1280/720,.1,900);cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5]);cam.updateMatrixWorld(true);__dbg.pos.set(c[0]+40,0,c[2]+40);R.render(__dbg.scene,cam);return R.domElement.toDataURL('image/jpeg',.88)},c);fs.writeFileSync(`${out}/${era}_${i++}.jpg`,Buffer.from(u.split(',')[1],'base64'))}}
console.log('errs',errs.slice(0,6));fs.writeFileSync(out+'/nowalk.json',await pg.evaluate(()=>JSON.stringify(NOWALK)));await b.close()})();
