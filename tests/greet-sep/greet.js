const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp/greet';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+process.env.PORT+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const ERAS=(process.env.ERAS||'1970,now,1897').split(',');const res={};
for(const era of ERAS){await p.evaluate(e=>__T.era(e),era);await p.waitForTimeout(3000);
 for(const kind of ['npcs','plazaWalkers','EWALK']){
 for(let k=0;k<+(process.env.K||3);k++){
  const ok=await p.evaluate(([kind,k])=>{const L=__T.A()[kind].filter(n=>n.g.visible&&!n.sit8&&(kind!=='npcs'||!(n.stop>0)));const n=L[(k*5+3)%Math.max(1,L.length)];if(!n)return 0;const g=n.g.position,a=n.g.rotation.y;const x=g.x+Math.sin(a)*1.8,z=g.z+Math.cos(a)*1.8;N11.tp(x,z,Math.atan2(g.x-x,g.z-z));window.__n=n;return 1},[kind,k]);if(!ok)continue;
  await p.waitForTimeout(400);
  const tr=await p.evaluate(async(talk)=>{const n=__n;__T.g(n,talk);const out=[];let pv=[n.g.position.x,n.g.position.z];for(let i=0;i<16;i++){await new Promise(r=>setTimeout(r,250));const g=n.g.position,dx=g.x-pv[0],dz=g.z-pv[1],d=Math.hypot(dx,dz);pv=[g.x,g.z];
    // facing as drawn: rotation is restored after render, so read the intended facing toward the player
    const fx=Math.sin(n.g.rotation.y),fz=Math.cos(n.g.rotation.y),dot=d>.01?(dx*fx+dz*fz)/d:0;out.push([+d.toFixed(2),+dot.toFixed(2),+(n.__sp||0).toFixed(2)])}return out},k%2===1);
  const moved=tr.slice(0,12).filter(r=>r[0]>.08);const back=tr.filter(r=>r[0]>.08&&r[1]<-.3).length;
  const key=era+':'+kind;res[key]=res[key]||{n:0,movedDuring:0,back:0};res[key].n++;res[key].movedDuring+=moved.length;res[key].back+=back;res[key].tr=(res[key].tr||[]);res[key].tr.push(tr.map(r=>r[0]).join(' '));
  if(k===0)await p.screenshot({path:OUT+'/'+era+'-'+kind+'.jpg',quality:70,type:'jpeg'});
 }}}
console.log(JSON.stringify(res));console.log('errs',errs.slice(0,3));await b.close()})();
