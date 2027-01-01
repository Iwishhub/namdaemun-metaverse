// 은행 체험 끝까지: 앉아서 업무 → 신분증 안내 → 필기대 → 통장 → 입금·출금 → 놀이 → ATM → 상담 부스. node b3.js [lang] [건물] [출력접두]
const[,,lg='ko',bi='287',px='bk']=process.argv;(async()=>{const g=await require('./h.js')('site',{settle:1500,phone:true});const{E,W}=g;await g.p.setViewportSize({width:412,height:860});await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()});LANG='${lg}';const d=IB31.doors(era).find(d=>d.i===${bi}&&!d.j);pos.set(d.x+d.nx,0,d.z+d.nz);IB31.go(d,1);STEP(10)})()`);
const go=(t,fx=.5)=>E(`(()=>{if(PS9.on)playerSit(false);const Q=IB31.cur,q=Q.lay[0].IT.find(q=>q.t==='${t}');const o=q.d/2+${fx},R=IB31.dbg.route(Q,0,pos.x+3000,pos.z,q.x+Math.sin(q.ry)*o,q.z+Math.cos(q.ry)*o),e=R&&R[R.length-1];if(!e)return 'noroute';pos.x=-3000+e[0];pos.z=e[1];yaw=q.ry+.45;STEP(30);return document.getElementById('ibb').textContent})()`);
const ib=n=>E(`(()=>{const b=[...document.querySelectorAll('#ibb button')][${n}];if(!b)return 'X';const t=b.textContent;b.click();STEP(3);return t})()`);
const pn=()=>E(`(()=>{const p=document.getElementById('ibn');return p.hidden?'(닫힘)':p.innerText.replace(/\\n+/g,' / ').slice(0,330)})()`);
const cl=s=>E(`(()=>{const b=[...document.querySelectorAll('#ibn .bk button')].find(b=>b.textContent.includes(${JSON.stringify(s)})&&!b.disabled);if(!b)return 'X ${s}';b.click();STEP(2);return 'ok'})()`);
const shot=async n=>{await W(350);await g.shot('shots/'+px+n+'.png')};const m0=await E('wallet');
const sum=()=>E(`(()=>{const o=JSON.parse(localStorage.getItem('ndm-bk31')||'{}');return [wallet,o.bal||0,wallet+(o.bal||0),JSON.parse(localStorage.getItem('ndm-money'))]})()`);
console.log('창구 앞',await go('teller',.1));
console.log('앉기',await E(`(()=>{const Q=IB31.cur,q=Q.lay[0].IT.find(q=>q.t==='teller'),x=q.x+Math.sin(q.ry)*.93,z=q.z+Math.cos(q.ry)*.93;playerSit(true,{x:-3000+x,z,h:.45,face:q.ry+Math.PI,cross:0});STEP(20);return document.getElementById('ibb').textContent})()`));
await shot(0);console.log(await ib(0),await pn());await shot(1);
if(lg==='ko'&&bi==='287'){
console.log(await cl('통장 만들기'),await pn());await shot(2);console.log(await cl('필기대로'),await pn(),await E(`JSON.stringify([PS9.on,!!IB31.cur.gd])`));await W(600);await shot(3);
console.log('필기대',await go('wdesk'),await ib(0),await pn());console.log(await cl('역사'),await pn());await shot(4);console.log(await cl('창구로'),await pn());
console.log('창구',await go('teller',.1),await ib(0));console.log(await cl('통장 만들기'),await pn());await shot(5);console.log(await cl('입금하기'),await pn());console.log(await cl('5,000'),await sum(),await cl('10,000'),await sum(),await cl('전부'),await sum(),await pn());await shot(6);
console.log(await cl('출금하기'),await cl('1,000'),await sum(),await cl('전부'),await sum());console.log(await cl('다른 업무'),await cl('동전'));
console.log(await E(`(()=>{const P=document.querySelector('#ibn');for(let i=0;i<60;i++){const go=+P.querySelector('.b b').textContent.replace(/\\D/g,''),now=+P.querySelector('.m').textContent.split('·')[0].replace(/\\D/g,''),c=[500,100,50,10].find(c=>now+c<=go);[...P.querySelectorAll('button.c')].find(b=>b.textContent==c).click();if(!P.querySelector('button.c'))break}return P.innerText.slice(0,120)})()`));
console.log(await cl('한 번 더'));await shot(7);await cl('뒤로');
console.log(await cl('지폐'));await shot(8);for(let i=0;i<3;i++){console.log(await E(`(()=>{const b=document.querySelector('#ibn .bk .r button');b.click();return document.querySelector('#ibn .m').textContent})()`),await cl(i<2?'다음':'결과'))}console.log(await pn(),await cl('다른'));
console.log('부스',await go('booth',.1),await ib(0),await pn());console.log(await cl('저축 계획'),await cl('새 안경'),await cl('3,000'),await pn());console.log(await cl('다른'),await cl('금융사기'),await pn());await shot(9);for(let i=0;i<3;i++){await E(`document.querySelector('#ibn .bk .r button').click()`);await cl(i<2?'다음':'결과')}console.log(await pn());await E(`document.querySelector('#ibn button').click()`);
console.log('ATM',await go('atm',.2),await ib(0),await pn());await shot('a');console.log(await cl('입금'),await cl('1,000'),await sum());await E(`document.querySelector('#ibn button').click()`);
console.log('번호표',await go('qm'),await ib(0));console.log('안내',await go('svc'),await ib(0),await pn());await shot('b');await W(1600);console.log(await E(`localStorage.getItem('ndm-bk31')+' | '+localStorage.getItem('ndm-ib31n')+' | '+document.getElementById('toast').textContent`))}
console.log(m0,await sum(),await E('IB31.err'),g.errs.filter(e=>!/WebSocket|shininess|bgm|sfx13/.test(e)).slice(0,3));await g.end()})()
