// leak.js <site> <era csv> : open with a saved era, list objects whose visibility changes when the same era is applied again
const {chromium,devices}=require('playwright');const fs=require('fs');
const [site,eras,shot]=process.argv.slice(2);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const e of eras.split(',')){const ctx=await b.newContext({...devices['Galaxy S9+'],deviceScaleFactor:1});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',x=>errs.push('PE '+x.message.slice(0,200)));
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(e=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-era',JSON.stringify(e))},e);
await pg.goto('http://localhost:8765/'+site+'/',{timeout:180000});await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(6000);
const snap=()=>pg.evaluate(()=>{const o={};__dbg.scene.children.forEach((c,i)=>{o[i]=c.visible});return o});
const shotF=async n=>{if(!shot)return;const u=await pg.evaluate(()=>{const T=__dbg.THREE,R=__dbg.renderer,sz=R.getSize(new T.Vector2()),cam=new T.PerspectiveCamera(60,sz.x/sz.y,.1,900);cam.position.set(-172,2.4,-22);cam.lookAt(-162,5,-52);cam.updateMatrixWorld(true);R.render(__dbg.scene,cam);return R.domElement.toDataURL('image/jpeg',.85)});fs.mkdirSync(shot,{recursive:true});fs.writeFileSync(`${shot}/${site}_${e}_${n}.jpg`,Buffer.from(u.split(',')[1],'base64'))};
await pg.evaluate(()=>{ENV9.next=1e9});await shotF('load');
const A=await snap();await pg.evaluate(e=>{__dbg.era(e==='now'?'1970':'now');__dbg.era(e)},e);await pg.waitForTimeout(2500);const B=await snap();await shotF('again');
const d=await pg.evaluate(([A,B])=>{const L=[];__dbg.scene.children.forEach((c,i)=>{if(A[i]!==undefined&&A[i]!==B[i]){const bb=new __dbg.THREE.Box3().setFromObject(c),s=bb.isEmpty()?'':[bb.min.x,bb.min.z,bb.max.x,bb.max.z].map(v=>v.toFixed(0)).join(',');L.push([i,c.type,c.name,c.isInstancedMesh?'inst'+c.count:'',c.children.length,'load:'+A[i],'again:'+B[i],s].join(' '))}});return L},[A,B]);
console.log('==',site,e,'era now',await pg.evaluate(()=>__ev('era')),'diff',d.length,'\n '+d.join('\n '),errs.slice(0,3));await ctx.close()}
await b.close()})();
