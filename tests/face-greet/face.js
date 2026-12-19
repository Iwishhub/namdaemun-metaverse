const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1100,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/cdnjs/,r=>r.fulfill({path:'/mnt/project-files/namdaemun/char12/viewer/three.min.js'}));
await p.route(/fonts\.|emqx/,r=>r.abort());
await p.goto('http://localhost:8817/index.html');await p.waitForTimeout(4000);
await p.click('button[data-l=ko]');await p.waitForTimeout(1500);
await p.getByText('여자 청년').first().click();await p.waitForTimeout(8000);
const ang=(a)=>Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));
for(const [lab,talk] of [['greet',0],['talk',1],['haggle',2]]){
 let n=await p.evaluate(()=>__T.near());
 if(!n){await p.evaluate(()=>N11.tp(0,10,0));await p.waitForTimeout(2000);n=await p.evaluate(()=>__T.near())}
 await p.evaluate(()=>{const s=__T.st();__T.setH(s.want+Math.PI)});await p.waitForTimeout(500);
 const s0=await p.evaluate(()=>__T.st());
 await p.evaluate(t=>t===2?__T.hag():__T.greet(t),talk);await p.waitForTimeout(2000);
 const s1=await p.evaluate(()=>__T.st());
 await p.screenshot({path:`/home/user/fc_${lab}.png`});
 console.log(lab,'dist',n&&n.d.toFixed(2),'before off',ang(s0.ry-s0.want).toFixed(2),'after off',ang(s1.ry-s1.want).toFixed(2));
}
// moving cancels
await p.evaluate(()=>{const s=__T.st();__T.setH(s.want+Math.PI);__T.greet(0)});await p.waitForTimeout(300);
await p.keyboard.down('w');await p.waitForTimeout(800);await p.keyboard.up('w');
console.log('errs',errs.slice(0,5));await b.close()})();
