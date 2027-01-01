// 롯데손해보험 1층 시야, 2층 카페: 메뉴판·쟁반·마시기 장면. node c3.js 접두 [site] [아바타]
const[,,px='v',site='site',av='']=process.argv;(async()=>{const g=await require('./h.js')(site,{settle:1500,phone:true,ls:av?{'ndm-avatar':JSON.stringify(av)}:{}});const{E,W}=g;await g.p.setViewportSize({width:412,height:790});await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
const shot=async n=>{await E('STEP(2)');await W(120);await g.shot('shots/'+px+n+'.png')};
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()});dist=6.2;const d=IB31.doors('now').filter(d=>!d.j&&!d.old7).find(d=>/롯데손해/.test(IB31.plan(d).name||(d.b&&d.b.n)||''));const D=d||IB31.doors('now').find(d=>!d.j&&IB31.plan(d).es&&/cafe/.test(IB31.plan(d).kinds[1]));pos.set(D.x+D.nx,0,D.z+D.nz);IB31.go(D,1);STEP(10)})()`);
console.log(await E(`[IB31.cur.name,IB31.cur.kinds.slice(0,3),IB31.cur.A|0]`));

const ck=`(()=>{const Q=IB31.cur;return [LV31.y.toFixed(2),camera.position.y.toFixed(2),camD.toFixed(2),IB31.CU.c.value.toFixed(2),player.g.visible]})()`;
await E(`(()=>{const Q=IB31.cur;window.__W=[];pitch=.35;for(const n of[.1,.3,.5,.7,.9]){}})()`);
const Ps=JSON.parse(await E(`(()=>{const Q=IB31.cur,h=Q.st.hole,O=[];for(const t of[.9,1.6,2.2,2.9]){let b=null,bd=9;for(let x=h[0];x<h[1];x+=.15)for(let z=h[2];z<h[3];z+=.15){const y=Q.S.H(x,z,t);if(y==null||!Q.S.at(x,z,y,'stair'))continue;const d=Math.abs(y-t);if(d<bd){bd=d;b=[x,z,y]}}O.push(b)}return JSON.stringify(O)})()`));console.log(JSON.stringify(Ps));let i=0;
for(const p of Ps){if(!p)continue;for(const y of[.6,3.6]){await E(`(()=>{pos.x=-3000+${p[0]};pos.z=${p[1]};pos.y=LV31.y=${p[2]};yaw=${y};STEP(30)})()`);await shot('s'+i++);console.log(await E(ck))}}
console.log(await E('IB31.err'));await g.end()})()