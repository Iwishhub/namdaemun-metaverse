// 길 안내 그림, 저장 실패·두 창 경우 돈 합계
(async()=>{const g=await require('./h.js')('site',{settle:1500,phone:true});const{E,W}=g;await g.p.setViewportSize({width:412,height:860});await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()});const d=IB31.doors(era).find(d=>d.i===287&&!d.j);pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(10)})()`);
const cl=s=>E(`(()=>{const b=[...document.querySelectorAll('#ibn .bk button')].find(b=>b.textContent.includes('${s}')&&!b.disabled);if(!b)return 'X';b.click();return 'ok'})()`);
console.log(await E(`(()=>{const Q=IB31.cur,q=Q.lay[0].IT.find(q=>q.t==='svc'),o=q.d/2+.6,R=IB31.dbg.route(Q,0,pos.x+3000,pos.z,q.x+Math.sin(q.ry)*o,q.z+Math.cos(q.ry)*o),e=R[R.length-1];pos.x=-3000+e[0];pos.z=e[1];STEP(20);const b=[...document.querySelectorAll('#ibb button')].find(b=>/안내/.test(b.textContent));b.click();return b.textContent})()`),await cl('신분증'));
await E(`(()=>{const G=IB31.cur.gd,x=pos.x+3000,z=pos.z,R=IB31.dbg.route(IB31.cur,0,x,z,G.x,G.z),e=R[Math.min(2,R.length-1)];yaw=Math.atan2(x-e[0],z-e[1]);STEP(30)})()`);await W(600);await g.shot('shots/bg0.png');
console.log(await E(`(()=>{const G=IB31.cur.gd;pos.x=-3000+G.x;pos.z=G.z;STEP(5);return [!!IB31.cur.gd,document.getElementById('ibb').textContent]})()`));
// 저장이 막힌 때: 돈이 그대로여야 한다
await E(`localStorage.setItem('ndm-bk31',JSON.stringify({id:1,pb:1,bal:7000,h:[],d:{}}))`);
console.log(await E(`(()=>{const S=Storage.prototype,o=S.setItem,tot=()=>[wallet,JSON.parse(localStorage.getItem('ndm-bk31')).bal,JSON.parse(localStorage.getItem('ndm-money'))];const Q=IB31.cur,out=[tot()];const run=(k,n)=>{const q=Q.lay[0].IT.find(q=>q.t==='teller');pos.x=-3000+q.x+Math.sin(q.ry)*1.4;pos.z=q.z+Math.cos(q.ry)*1.4;STEP(3);[...document.querySelectorAll('#ibb button')][0].click();const c=s=>{const b=[...document.querySelectorAll('#ibn .bk button')].find(b=>b.textContent.includes(s)&&!b.disabled);b&&b.click()};c(k);c(n)};
S.setItem=function(k,v){if(k==='ndm-bk31')throw 1;return o.call(this,k,v)};run('입금','5,000');out.push(['예금 저장 막힘',...tot()]);S.setItem=function(k,v){if(k==='ndm-money')throw 1;return o.call(this,k,v)};run('출금','5,000');out.push(['지갑 저장 막힘',...tot()]);S.setItem=o;
localStorage.setItem('ndm-money',JSON.stringify(JSON.parse(localStorage.getItem('ndm-money'))-2000));run('입금','5,000');out.push(['다른 창에서 2,000원 씀',...tot()]);return JSON.stringify(out)})()`));
console.log(g.errs.filter(e=>!/WebSocket|shininess|bgm|sfx13/.test(e)).slice(0,3));await g.end()})()
