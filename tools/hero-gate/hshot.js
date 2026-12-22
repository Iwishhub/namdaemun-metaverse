const {chromium}=require('playwright');const fs=require('fs');
const site=process.argv[2],out=process.argv[3],views=JSON.parse(fs.readFileSync(process.argv[4])),pre=process.argv[5]||'',three=process.argv[6]||'/home/user/work/three.min.js';
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1280,height:720}});
const errs=[];pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,300)));pg.on('console',m=>{if((m.type()==='error'||m.type()==='warning')&&/GL_INVALID|INVALID_|incomplete|Framebuffer|shader|ERROR|THREE\./i.test(m.text()))errs.push(m.text().slice(0,300))});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:three,contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/');await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.addStyleTag({content:'body>*:not(#stage){visibility:hidden!important}#stage{visibility:visible!important}'});
await pg.evaluate(p=>{ENV9.next=1e9;ENV9.spd=8;if(window.ST1){ST1.ft=[];ST1.acc=-1e9;ST1.tier='hi'}if(p)eval(p)},pre);
const R={};
for(const v of views){await pg.evaluate(v=>{const E=ENV9;if(v.mode==='night'){__dbg.night(true);E.duskT=0}else{__dbg.night(false);E.duskT=v.mode==='dusk'?1:0}
  __dbg.pos.set(v.p[0],0,v.p[1]);__dbg.set(Math.atan2(v.p[0]-v.t[0],v.p[1]-v.t[1]),v.pitch,v.dist)},v);
 await pg.waitForTimeout(4500);await pg.screenshot({path:`${out}/${v.n}.jpg`,type:'jpeg',quality:92});
 R[v.n]=await pg.evaluate(()=>new Promise(res=>{const I=__dbg.renderer.info;I.autoReset=false;I.reset();let f=0;const st=()=>{f++;if(f<4)requestAnimationFrame(st);else{const c=I.render.calls/3|0,t=I.render.triangles/3|0;I.autoReset=true;res([c,t])}};requestAnimationFrame(st)}))}
console.log(site,JSON.stringify(R),errs.slice(0,6));fs.writeFileSync(out+'/calls.json',JSON.stringify(R));await b.close()})();
