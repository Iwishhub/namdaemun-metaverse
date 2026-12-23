// two-shot edge cases: MODE rain|walk (interrupted while the star is beside the player), pose (player's own pose), live (portrait phone view)
const L=require('./lib.js');module.exports=async(p,ev,W)=>{const m=process.env.MODE,O='/tmp/w/t/r3/';await L.init(ev,7.5,3);await W(300);
console.log(m,await ev(`(()=>{DS14.go();DS14.step(27);const S=DS14.S;S.ph=2;S.tp=DS14.mt-(DSN*DSBAR-1.5);for(let i=0;i<30&&S.ph!==4;i++)DS14.step(.4);let k=0;while(!S.duo&&k++<90)DS14.step(.2);DS14.step(.6);return {duo:!!S.duo,ph:S.ph}})()`));
const st=()=>ev(`({S:DS14.S?DS14.S.ph:'none',held:[...npcs,...idlers,...plazaWalkers].filter(P=>P.dj).length,M:DS14.M.filter(P=>P.g.visible).length,b:+player.b.position.y.toFixed(3),rz:+player.b.rotation.z.toFixed(3),arm:+player.arms[1].rotation.x.toFixed(2),y:+player.g.position.y.toFixed(2),fx:player.g.getObjectByProperty('uuid','')||0,cam:!!(DS14.S&&DS14.S.cam),print:!!DS14.print,err:DS14.err||0})`);
if(m==='rain')await ev(`Object.defineProperty(WX8,'rain',{get:()=>1,set:v=>{},configurable:true});1`);
if(m==='walk')await ev(`pos.x+=60;1`);
if(m==='pose')await ev(`guPose('heart');1`);
if(m==='live'){await ev(`DS14.step(1.6);1`);await W(900);await p.screenshot({path:O+'live-phone.jpg',quality:80})}
await ev(`DS14.step(7);1`);await W(5000);console.log(m,'after 7s',await st());

await ev(`DS14.step(45);1`);await W(1500);console.log(m,'after 52s',await st());L.save(await ev(`DS14.print||'none'`),O+m+'.jpg')};
