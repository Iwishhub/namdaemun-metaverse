(async()=>{const g=await require('./h.js')('site',{settle:2500,phone:true});const{E,W}=g;await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
await E(`document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()})`);
// 단추 셋 이상이 뜨는 자리: 가로 화면 겹침
console.log(await E(`(()=>{const D=IB31.doors('now').filter(d=>!d.j);const big=D.find(d=>{const Q=IB31.plan(d);return Q.A>4000});pos.set(big.x+big.nx,0,big.z+big.nz);IB31.go(big,1);STEP(60);return IB31.cur.name})()`));
for(const[n,w,h]of[['세로',412,760],['가로',800,370]]){await g.p.setViewportSize({width:w,height:h});await W(1500);await g.shot('shots/q'+w+'.png');
console.log(n,JSON.stringify(await E(`(()=>{let best=0,bt='',bo=0;const y=IB31.cur.lay[0];for(const q of y.IT){if(!q.act&&!q.t)continue;pos.x=q.x-3000;pos.z=q.z+1;STEP(3);const B=[...document.querySelectorAll('#ibb button,#ibb')].filter(e=>e.tagName==='BUTTON'&&e.checkVisibility());const r=B.map(e=>e.getBoundingClientRect());let ov=0;r.forEach(a=>{if(a.left<0||a.right>innerWidth||a.bottom>innerHeight||a.top<0)ov++;const o=document.elementFromPoint((a.left+a.right)/2,(a.top+a.bottom)/2);if(o&&!o.closest('#ibb'))ov+=100});if(ov>bo){bo=ov;bt=B.map(b=>b.textContent).join('/')}best=Math.max(best,B.length)}return{best,bo,bt}})()`)))}
await E(`document.documentElement.lang`);
await E(`(()=>{IB31.off();setEra('1970')})()`);await W(2500);
console.log(await E(`(()=>{const ds=IB31.doors('1970').filter(d=>!d.j);return JSON.stringify(ds.map((d,i)=>[i,d,IB31.plan(d)]).filter(a=>a[2].A>32&&a[2].A<34.5).map(a=>[a[0],a[2].name,+a[2].A.toFixed(1),a[1].i]))})()`));
await g.end()})()
