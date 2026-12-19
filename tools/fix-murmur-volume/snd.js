const {chromium}=require('playwright');const site=process.argv[2],era=process.argv[3]||'1950';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:480,height:300}});
const errs=[];pg.on('pageerror',e=>errs.push('PE '+e.message.slice(0,200)));
await pg.route(/cdnjs\.cloudflare\.com.*three\.min\.js/,r=>r.fulfill({path:'/home/user/work/three.min.js',contentType:'text/javascript'}));
await pg.route(/fonts\.googleapis|fonts\.gstatic|emqx|hivemq/,r=>r.abort());
await pg.addInitScript(()=>{localStorage.setItem('ndm-snd',JSON.stringify({bgm:false,amb:true,voice:false,vol:.5,v:2}))});
await pg.goto('http://localhost:8765/'+site+'/');await pg.waitForFunction(()=>window.__dbg,null,{timeout:240000});await pg.waitForTimeout(3000);
await pg.evaluate(e=>{ENV9.next=1e9;if(e!=='now')__dbg.era(e);__dbg.audioInit();try{__dbg.AC.resume()}catch(e){}__dbg.pos.set(30,0,-40);__dbg.set(0,.1,4)},era);
await pg.waitForTimeout(era==='now'?16000:22000);
const r=await pg.evaluate(async()=>{const AC=__dbg.AC;if(!AC)return'noAC';const tap=(node)=>{const an=AC.createAnalyser();an.fftSize=32768;node.connect(an);return an};
 const a1=tap(__dbg.mur),a2=tap(__dbg.ambG),a3=window.E9S?null:null;const rms=an=>{const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/d.length)};
 const R={mur:[],amb:[]};for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,900));R.mur.push(rms(a1));R.amb.push(rms(a2))}
 const av=a=>a.reduce((x,y)=>x+y,0)/a.length;return JSON.stringify({state:AC.state,inMarket:(()=>{try{return 1}catch(e){}})(),murGain:__dbg.mur.gain.value.toFixed(3),ambGain:__dbg.ambG.gain.value.toFixed(3),murRms:av(R.mur).toExponential(3),ambRms:av(R.amb).toExponential(3)})});
console.log(site,era,r,errs.slice(0,3));await b.close()})();
