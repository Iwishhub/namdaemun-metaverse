// Walks the place music through its paces in the real game page and prints what plays.
// Usage: node test.js SITE_DIR page.html [a|b]   (a, b: half of the steps each, to run side by side; SITE_DIR also holds three.min.js, chars.js, bgm/, vox/ ...). Drawing is stopped, sound runs in real time.
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');
const [,,dir,file,part='ab']=process.argv,types={'.html':'text/html','.js':'text/javascript','.mp3':'audio/mpeg','.jpg':'image/jpeg','.png':'image/png'};
const html=fs.readFileSync(path.join(dir,file),'utf8').replace('// ---------- loop ----------','window.__E=s=>eval(s);\n// ---------- loop ----------').replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js/g,'three.min.js');
let got=[],fail='';
const S=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).slice(1);if(u==='t.html'){r.setHeader('content-type','text/html; charset=utf-8');return r.end(html)}if(/^bgm/.test(u)){got.push(u);if(fail&&u.includes(fail)){r.statusCode=404;return r.end()}}
 fs.readFile(path.join(dir,u),(e,b)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',types[path.extname(u)]||'application/octet-stream');r.end(b)})}).listen(0);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:900,height:560}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/sfx13|bg15/i.test(m.text()))errs.push(m.text().slice(0,200));if(m.type()==='error'&&!/404|Failed to load|ERR_/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.addInitScript(()=>{localStorage.setItem('ndm-lang','"ko"');localStorage.setItem('ndm-era','"now"')});
await p.goto('http://127.0.0.1:'+S.address().port+'/t.html');await p.waitForTimeout(3000);console.log('mp3 before the first touch:',got.length);
await p.evaluate(()=>{const b=[...document.querySelectorAll('button[data-w="gy"]')].find(b=>b.offsetParent);b&&b.click()});await p.waitForTimeout(4000);
const ev=s=>p.evaluate(s=>{try{return __E(s)}catch(e){return 'EX '+e.message}},s),W=ms=>p.waitForTimeout(ms);
await ev(`renderer.render=()=>{};SND.vol=.5;SND.bgm=true;audioInit();AC.resume();window.__a=AC.createAnalyser();__a.fftSize=16384;AC._comp.connect(__a);window.__o=AC.createAnalyser();__o.fftSize=16384;bgmG.connect(__o);
 window.__db=a=>{const d=new Float32Array(a.fftSize);a.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.round(10*Math.log10(s/d.length+1e-12))};1`);
const go=(x,z)=>ev(`pos.x=${x};pos.z=${z};1`),now=async t=>console.log(t.padEnd(30),JSON.stringify(await ev(`({spot:bg15Spot().map(v=>typeof v==='number'?+v.toFixed(2):v).join(' '),plays:BG15.cur&&BG15.cur.k,gain:+(BG15.out?BG15.out.gain.value:0).toFixed(3),dB:__db(__a),old:__db(__o),kept:Object.keys(BG15.buf).length,err:BG15.err||'',talk:!!VXCUR,duck:E9P.duck,rain:+(WX8.rain||0).toFixed(2)})`)));
await now('start');await W(9000);await now('9 s later');
const step=async(t,js,ms=15000)=>{await ev(js+';1');await W(ms);await now(t)};
if(part.includes('c')){for(let i=0;i<6;i++)await step('performance '+i,'E9P.duck=0',1500)}
if(part.includes('a')){
await step('market middle','pos.x=50;pos.z=-60');await step('food alley','pos.x=-19;pos.z=1');await step('back at the gate','pos.x=GC[0]+20;pos.z=GC[1]+8');
await step('docent speaking','window.__v=VXCUR;VXCUR={g:{gain:{setTargetAtTime(){}}},src:{stop(){}},wait:[]};pos.x=50;pos.z=-60',14000);await step('finished speaking','VXCUR=null',5000);
await step('rain','ENV9.raining=true;Object.defineProperty(WX8,"rain",{get:()=>1,set(){},configurable:true})',6000);await step('rain over, night','ENV9.raining=false;Object.defineProperty(WX8,"rain",{value:0,writable:true,configurable:true});setNight(true)',16000);
await step('performance (duck 0)','setNight(false);E9P.duck=0',4000);await step('performance over','E9P.duck=1',16000);
}
if(part.includes('b')){
for(const e of['1897','1950','1970'])await step('era '+e,`(typeof setEra==='function'?setEra:switchEra)('${e}');pos.x=50;pos.z=-60`,15000);
await step('music switched off','SND.bgm=false;applySnd()',3000);await step('on again','SND.bgm=true;applySnd()',4000);
fail='now_';await step('era now, file missing','(typeof setEra==="function"?setEra:switchEra)("now")',36000);
}
// the sound effects (SF13), when the page has them: which clips decode and play, and that the switch and volume 0 silence them
if(html.includes('__SF13=')&&/[bc]/.test(part)){await ev("SND.vol=.5;applySnd();dispatchEvent(new Event('pointerdown'));1");await W(4000);
 console.log('effects',JSON.stringify(await ev(`(()=>{const S=window.SF13;if(!S)return'not loaded';const n=Object.keys(S.T.fx.c);S.warm(...n);return n.length+' kinds, errors '+S.err})()`)));await W(2500);
 console.log('played',JSON.stringify(await ev(`['shutter','click','coin','horn','buk','nagak','meow','door'].map(k=>k+':'+SF13.play(k)).join(' ')`)),'errors',await ev('SF13.err'));await W(300);console.log('at volume .5',await ev('__db(__a)'),'dB');
 await W(3000);await ev('SND.vol=0;applySnd();shutter();mClick();1');await W(500);console.log('shutter at volume 0',await ev('__db(__a)'),'dB')}
await ev(`(()=>{const t=performance.now();for(let i=0;i<4000;i++)bg15Tick();window.__ms=(performance.now()-t)/4000;return 1})()`);console.log('one check takes',(await p.evaluate(()=>__ms)).toFixed(3),'ms, runs 4 times a second');
console.log('files asked for:',[...new Set(got)].join(' '));console.log('errors:',errs.length?errs:'none');await b.close();S.close()})();
