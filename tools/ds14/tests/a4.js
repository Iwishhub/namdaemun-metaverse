// photo only: MODE n = how many visitors
const L=require('./lib.js');module.exports=async(p,ev,W)=>{const n=+process.env.NN,tag=process.env.TAG;await L.init(ev,+(process.env.PF||7.5),+(process.env.PS||3));await W(800);const O='/tmp/w/t/r2';
await ev(`(()=>{DS14.go();DS14.step(1);DS14.step(26);const S=DS14.S;if(${n}>=0){S.X.forEach((P,i)=>{if(i>=${n}){P.g.visible=false;P.dx.in=0;P.dx.at=1e9}});S.nx=1e9;while(S.R.length>${Math.max(0,n-12)}){ds14Drop(S.R.pop())}}S.nx=1e9;S.ph=2;S.tp=DS14.mt-29;DS14.step(1.6);return 1})()`);
let r;r=await ev(`(()=>{const S=DS14.S;for(let i=0;i<30&&S.ph!==4;i++)DS14.step(.5);return 1})()`);await W(1500);r=await ev(`(()=>{const S=DS14.S;let k=0;while(!S.p1&&k++<60)DS14.step(.25);return {ph:S.ph,L:DS14.last,u:+(DS14.mt-S.tp).toFixed(1)}})()`);console.log(tag,r);await W(500);await p.screenshot({path:O+'/live-'+tag+'.jpg',quality:80});
await ev(`DS14.step(2.4)`);for(let i=0;i<30;i++){await W(500);if((await ev(`DS14.print?1:0`))==='1')break}
L.save(await ev(`DS14.print||'none'`),O+'/print-'+tag+'.jpg');await W(300);await p.screenshot({path:O+'/ui-'+tag+'.jpg',quality:80});
};
