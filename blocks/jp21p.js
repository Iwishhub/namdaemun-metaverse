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
// rect test, same as the background team's NOWALK.hit: three.js rotation.y; hw/hd already hold their 0.3 m margin
function jp21In(r,x,z,m){const c=Math.cos(r.ry||0),s=Math.sin(r.ry||0),dx=x-r.x,dz=z-r.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<=r.hw+(m||0)&&Math.abs(lz)<=r.hd+(m||0)}
// 2 m grid over this era's rects (rebuilt when era or NOWALK.v changes)
JP21P.G=null;JP21P.gk='';function jp21Grid(){const L=window.NOWALK;const k=era+'|'+(L&&L.v)+'|'+(L&&L.length);if(JP21P.gk===k)return JP21P.G;JP21P.gk=k;const G=new Map();if(Array.isArray(L))for(const r of L){if(!r||(r.era&&r.era!==era))continue;const R=r.R||Math.hypot(r.hw,r.hd);for(let gx=Math.floor((r.x-R)/2);gx<=Math.floor((r.x+R)/2);gx++)for(let gz=Math.floor((r.z-R)/2);gz<=Math.floor((r.z+R)/2);gz++){const q=gx*8192+gz;(G.get(q)||G.set(q,[]).get(q)).push(r)}}JP21P.G=G;return G}
function jp21Hit(x,z){const G=jp21Grid();if(!G.size)return null;const A=G.get(Math.floor(x/2)*8192+Math.floor(z/2));if(A)for(const r of A)if(jp21In(r,x,z))return r;return null}
JP21P.npc=0;
{const _bl=blocked;blocked=function(x,z){if(_bl(x,z))return true;if(JP21P.npc&&JP21P.on&&jp21Hit(x,z))return true;return false}}
// the path walkers' and plaza strollers' turn: sepTick runs right before it, carsTick right after
{const _s=sepTick;sepTick=function(dt){JP21P.mc=JP21P.mats();JP21P.npc=1;return _s(dt)}}
{const _c=carsTick;carsTick=function(dt){JP21P.npc=0;return _c(dt)}}
function jp21Scan(w){const hw=Math.max(1,Math.min(3.5,(w.w||3)*.5)),R=[];let run=null;JP21P.npc=1;JP21P.mc=JP21P.mats();
 try{for(let s=0;s<=w.L;s+=.5){let ok=false;for(let c=-hw;c<=hw+.01;c+=.35){const[x,z]=walkPos({path:w,s,lat:c,dir:1});if(free(x,z)){ok=true;break}}if(ok&&typeof xwRoad==='function'){const[cx,cz]=walkPos({path:w,s,lat:0,dir:1});if(xwRoad(cx,cz))ok=false}// crossing a road off a crosswalk: as good as a wall (XW25)
   if(!ok){if(!run)run=[s,s];run[1]=s}else if(run){R.push([run[0]-.25,run[1]+.25]);run=null}}if(run)R.push([run[0]-.25,run[1]+.25])}finally{JP21P.npc=0}
 return R}
