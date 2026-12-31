// 은행 놀이 시험(번호표 → 호출 → 창구 → ATM), 계단 사람
(async()=>{const g=await require('./h.js')('site',{settle:1500,phone:true});const{E,W}=g;await g.p.setViewportSize({width:412,height:860});await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
const near=(t,c)=>E(`(()=>{const Q=IB31.cur,q=Q.lay[0].IT.find(q=>q.t==='${t}'&&(${c||'1'}));if(!q)return 'none';const o=q.d/2+.5,R=IB31.dbg.route(Q,0,pos.x+3000,pos.z,q.x+Math.sin(q.ry)*o,q.z+Math.cos(q.ry)*o),e=R&&R[R.length-1];if(!e)return 'noroute';pos.x=-3000+e[0];pos.z=e[1];yaw=q.ry+.45;STEP(30);return [e,document.getElementById('ibb').textContent]})()`);
const hit=()=>E(`(()=>{const m0=wallet;document.querySelector('#ibb button').click();STEP(5);return [document.getElementById('toast')&&document.getElementById('toast').textContent,wallet===m0]})()`);
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()});const d=IB31.doors(era).find(d=>d.i===287&&d.j===0);pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(10)})()`);
console.log('qm',await near('qm'));await W(1000);await g.shot('shots/q0.png');console.log(await hit());
await E('STEP(900)');console.log(await E(`JSON.stringify([IB31.cur.tk&&[IB31.cur.tk.on,IB31.cur.tk.no],document.getElementById('toast')&&document.getElementById('toast').textContent])`));
console.log('teller',await near('teller','q.no===Q.tk.no'));await W(1000);await g.shot('shots/q1.png');console.log(await hit());await W(300);
console.log('atm',await near('atm'));await W(1000);await g.shot('shots/q2.png');console.log(await hit());
console.log('booth',await near('booth'));await W(900);await g.shot('shots/q3.png');
console.log(await E(`JSON.stringify([IB31.err,IB31.PL.filter(p=>p.on&&p.st==='rest').map(p=>[p.x.toFixed(1),p.z.toFixed(1),p.face.toFixed(1),!!p.P.sit8])])`),g.errs.filter(e=>!/WebSocket|shininess|bgm/.test(e)).slice(0,3));await g.end()})()
