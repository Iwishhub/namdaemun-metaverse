const fs=require('fs');module.exports=async(p,E)=>{await p.waitForFunction(()=>__E('NB3.ready'),null,{timeout:40000});await p.waitForTimeout(1000);const T=process.env.TAG||'p';
const save=(u,f)=>{if(!u||!String(u).startsWith('data:')){console.log('noimg',String(u).slice(0,200));return}fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))};
await E(`(()=>{DS14.manual=1;const G=ds14Geo();const[x,z]=ds14At(G,7.5,3);pos.x=x;pos.z=z;player.g.position.set(x,0,z);NB3.on=${process.env.OLD?'false':'true'};window.__rr=renderer.render;
window.__shot=(cf,cs,h,tf,ts,th,fov)=>{const C=new THREE.PerspectiveCamera(fov||40,1100/660,.1,500);const[x,z]=ds14At(G,cf,cs);C.position.set(x,h,z);const[a,b]=ds14At(G,tf,ts);C.lookAt(a,th,b);C.updateMatrixWorld();renderer.setPixelRatio(1);renderer.setSize(1100,660,false);renderer.shadowMap.needsUpdate=true;renderer.render(scene,C);return renderer.domElement.toDataURL('image/jpeg',.85)};return 1})()`);
await E(`DS14.go();DS14.step(27);1`);console.log(await E(`JSON.stringify({ph:DS14.S&&DS14.S.ph})`));
if(process.env.SHOW){let n=0;for(const s of [4,6,8,9,8]){await E(`DS14.step(${s});__shot(9.5,2.5,1.7,0,0,1,36);1`);await p.waitForTimeout(500);save(await E(`__shot(9.5,2.5,1.7,0,0,1,36)`),`/tmp/game/${T}${n++}.jpg`)}}
await E(`(()=>{const S=DS14.S;S.ph=2;S.tp=DS14.mt-(DSN*DSBAR-1.5);for(let i=0;i<30&&S.ph!==4;i++)DS14.step(.4);let k=0;while(!S.duo&&k++<90)DS14.step(.2);DS14.step(.6);return 1})()`);
save(await E(`(__shot(9,0,1.6,0,0,1,40),__shot(9,0,1.6,0,0,1,40))`),`/tmp/game/${T}form.jpg`);
for(let i=0;i<14;i++){await E(`DS14.step(1);1`);await p.waitForTimeout(300)}await p.waitForTimeout(4000);const u=await E(`DS14.print||'none'`);save(u,`/tmp/game/${T}print.jpg`);
await E(`DS14.step(45);1`);console.log(await E(`JSON.stringify({ph:DS14.S?DS14.S.ph:'none',err:DS14.err||0,te:typeof tickErr!=='undefined'?tickErr:0,nb:NB3.err&&NB3.err.stack,M:DS14.M.filter(P=>P.g.visible).length})`))}
