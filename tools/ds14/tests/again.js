// the star print shows no '한 장 더'; a plain camera photo afterwards does
const L=require('./lib.js'),fs=require('fs');module.exports=async(p,ev,W)=>{const O='/tmp/w/t/r5/';fs.mkdirSync(O,{recursive:true});await L.init(ev,7.5,2);await W(300);
await ev(`(()=>{DS14.go();DS14.step(27);const S=DS14.S;S.ph=2;S.tp=DS14.mt-29;for(let i=0;i<30&&S.ph!==4;i++)DS14.step(.4);let k=0;while(DS14.S&&!S.p2&&k++<90)DS14.step(.25);return [k,S.ph,S.p1,S.p2,(S.raw||[]).length,!!DS14.S]})()`).then(r=>console.log('shot',r));
const st=()=>p.evaluate(()=>{const v=s=>{const e=document.querySelector(s);return !!e&&e.offsetParent!==null};return{panel:!document.querySelector('#snapv').hidden,again:v('#snapAgain'),save:v('#snapDl'),file:document.querySelector('#snapDl').download}});
for(let i=0;i<40;i++){await W(400);if((await st()).panel)break}console.log('star print',await st());await p.screenshot({path:O+'star.jpg',quality:80});
await ev(`$('#snapClose').click();DS14.step(50);hasCam=()=>true;takeSnap();1`);await W(3000);console.log('plain photo',await st());await ev(`$('#snapAgain').click();1`);await W(3000);console.log('plain again',await st())};
