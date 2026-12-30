// shared harness: open(game folder) -> {p,E,W,errs,b,shot}
const {chromium}=require('playwright');const path=require('path');const serve=require('./serve');
const READY=()=>window.__E&&__E('typeof player!=="undefined"&&!!player&&typeof HT9!=="undefined"&&HT9.mk.length>0&&typeof wallet==="number"');
module.exports=async(root,o={})=>{const port=9500+Math.floor(Math.random()*4000);const srv=await serve(path.resolve(root),port);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const ctx=await b.newContext(o.phone?{viewport:{width:844,height:390},hasTouch:true,isMobile:true}:{viewport:{width:o.w||960,height:o.h||600}});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(String(e.message).slice(0,240)));p.on('console',m=>{if(/error|warning/.test(m.type())&&!/GPU stall|net::|WebGL|Failed to load/.test(m.text()))errs.push(m.type()+': '+m.text().slice(0,300))});
 await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'text/javascript'}));await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|mqtt|vox\/|bgm\/|abacus|youtube|googletagmanager/,r=>r.abort());
 await p.addInitScript(o=>{if(!localStorage.getItem('ndm-avatar-chosen')){localStorage.setItem('ndm-lang',JSON.stringify(o.lang||'ko'));localStorage.setItem('ndm-avatar-chosen','true');localStorage.setItem('ndm-money','300000');for(const k in o.ls||{})localStorage.setItem(k,o.ls[k])}},{lang:o.lang,ls:o.ls});
 const E=s=>p.evaluate(s=>__E(s),s);const W=ms=>p.waitForTimeout(ms);
 await p.goto(`http://localhost:${port}/${o.hash||''}`,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(READY,null,{timeout:300000,polling:500});await W(o.settle||6000);
 return{p,E,W,errs,b,srv,shot:f=>p.screenshot({path:f,timeout:120000}),end:async()=>{await b.close();srv.close()}}};
