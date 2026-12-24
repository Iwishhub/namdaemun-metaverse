// ---- v10.2xx JP21 part 2 (strategy team path survey + user: "people walk over the goods in the market") ----
// (1) A walk path can be blocked across its whole width for a stretch (now: 4 stretches, 1897: 6; e.g. path 21, 51 m at x 355 z -183).
//     Walkers walked into it, ground against the far side and were thrown out. At the start of each era every walk path is scanned
//     once (0.5 m steps, all lanes, a few paths per frame); a fully blocked stretch is treated like the end of the path: a walker
//     turns back about 1.5 m before it. Paths and ground are not changed.
// (2) Ground stalls, mats and goods: the background team lists them as window.NOWALK=[{x,z,hw,hd,ry,era}]. Path walkers and plaza
//     strollers treat them as blocked (only while their own walking is worked out, so the player is not affected), and anyone
//     standing or walking a line on one (onlookers, line walkers) is moved to just outside its edge.
const JP21P={B:new Map(),era:'',q:[],st:{scan:0,turn:0,out:0,runs:0},on:1,n:0};window.JP21P=JP21P;
JP21P.mats=()=>{const L=window.NOWALK;if(!Array.isArray(L))return[];return L.filter(r=>r&&(!r.era||r.era===era))};
function jp21In(r,x,z,m){const c=Math.cos(-(r.ry||0)),s=Math.sin(-(r.ry||0)),dx=x-r.x,dz=z-r.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<r.hw+(m||0)&&Math.abs(lz)<r.hd+(m||0)}
JP21P.npc=0;
{const _bl=blocked;blocked=function(x,z){if(_bl(x,z))return true;if(JP21P.npc&&JP21P.on){const M=JP21P.mc;if(M&&M.length)for(const r of M)if(jp21In(r,x,z))return true}return false}}
// the path walkers' and plaza strollers' turn: sepTick runs right before it, carsTick right after
{const _s=sepTick;sepTick=function(dt){JP21P.mc=JP21P.mats();JP21P.npc=1;return _s(dt)}}
{const _c=carsTick;carsTick=function(dt){JP21P.npc=0;return _c(dt)}}
function jp21Scan(w){const hw=Math.max(1,Math.min(3.5,(w.w||3)*.5)),R=[];let run=null;JP21P.npc=1;JP21P.mc=JP21P.mats();
 try{for(let s=0;s<=w.L;s+=.5){let ok=false;for(let c=-hw;c<=hw+.01;c+=.35){const[x,z]=walkPos({path:w,s,lat:c,dir:1});if(free(x,z)){ok=true;break}}if(!ok){if(!run)run=[s,s];run[1]=s}else if(run){R.push([run[0]-.25,run[1]+.25]);run=null}}if(run)R.push([run[0]-.25,run[1]+.25])}finally{JP21P.npc=0}
 return R}
function jp21PTick(){if(!JP21P.on||typeof walkPaths==='undefined')return;const key=era+'|'+(JP21P.mats().length);
 if(JP21P.era!==key){JP21P.era=key;JP21P.B.clear();JP21P.q=walkPaths.slice();JP21P.st.runs=0}
 for(let k=0;k<3&&JP21P.q.length;k++){const w=JP21P.q.shift();const R=jp21Scan(w);JP21P.st.scan++;if(R.length){JP21P.B.set(w,R);JP21P.st.runs+=R.length}}
 // turn back before a blocked stretch (any walker on that path, near or far), unless already inside one (then let them walk out)
 if(JP21P.B.size)for(const n of npcs){if(!n||!n.path||n.stop>0)continue;const R=JP21P.B.get(n.path);if(!R)continue;const s=n.s,a=s+n.dir*1.5;let inNow=false,ahead=false;for(const[s0,s1]of R){if(s>=s0&&s<=s1)inNow=true;if((n.dir>0&&s<s0&&a>=s0)||(n.dir<0&&s>s1&&a<=s1))ahead=true}
  if(ahead&&!inNow){n.dir*=-1;n.stk=0;n.wt8=0;n.stop=Math.max(n.stop||0,.3);JP21P.st.turn++}}
 // anyone standing on (or a line walker crossing) a ground stall: step out to just past its nearest edge
 const M=JP21P.mats();if(M.length&&(JP21P.n=(JP21P.n+1)%3)===0){for(const L of[idlers,EWALK,plazaWalkers,typeof crowd!=='undefined'?crowd:[]])for(const P of L){if(!P||!P.g||!P.g.visible||P.sit8||P.act==='vend'||P.act==='cook'||P.act==='staff')continue;const g=P.g.position;
   for(const r of M){if(!jp21In(r,g.x,g.z,.25))continue;const c=Math.cos(-(r.ry||0)),s=Math.sin(-(r.ry||0)),dx=g.x-r.x,dz=g.z-r.z;let lx=dx*c-dz*s,lz=dx*s+dz*c;const ex=r.hw+.3-Math.abs(lx),ez=r.hd+.3-Math.abs(lz);
    if(ex<ez)lx=Math.sign(lx||1)*(r.hw+.3);else lz=Math.sign(lz||1)*(r.hd+.3);const c2=Math.cos(r.ry||0),s2=Math.sin(r.ry||0),nx=r.x+lx*c2-lz*s2,nz=r.z+lx*s2+lz*c2;
    if(free(nx,nz)){g.x=nx;g.z=nz;if(P.w8&&P.w8.wait>0){}JP21P.st.out++}break}}}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{jp21PTick()}catch(e){}return _r(s,c)}}
window.jpIn=jp21In;JP21P.sum=()=>({...JP21P.st,paths:JP21P.B.size,left:JP21P.q.length,mats:JP21P.mats().length});
