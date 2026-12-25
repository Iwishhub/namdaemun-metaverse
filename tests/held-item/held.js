// v12 item 4: things in hands leaving the hand (> 16 cm) at the present-era festival. Fixed 1/FPS steps of the game, every frame
// reads each new body's hand bone and its held things (after the game's own updates, nothing painted). env PL=fest SEC FPS ERA
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
if(process.env.ERA&&process.env.ERA!=='now'){await p.evaluate(e=>__T.era(e),process.env.ERA);await p.waitForTimeout(4000)}
await p.waitForFunction(()=>__EV2('typeof NB3!=="undefined"&&NB3.all5'),null,{timeout:100000}).catch(()=>{});
const FPS=+(process.env.FPS||60),SEC=+(process.env.SEC||20);
const out=await E(`(()=>{const FP=Object.fromEntries(FEAT.map(f=>[f.id,f]));const f=FP['${process.env.PL||'fest'}'];const q=openSpot(f.px!=null?f.px:f.x,f.pz!=null?f.pz:f.z);pos.x=q[0];pos.z=q[1];
window.requestAnimationFrame=()=>0;const now0=performance.now.bind(performance);let off=0;performance.now=()=>now0()+off;clock.getDelta=()=>{clock.elapsedTime+=1/${FPS};return 1/${FPS}};
const V=THREE.Vector3,stop={},G=new Map();let fr=0;const rr=renderer.render.bind(renderer);
scene.onBeforeRender=()=>{if(!fr)return;for(const P of NB3R){const X=P.nb3;if(!X||!X.root.visible||!X.seen||!X.B||!X.s)continue;let a=P.g,vis=true;while(a){if(!a.visible){vis=false;break}if(a===scene)break;a=a.parent}if(!vis)continue;
  for(let i=0;i<2;i++){const s=i?'L':'R',hb=X.B['hand'+s];if(!hb)continue;const rm=new THREE.Matrix4().multiplyMatrices(P.g.matrixWorld,X.root.matrix);const h=new V().setFromMatrixPosition(hb.matrixWorld).applyMatrix4(rm);
   const L=[...(X.s.held[i]||[]).map((c,j)=>['item'+s+j,c]),...(X.s.pole&&X.s.pole[i]?[['pole'+s,X.s.pole[i]]]:[])];
   for(const[n,c]of L){if(!c.visible)continue;let pa=c,cv=true;while(pa){if(!pa.visible){cv=false;break}if(pa===scene)break;pa=pa.parent}if(!cv)continue;const w=new V().setFromMatrixPosition(c.matrixWorld),d=w.distanceTo(h);
    let m=G.get(P);if(!m)G.set(P,m={});const r=m[n]||(m[n]={n:0,sum:0,mx:0,big:0,fmx:0,D:0,cur:'',act:''});r.n++;r.sum+=d;if(d>r.mx){r.mx=d;r.fmx=fr;r.D=X.D;r.cur=X.cur;r.act=P.act||'';r.par=c.parent&&(c.parent===hb?'hand':c.parent.name||c.parent.type);r.k=X.s.kind&&X.s.kind[i]}if(d>.16)r.big++}}}
 throw stop};
let err=null;for(let i=1;i<=${SEC*FPS};i++){off+=1000/${FPS};const r=renderer.render;renderer.render=()=>{};try{tickBody()}catch(x){err=err||String(x.stack).slice(0,300)}renderer.render=r;fr=i;try{rr(scene,camera)}catch(x){if(x!==stop)err=err||String(x.stack).slice(0,300)}fr=0}
const o=[];for(const[P,m]of G)for(const k in m){const r=m[k];const avg=r.sum/r.n;o.push({i:NB3R.indexOf(P),nc:P.nc,act:r.act,k,avg:+avg.toFixed(3),mx:+r.mx.toFixed(3),big:r.big,n:r.n,D:+(+r.D).toFixed(1),cur:r.cur,par:r.par,fr:r.fmx,kind:r.k})}
o.sort((a,b)=>(b.mx-b.avg)-(a.mx-a.avg));return JSON.stringify({err,people:G.size,top:o.slice(0,12)})})()`);
console.log(out);console.log('errs',errs.slice(0,3));await b.close()})();
