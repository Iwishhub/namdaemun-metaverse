// close-up of a guard's hand and pole, to see whether a 17 cm gap from the wrist bone is a real gap
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.env.OUT||'/tmp/pole';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:600,height:600}});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx|abacus/,r=>r.abort());
await p.goto('http://localhost:8825/index.html');await p.waitForTimeout(12000);await p.evaluate(()=>{const b=document.querySelector('button[data-l=ko]');if(b)b.click()});await p.waitForTimeout(1000);await p.getByText('여자 청년').first().evaluate(e=>e.click()).catch(()=>{});await p.waitForTimeout(5000);
const E=s=>p.evaluate(s=>__EV2(s),s);
const info=await E(`(()=>{const P=NB3R[200];const w=P.g.getWorldPosition(new THREE.Vector3());pos.x=w.x+2.5;pos.z=w.z+2.5;window.__PP=P;return JSON.stringify({act:P.act,nc:P.nc,x:w.x,z:w.z})})()`);console.log(info);
await p.waitForTimeout(5000);
for(const[k,yaw]of [['a',0],['b',1.6],['c',3.1]]){const d=await E(`(()=>{const P=__PP,X=P.nb3,i=X.s.pole&&X.s.pole[0]?0:1,hb=X.B[i?'handL':'handR'];P.g.updateMatrixWorld(true);const rm=new THREE.Matrix4().multiplyMatrices(P.g.matrixWorld,X.root.matrix);const h=new THREE.Vector3().setFromMatrixPosition(hb.matrixWorld).applyMatrix4(rm);const c=new THREE.PerspectiveCamera(30,1,.05,50);c.position.set(h.x+Math.sin(${yaw})*1.2,h.y+.2,h.z+Math.cos(${yaw})*1.2);c.lookAt(h);c.updateMatrixWorld();renderer.setSize(600,600,false);renderer.render(scene,c);return renderer.domElement.toDataURL('image/jpeg',.9)+'|'+X.cur})()`);const [u,cur]=d.split('|');fs.writeFileSync(OUT+'/pole-'+k+'.jpg',Buffer.from(u.split(',')[1],'base64'));console.log(k,cur)}
await b.close()})();
