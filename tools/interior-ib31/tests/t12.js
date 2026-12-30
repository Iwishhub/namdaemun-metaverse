// 폰 화면
(async()=>{const g=await require('./h.js')('site',{settle:3000,phone:true});const{E,W}=g;await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()})})()`);
const D=c=>`IB31.doors(era).find(d=>!d.j&&(Q=>${c})(IB31.plan(d)))`;
await E(`(()=>{const d=IB31.doors(era).filter(d=>!d.j&&pip(d.x,d.z,market))[5];pos.set(d.x+d.nx*1.5,0,d.z+d.nz*1.5);heading=Math.atan2(-d.nx,-d.nz);yaw=heading+Math.PI;STEP(20)})()`);await W(1500);await g.shot('shots/h1.png');
await E(`(()=>{const d=${D('Q.kinds[0]==="shop"&&Q.A<90')};pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(20)})()`);await W(1500);await g.shot('shots/h2.png');
await E(`(()=>{IB31.off();const d=${D('Q.lf&&Q.n>12||Q.li&&Q.n>12')}||${D('Q.n>12')};pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(10)})()`);await W(800);console.log(await E(`Object.keys(IB31.cur).join()`));
await g.shot('shots/h3.png');console.log(g.errs.filter(e=>!/WebSocket|shininess/.test(e)));await g.end()})()
