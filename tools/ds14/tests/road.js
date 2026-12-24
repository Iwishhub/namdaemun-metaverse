// nobody of the show may walk on a carriageway: counts person-frames on asphalt for the group, its own fans and the passers-by it calls over, from arrival to leaving
// NODE_PATH=$(npm root -g) CASE=rite|free|rain|far [N=shows] node hc.js page.html road.js
const E=process.env,C=E.CASE||'rite',N=+(E.N||1);module.exports=async(p,ev,W)=>{
const at=C==='rite'||C==='far'?'10:45:28':'18:20:32',f=C==='rite'?[-24,-2]:C==='far'?[-60,10]:[-80,12];
await ev(`(()=>{const[x,z]=G2W(${f});pos.x=x;pos.z=z;player.g.position.set(x,0,z);heading=Math.atan2(GC[0]-x,GC[1]-z);yaw=heading+Math.PI;dist=7;pitch=.12;__start(${Date.parse('2026-12-24T'+at+'+09:00')});clock.getDelta=()=>{clock.elapsedTime+=1/20;return 1/20};renderer.render=()=>{};DS14.next=0;
 window.__c={M:[0,0,0],X:[0,0,0],R:[0,0,0],taken:0,pop:0,start:[],end:[],stuck:0,shows:0};window.__seen=new Set();window.__v=new Map();
 window.__chk=()=>{const S=DS14.S,c=__c;for(const[k,L]of[['M',DS14.M],['X',S?S.X:[]],['R',S?S.R:[]]])for(const P of L){if(!P.g.visible){__v.delete(P);continue}const q=P.g.position,w=onAsph(q.x,q.z);c[k][0]++;if(w){c[k][1]++;__seen.add(P);c[k][2]=[...__seen].length}
   if(k==='M'){if(!__v.has(P)){__v.set(P,1);c.start.push([Math.round(Math.hypot(q.x-S.G.x,q.z-S.G.z)),e9InView(q.x,q.z)?1:0,w?1:0])}P.lq=[q.x,q.z]}}c.taken=Math.max(c.taken,S?S.R.length:0)};return 1})()`);
let ph='-1',T=[],n=0;for(let i=0;i<150*N;i++){const r=JSON.parse(await ev(`(()=>{for(let k=0;k<20;k++){__pump(1,1/20);__chk()}const S=DS14.S;return[S?S.ph:-1,DS14.M.filter(P=>P.g.visible).length]})()`));
 if(C==='rain'&&r[0]===2&&!T.r){T.r=1;await ev(`Object.defineProperty(WX8,'rain',{get:()=>1,set:v=>{},configurable:true})`)}
 if(String(r[0])!==ph){T.push(i+':'+r[0]);if(r[0]===-1&&i>5){n++;if(n>=N)break;await ev('DS14.next=0;DS14.force=1')}ph=String(r[0])}}
console.log(E.TAG||C,await ev('__c'),T.join(' '))};
