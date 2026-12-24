// ROOT=<game folder with nb3/> THREE=<three r128 min.js> [ZS=near,far] [LV=0..3 body level] [SHOT=prefix] node measure.js <out.json> <phone|pc> <now|1897|1950|1970> <timing 0|1> <FP id,FP id> (list = show ids)
const {chromium}=require('playwright'),fs=require('fs');const ROOT=process.env.ROOT;
const serve=require('/mnt/project-files/namdaemun/ai-tester-daily/도구/serve.js');
const [,,OUT,DEV,ERA,TIM,PL]=process.argv;const PORT=9000+Math.floor(Math.random()*900);const T0=Date.now(),lg=m=>console.log(((Date.now()-T0)/1000).toFixed(0)+'s',DEV,ERA,m);
(async()=>{const srv=await serve(ROOT,PORT);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const phone=DEV==='phone';const c=await b.newContext(phone?{viewport:{width:412,height:860},hasTouch:true,isMobile:true,deviceScaleFactor:1}:{viewport:{width:1100,height:680}});
await c.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');const raf=window.requestAnimationFrame.bind(window);window.__q=[];window.__stop=0;window.requestAnimationFrame=cb=>{if(window.__stop){__q.push(cb);return 1}return raf(cb)};
 window.__steps=n=>{for(let i=0;i<n;i++){const q=__q;window.__q=[];for(const f of q)try{f(performance.now())}catch(e){window.__err=String(e)}}}});
