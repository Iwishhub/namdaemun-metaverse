const L=require('./lib.js');module.exports=async(p,ev,W)=>{await L.init(ev,7,1.5);const O='/tmp/w/t/r2';await ev(`DS14.go();DS14.step(1);DS14.step(26);DS14.step(11);1`);
const s=async(k,sec,n,a)=>{await ev(`(()=>{if(!DS14.pl||DS14.pl.k!=='${k}')ds14Do('${k}');DS14.step(${sec});return 1})()`);L.save(await ev(`__shot(${a})`),O+'/d-'+n+'.jpg')};
await s('copy',2,1,'11,3.4,1.9,3,.5,1.0,40');await s('copy',4,2,'11,3.4,1.9,3,.5,1.0,40');await s('stick',2,3,'3.5,4.6,1.6,7.5,1,1.1,45');await s('beat',2,4,'3.5,4.6,1.6,7.5,1,1.1,45');};
