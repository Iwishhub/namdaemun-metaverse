// the view near the show: it may turn to the stage by itself once, but a drag or a wheel by the player ends that for the whole show
// NODE_PATH=$(npm root -g) CASE=rite|free|wheel|none node hc.js page.html turn.js  (DT=seconds per frame, .3 = a slow machine)
const E=process.env,D=+(E.DT||1/30),C=E.CASE||'rite';module.exports=async(p,ev,W)=>{
const at=C==='free'?'18:20:32':'10:45:33',f=C==='free'?[-80,10]:[-24,-2];
await ev(`(()=>{const[x,z]=G2W(${f});pos.x=x;pos.z=z;player.g.position.set(x,0,z);heading=Math.atan2(GC[0]-x,GC[1]-z);yaw=heading+Math.PI;dist=7;pitch=.12;__start(${Date.parse('2026-12-24T'+at+'+09:00')});clock.getDelta=()=>{clock.elapsedTime+=${D};return Math.min(${D},.1)};renderer.render=()=>{};DS14.next=0;return 1})()`);
const run=async s=>{for(let i=0;i<s;i++)await ev(`(()=>{__pump(${Math.round(1/D)},${D});return 1})()`)},yaw=async()=>+await ev('yaw'),d=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)).toFixed(2),ph=()=>ev('DS14.S?DS14.S.ph+(DS14.S.pre?"p":""):-1');
const drag=async()=>{await p.mouse.move(650,380);await p.mouse.down();for(let i=1;i<=20;i++)await p.mouse.move(650+i*12,380);await p.mouse.up()};
if(C==='free'){for(let i=0;i<70&&+(await ph())<1;i++)await run(1)}else await run(10);
const y0=await yaw();if(C!=='none'){if(C==='wheel'){await p.mouse.move(650,380);await p.mouse.wheel(0,40)}else await drag()}
const y1=await yaw(),h=await ph();if(E.CHAT)await ev('DS14.S.ct=DS14.S.tl');// v10.226 bug: the chatter timer of the crowd restarted the turning
const out=[];let y=y1;for(let i=0;i<8;i++){await run(5);const n=await yaw();out.push(d(y,n));y=n}
console.log(C,'ph',h,'by hand',d(y0,y1),'every 5 s after',out.join(' '),'ph',await ph())};
