// signchk.js <site> : 1950·1970 벽 간판의 삼각형마다 '앞면에서 글자가 바로 읽히는가'를 셈. 앞면 법선 N, 글자 가로 방향 T(u 증가), 세로 방향 B(v 증가)일 때 (T×B)·N>0 이면 앞에서 바로 읽힘.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:900,height:560}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
await p.goto('http://localhost:8765/'+process.argv[2]+'/',{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(4000)}
for(const e of ['1950','1970']){await p.evaluate(e=>__dbg.era(e),e);await p.waitForTimeout(3500)}
const r=await p.evaluate(()=>__ev(`(()=>{const out={};for(const id of ['1950','1970']){const g=ERA_G[id],L=[];if(!g){out[id]=[{none:1}];continue}g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.material||!o.material.isMeshLambertMaterial||!o.material.map)return;const im=o.material.map.image;if(!im||im.width<512||!o.geometry.attributes.uv)return;
  const P=o.geometry.attributes.position,U=o.geometry.attributes.uv,I=o.geometry.index,nt=(I?I.count:P.count)/3;let ok=0,bad=0,up=0,ymin=1e9,ymax=-1e9;const v=i=>new THREE.Vector3(P.getX(i),P.getY(i),P.getZ(i));
  for(let t=0;t<nt;t++){const a=I?I.getX(t*3):t*3,b=I?I.getX(t*3+1):t*3+1,c=I?I.getX(t*3+2):t*3+2,pa=v(a),e1=v(b).sub(pa),e2=v(c).sub(pa),du1=U.getX(b)-U.getX(a),dv1=U.getY(b)-U.getY(a),du2=U.getX(c)-U.getX(a),dv2=U.getY(c)-U.getY(a),det=du1*dv2-du2*dv1;if(!det)continue;
   const T=e1.clone().multiplyScalar(dv2).addScaledVector(e2,-dv1).divideScalar(det),B=e2.clone().multiplyScalar(du1).addScaledVector(e1,-du2).divideScalar(det),N=e1.clone().cross(e2);if(T.clone().cross(B).dot(N)>0)ok++;else bad++;if(B.y>0)up++;ymin=Math.min(ymin,pa.y);ymax=Math.max(ymax,pa.y)}
  L.push({tri:nt,ok,bad,up,side:o.material.side,img:im.width+'x'+im.height,y:[+ymin.toFixed(1),+ymax.toFixed(1)]})});out[id]=L}return JSON.stringify(out)})()`));
const R=JSON.parse(r);for(const k in R)for(const o of R[k])console.log(k,JSON.stringify(o));await b.close()})();
