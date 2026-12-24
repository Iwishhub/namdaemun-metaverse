const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(6000);
const E=(f,a)=>p.evaluate(f,a);const R={};const W=ms=>p.waitForTimeout(ms);
const SP={now:[30,-70],'1897':[20,-55],'1950':[40,-80],'1970':[40,-80]};
for(const era of (process.env.ERAS||'now,1897,1950,1970').split(',')){await E(e=>__T.era(e),era);await W(6000);await E(s=>N11.tp(s[0],s[1]),SP[era]);await W(5000);
 const r={};const samp=async(tag,n=6)=>{const c={};let near=0;for(let i=0;i<n;i++){await W(1500);const s=await E(()=>FX24.sum());near+=s.near;for(const k in s.faces)c[k]=(c[k]||0)+s.faces[k]}r[tag]={near,faces:c}};
 await E(()=>{FX24.on=0;MD18.force(.1,.5,'')});await W(3000);await samp('off');
 await E(()=>{FX24.on=1});await W(3000);await samp('calm');
 await E(()=>MD18.force(.85,.75,'up'));await W(6000);await samp('up');
 await E(()=>MD18.force(-.7,.2,'down'));await W(6000);await samp('down');
 await E(()=>MD18.force(.1,.5,''));await W(4000);
 // greet the nearest person and watch their face
 r.greet=await E(async()=>{const L=__T.A();const all=[...L.npcs,...L.idlers,...L.EWALK].filter(P=>P.g.visible&&P.nb3&&P!==__P().player&&!(P.act==='vend'));all.sort((a,b)=>a.g.position.distanceTo(__P().pos)-b.g.position.distanceTo(__P().pos));const n=all[0];if(!n)return'none';__G(n,0);const f=[];for(let i=0;i<14;i++){await new Promise(r=>setTimeout(r,700));f.push(FX24.face(n))}return f.join(',')});
 // a regular keeper
 r.reg=await E(async()=>{const V=__IDL().filter(P=>P.g.visible&&P.nb3&&(P.act==='vend'||P.act==='cook'||P.act==='staff'));if(!V.length)return'none';V.sort((a,b)=>a.g.position.distanceTo(__P().pos)-b.g.position.distanceTo(__P().pos));const v=V[0];for(let i=0;i<4;i++)__RPA(v,.25);N11.tp(v.g.position.x+2,v.g.position.z+2);const f=[];for(let i=0;i<14;i++){await new Promise(r=>setTimeout(r,700));f.push(FX24.face(v))}__RPA(v,-1);__RPA(v,.5);return f.join(',')});
 r.sulk=await E(async()=>{const V=__IDL().filter(P=>P.g.visible&&P.nb3&&(P.act==='vend'||P.act==='cook'||P.act==='staff'));if(V.length<2)return'none';V.sort((a,b)=>a.g.position.distanceTo(__P().pos)-b.g.position.distanceTo(__P().pos));const v=V[1];__RPA(v,-1);__RPA(v,.7);N11.tp(v.g.position.x+2,v.g.position.z-2);const f=[];for(let i=0;i<14;i++){await new Promise(r=>setTimeout(r,700));f.push(FX24.face(v))}__RPA(v,1);__RPA(v,-.3);return f.join(',')});
 r.sum=await E(()=>FX24.sum());R[era]=r;console.log(era,JSON.stringify(r))}
R.errs=errs.filter(e=>!/404/.test(e));fs.writeFileSync(OUT+'/result.json',JSON.stringify(R,null,1));console.log('errs',R.errs.slice(0,3));await b.close()})();
