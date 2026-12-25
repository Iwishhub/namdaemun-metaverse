// brk2.js <site> <era> [placeIndexCsv] : 실제 그리기(renderBufferDirect)를 20프레임 동안 세어 무리별로 나눔 (그림자 패스/본 패스)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:1100,height:680}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'))});await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
await p.goto('http://localhost:8765/'+process.argv[2]+'/'+(process.env.BHASH||''),{timeout:180000});await p.waitForTimeout(6000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await p.waitForTimeout(4000)}
const era=process.argv[3]||'1897';await p.evaluate(e=>__dbg.era(e),era);await p.waitForTimeout(4000);
if(process.env.NIGHT)await p.evaluate(()=>__dbg.night(true));if(process.env.PRE)await p.evaluate(s=>__ev(s),process.env.PRE);
const pl=await p.evaluate(()=>NDMGame.places());const want=(process.argv[4]||'0').split(',').map(Number);
for(const wi of want){const [id,name]=pl[wi];await p.evaluate(i=>NDMGame.go(i),id);await p.waitForTimeout(3000);
 const r=await p.evaluate(()=>new Promise(res=>{const {scene,renderer}=__dbg;const o0=renderer.renderBufferDirect,G={},T={};let fr=0,tot=0,tri=0;
  const nm=o=>{let a=o,ch=[];while(a&&a.parent&&a.parent!==scene){ch.push(a);a=a.parent}const top=a,idx=scene.children.indexOf(top);
   let k=(top.name||top.type)+'#'+idx;if(top!==o){const sec=ch[ch.length-1];k+='/'+(sec.name||sec.type)}return k};
  renderer.renderBufferDirect=function(cam,sc,geo,mat,obj,grp){const sh=mat.isMeshDepthMaterial||mat.isMeshDistanceMaterial;const k=(sh?'S ':'M ')+(obj.isSkinnedMesh?'skinned':obj.isInstancedMesh?'inst:'+nm(obj):nm(obj)+':'+(obj.name||obj.geometry.type));
   G[k]=(G[k]||0)+1;tot++;const dr=geo.drawRange,cnt=geo.index?geo.index.count:geo.attributes.position?geo.attributes.position.count:0;const n=Math.min(cnt,dr.count===Infinity?cnt:dr.count)/3*(obj.isInstancedMesh?obj.count:1);{const tk=(sh?'S':'M')+(obj.isSkinnedMesh?'p':'');T[tk]=(T[tk]||0)+n}return o0.apply(this,arguments)};
  const step=()=>{if(++fr<20)return requestAnimationFrame(step);renderer.renderBufferDirect=o0;const L=Object.entries(G).map(([k,v])=>[k,+(v/20).toFixed(1)]).sort((a,b)=>b[1]-a[1]);res({tot:tot/20,tri:{S:Math.round((T.S||0)/20),M:Math.round((T.M||0)/20),Sp:Math.round((T.Sp||0)/20),Mp:Math.round((T.Mp||0)/20)},L:L.slice(0,+(window.__top||45)),rest:L.slice(45).reduce((s,x)=>s+x[1],0)})};requestAnimationFrame(step)}));
 console.log('== '+name+' 호출/프레임 '+r.tot.toFixed(0)+' 삼각형(사람 빼고) 본 '+r.tri.M+' 그림자 '+r.tri.S+' / 사람 본 '+r.tri.Mp+' 그림자 '+r.tri.Sp);let sS=0,sM=0;for(const [k,v] of r.L){if(k[0]==='S')sS+=v;else sM+=v}console.log('  (위 45무리 중 그림자 '+sS.toFixed(0)+' 본 '+sM.toFixed(0)+', 나머지 '+r.rest.toFixed(0)+')');for(const [k,v] of r.L)console.log('  '+String(v).padStart(6)+'  '+k)}
await b.close()})();
