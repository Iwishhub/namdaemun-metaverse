const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const site of process.argv.slice(2)){const pg=await b.newPage({viewport:{width:1100,height:680}});
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq|abacus/,r=>r.abort());
await pg.addInitScript(()=>{window.__C=[];const hook=(P)=>{const o=P.prototype.compileShader;P.prototype.compileShader=function(s){const t=performance.now();o.call(this,s);window.__C.push(['c',performance.now()-t])};const l=P.prototype.linkProgram;P.prototype.linkProgram=function(p){const t=performance.now();l.call(this,p);this.getProgramParameter(p,this.LINK_STATUS);window.__C.push(['l',performance.now()-t])};
 const tx=P.prototype.texImage2D;P.prototype.texImage2D=function(...a){const t=performance.now();tx.apply(this,a);window.__C.push(['t',performance.now()-t])}};hook(WebGLRenderingContext);hook(WebGL2RenderingContext)});
await pg.goto('http://localhost:8765/'+site+'/',{timeout:180000});await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(25000);
const r=await pg.evaluate(()=>{const P=__dbg.renderer.info.programs;const s=k=>window.__C.filter(c=>c[0]===k);const sum=a=>Math.round(a.reduce((x,c)=>x+c[1],0));return {n:P.length,keys:P.map(p=>p.cacheKey.split(',').slice(0,2).join(',').slice(0,90)+' #'+p.cacheKey.length+' u'+p.usedTimes),compile:[s('c').length,sum(s('c'))],link:[s('l').length,sum(s('l'))],tex:[s('t').length,sum(s('t'))],geo:__dbg.renderer.info.memory}});
fs.writeFileSync('progs_'+site+'.json',JSON.stringify(r.keys,null,1));delete r.keys;console.log(site,JSON.stringify(r));await pg.close()}
await b.close()})();
