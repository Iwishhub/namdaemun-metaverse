const {chromium}=require('playwright');const OUT=process.env.OUT||'/tmp/bb';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+(process.env.W||1280),height:+(process.env.H||720)}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|emqx/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.route(/cdnjs.cloudflare.com.*three/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js',contentType:'text/javascript'}));
await p.route(/fonts\.googleapis|fonts\.gstatic|emqx/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8816)+'/index.html');await p.waitForTimeout(12000);await p.click('button[data-l=ko]');await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
if(process.env.OFF)await p.evaluate(()=>BB12.on=0);console.log('ver',await p.evaluate(()=>document.getElementById('ver').textContent));
const rects=()=>p.evaluate(()=>{const c=__T.cam(),V=c.position.clone(),f=2*Math.tan(c.fov*Math.PI/360);return __T.E.map(e=>{const v=e.s.position.clone();const dc=v.distanceTo(c.position);v.project(c);const k=innerHeight/(f*dc);return{me:!!e.me||e.s.renderOrder===999&&false,x:Math.round((v.x+1)/2*innerWidth),y:Math.round((1-v.y)/2*innerHeight),w:Math.round(e.s.scale.x*k*.92),h:Math.round(e.s.scale.y*k*.8),o:+e.s.material.opacity.toFixed(2)}})});
const ovl=R=>{let n=0;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],c=R[j];if(a.o>.3&&c.o>.3&&Math.abs(a.x-c.x)<(a.w+c.w)/2&&Math.abs(a.y-c.y)<(a.h+c.h)/2)n++}return n};
let tot=0,bad=0;
for(let k=0;k<+(process.env.N||4);k++){
 const ok=await p.evaluate(k=>{const L=__T.idl().filter(n=>n.g.visible);const n=L[(k*7)%L.length];if(!n)return 0;const g=n.g.position,a=n.g.rotation.y;const x=g.x+Math.sin(a)*1.6,z=g.z+Math.cos(a)*1.6;const h=Math.atan2(g.x-x,g.z-z);N11.tp(x,z,h);window.__n=n;return 1},k);if(!ok)continue;
 await p.waitForTimeout(1500);
 await p.evaluate(()=>__T.g(__n,1));
 for(const ms of [1200,500,600]){await p.waitForTimeout(ms);const R=await rects();const o=ovl(R);tot++;if(o)bad++;console.log(k,ms,'n',R.length,'overlap',o,JSON.stringify(R.slice(-3)))}
 await p.screenshot({path:OUT+'/talk-'+k+'.jpg',quality:70,type:'jpeg'});
}
console.log('BB12',await p.evaluate(()=>JSON.stringify(window.BB12&&BB12.st)),'samples',tot,'overlap',bad);
console.log('errs',errs);await b.close()})();
