// Smoke test: the game opens and its main paths work, in the dev build or the public build.
//   node tests/smoke.js [folder] [--mode dev|public|auto] [--out report.json]
// folder: a game folder with index.html (default: this repository). auto mode: dev if index.html loads app.js, else public.
// Env: THREE=path/to/three.min.js serves three.js locally instead of the CDN; CHROME=path uses another browser;
//      PERF_MAX_CALLS (default 3000) is the draw-call budget per frame at the arrival spot (Sungnyemun plaza): over it fails.
//      PERF_WARN_CALLS (default 1600, about 1.5x today's ~1,050) only warns. Measured by day, at the arrival spot, default grade,
//      1100x680; night or grade hi reach 3000 quickly (graphics thread's own budget: tools/hero-gate/hshot.js, 11 scenes).
// Exit code 1 if any check fails. Checks that a build does not have are reported as skipped.
// Hook for other threads: put a file in tests/hooks/*.js exporting async (ctx)=>({ok,detail}); it runs as an extra check
// (e.g. the character thread's clothing break watch: tests/hooks/char-break.js).
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('playwright');
const argv=process.argv.slice(2),opt=k=>{const i=argv.indexOf(k);return i>=0?argv[i+1]:null};
const pos=argv.filter((a,i)=>!a.startsWith('--')&&!(i>0&&argv[i-1].startsWith('--')));
const ROOT=path.resolve(pos[0]||path.join(__dirname,'..'));
const OUT=opt('--out');const PERF_MAX=+(process.env.PERF_MAX_CALLS||3000),PERF_WARN=+(process.env.PERF_WARN_CALLS||1600);
let html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const MODE=(opt('--mode')||'auto')==='auto'?(/<script src="(?:\.\/)?app\.js">/.test(html)?'dev':'public'):opt('--mode');
// test-only eval hook, the same way tests/avatar_wear_check.js reaches the game's closure
const MARK='// ---------- loop ----------';
const hookable=html.includes(MARK);if(hookable)html=html.replace(MARK,'window.__E=s=>eval(s);\n'+MARK);
const types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(html)}
  const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const R=[];const add=(name,ok,detail='',warn=false)=>{R.push({name,ok,detail,warn});console.log(`${ok===null?'SKIP':!ok?'FAIL':warn?'WARN':'PASS'}  ${name}${detail?'  · '+detail:''}`)};
