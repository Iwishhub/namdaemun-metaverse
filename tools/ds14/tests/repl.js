// keeps the game open; POST js file path -> eval; {"shots":[...],"tag":..}
const fs=require('fs'),http=require('http');const dz=require('./dz.js');module.exports=async(p,ev,W)=>{await dz(p,ev,W);
const port=+process.env.PORT||8901;console.log('REPL',port);await new Promise(done=>{http.createServer((q,s)=>{let b='';q.on('data',d=>b+=d);q.on('end',async()=>{try{const o=JSON.parse(b);let out='';if(o.quit){s.end('bye');return done()}
 for(const f of o.js||[])out+=await ev(fs.readFileSync(f,'utf8'))+'\n';if(o.eval)out+=await ev(o.eval)+'\n';if(o.wait)await W(o.wait);
 for(const j of o.shots||[]){await ev(`__line(${JSON.stringify(j)})`);let r;for(let k=0;k<(j.k||3);k++){r=await ev(`__pic(${JSON.stringify(j)})`);await W(j.w8||250)}if(r.startsWith('data:'))fs.writeFileSync('/tmp/w/t/d/'+(o.tag||'r')+'_'+j.n+'.jpg',Buffer.from(r.split(',')[1],'base64'));else out+=j.n+' '+r.slice(0,300)+'\n'}s.end(out)}catch(e){s.end('ERR '+e.message)}})}).listen(port,'127.0.0.1')})};
