// node extract.js <game dir> <lang> <out.json> [three.min.js] [lines.js|legs.js]
// Loads the game headless in <lang>, with a test-only eval hook added to an in-memory copy of index.html, and writes
// what lines.js returns. The game files on disk are not changed.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [dir,lang,out,three,script]=process.argv.slice(2);
const MIME={'.html':'text/html','.js':'application/javascript','.mp3':'audio/mpeg','.png':'image/png','.jpg':'image/jpeg','.json':'application/json','.webp':'image/webp'};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();
 let html=fs.readFileSync(path.join(dir,'index.html'),'utf8');const mk='// ---------- loop ----------';
 if(html.split(mk).length!==2)throw new Error('loop marker not found once');html=html.replace(mk,'window.__ev=function(__s){return eval(__s)};\n'+mk);
 if(three)await p.route(/three(\.min)?\.js/,r=>r.fulfill({path:three,contentType:'application/javascript'}));
 await p.route('http://game.local/**',r=>{const u=new URL(r.request().url());const rel=decodeURIComponent(u.pathname).replace(/^\//,'')||'index.html';
  if(rel==='index.html')return r.fulfill({body:html,contentType:'text/html'});const f=path.join(dir,rel);
  if(!fs.existsSync(f))return r.fulfill({status:404,body:''});return r.fulfill({path:f,contentType:MIME[path.extname(f)]||'application/octet-stream'})});
 p.on('pageerror',e=>console.error('page error:',e.message.slice(0,160)));
 await p.addInitScript(l=>localStorage.setItem('ndm-lang',JSON.stringify(l)),lang);
 await p.goto('http://game.local/index.html');await p.waitForFunction(()=>!!window.__ev,null,{timeout:90000});await p.waitForTimeout(4000);
 const r=await p.evaluate(src=>__ev(src),fs.readFileSync(path.join(__dirname,script||'lines.js'),'utf8'));
 fs.writeFileSync(out,JSON.stringify(r,null,1));if(r.lines)console.log(lang,'lines',r.lines.length,'untranslated',r.untranslated.length,'recorded',r.recorded.length);else console.log(lang,'items',r.length);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
