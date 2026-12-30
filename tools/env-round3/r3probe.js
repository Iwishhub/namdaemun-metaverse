// r3probe.js <site> <views.json> <idx> "x,y;x,y"  : 화면의 점(NDC)에 무엇이 그려졌는지
const {chromium}=require('playwright');const fs=require('fs');
const site=process.argv[2],views=JSON.parse(fs.readFileSync(process.argv[3])),v=views[+process.argv[4]],pts=process.argv[5].split(';').map(s=>s.split(',').map(Number));
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1280,height:720}});pg.on('pageerror',e=>console.log('PE '+e.message.slice(0,200)));
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/');await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.evaluate(v=>{ENV9.next=1e9;ENV9.spd=8;if(v.mode==='night')__dbg.night(true);if(v.era)__dbg.era(v.era);__dbg.pos.set(v.x,0,v.z);__dbg.set(v.yaw,v.pitch,v.dist)},v);await pg.waitForTimeout(v.era?9000:5000);
const r=await pg.evaluate(pts=>{const T=__dbg.THREE,rc=new T.Raycaster(),out=[];__dbg.camera.updateMatrixWorld(true);for(const p of pts){rc.setFromCamera(new T.Vector2(p[0],p[1]),__dbg.camera);const L=[];__dbg.scene.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh){let q=o,vis=true;while(q){if(!q.visible)vis=false;q=q.parent}if(vis&&o.layers.mask!==0)L.push(o)}});
 const h=rc.intersectObjects(L,false).slice(0,3).map(i=>{const o=i.object,m=Array.isArray(o.material)?o.material[0]:o.material;let ch=[],q=o;while(q&&ch.length<5){ch.push(q.name||q.type);q=q.parent}return {d:+i.distance.toFixed(1),p:i.point.toArray().map(v=>+v.toFixed(1)),ch:ch.join('<'),mt:m.type,col:m.color&&m.color.getHexString(),em:m.emissive&&m.emissive.getHexString(),ei:m.emissiveIntensity,map:!!m.map,tr:m.transparent?m.opacity:0,side:m.side,nv:o.geometry.attributes.position.count,inst:o.isInstancedMesh?o.count:0,ud:JSON.stringify(o.userData).slice(0,80)}});out.push({p,h})}return out},pts);
for(const o of r){console.log('@',o.p.join(','));for(const h of o.h)console.log('   ',JSON.stringify(h))}
await b.close()})();
