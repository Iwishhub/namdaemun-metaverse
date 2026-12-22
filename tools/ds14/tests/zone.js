// whole show run through the real game loop: who gets how close to the middle of the stage, phase by phase
// MODE walk (player keeps walking at the stage) | in (player starts on it) | auto (auto-walk across it); PT = patrol clock (s) at the start of the show
const L=require('./lib.js'),fs=require('fs');module.exports=async(p,ev,W)=>{const m=process.env.MODE||'walk',O='/tmp/w/t/r4/';fs.mkdirSync(O,{recursive:true});
await L.init(ev,m==='in'?.5:m==='auto'?11:7.5,m==='in'?1:.3);await ev(`DS14.manual=0;1`);
await ev(`(()=>{window.__T={t:clock.elapsedTime,p:${process.env.PT||20}};const T=__T;clock.getDelta=()=>{T.t+=1/15;clock.elapsedTime=T.t;return 1/15};srPlan=()=>({c:'S',t:T.p,u:0,key:'test'});const rr=renderer.render;
Object.defineProperty(WX8,'rain',{get:()=>0,set:v=>{},configurable:true});
const G=ds14Geo();window.__G=G;window.__R={};window.__log=[];
window.__run=(sec)=>{const sv=renderer.render;renderer.render=()=>{};try{for(let i=0;i<sec*15;i++){T.p+=1/15;${m==='walk'?"keys.w=true;yaw=Math.atan2(pos.x-G.x,pos.z-G.z)+.12*Math.sin(T.t);":''}tickBody();const S=DS14.S,ph=S?S.ph:'-',K=(ph===4?'4photo':'ph'+ph),A=__R[K]=__R[K]||{n:0};A.n++;
 const ck=(nm,P)=>{const q=P.isVector3?P:P.g.position;if(P.g&&!P.g.visible)return;const d=Math.hypot(q.x-G.x,q.z-G.z);const a=A[nm]=A[nm]||{min:99,in:0};if(d<a.min)a.min=+d.toFixed(2);if(d<4.5)a.in++};
 ck('player',pos);npcs.forEach(P=>ck('npc',P));idlers.forEach(P=>ck('idler',P));plazaWalkers.forEach(P=>ck('stroller',P));crowd.forEach(P=>ck('crowd',P));actors.forEach(a=>ck('actor',a.P));MASC.forEach(o=>ck('mascot',o));CAST.forEach(P=>ck('guard',P));DS14.X.forEach(P=>ck('fan',P));
 // guards against the audience and jumps
 for(const P of CAST){if(!P.g.visible){P._q=null;continue}const q=P.g.position;if(P._q){const v=Math.hypot(q.x-P._q[0],q.z-P._q[1])*15;A.gv=Math.max(A.gv||0,+v.toFixed(2))}P._q=[q.x,q.z];for(const F of DS14.X.concat(S?S.R:[]))if(F.g.visible)A.gf=Math.min(A.gf||99,+Math.hypot(q.x-F.g.position.x,q.z-F.g.position.z).toFixed(2))}
 for(const P of [...plazaWalkers,...idlers]){const q=P.g.position;if(P._q){const v=Math.hypot(q.x-P._q[0],q.z-P._q[1])*15;if(v>(A.wv||0))A.wv=+v.toFixed(1)}P._q=[q.x,q.z]}
}}finally{renderer.render=sv}return S_()};window.S_=()=>({ph:DS14.S?DS14.S.ph:'-',p:+T.p.toFixed(0),sl:+srS(SRCO.S,T.p).toFixed(0)});return 1})()`);
console.log(m,await ev(`(()=>{const D=ds14Det(SRCO.S);return D.map(d=>({A:d.A,B:d.B,len:+d.cum[d.cum.length-1].toFixed(1),bad:d.bad,sg:d.sg}))})()`));
await ev(`DS14.next=1;DS14.wait=0;1`);const t0=Date.now();
for(let k=0;k<12;k++){const r=await ev(`__run(9)`);if(m==='auto'&&k===4)console.log('auto start',await ev(`(()=>{const q=ds14At(__G,-12,0);AD10.on=1;AD10.run=0;AD10.path=null;const T={x:q[0],z:q[1]};window.__AT=T;AD10.step=()=>{const dx=T.x-pos.x,dz=T.z-pos.z,l=Math.hypot(dx,dz);if(l<1){AD10.on=0;return null}return[dx/l,dz/l]};return 1})()`));if(m==='auto'&&k>3&&k<7)console.log('auto',await ev(`[AD10.on,+(pos.x-__AT.x).toFixed(1),+(pos.z-__AT.z).toFixed(1)]`));if(m==='stay'&&k===8)L.save(await ev(`DS14.print||'none'`),O+'photo.jpg');if(process.env.SHOT)L.save(await ev(`__shot(16,9,9,0,0,1,45,1000,640)`),O+m+'-'+k+'.jpg');if(k===11)console.log(m,r,Date.now()-t0+'ms')}
console.log(m,await ev(`Object.entries(__R).map(([k,v])=>k+' '+JSON.stringify(v)).join('\\n')`));
console.log(m,'held',await ev(`({dz:[...npcs,...idlers,...crowd].filter(P=>P.dz).length,dj:[...npcs,...idlers,...plazaWalkers].filter(P=>P.dj).length,zn:DS14.zn,err:tickErr})`))};
