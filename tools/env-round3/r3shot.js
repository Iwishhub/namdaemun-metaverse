const {chromium}=require('playwright');const fs=require('fs');
const site=process.argv[2],out=process.argv[3],views=JSON.parse(fs.readFileSync(process.argv[4])),mob=process.argv[5]==='m',pre=process.argv[6]||'';
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage(mob?{viewport:{width:412,height:760},deviceScaleFactor:3,isMobile:true,hasTouch:true}:{viewport:{width:1280,height:720}});
const errs=[];pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,300)));pg.on('console',m=>{if((m.type()==='error'||m.type()==='warning')&&/GL_INVALID|INVALID_|incomplete|Framebuffer|shader|ERROR/i.test(m.text()))errs.push(m.text().slice(0,300))});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-avatar','"gy"');localStorage.setItem('ndm-tier','hi')});
await pg.goto('http://localhost:8765/'+site+'/');await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.addStyleTag({content:'body>*:not(#stage){visibility:hidden!important}#stage{visibility:visible!important}'});
await pg.evaluate(p=>{ENV9.next=1e9;ENV9.spd=8;if(window.ST1){ST1.ft=[];ST1.acc=-1e9;ST1.tier='hi'}if(p)eval(p)},pre);
for(const v of views){await pg.evaluate(v=>{const E=ENV9;if(v.mode==='rain'){if(!E.raining)E.startRain();E.rainEnd=1e12}else if(E.raining)E.stopRain();if(v.mode==='night'){__dbg.night(true);E.duskT=0}else{__dbg.night(false);E.duskT=v.mode==='dusk'?1:0}
  if(v.era)try{__dbg.era(v.era)}catch(e){}
  __dbg.pos.set(v.x,0,v.z);__dbg.set(v.yaw,v.pitch,v.dist)},v);
 await pg.waitForTimeout(v.era?9000:v.mode==='rain'?9000:4500);await pg.screenshot({path:`${out}/${v.n}.jpg`,type:'jpeg',quality:92})}
console.log(site,await pg.evaluate(()=>JSON.stringify({tier:ST1.tier,rt:AN1.rtInfo&&AN1.rtInfo(),pr:__dbg.renderer.getPixelRatio()})),errs.slice(0,5));await b.close()})();