await c.route('https://cdnjs.cloudflare.com/**',r=>r.fulfill({path:process.env.THREE,contentType:'text/javascript'}));await c.route(/fonts\.|abacus|counter/,r=>r.abort());await c.routeWebSocket(/.*/,w=>w.close());
const p=await c.newPage();p.on('pageerror',e=>lg('ERR '+e.message.slice(0,150)));const E=s=>p.evaluate(s=>window.__E(s),s);
await p.goto(`http://localhost:${PORT}/`,{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__E&&window.NB3,null,{timeout:120000});
await p.evaluate(()=>{window.__stop=1});await p.waitForTimeout(1500);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click({timeout:8000}).catch(()=>lg('no click'))}
await p.evaluate(()=>{const e=document.getElementById('loading');if(e)e.style.display='none'});
await E(`(()=>{st1Perf=()=>{};window.__prDown=1;NB3.auto=0;NB3.gv.lv=${process.env.LV||0};st1SetTier('hi','init');window.CULL=COARSE?70:110;
 window.__sz=(w,h)=>{renderer.setPixelRatio(1);renderer.setSize(w,h,false)};
 window.__tab={};window.__rec=0;const _r=renderer.renderBufferDirect;const own=new WeakMap();
 window.__kind=o=>{if(own.has(o))return own.get(o);let k='bg';for(let q=o;q;q=q.parent)if(window.__roots.has(q)){k='npc';if(window.__pl===q)k='me';break}own.set(o,k);return k};
 renderer.renderBufferDirect=function(cam,sc,g,m,o,gr){if(window.__rec){const i=renderer.info.render,c0=i.calls,t0=i.triangles;_r.apply(this,arguments);const k=__kind(o)+(__kind(o)==='npc'?(o.userData.nb3?'+body':'+acc'):'')+(cam===sun.shadow.camera?':sh':'');const T=__tab[k]=__tab[k]||[0,0];T[0]+=i.calls-c0;T[1]+=i.triangles-t0;return}return _r.apply(this,arguments)};
 window.__scan=()=>{const R=new Set(NB3R.map(P=>P.g));scene.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton){let q=o;while(q.parent&&q.parent!==scene)q=q.parent;if(q.children.length<60)R.add(q)}});window.__roots=R;window.__pl=player&&player.g};
})()`);
const [W,H]=phone?[412,860]:[1100,680];await p.evaluate(([w,h])=>__sz(w,h),[W>>2,H>>2]);
for(let i=0;i<60;i++){if(await E('!!NB3.all5'))break;await p.waitForTimeout(1000)}lg('bodies '+await E('!!NB3.all5'));
if(ERA!=='now'){await E(`setEra('${ERA}')`)}
const places=JSON.parse(await E('JSON.stringify(Object.keys(FP).slice(0,60))'));if(!PL||PL==='list'){console.log(JSON.stringify(places));await b.close();srv.close();return}
const out=[];
for(const id of PL.split(',')){await E(`(()=>{const f=FP['${id}'];const[x,z]=openSpot(f.px,f.pz);pos.set(x,0,z);window.__yaw=null})()`);
 await p.evaluate(()=>{for(let i=0;i<4;i++)__steps(1)});
 const pick=JSON.parse(await E(`(()=>{const D=${phone?46:60},pi=.7,x0=pos.x,z0=pos.z;let b=null;for(let r=0;r<=24;r+=4)for(let a=0;a<(r?8:1);a++){const x=x0+Math.cos(a*.785)*r,z=z0+Math.sin(a*.785)*r;if(!free(x,z))continue;let ok=1;for(let q=0;q<8;q++)if(!free(x+Math.cos(q*.785)*2.4,z+Math.sin(q*.785)*2.4))ok=0;if(!ok)continue;for(let y=0;y<12;y++){const Y=y*Math.PI/6;const t=new THREE.Vector3(x,1.45,z),d=new THREE.Vector3(Math.sin(Y)*Math.cos(pi),Math.sin(pi),Math.cos(Y)*Math.cos(pi));let c=0;try{c=camClear(t,d,D)}catch(e){}let np=0;for(const n of npcs){if(n.cd10h||(n.foreign&&era!=='now'))continue;const g=n.g.position,dx=g.x-x,dz=g.z-z,L=Math.hypot(dx,dz);if(L<50&&(-Math.sin(Y)*dx-Math.cos(Y)*dz)>L*.8)np++}const s=c-r*.25+Math.min(np,25);if(!b||s>b.s+.01)b={s,c,x,z,Y,r}}}pos.set(b.x,0,b.z);yaw=b.Y;window.__yaw=b.Y;return JSON.stringify(b)})()`));lg('spot '+JSON.stringify(pick));
 for(const [z,d,pi] of [['near',phone?6.2:5.4,.12],['mid',20,.45],['far',phone?46:60,.7]]){
  const run=async(n)=>{for(let i=0;i<n;i++){await p.evaluate(([d,pi])=>{__E((__yaw!=null?'yaw='+__yaw+';':'')+'dist='+d+';pitch='+pi+';perf.t=0;perf.n=0;window.CULL=COARSE?70:110');__steps(1)},[d,pi]);await p.waitForTimeout(12)}};
  if(process.env.ZS&&!process.env.ZS.includes(z))continue;
  await E('camD='+d+';dist='+d+';CG10.xr.out=CG10.xr.soft='+d+';CG10.xr.hold=0;CG10.xr.nar=0');await run(z==='near'?40:22);
  if(!process.env.NOWARM&&await E('!!NB3.look'))for(let j=0;j<4;j++){await run(10);await E('(()=>{const t=Date.now();while(Date.now()-t<3000&&NB3.walls()&&NB3.walls().wait)NB3.look()})()')}await E('__scan()');if(process.env.DIAG)console.log(await E(`(()=>{const o=[];camera.updateMatrixWorld();for(const P of NB3R){if(!P.nb3||!P.nb3.seen||P===player)continue;const X=P.nb3,g=new THREE.Vector3().setFromMatrixPosition(P.g.matrixWorld);const r=NB3.why&&NB3.why(P,X);o.push([+g.x.toFixed(0),+g.y.toFixed(1),+g.z.toFixed(0),+(X.s.wide||0).toFixed(1),+(X.s.high||0).toFixed(1),P.g.parent===scene?1:0,CG10.los(camera.position,g.clone().setY(1.2),0)?'see':'hid',r])}return o.map(x=>x.join(' ')).join('\\n')})()`));if(process.env.WHO)console.log(await E(`(()=>{const c={};const _r=renderer.renderBufferDirect;renderer.renderBufferDirect=function(cam,sc,g,m,o,gr){if(__kind(o)==='npc'&&!o.userData.nb3){const k=[g.type,m.type,g.attributes.position.count,o.name,JSON.stringify(o.userData).slice(0,60),cam===sun.shadow.camera].join('|');c[k]=(c[k]||0)+1}_r.apply(this,arguments)};renderer.render(scene,camera);renderer.renderBufferDirect=_r;return JSON.stringify(c)+' un '+NB3.un+' '+JSON.stringify(NB3.walls())})()`));
  // two consecutive frames = one with and one without shadow refresh -> averaged
  await p.evaluate(()=>{__tab={};__rec=1});await run(4);
  const r=JSON.parse(await E(`(()=>{__rec=0;const t={};for(const k in __tab)t[k]=__tab[k].map(v=>Math.round(v/4));
   const L=NB3R.filter(P=>P.nb3&&P.nb3.root.visible&&P.g.visible),s=L.filter(P=>P.nb3.seen),by={near:0,far:0,tiny:0};s.forEach(P=>by[P.nb3.cur]++);
   const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)),sp=new THREE.Sphere(new THREE.Vector3(),.9);const H0=${phone?860:680},dd=[0,0,0,0,0],px=[0,0,0];let walk=0;const NS=new Set(npcs.map(n=>n.g));let inView=0,beyond=0;for(const g of __roots){if(!g.visible||g===player.g)continue;sp.center.setFromMatrixPosition(g.matrixWorld);sp.center.y+=.9;if(fr.intersectsSphere(sp)){inView++;{const D=sp.center.distanceTo(camera.position),h=1.7/D*H0/(2*Math.tan(camera.fov*Math.PI/360));dd[D<20?0:D<40?1:D<70?2:D<110?3:4]++;px[h>=60?0:h>=25?1:2]++;if(NS.has(g))walk++}if(sp.center.distanceTo(camera.position)>20)beyond++}}
   return JSON.stringify({t,seen:s.length,by,inView,beyond,dd,px,walk,all:npcs.length,vis:npcs.filter(n=>n.g.visible).length,camD:+camD.toFixed(1),tier:ST1.tier,lv:NB3.gv.lv,cull:CULL,err:window.__err||null})})()`));
  Object.assign(r,{dev:DEV,era:ERA,id,z});
  r.occ=JSON.parse(await E(`(()=>{const W=${W},H=${H},gl=renderer.getContext();__sz(W,H);renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);renderer.shadowMap.needsUpdate=false;
   const rd=()=>{renderer.render(scene,camera);const a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};const A=rd(),A2=rd();
   const G=[...__roots].filter(g=>g!==player.g),v=G.map(g=>g.visible);G.forEach(g=>g.visible=false);const B=rd();G.forEach((g,i)=>g.visible=v[i]);
   const D=new Uint8Array(W*H);let same=0,ppl=0;for(let i=0;i<W*H;i++){const k=i*4,d=(P,Q)=>Math.abs(P[k]-Q[k])+Math.abs(P[k+1]-Q[k+1])+Math.abs(P[k+2]-Q[k+2]);if(d(A,A2)>24)same++;if(d(A,B)>24){D[i]=1;ppl++}}
   const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)),sp=new THREE.Sphere(new THREE.Vector3(),.9),p=new THREE.Vector3(),NS=new Set(npcs.map(n=>n.g));let inV=0,see=0,hid=0,fixedFar=0,fixed=0;const hl=[];
   for(const g of G){if(!g.visible)continue;let q=g,ok=1;while(q=q.parent)if(!q.visible)ok=0;if(!ok)continue;sp.center.setFromMatrixPosition(g.matrixWorld);sp.center.y+=.9;if(!fr.intersectsSphere(sp))continue;inV++;const L=sp.center.distanceTo(camera.position),h=1.7/L*H/(2*Math.tan(camera.fov*Math.PI/360));p.copy(sp.center).project(camera);const x=(p.x+1)/2*W,y=(p.y+1)/2*H;let n=0;for(let a=Math.max(0,x-h*.2|0);a<Math.min(W,x+h*.2);a++)for(let b=Math.max(0,y-h*.5|0);b<Math.min(H,y+h*.5);b++)n+=D[b*W+a];
    if(n>=Math.max(2,h*h*.01))see++;else hid++;if(!NS.has(g)){fixed++;if(Math.abs(g.position.x-pos.x)+Math.abs(g.position.z-pos.z)>CULL)fixedFar++}}
   __sz(${W>>2},${H>>2});return JSON.stringify({inV,see,hid,fixed,fixedFar,noise:same,pplPct:+(ppl/W/H*100).toFixed(2)})})()`));
  if(TIM==='1'){
   r.time=JSON.parse(await E(`(()=>{const md=a=>a.sort((x,y)=>x-y)[a.length>>1];const gl=renderer.getContext(),px=new Uint8Array(4),fin=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
    const kids=scene.children.slice(),v0=kids.map(o=>o.visible);const npcR=[...__roots].filter(g=>g!==player.g),nv=npcR.map(g=>g.visible);
    // background parts: every direct child of the scene that holds no person and is not a light
    const has=new Set();for(const g of __roots){let q=g;while(q.parent&&q.parent!==scene)q=q.parent;has.add(q)}
    const bg=kids.filter(o=>!has.has(o)&&!o.isLight&&o!==sun.target);const bv=bg.map(o=>o.visible);
    const S={all:[0,0],npc0:[1,0],bg0:[0,1],none:[1,1]},J={},G={},NB={};for(const k in S){J[k]=[];G[k]=[];NB[k]=[]}
    const sm=renderer.shadowMap;
    for(const [w,h,rep,dst] of [[${W>>2},${H>>2},8,J],[${W},${H},3,G]]){__sz(w,h);
     for(let i=0;i<rep;i++)for(const k in S){npcR.forEach((g,j)=>g.visible=S[k][0]?false:nv[j]);bg.forEach((o,j)=>o.visible=S[k][1]?false:bv[j]);sm.autoUpdate=false;
      /* new poses: like a running game */if(dst===J)for(const P of NB3R)if(P.nb3)P.nb3.st=null;
      fin();let e=0;for(const q of[true,false]){sm.needsUpdate=q;if(dst===J)for(const P of NB3R)if(P.nb3)P.nb3.st=null;const t=performance.now();renderer.render(scene,camera);if(dst===G)fin();e+=(performance.now()-t)/2;}if(i){dst[k].push(e);if(dst===J)NB[k].push(NB3.ms)}}}
    npcR.forEach((g,j)=>g.visible=nv[j]);bg.forEach((o,j)=>o.visible=bv[j]);__sz(${W>>2},${H>>2});
    // the rest of a step (moving, thinking) without drawing
    const _r=renderer.render;renderer.render=()=>{};const A=[];for(let i=0;i<20;i++){perf.t=0;const t=performance.now();__steps(1);A.push(performance.now()-t)}renderer.render=_r;
    const f=o=>Object.fromEntries(Object.entries(o).map(([k,a])=>[k,+md(a).toFixed(2)]));return JSON.stringify({js:f(J),soft:f(G),body:f(NB),logic:+md(A).toFixed(2)})})()`))}
  out.push(r);lg(JSON.stringify(r));fs.writeFileSync(OUT,JSON.stringify(out));
  if(process.env.SHOT){await p.evaluate(([w,h])=>{__sz(w,h);__steps(2)},[W,H]);await p.screenshot({path:`${process.env.SHOT}-${DEV}-${ERA}-${id}-${z}.png`});await p.evaluate(([w,h])=>__sz(w,h),[W>>2,H>>2])}
 }}
await b.close();srv.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