(async()=>{await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:1100,height:680}});
if(process.env.THREE)await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));
await c.route(/fonts\.googleapis|fonts\.gstatic/,rt=>rt.abort());
await c.routeWebSocket(/.*/,ws=>ws.close());
const VC={};await c.route(/abacus\.jasoncameron\.dev/,r=>{const u=r.request().url(),k=u.split('/').pop(),hit=/\/hit\//.test(u);VC[k]=(VC[k]||100)+(hit?1:0);r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({value:VC[k]})})});// visitor counter, never the real service// no public chat server during tests
await c.addInitScript(()=>{localStorage.setItem('ndm-lang',JSON.stringify('ko'));localStorage.setItem('ndm-era',JSON.stringify('now'));
  // draw-call counter for the performance budget
  window.__dc={n:0,frames:[]};for(const P of[WebGLRenderingContext.prototype,window.WebGL2RenderingContext&&WebGL2RenderingContext.prototype].filter(Boolean))
   for(const f of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=P[f];if(o)P[f]=function(){window.__dc.n++;return o.apply(this,arguments)}}
  const raf=window.requestAnimationFrame;window.requestAnimationFrame=cb=>raf(t=>{if(window.__dc.n){window.__dc.frames.push(window.__dc.n);if(window.__dc.frames.length>240)window.__dc.frames.shift()}window.__dc.n=0;cb(t)})});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const E=s=>p.evaluate(s=>window.__E(s),s);const W=ms=>p.waitForTimeout(ms);
const ctx={page:p,E,W,mode:MODE,root:ROOT,add};
try{
 // 1. opens without errors
 await p.goto(`http://localhost:${port}/`);await W(6000);
 add('열기: 3D 화면이 뜨고 오류 없음',!!(await p.$('canvas'))&&!errs.length,errs[0]||'');
 // 2. choose a character
 const choose=await p.$('#loading button[data-w]');if(choose){await choose.click();await W(3000)}
 add('캐릭터 고르기',!(await p.evaluate(()=>{const l=document.getElementById('loading');return l&&getComputedStyle(l).display!=='none'&&l.offsetParent!==null})));
 if(!hookable){add('게임 내부 확인 고리',false,'loop 표시줄이 없어 이후 검사 불가');throw 0}
 // 3. buy something at its shop price
 const buy=JSON.parse(await E(`(()=>{const k=Object.keys(CAT).find(k=>k.startsWith('r_st_'));const id=k+'#0';wallet=Math.max(wallet,50000);const w0=wallet,p=priceOf(id);buyNow(id);return JSON.stringify({w0,w1:wallet,p})})()`));
 add('가게에서 바로 사기',buy.w0-buy.w1===buy.p&&buy.p>0,`${buy.p}원`);
 // 4. time travel there and back
 const eras=JSON.parse(await E(`JSON.stringify(ERAS.map(e=>e.id))`));let eraOk=true;
 for(const id of eras.filter(x=>x!=='now')){await E(`setEra('${id}')`);await W(1200);if(await E('era')!==id)eraOk=false}
 await E(`setEra('now')`);await W(1200);add('시간여행: 모든 시대 다녀오기',eraOk&&!errs.length,eras.join(' '));
 // 5. performance budget at the arrival spot
 await W(2500);const dc=await p.evaluate(()=>window.__dc.frames.slice(-60));const avg=dc.length?Math.round(dc.reduce((a,b)=>a+b,0)/dc.length):0;
 add(`성능 한도: 한 프레임 그리기 호출 ${PERF_MAX} 이하 (경고 ${PERF_WARN})`,avg>0&&avg<=PERF_MAX,`평균 ${avg} (프레임 ${dc.length}개)${avg>PERF_WARN?' · 경고선 넘음':''}`,avg>PERF_WARN);
 if(MODE==='public'){
  // 6. public build rules (user rules 2026-12-19/22)
  const dom=await p.evaluate(()=>({at9:!!document.getElementById('at9go'),st1:!!document.getElementById('st1go'),dum:!!document.getElementById('bDum'),text:document.body.innerText}));
  add('공개판: AI 관전 버튼 없음',!dom.at9&&!/AI 관전/.test(dom.text));
  add('공개판: 성능 측정 버튼 없음',!dom.st1&&!/성능 측정/.test(dom.text));
  const raw=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  add('공개판: 수익화(덤·후원·설치형) 흔적 없음',!dom.dum&&!/NDMGame|src="app\.js"|manifest\.webmanifest/.test(raw));
  add('공개판: 개발판 전용 스타 NPC(DS14) 없음',!/ds14/i.test(raw));
  for(const n of['덤 받기','오늘 창','기기 옮기기 코드','12장면 기준선'])add(n,null,'공개판에는 없음');
 }else{
  // 6. dev build: rewarded bonus with the test ad
  const has=await p.evaluate(()=>!!window.NDMGame&&!!document.getElementById('bDum'));
  if(!has)add('덤 받기',false,'NDMGame 또는 덤 버튼 없음');else{
   await p.evaluate(()=>localStorage.removeItem('ndm-dum'));const w0=await p.evaluate(()=>NDMGame.wallet());
   await p.evaluate(()=>{document.getElementById('bDum').click();document.getElementById('dumGo').click()});await W(5600);
   await p.evaluate(()=>document.getElementById('dumAdX').click());await W(600);
   const g=await p.evaluate(()=>NDMGame.wallet())-w0,rw=await p.evaluate(()=>NDMApp.rule.reward);add('덤 받기: 시험 광고 끝까지 보면 돈이 들어옴',g===rw,`+${g} (규칙 ${rw})`);}
  // 7. today panel
  const td=await p.evaluate(()=>{NDMApp.TD.open();const n=document.querySelectorAll('#tdBox .tdQ li').length,s=document.querySelectorAll('#tdBox .tdS span').length;document.getElementById('tdX').click();return{n,s}}).catch(e=>({err:e.message}));
  add('오늘 창: 부탁 3개·도장 7칸',td.n===3&&td.s===7,JSON.stringify(td));
  // 8. move code round trip
  const mv=await p.evaluate(async()=>{const code=await NDMApp.mvExport();const w=localStorage.getItem('ndm-money');localStorage.setItem('ndm-money','1');
    let bad=false;try{await NDMApp.mvImport(code.slice(0,-1)+(code.endsWith('0')?'1':'0'))}catch(e){bad=true}
    await NDMApp.mvImport(code);return{ok:localStorage.getItem('ndm-money')===w,bad,len:code.length}});
  add('기기 옮기기 코드: 내보내기→가져오기 그대로, 고친 코드는 거절',mv.ok&&mv.bad,`${mv.len}자`);
  // 8b. 12-scene device baseline (short timings here; on a phone 1.5 s + 3 s per scene)
  const bl=await p.evaluate(async()=>{const P=NDMGame.pos();const s=await NDMApp.bench({settle:150,ms:250});const Q=NDMGame.pos();
    return{n:s.R.length,ok:s.R.every(r=>r.calls>0&&r.fps>0),total:s.total,back:Math.hypot(P[0]-Q[0],P[1]-Q[1])<.5,night:NDMGame.night(),saved:JSON.parse(localStorage.getItem('ndm-bench')||'[]').length}}).catch(e=>({err:e.message}));
  add('12장면 기준선: 12곳 측정·저장 후 제자리·낮으로 복귀',bl.n===12&&bl.ok&&bl.back&&!bl.night&&bl.saved>0,JSON.stringify(bl));
 }
 // 8d. visitor counts (VC1): dev counts separately; public stays off until the user approves
 {const vc=await p.evaluate(()=>({b:(document.getElementById('vc1b')||{}).textContent||'',on:!!window.NDMVisits}));
  if(MODE==='public'&&!vc.on)add('접속자 수',null,'공개판에서는 승인 전까지 꺼짐');else add('접속자 수: 오늘·누적 접속자·누적 접속 표시',/101/.test(vc.b)&&!/…/.test(vc.b),vc.b);}
 // 8c. error log (head collector, runs in every build that has it)
 {const er=await p.evaluate(async()=>{if(!window.__ndmErr)return{none:true};setTimeout(()=>{throw new Error('smoke-err-probe')},0);await new Promise(r=>setTimeout(r,150));
   const a=JSON.parse(localStorage.getItem('ndm-err')||'[]');const hit=a.find(e=>/smoke-err-probe/.test(e.m));const other=a.filter(e=>!/smoke-err-probe/.test(e.m)).map(e=>e.m+' @'+e.s);
   localStorage.setItem('ndm-err',JSON.stringify(a.filter(e=>!/smoke-err-probe/.test(e.m))));return{hit:!!hit,other}});
  if(er.none)add('오류 자동 수집',null,'이 판에는 수집기 없음');else add('오류 자동 수집: 기기 안에 기록됨',er.hit,er.other.length?'그 밖의 기록: '+er.other.slice(0,4).join(' | '):'다른 오류 없음');}
 // 9. hooks from other threads
 const hd=path.join(__dirname,'hooks');const hooks=fs.existsSync(hd)?fs.readdirSync(hd).filter(f=>f.endsWith('.js')):[];
 if(!hooks.length)add('캐릭터 깨짐 감시',null,'tests/hooks/char-break.js 자리(캐릭터 스레드가 붙일 곳)');
 for(const f of hooks){try{const r=await require(path.join(hd,f))(ctx);add(`추가 검사: ${f}`,!!r.ok,r.detail||'')}catch(e){add(`추가 검사: ${f}`,false,e.message)}}
 {const E2=errs.filter(e=>!/smoke-err-probe/.test(e));add('마지막까지 페이지 오류 없음',!E2.length,E2.slice(0,3).join(' | '));}
}catch(e){if(e!==0)add('검사 진행',false,e.message||String(e))}
await b.close();srv.close();
const fail=R.filter(r=>r.ok===false).length;
const rep={when:new Date().toISOString(),mode:MODE,root:ROOT,pass:R.filter(r=>r.ok).length,fail,warn:R.filter(r=>r.warn).length,skip:R.filter(r=>r.ok===null).length,checks:R};
if(OUT)fs.writeFileSync(OUT,JSON.stringify(rep,null,1));
console.log(`\n${MODE} · 통과 ${rep.pass} · 실패 ${fail} · 경고 ${rep.warn} · 건너뜀 ${rep.skip}`);process.exit(fail?1:0)})();
