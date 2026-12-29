// 문 10곳 들고 나기 (현재) — run in node with port
const {execFileSync}=require('child_process');const P=process.argv[2],E=s=>execFileSync('/tmp/w/c.sh',[P,'eval',s]).toString().trim(),Z=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const D=JSON.parse(E("JSON.stringify([].concat(PT30.EXS.map(q=>['st',q.n,q.P(2.6,0)]),PT30.UPS.map(q=>['ub',q.n,q.P(2.6,0)])))"));
for(const[k,n,p]of D){E(`pos.set(${p[0]},0,${p[1]});PT30.UG.cool=0;1`);await Z(700);const a=E("JSON.stringify([window.__in&&window.__in.ug,(pos.x-(PT30.UG.z?PT30.UG.z.ox:0)).toFixed(1),(pos.z-(PT30.UG.z?PT30.UG.z.oz:0)).toFixed(1),blocked(pos.x,pos.z)])");
 // 들어온 문으로 되돌아 나가기
 E(`(()=>{const Z=PT30.UG.z;if(!Z)return 0;const d=${k==='st'?`(()=>{const q=PT30.PO.find(q=>q[0]===${n});return[q[1],q[2]*8.8]})()`:`[[31.5,0],[0,-27.5],[-53.5,0]][${n}-1]`};pos.set(Z.ox+d[0],0,Z.oz+d[1]);PT30.UG.cool=0;return 1})()`);await Z(700);
 const b=E("JSON.stringify([!!window.__in,pos.x.toFixed(1),pos.z.toFixed(1),free(pos.x,pos.z),onAsph(pos.x,pos.z),roomy(pos.x,pos.z)])");console.log(k,n,a,b)}
console.log(E("JSON.stringify([PT30.err,PT30.UG.st])"),execFileSync('/tmp/w/c.sh',[P,'errs','x']).toString())})();
