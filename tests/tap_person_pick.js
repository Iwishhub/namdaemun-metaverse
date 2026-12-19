const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp/tap';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ph=!!process.env.PHONE;const ctx=await b.newContext(ph?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1}:{viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+process.env.PORT+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
console.log('ver',await p.evaluate(()=>document.getElementById('ver').textContent));
const res=[];
for(const id of ['p_jeong','p_yang']){
 const fp=await p.evaluate(id=>N11.fp(id),id);await p.evaluate(([x,z])=>N11.tp(x+5,z+4,Math.atan2(-5,-4)),fp);await p.waitForTimeout(2500);
 const sc=await p.evaluate(id=>{const a=__T.act().find(a=>a.f.id===id),c=__T.cam(),g=a.P.g.position;const V=__T.V;const pr=(x,y,z)=>{const v=new V(x,y,z).project(c);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};return{body:pr(g.x,g.y+.9,g.z),feet:pr(g.x,g.y,g.z),head:pr(g.x,g.y+1.7,g.z)}},id);
 const tests=[['body',sc.body],['ground+40px',[sc.feet[0]+60,sc.feet[1]+40]],['ground-left',[sc.feet[0]-90,sc.feet[1]+20]],['sky-above',[sc.head[0],sc.head[1]-80]]];
 for(const [lab,[x,y]] of tests){await p.evaluate(()=>{const c=document.querySelector('#card');if(c)c.hidden=true});
  if(x<5||y<60||x>(ph?385:1275)||y>(ph?700:700)){res.push(id+' '+lab+' offscreen');continue}
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{const c=document.querySelector('#card');return c&&!c.hidden?(c.querySelector('h2,h3,.t,b')||c).textContent.slice(0,20):'-'});res.push(id+' '+lab+' '+[x|0,y|0]+' → '+r)}
 await p.screenshot({path:OUT+'/'+id+'.jpg',quality:70,type:'jpeg'})}
console.log(res.join('\n'));console.log('errs',errs);await b.close()})();
