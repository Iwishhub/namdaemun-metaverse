// 1897 호출 내역: 장소 도착 화면에서 보이는 메시를 큰 무리별로 셈
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:1100,height:680}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
await p.goto('http://localhost:8765/'+process.argv[2]+'/',{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(4000)}
const era=process.argv[3]||'1897';await p.evaluate(e=>__dbg.era(e),era);await p.waitForTimeout(4000);
const pl=await p.evaluate(()=>NDMGame.places());
for(const [id,name] of pl){await p.evaluate(i=>NDMGame.go(i),id);await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{const {scene,camera,renderer,THREE}=__dbg;const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  const G={};let tot=0,sh=0;const sp=new THREE.Sphere();
  scene.traverseVisible(o=>{if(!(o.isMesh||o.isLine||o.isPoints||o.isSprite))return;let vis=true;if(o.frustumCulled&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();sp.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);vis=fr.intersectsSphere(sp)}
   // 무리 이름: 장면 바로 아래 조상 + 특징
   let a=o,chain=[];while(a.parent&&a.parent!==scene){a=a.parent;chain.push(a)}
   const top=a;let key=(top.name||top.type)+(top.userData&&top.userData.npc?':npc':'')+'|kids'+Math.min(top.children.length,99>top.children.length?top.children.length:99);
   if(o.isSkinnedMesh)key='skinned';else if(top.children.length>200)key='BIG:'+top.children.length+':'+(chain.length>1?(chain[chain.length-2].name||chain[chain.length-2].type)+chain[chain.length-2].children.length:'direct');
   else if(top===o)key='solo:'+(o.isInstancedMesh?'inst':o.geometry.type);
   else key='grp'+(chain.length)+':'+(o.geometry&&o.geometry.type);
   const n=Array.isArray(o.material)?o.material.length:1;G[key]=G[key]||[0,0,0];G[key][2]++;if(vis){G[key][0]+=n;tot+=n}if(o.castShadow){G[key][1]+=n;sh+=n}});
  return {calls:renderer.info.render.calls,tot,sh,G:Object.entries(G).sort((x,y)=>(y[1][0]+y[1][1])-(x[1][0]+x[1][1])).slice(0,14)}});
 console.log(name,'info.calls',r.calls,'inFrustum',r.tot,'shadowCasters(all)',r.sh);for(const [k,v] of r.G)console.log('   ',k,'vis',v[0],'shadow',v[1],'meshes',v[2])}
await b.close()})();
