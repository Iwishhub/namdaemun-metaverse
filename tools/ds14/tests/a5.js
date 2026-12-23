// close-up for one character: WHO, NN visitors, PS player's side
const L=require('./lib.js');module.exports=async(p,ev,W)=>{const n=+process.env.NN,tag=process.env.TAG,O='/tmp/w/t/r3';require('fs').mkdirSync(O,{recursive:true});await L.init(ev,+(process.env.PF||7.5),+(process.env.PS||3));await W(500);
await ev(`(()=>{DS14.fk='${process.env.FK||''}';DS14.go();DS14.step(27);const S=DS14.S;S.X.forEach((P,i)=>{if(i>=${n}){P.g.visible=false;P.dx.in=0;P.dx.at=1e9}});S.nx=1e9;while(S.R.length>${Math.max(0,n-12)})ds14Drop(S.R.pop());S.ph=2;S.tp=DS14.mt-(DSN*DSBAR-1.5);for(let i=0;i<30&&S.ph!==4;i++)DS14.step(.4);return 1})()`);
let r;for(let c=0;c<(+process.env.C||1);c++){await W(1200);
r=await ev(`(()=>{const S=DS14.S;let k=0;while(!S.p2&&k++<90)DS14.step(.25);return {ph:S.ph,L:DS14.last,c:+(DS14.mt-S.cd).toFixed(1)}})()`);console.log(tag,r);
for(let i=0;i<40;i++){await W(400);if((await ev(`DS14.print?1:0`))==='1')break}
L.save(await ev(`DS14.print||'none'`),O+'/'+tag+'.jpg')}
await p.screenshot({path:O+'/'+tag+'-ui.jpg',quality:80});
console.log(tag,await ev(`(()=>{DS14.step(45);return {S:!!DS14.S,held:[...npcs,...idlers,...plazaWalkers].filter(P=>P.dj).length,b:player.b.position.y,r:player.b.rotation.z}})()`))};
