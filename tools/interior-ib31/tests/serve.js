// tiny static server for a game folder, adds a test-only eval hook (window.__E) like ops-prep/smoke.js
const fs=require('fs'),path=require('path'),http=require('http');
module.exports=(ROOT,port)=>{let html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');const MARK='// ---------- loop ----------';
 if(html.includes(MARK))html=html.replace(MARK,'window.__E=s=>eval(s);\n'+MARK);
 const types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
 const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'||u==='/index.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(html)}
  const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
 return new Promise(res=>srv.listen(port,()=>res(srv)))};
