// ========== PV3 NPC 디자인 3회차 (사용자 승인 2027-01-01 "추천대로 넣기"): 사진 찍는 사람 자세 변주, 전 시대 ==========
// Director/photographer panel (Claude playing the roles): in the Sungnyemun plaza almost everybody with a phone held the very same
// pose (right arm straight out, left hand at the chest), all frozen, so the crowd read as copies. PV3 gives each photographer one
// of four ways to hold a phone (two hands landscape, one hand straight out, held high over heads, looking down at the screen),
// and lets them go between shooting and checking the picture on their own clock. Only the arm/elbow/head angles change: no new mesh.
// The new bodies read the pose about every 1.2 s, so nothing here moves faster than that. On by default; off: localStorage ndm-pv3="off" or PV3.set(0).
const PV3={on:0,
 hash(P){let h=P.pv3h;if(h==null){const s=String(P.nc||'')+'|'+(P.g?P.g.id:0);h=0;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),2654435761)>>>0;P.pv3h=h=(h>>>0)/4294967296}return h},
 arm(A,x,z,e){A.rotation.x=x;A.rotation.z=z;if(A.el)A.el.rotation.x=e},
 // the four ways; A[1] holds the phone. With the arm raised forward, +z on A[0] and -z on A[1] bring the hands in toward the chest (checked on screen).
 S:{two:(P,A)=>{PV3.arm(A[0],-1.2,.2,-.6);PV3.arm(A[1],-1.2,-.2,-.6);P.head.rotation.x=.04},
    one:(P,A)=>{PV3.arm(A[1],-1.75,0,-.1);PV3.arm(A[0],-1.6,.35,-.2);P.head.rotation.x=0},
    high:(P,A)=>{PV3.arm(A[1],-2.65,-.08,-.15);PV3.arm(A[0],.04,.06,-.15);P.head.rotation.x=-.18},
    check:(P,A)=>{PV3.arm(A[1],-.3,-.2,-.95);PV3.arm(A[0],-.3,.25,-.85);P.head.rotation.x=.38}},
 K:['two','two','one','high'],
 pose(P,t){const h=PV3.hash(P),st=PV3.K[Math.floor(h*4)%4],per=9+h*6,u=(t+h*37)%per,shoot=u<per*(.55+h*.15);(PV3.S[shoot?st:'check'])(P,P.arms);
   // a little turn of the head and weight on one leg, so two neighbours never match
   P.head.rotation.y=(h-.5)*.5;P.head.rotation.z=shoot?(h-.5)*.16:0},
 tick(t){if(!PV3.on)return;for(const P of idlers)if(P.act==='photo'&&P.g.visible)PV3.pose(P,t)},
 tickJ(t){if(!PV3.on||typeof JD10==='undefined')return;for(const p of JD10.vis){const V=p.jv10;if(V&&V.act==='photo'&&V.st==='at'&&p.g.visible&&((t-V.t0)%9)<5)PV3.pose(p,t)}},
 set(v){PV3.on=v?1:0;return PV3.on}};
window.PV3=PV3;
try{if(localStorage.getItem('ndm-pv3')!=='off')PV3.set(1)}catch(e){PV3.set(1)}
{const _it=idleTick;idleTick=function(dt,t){_it(dt,t);try{PV3.tick(t)}catch(e){}}}
{const _jd=jd10CrowdPose;jd10CrowdPose=function(t){_jd(t);try{PV3.tickJ(t)}catch(e){}}}
