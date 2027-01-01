// 1970 중앙상가 안: 카메라·키
(async()=>{const g=await require('./h.js')('site',{settle:1500,phone:true});const{E,W}=g;await g.p.setViewportSize({width:412,height:790});await g.p.evaluate(s=>__E(s),require('fs').readFileSync('walk.js','utf8'));
await E(`(()=>{document.querySelectorAll('button').forEach(b=>{if(/건너뛰기/.test(b.textContent))b.click()});setEra('1970');dist=6.2})()`);await W(1500);
console.log(await E(`(()=>{inEnter();pitch=.4;STEP(60);return [!!window.__in,player.g.scale.x,camera.fov,camera.position.y,LV31.cur&&1,IB31.err]})()`));await W(200);await g.shot('shots/m0.png');
console.log(await E(`(()=>{inExit();STEP(10);return [!!window.__in,player.g.scale.x]})()`));await g.end()})()