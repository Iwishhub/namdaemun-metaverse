const L=require('./lib.js');module.exports=async(p,ev,W)=>{const T=process.env.TAG;await L.init(ev,+(process.env.PF||9),2.5,+(process.env.DI||6));const O='/tmp/w/t/r2';
await ev(`(()=>{const G=ds14Geo();yaw=Math.atan2(G.x-pos.x,G.z-pos.z)+Math.PI+.2;pitch=.14;DS14.go();DS14.step(1);DS14.step(25);return 1})()`);await W(900);await p.screenshot({path:`${O}/ui-${T}-0.jpg`,quality:80});
await ev(`DS14.step(11)`);await W(700);console.log(T,'btn',await p.evaluate(()=>{const r=[...document.querySelectorAll('#ds14act button')].map(b=>{const q=b.getBoundingClientRect(),e=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return [b.textContent,Math.round(q.x),Math.round(q.y),Math.round(q.width),Math.round(q.height),e===b]});return JSON.stringify(r)}));
const b=await p.$('#ds14act button[data-k=copy]');await b.click({timeout:4000}).catch(e=>console.log('click',e.message.slice(0,200)));console.log(T,'pl',await ev(`JSON.stringify({pl:DS14.pl&&DS14.pl.k,did:DS14.S.did})`));
await ev(`DS14.step(4.5)`);await W(700);await p.screenshot({path:`${O}/ui-${T}-1.jpg`,quality:80});
const s=async(k,n)=>{await ev(`ds14Do('${k}');DS14.step(1.7)`);await W(600);await p.screenshot({path:`${O}/ui-${T}-${n}.jpg`,quality:80});console.log(k,await ev(`DS14.pl&&DS14.pl.k`))};await s('stick',2);await s('sing',3);
console.log('same again =',await ev(`ds14Do('sing');String(DS14.pl)`));
await ev(`(()=>{let i=0;while(DS14.S.ph!==4&&i++<40)DS14.step(.5);DS14.step(3);return 1})()`);for(let i=0;i<8;i++){await ev(`DS14.step(.4)`);await W(250)}await p.screenshot({path:`${O}/ui-${T}-4.jpg`,quality:80});
};
