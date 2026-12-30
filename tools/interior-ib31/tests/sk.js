// 업데이트 전후 이용자 기록 보존 시험 (전략팀 통합 점검용)
// 같은 주소(같은 기기·같은 브라우저라고 가정)에서 옛 판으로 놀고 → 새 판으로 바꿔 다시 열었을 때
// 돈·소지품·미션·도장 같은 ndm-* 기록이 그대로 남고 게임이 그 값을 읽는지 본다.
// 사용: NODE_PATH=$(npm root -g) THREE=three.min.js node save-keep.js <옛판폴더> <새판폴더> [--out 결과.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const argv=process.argv.slice(2);const OLD=path.resolve(argv[0]),NEW=path.resolve(argv[1]);
const oi=argv.indexOf('--out'),OUT=oi>=0?argv[oi+1]:null;
const MARK='// ---------- loop ----------';
let ROOT=OLD;const load=()=>{let h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');return h.includes(MARK)?h.replace(MARK,'window.__E=s=>eval(s);\n'+MARK):h};
const types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.glb':'model/gltf-binary','.json':'application/json','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(load())}
 const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
// 시각·방문마다 바뀌는 것이 정상인 키
const VOLATILE=/^ndm-(vc-|err|visit|ads|perf|bench|last|t$|time|dbg|ag16$)/;
// 상품 순서가 바뀌면 번호(가게#순서)가 새 자리로 옮겨질 수 있어 이 키들은 번호 대신 물건 이름·개수로 비교(고객관리팀 v10.207)
const BYNAME=new Set(['ndm-inv','ndm-wear','ndm-invn','ndm-keep']);
const R=[];const add=(name,ok,detail='')=>{R.push({name,ok,detail});console.log(`${ok?'PASS':'FAIL'}  ${name}${detail?'  · '+detail:''}`)};
(async()=>{await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const c=await b.newContext({viewport:{width:1100,height:680}});
 if(process.env.THREE)await c.route('https://cdnjs.cloudflare.com/**',rt=>rt.fulfill({path:process.env.THREE,contentType:'text/javascript'}));
 await c.route(/fonts\.googleapis|fonts\.gstatic/,rt=>rt.abort());await c.routeWebSocket(/.*/,ws=>ws.close());
 await c.route(/abacus\.jasoncameron\.dev/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"value":1}'}));
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const E=s=>p.evaluate(s=>window.__E(s),s),W=ms=>p.waitForTimeout(ms);
 const open=async()=>{await p.goto(`http://localhost:${port}/`,{timeout:120000,waitUntil:'domcontentloaded'});await p.waitForFunction(()=>{if(document.querySelector('#loading button[data-w]'))return 1;try{return window.__E&&__E('!!player&&typeof wallet==="number"')}catch(e){return 0}},null,{timeout:120000,polling:500});await W(4000);const ch=await p.$('#loading button[data-w]');if(ch){await ch.click();await W(3000)}};
 const snap=()=>p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('ndm-'))o[k]=localStorage.getItem(k)}return o});
 const state=()=>E(`JSON.stringify({wallet,inv:(typeof inv!=='undefined'?Object.keys(inv).length:-1),names:(()=>{const o={};const nv=(()=>{try{return JSON.parse(localStorage.getItem('ndm-invn')||'{}')}catch(e){return{}}})();const nm=id=>{const[k,i]=String(id).split('#');const r=CAT[k]&&CAT[k][+i];return r?String(r).split('|')[0]:nv[id]?String(nv[id]).split('|')[0]:'?'+id};for(const id in inv){const n=nm(id);o[n]=(o[n]||0)+(+inv[id]||1)}/* ndm-keep 목록은 inv의 '_keep#n' 칸과 같은 물건이라 따로 세지 않음 */return o})()})`).then(JSON.parse);
 try{
  // 1. 옛 판에서 놀기: 돈 정하고, 물건 사고, 저장
  ROOT=OLD;await open();
  const before=JSON.parse(await E(`(()=>{wallet=77777;const k=Object.keys(CAT).find(k=>k.startsWith('r_st_'));const id=k+'#0';buyNow(id);inv[id]=(inv[id]||0)+2;inv['h50_yeot#0']=1;save('ndm-inv',inv);save('ndm-money',wallet);return JSON.stringify({wallet,id})})()`));
  await W(1500);const s0=await snap(),st0=await state();
  add('옛 판에서 기록 만들기',Object.keys(s0).length>0,`${Object.keys(s0).length}개 키, 돈 ${st0.wallet}, 소지품 ${st0.inv}`);
  // 2. 새 판으로 바꿔 다시 열기(같은 주소 = 같은 저장소)
  ROOT=NEW;await open();const s1=await snap(),st1=await state();
  const lost=Object.keys(s0).filter(k=>!VOLATILE.test(k)&&!(k in s1));
  const changed=Object.keys(s0).filter(k=>!VOLATILE.test(k)&&!BYNAME.has(k)&&k in s1&&s0[k]!==s1[k]);
  add('새 판에서 기록 키가 사라지지 않음',!lost.length,lost.join(', ')||`${Object.keys(s0).length}개 유지`);
  add('새 판에서 기록 값이 바뀌지 않음(열기만 했을 때)',!changed.length,changed.slice(0,8).join(', ')||'모두 같음');
  { const raw=['ndm-inv','ndm-wear'].filter(k=>k in s0&&s0[k]!==s1[k]);add('새 판에서 소지품·옷 번호 그대로(목록 순서 안 바뀐 경우)',!raw.length,raw.map(k=>k+': '+s0[k]+' → '+s1[k]).join(' · ')||'같음') }
  add('새 판 게임이 옛 기록을 읽음: 돈',st1.wallet===st0.wallet,`${st0.wallet} → ${st1.wallet}`);
  const strip=o=>{const r={};for(const k in o)r[k.replace(/^\(보관\)/,'')]=(r[k.replace(/^\(보관\)/,'')]||0)+o[k];return r};
  const a=strip(st0.names),bn=strip(st1.names);const nd=[...new Set([...Object.keys(a),...Object.keys(bn)])].filter(k=>a[k]!==bn[k]);
  add('새 판 게임이 옛 기록을 읽음: 소지품(물건 이름·개수)',!nd.length,nd.map(k=>`${k} ${a[k]||0}→${bn[k]||0}`).join(' · ')||`${Object.keys(a).length}종 같음`);
  // 새 판 게임이 들고 있는 값으로 다시 저장해도 기록이 그대로인지(= 게임이 옛 기록을 제대로 읽었는지)
  await E(`(()=>{save('ndm-money',wallet);save('ndm-inv',inv)})()`);const s2=await snap();
  const diff=['ndm-money'].filter(k=>s0[k]!==s2[k]);const st2=await state();if(JSON.stringify(st2.names)!==JSON.stringify(st1.names))diff.push('ndm-inv(이름·개수)');
  add('새 판이 다시 저장해도 돈·소지품 그대로',!diff.length,diff.map(k=>k+' '+s0[k]+' → '+s2[k]).join(' · ')||'같음');
  add('새 판 페이지 오류 없음',!errs.length,errs[0]||'');
 }catch(e){add('시험 진행',false,e.message)}
 await b.close();srv.close();const fail=R.filter(r=>!r.ok).length;
 console.log(`\n기록 보존 · 통과 ${R.length-fail} · 실패 ${fail}`);if(OUT)fs.writeFileSync(OUT,JSON.stringify({old:OLD,new:NEW,results:R},null,1));process.exit(fail?1:0)})();
