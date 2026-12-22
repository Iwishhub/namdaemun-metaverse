// Dumps two bodies exactly as the running game shows them (all runtime fixes applied), for the side-by-side test page.
// node dump-current.js <three.min.js r128> <out.json>
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');const [,,THREEJS,OUT]=process.argv;const REPO=path.resolve(__dirname,'../..');
let html=fs.readFileSync(REPO+'/index.html','utf8').replace('// ---------- loop ----------','window.__E=s=>eval(s);\n// ---------- loop ----------').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','file://'+THREEJS);
const page=REPO+'/.charlab.html';fs.writeFileSync(page,html);
const LIB=`window.cdump=function(P){const g=P.g,S=P.ncSkel.bones;g.scale.setScalar(1);g.position.set(0,0,0);g.rotation.set(0,0,0);P.b.position.set(0,0,0);P.b.rotation.set(0,0,0);P.head.rotation.set(0,0,0);S.forEach(b=>b.rotation.set(0,0,0));P.b.updateMatrixWorld(true);g.updateMatrixWorld(true);
 const B=[...S,P.head],inv=B.map(b=>new THREE.Matrix4().copy(b.matrixWorld).invert()),out={bones:B.map((b,i)=>({p:B.indexOf(b.parent),t:b.position.toArray()})),m:[]};
 g.traverse(o=>{if(!o.isMesh||o.visible===false||!o.geometry)return;for(let q=o.parent;q&&q!==g;q=q.parent)if(q.visible===false)return;const G=o.geometry,A=G.attributes;if(!A.position||A.position.count<3)return;
  const e={k:o.userData.nc8||'',c:'#'+o.material.color.getHexString(),i:G.index?Array.from(G.index.array):Array.from({length:A.position.count},(_,i)=>i),side:o.material.side,op:o.material.polygonOffset?[o.material.polygonOffsetFactor,o.material.polygonOffsetUnits]:null};
  const r=(a,k)=>Array.from(a,x=>Math.round(x*k)/k);if(A.uv)e.uv=r(A.uv.array,1e4);
  if(o.isSkinnedMesh){const n=A.position.count;e.si=[];e.sw=[];for(let i=0;i<n;i++)for(const f of['getX','getY','getZ','getW']){e.si.push(A.skinIndex[f](i));e.sw.push(Math.round(A.skinWeight[f](i)*1e3)/1e3)}e.p=r(A.position.array,1e5);e.n=A.normal?r(A.normal.array,1e3):null}
  else{let q=o;while(q&&B.indexOf(q)<0)q=q.parent;if(!q)return;const bi=B.indexOf(q),M=new THREE.Matrix4().multiplyMatrices(inv[bi],o.matrixWorld),X=G.clone();X.applyMatrix4(M);e.b=bi;e.p=r(X.attributes.position.array,1e5);e.n=X.attributes.normal?r(X.attributes.normal.array,1e3):null}
  if(o.material.map&&o.material.map.image){const im=o.material.map.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);e.map=c.toDataURL()}
  out.m.push(e)});return out};1`;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
try{const c=await b.newContext({viewport:{width:640,height:400}});await c.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-era','"now"');localStorage.setItem('ndm-avatar','"ba"')});
const p=await c.newPage();p.on('pageerror',x=>console.log('ERR',x.message));await p.goto('file://'+page,{waitUntil:'commit'});
await p.waitForFunction(()=>window.__E&&__E('typeof player!=="undefined"&&!!player'),null,{timeout:60000});
await p.evaluate(s=>{__E(s)},LIB);
await p.evaluate(()=>__E(`window.HP=person('#f3eee2','#7a2a3a',1,true,false,{v:'f2'});HP.g.position.set(player.g.position.x+2,player.g.position.y,player.g.position.z);ncEraBody(HP,'hf1');(window.crowd||[]).push&&1`));
await p.waitForTimeout(7000);
const r=await p.evaluate(()=>__E(`try{ws12Sweep(HP.g);sk12Sweep(HP.g);typeof hk12Sweep==='function'&&hk12Sweep(HP.g)}catch(e){}const CD={man:cdump(player),woman:cdump(HP)};try{const c=HP.eb8.m.find(m=>m.isSkinnedMesh&&m.geometry.attributes.position.count>200&&m.material.color.getHexString()===HP.bm.color.getHexString());const g=ncChimaSit(c.geometry,HP),i=HP.eb8.m.indexOf(c);CD.sit={i:CD.woman.m.findIndex(m=>m.c==='#'+HP.bm.color.getHexString()&&m.si&&m.i.length===c.geometry.index.count),p:Array.from(g.attributes.position.array,x=>Math.round(x*1e4)/1e4),n:Array.from(g.attributes.normal.array,x=>Math.round(x*1e3)/1e3),si:Array.from(g.attributes.skinIndex.array),sw:Array.from(g.attributes.skinWeight.array,x=>Math.round(x*1e3)/1e3)}}catch(e){CD.err=e.message}JSON.stringify({ver:(document.documentElement.innerHTML.match(/v10\\.\\d+/g)||[]).pop(),nc:player.nc,sh13:!!player.sh13,man:CD.man,woman:CD.woman,sit:CD.sit,err:CD.err})`));
fs.writeFileSync(OUT,r);const o=JSON.parse(r);console.log(o.ver,o.nc,o.sh13,'sit mesh',o.sit&&o.sit.i,o.err||'');for(const k of['man','woman'])console.log(k,o[k].bones.length,o[k].m.length,'tris',o[k].m.reduce((s,m)=>s+m.i.length/3,0),o[k].m.map(m=>m.k+':'+m.i.length/3).join(' '))}
finally{await b.close();fs.unlinkSync(page)}})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
