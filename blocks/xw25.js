// ---- v10.2xx XW25: people cross a road only at a crosswalk (user 2026-12-24: "도로 건너편 사람들은 반드시 횡단보도를 통해서 건너오도록, 버스킹 이후에도 도로를 횡단해서는 안됨") ----
// Shared helpers (window.XW25) so every walker uses the same rule; the '다시봄' show (DS14) uses them for its own people.
//  XW25.road(x,z)            on a carriageway and not on a crosswalk (eras with cars: now, 1950, 1970; 1897 has none)
//  XW25.cross(ax,az,bx,bz)   a straight walk from A to B would step onto the carriageway off a crosswalk
//  XW25.route(ax,az,bx,bz,o) waypoints [[x,z],...] ending at B: straight if it stays off the road, else via the best crosswalk
//                            (its two ends, a step beyond the stripes); null when the crosswalk is too far (o.detour, default 70 m
//                            more than straight) or the era has none (1950) -> stay and watch from this side
//  XW25.green()              walkers' light is green (cars stopped) - wait at the kerb end of a crosswalk until it is
// The street events' walk-ins/outs (busker, dog owner, tourist ...) now start and leave on the same side of the road
// (their spawn ray stops at the kerb), and walk-path stretches that cross a road off a crosswalk are treated as blocked.
const XW25={st:{spawn:0,route:0,far:0}};window.XW25=XW25;
function xwOn(){return era==='now'||era==='1950'||era==='1970'}
function xwCWs(){return era==='1950'||era==='1897'?[]:CW.filter((c,i)=>i||era!=='1970')}
function xwCW(x,z){for(const[a,b]of xwCWs())if(segDist(x,z,a,b)[0]<2.6)return true;return false}
function xwRoad(x,z){return xwOn()&&onRoad(x,z)&&!xwCW(x,z)}
function xwCross(ax,az,bx,bz){if(!xwOn())return false;const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/.6));let off=!xwRoad(ax,az);
 for(let i=1;i<=n;i++){const u=i/n,r=xwRoad(ax+(bx-ax)*u,az+(bz-az)*u);if(r&&off)return true;if(!r)off=true}return false}// starting on the road (an old spot) is let off until they are off it
XW25.road=xwRoad;XW25.cross=xwCross;XW25.green=()=>!!carRed;
XW25.route=(ax,az,bx,bz,o)=>{o=o||{};if(!xwCross(ax,az,bx,bz))return[[bx,bz]];const D=Math.hypot(bx-ax,bz-az),lim=D+(o.detour==null?70:o.detour);let best=null;
 for(const[a,b]of xwCWs()){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],E=[[a[0]-d[0]*1.6,a[1]-d[1]*1.6],[b[0]+d[0]*1.6,b[1]+d[1]*1.6]];
  for(const[e0,e1]of[[E[0],E[1]],[E[1],E[0]]]){if(xwCross(ax,az,e0[0],e0[1])||xwCross(e1[0],e1[1],bx,bz))continue;const len=Math.hypot(e0[0]-ax,e0[1]-az)+L+3.2+Math.hypot(bx-e1[0],bz-e1[1]);if(len<=lim&&(!best||len<best.len))best={len,p:[e0,e1,[bx,bz]]}}}
 XW25.st[best?'route':'far']++;return best?best.p:null};
// street-event actors: the ray that picks where they walk in from (and out to) stops at the kerb
{const _sp=e9Spawn;e9Spawn=function(tx,tz,dmin,dmax,away){if(!xwOn()||xwRoad(tx,tz))return _sp.apply(this,arguments);
 let best=null;const a0=rnd()*6.283;for(let k=0;k<24;k++){const a=a0+k*.2618,sx=Math.sin(a),sz=Math.cos(a);let r=0;while(r<dmax&&free(tx+sx*(r+1),tz+sz*(r+1))&&!xwRoad(tx+sx*(r+1),tz+sz*(r+1)))r++;if(r<4)continue;const rr=r>=dmin?dmin+rnd()*(r-dmin):r,x=tx+sx*rr,z=tz+sz*rr,dp=Math.hypot(x-pos.x,z-pos.z);const ax=tx-pos.x,az=tz-pos.z,al=Math.hypot(ax,az)||1;const sc=rr+(e9InView(x,z)?0:30)+(dp>=dmin*.8?40:0)+(away&&(sx*ax+sz*az)/al>.2?25:0);if(!best||sc>best[2])best=[x,z,sc]}
 XW25.st.spawn++;return best?[best[0],best[1]]:_sp.apply(this,arguments)}}