// out of sight: put them straight there; on screen: they walk out (never a visible jump)
function jp21Go(P,x,z){const g=P.g.position;const seen=P.g.visible&&(typeof e9InView!=='function'||e9InView(g.x,g.z)||e9InView(x,z));if(!seen){g.x=x;g.z=z;JP21P.st.out++;return}P.jpo=[x,z];JP21P.st.walk=(JP21P.st.walk||0)+1}
function jp21Walk(dt){for(const L of[idlers,EWALK,plazaWalkers])for(const P of L){if(!P||!P.jpo)continue;const g=P.g.position,dx=P.jpo[0]-g.x,dz=P.jpo[1]-g.z,d=Math.hypot(dx,dz);if(d<.03||!P.g.visible){if(!P.g.visible){g.x=P.jpo[0];g.z=P.jpo[1]}P.jpo=null;continue}const st=Math.min(d,1.2*dt);g.x+=dx/d*st;g.z+=dz/d*st;P.g.rotation.y=Math.atan2(dx,dz);try{animate(P,1.2,dt)}catch(e){}}}
function jp21PTick(){if(!JP21P.on||typeof walkPaths==='undefined')return;{const t=performance.now()/1000,d=Math.min(.1,Math.max(0,t-(JP21P.wt||t)));JP21P.wt=t;if(d>0)jp21Walk(d)}const key=era+'|'+(window.NOWALK&&NOWALK.v)+'|'+(JP21P.mats().length);
 if(JP21P.era!==key){JP21P.era=key;JP21P.B.clear();JP21P.q=walkPaths.slice();JP21P.st.runs=0}
 for(let k=0;k<3&&JP21P.q.length;k++){const w=JP21P.q.shift();const R=jp21Scan(w);JP21P.st.scan++;if(R.length){JP21P.B.set(w,R);JP21P.st.runs+=R.length}}
 // turn back before a blocked stretch (any walker on that path, near or far), unless already inside one (then let them walk out)
 if(JP21P.B.size)for(const n of npcs){if(!n||!n.path||n.stop>0)continue;const R=JP21P.B.get(n.path);if(!R)continue;const s=n.s,a=s+n.dir*1.5;let inNow=false,ahead=false;for(const[s0,s1]of R){if(s>=s0&&s<=s1)inNow=true;if((n.dir>0&&s<s0&&a>=s0)||(n.dir<0&&s>s1&&a<=s1))ahead=true}
  if(ahead&&!inNow){n.dir*=-1;n.stk=0;n.wt8=0;n.stop=Math.max(n.stop||0,.3);JP21P.st.turn++}}
 // path walkers (market crowd included) standing or walking inside a stall/mat: slide sideways (2 m/s) to the nearest open lane at the same spot
 {const now=performance.now()/1000,dt=Math.min(.1,Math.max(0,now-(JP21P.lt||now)));JP21P.lt=now;if(dt>0&&jp21Grid().size){JP21P.npc=1;try{for(const n of npcs){if(!n||!n.path||!n.g||n.dj||n.cd10h)continue;if(!n.g.visible&&JP21P.n!==1)continue;const[x,z]=walkPos(n);if(!jp21Hit(x,z)){n.jpl=null;continue}
   if(n.jpl==null||n.jpk!==JP21P.gk){n.jpk=JP21P.gk;const L0=n.lat;let best=null;for(let d=.35;d<=3.2&&best==null;d+=.35)for(const sg of[1,-1]){n.lat=L0+sg*d;const[a,b]=walkPos(n);if(free(a,b)&&!jp21Hit(a,b)){best=n.lat;break}}n.lat=L0;n.jpl=best==null?'none':best}
   if(n.jpl==='none'&&!n.g.visible){n.s=Math.max(0,Math.min(n.path.L,n.s+n.dir*1.5));n.jpl=null;continue}// out of sight with no open lane: walk them past it
   if(typeof n.jpl==='number'){const d=n.jpl-n.lat;n.lat+=n.g.visible?Math.sign(d)*Math.min(Math.abs(d),dt*2):d;// out of sight: straight to the open lane
   n.lat0=n.jpl;JP21P.st.slide=(JP21P.st.slide||0)+1}}}finally{JP21P.npc=0}}}
 // anyone standing on (or a line walker crossing) a ground stall: step out to just past its nearest edge
 if(JP21P.mats().length&&(JP21P.n=(JP21P.n+1)%3)===0){for(const L of[idlers,plazaWalkers])for(const P of L){if(P.w8)continue;if(!P||!P.g||!P.g.visible||P.sit8||P.act==='vend'||P.act==='cook'||P.act==='staff'||P.vend)continue;if(P.jpo)continue;const g=P.g.position;const r=jp21Hit(g.x,g.z);if(!r||(r.k==='table'&&P.act==='eat'))continue;// eating at a table is where they belong
   const c=Math.cos(r.ry||0),s=Math.sin(r.ry||0),dx=g.x-r.x,dz=g.z-r.z,lx=dx*c-dz*s,lz=dx*s+dz*c;
   // the four ways out, nearest first; take the first one that is open ground
   const C=[[Math.sign(lx||1)*(r.hw+.05),lz,r.hw-Math.abs(lx)],[-Math.sign(lx||1)*(r.hw+.05),lz,r.hw+Math.abs(lx)],[lx,Math.sign(lz||1)*(r.hd+.05),r.hd-Math.abs(lz)],[lx,-Math.sign(lz||1)*(r.hd+.05),r.hd+Math.abs(lz)]].sort((p,q)=>p[2]-q[2]);
   JP21P.npc=1;let moved=0;try{for(const[ax,az]of C){const nx=r.x+ax*c+az*s,nz=r.z-ax*s+az*c;if(free(nx,nz)&&!jp21Hit(nx,nz)){jp21Go(P,nx,nz);moved=1;break}}
    if(!moved){for(let d=.4;d<=3&&!moved;d+=.4)for(let k=0;k<12;k++){const a=k/12*6.2832,nx=g.x+Math.cos(a)*d,nz=g.z+Math.sin(a)*d;if(free(nx,nz)&&!jp21Hit(nx,nz)){jp21Go(P,nx,nz);moved=1;break}}}
    if(!moved)JP21P.st.fail=(JP21P.st.fail||0)+1;else if(P.w8&&P.w8.tx!=null&&jp21Hit(P.w8.tx,P.w8.tz)){P.w8.tx=g.x;P.w8.tz=g.z}}finally{JP21P.npc=0}}
  // era line walkers (a→b): a line that crosses a stall/mat is shortened to the clear stretch they are on, so they turn before the goods
  JP21P.npc=1;try{for(const P of EWALK){const w=P&&P.w8;if(!w||!w.a||!w.b||w.jpv===JP21P.gk)continue;w.jpv=JP21P.gk;const L=w.L||Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]);if(L<1)continue;const N=Math.ceil(L/.5),ok=[];let any=false;
   for(let i=0;i<=N;i++){const u=i/N,x=w.a[0]+(w.b[0]-w.a[0])*u,z=w.a[1]+(w.b[1]-w.a[1])*u;const c=!jp21Hit(x,z)&&!(typeof xwRoad==='function'&&xwRoad(x,z));ok.push(c);if(!c)any=true}if(!any)continue;
   const ui=Math.max(0,Math.min(N,Math.round((w.u||0)*N)));let best=null;for(let i=0;i<=N;i++){if(!ok[i])continue;let j=i;while(j<N&&ok[j+1])j++;const d=ui<i?i-ui:ui>j?ui-j:0;if((j-i)*.5>=2.5&&(!best||d<best.d))best={i,j,d};i=j}
   if(!best)continue;if(best.d>0&&P.g&&P.g.visible){w.jpv=null;w.dir=ui<best.i?1:-1;continue}/* in sight and off the clear stretch: walk to it first, shorten once on it (no jump) */const u0=best.i/N+.02,u1=best.j/N-.02,A=[w.a[0]+(w.b[0]-w.a[0])*u0,w.a[1]+(w.b[1]-w.a[1])*u0],B=[w.a[0]+(w.b[0]-w.a[0])*u1,w.a[1]+(w.b[1]-w.a[1])*u1];
   w.u=Math.max(0,Math.min(1,((w.u||0)-u0)/(u1-u0)));if(P.g&&P.g.visible&&best.d>0){/* inside goods now: start from the near end */}w.a=A;w.b=B;w.L=Math.hypot(B[0]-A[0],B[1]-A[1]);JP21P.st.line=(JP21P.st.line||0)+1}}finally{JP21P.npc=0}
  // plaza strollers walk a circle: if theirs crosses a mat, pick another circle through the spot they stand on (no jump)
  JP21P.npc=1;try{for(const p of plazaWalkers){if(!p||!p.c||!p.g||!p.g.visible||p.jpv===JP21P.gk)continue;p.jpv=JP21P.gk;let hit=false;for(let k=0;k<24&&!hit;k++){const a=k/24*6.2832;if(jp21Hit(p.c[0]+Math.cos(a)*p.r,p.c[1]+Math.sin(a)*p.r))hit=true}if(!hit)continue;
   const gx=p.g.position.x,gz=p.g.position.z;for(let i=0;i<40;i++){const r=3+Math.random()*9,t=Math.random()*6.2832,c=[gx-Math.cos(t)*r,gz-Math.sin(t)*r];if(plazaRing(c,r)===0){let ok=true;for(let k=0;k<24&&ok;k++){const a=k/24*6.2832;if(jp21Hit(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r))ok=false}if(ok){p.c=c;p.r=r;p.t=t;JP21P.st.ring=(JP21P.st.ring||0)+1;break}}}}}finally{JP21P.npc=0}}}
{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene)try{jp21PTick()}catch(e){JP21P.err=String(e)}return _r(s,c)}}
window.jpIn=jp21In;window.jpHit=jp21Hit;JP21P.sum=()=>({...JP21P.st,paths:JP21P.B.size,left:JP21P.q.length,mats:JP21P.mats().length});
