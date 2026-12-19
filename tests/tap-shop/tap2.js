const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp/tap2';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ph=!!process.env.PHONE;const ctx=await b.newContext(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+process.env.PORT+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(6000);
const W=ph?390:1280,H=ph?844:720;const res={empty:[0,0],front:[0,0],marker:[0,0]};const ex=[];
const card=()=>p.evaluate(()=>{const c=document.querySelector('#card');return c&&!c.hidden?((c.querySelector('h2')||c).textContent||'').slice(0,16):''});
const close=()=>p.evaluate(()=>{const c=document.querySelector('#card');if(c)c.hidden=true});
const tap=async(x,y)=>{await close();await p.mouse.move(x,y);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(700);return card()};
// shops on edges, spread over the map
const S=await p.evaluate(()=>__T.shops().map((s,i)=>[i,s.px,s.pz,!!s.edge,s.n]).filter(s=>s[3]).filter((s,i)=>i%23===0).slice(0,+(window.__N||8)));
for(const [i,x,z,,name] of S){
 // stand 6 m out in the street, facing the shop front
 const o=await p.evaluate(([i])=>{const s=__T.shops()[i],n=s.edge.n;const px=s.px+n[0]*5,pz=s.pz+n[1]*5;N11.tp(px+n[1]*1.5,pz-n[0]*1.5,Math.atan2(-n[0],-n[1]));return 1},[i]);
 await p.waitForTimeout(1800);
 const pr=await p.evaluate(([i])=>{const s=__T.shops()[i],c=__T.cam(),V=__T.V,n=s.edge.n;const P=(x,y,z)=>{const v=new V(x,y,z).project(c);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,v.z]};
   return{front:P(s.px-n[0]*1.7,1.6,s.pz-n[1]*1.7),street:P(s.px+n[0]*4.5+n[1]*3,0,s.pz+n[1]*4.5-n[0]*3),street2:P(s.px+n[0]*3+n[1]*-2,0,s.pz+n[1]*3-n[0]*-2)}},[i]);
 for(const k of ['street','street2']){const [sx,sy,sz]=pr[k];if(sz>1||sx<10||sx>W-10||sy<70||sy>H-120)continue;const c=await tap(sx,sy);res.empty[0]++;if(c){res.empty[1]++;ex.push(['empty',name,c])}}
 {const [sx,sy,sz]=pr.front;if(!(sz>1||sx<10||sx>W-10||sy<70||sy>H-120)){const c=await tap(sx,sy);res.front[0]++;if(c)res.front[1]++;else ex.push(['front-miss',name]);if(c&&c!==name.slice(0,16))ex.push(['front-other',name,c])}}
}
// place pins
const M=await p.evaluate(()=>__T.mk().map((m,i)=>[i,m.position.x,m.position.z,m.userData.f&&m.userData.f.name]).filter((m,i)=>i%5===0).slice(0,6));
for(const [i,x,z,name] of M){await p.evaluate(([x,z])=>N11.tp(x+7,z+7,Math.atan2(-7,-7)),[x,z]);await p.waitForTimeout(1800);
 const q=await p.evaluate(i=>{const m=__T.mk()[i],v=m.position.clone().project(__T.cam());return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,v.z,m.visible]},i);if(q[2]>1||!q[3]||q[0]<10||q[0]>W-10||q[1]<70||q[1]>H-120)continue;
 const c=await tap(q[0],q[1]);res.marker[0]++;if(c)res.marker[1]++;else ex.push(['marker-miss',name])}
await p.screenshot({path:OUT+'/last.jpg',quality:70,type:'jpeg'});
console.log(JSON.stringify(res),JSON.stringify(ex.slice(0,12)));console.log('errs',errs.slice(0,3));await b.close()})();
