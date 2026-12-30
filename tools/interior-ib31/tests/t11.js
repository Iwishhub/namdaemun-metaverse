// 드나들기 되풀이 + 실내에서 시대·밤·비·순간이동. node t11.js leak|mix
const M=process.argv[2];(async()=>{const g=await require('./h.js')('site',{settle:2500,w:420,h:260});const{E}=g;await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
if(M==='leak'){for(let r=0;r<4;r++)console.log(r,await E(`(()=>{const D=IB31.doors(era).filter(d=>!d.j);for(let i=0;i<14;i++){const d=D[i*17+3];pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(3);IB31.off();STEP(1)}renderer.render(scene,camera);let n=0;scene.traverse(()=>n++);return JSON.stringify([renderer.info.memory,n,renderer.info.programs&&renderer.info.programs.length])})()`))}
else{const chk=n=>E(`(()=>{STEP(20);return JSON.stringify(['${n}',!!IB31.cur,era,[pos.x,pos.y,pos.z].map(v=>+v.toFixed(1)),LV31.cur?1:0,scene.background&&scene.background.getHexString&&scene.background.getHexString()])})()`).then(s=>console.log(s));
const go=()=>E(`(()=>{const d=IB31.doors(era).filter(d=>!d.j)[40];pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(5)})()`);
await go();await chk('들어감');for(const e of['1970','1897','1950','now']){await E(`setEra('${e}')`);await g.W(2500);await chk('시대→'+e);await go();await chk('다시 들어감')}
for(const id of['bN','btnN','night']){}
await g.p.keyboard.press('n');await g.W(800);await chk('밤');console.log(await E(`typeof teleport+typeof goTo+typeof startTour+typeof warp`));
await g.p.keyboard.press('m');await chk('지도키');await E('IB31.off()');await chk('나옴')}
console.log('err',await E('IB31.err'),g.errs.filter(e=>!/WebSocket|shininess/.test(e)));await g.end()})()
