const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:8821/index.html#n11');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const W=ms=>p.waitForTimeout(ms);
await E(()=>__T.era('1897'));await W(5000);
const R={spots:[]};
for(const sp of ['plaza','market']){
 if(sp==='plaza'){const pc=await E(()=>__T.pc());await E(([x,z,gu])=>N11.tp(x+gu[0]*8,z+gu[1]*8),[pc.c[0],pc.c[1],pc.gu])}
 else{const S=await E(()=>{const L=N11.people().filter(P=>P.g.visible);let best=null,bn=0;for(const P of L){const x=P.g.position.x,z=P.g.position.z;let n=0;for(const Q of L)if(Math.hypot(Q.g.position.x-x,Q.g.position.z-z)<12)n++;if(n>bn){bn=n;best=[x,z]}}return{best,bn}});await E(([x,z])=>N11.tp(x+2,z+2),S.best)}
 let over=0,slide=0,ov=[];const prev={};
 for(let i=0;i<24;i++){await W(2500);const r=await E(()=>{const A=__T.A(),L=[];for(const k in A)for(const q of A[k])if(q&&q.g&&q.g.visible&&q.g.parent)L.push(q);const P=N11.at();let o=0;const pr=[];
  const near=L.filter(q=>Math.hypot(q.g.position.x-P.x,q.g.position.z-P.z)<25);
  for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){const a=near[i].g.position,c=near[j].g.position;if(Math.hypot(a.x-c.x,a.z-c.z)<.3&&!near[i].sit8&&!near[j].sit8){o++;pr.push([+a.x.toFixed(1),+a.z.toFixed(1)])}}
  return{n:near.length,o,pr:pr.slice(0,3),sum:N12.sum(),chk:N11.chk(),nan:N11.people().filter(P=>P.head&&!isFinite(P.head.rotation.y)).length}});
  over+=r.o;if(r.o)ov.push(r.pr);if(i===8||i===20)await p.screenshot({path:`${OUT}/1897_${sp}_${i}.png`});R.last=r}
 R.spots.push({sp,over,ov:ov.slice(0,4),last:R.last})}
R.errs=errs;fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R).slice(0,2500));await b.close()})();
