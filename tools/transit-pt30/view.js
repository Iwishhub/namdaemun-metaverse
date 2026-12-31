// ---- 앉은 자리에서 보기: 승객으로 타면 차 안에서 다른 승객과 창밖이 보인다. 단추로 밖에서 보기와 바꾼다 ----
let inV=1;const rideYo=()=>{const c=ride&&ride.pt,q=c&&(c.g.userData.seats[ride.seat]||[0,1]);return c?(q[1]>0?-1:1)*1.05:0};// 처음에는 앉은 쪽 창밖을 비스듬히 본다
const vB=document.createElement('button');vB.id='ptView';vB.hidden=true;vB.style.cssText='position:fixed;z-index:21;border:0;border-radius:999px;padding:9px 14px;background:#fffd;color:#1b2a3a;font:700 13px/1.2 system-ui,sans-serif;box-shadow:0 2px 8px #0004;cursor:pointer';document.body.appendChild(vB);
vB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();inV=1-inV;if(ride){ride.yo=inV?rideYo():0;ride.va=ride.vz=null;pitch=inV?.3:.16}if(!inV&&player)player.g.visible=true;vTxt()});
const vTxt=()=>{const t=(inV?'🚌 ':'💺 ')+TC(inV?'밖에서 보기':'자리에서 보기');if(vB.textContent!==t)vB.textContent=t;const r=bDrive.getBoundingClientRect();vB.style.left=Math.max(8,Math.min(innerWidth-130,r.left+r.width/2-56))+'px';vB.style.top=Math.max(8,r.top-46)+'px'};
{const _f=focusCam;focusCam=function(dt){const r=_f.apply(this,arguments);const c=ride&&ride.pt;if(vB.hidden!==!c){vB.hidden=!c;vTxt()}if(BGL.opacity<.2)BGL.opacity=.42;if(!c)return r;if((ride.vt=(ride.vt||0)-dt)<0){ride.vt=.5;vTxt()}if(!inV||FOCUS)return r;
  // 보는 쪽 창가로 몸을 기울인다: 앞을 보면 통로 쪽, 옆을 보면 유리창 바로 앞이라 기둥과 사람에 덜 가린다
  BGL.opacity=.1;
  const g=c.g,ud=g.userData,q=ud.seats[ride.seat]||[0,0],o=Math.sin(yaw-g.rotation.y-Math.PI*1.5),z1=Math.max(-1,Math.min(1,-o*2.2)),a1=Math.min(1,Math.abs(o)*1.5),z0=ride.vz==null?z1:ride.vz,a0=ride.va==null?a1:ride.va,e=Math.min(1,dt*4),vz=ride.vz=z0+(z1-z0)*e,va=ride.va=a0+(a1-a0)*e;
  const p=cW(c,q[0]-(ud.tram?.75:.95)*(1-va)+.12*va,q[1]*.45*(1-va)+(c.k30.w-.56)*vz*va),y=c.k30.f+1.62-.12*va;camera.position.set(p[0],y,p[1]);const cp=Math.max(-.5,Math.min(.75,(pitch-.32)*1.15)),l=tgt;l.set(p[0]-Math.sin(yaw)*Math.cos(cp),y-Math.sin(cp),p[1]-Math.cos(yaw)*Math.cos(cp));camera.lookAt(l);
  if(window.TS31){ride.fv=(ride.fv||0)+(12-(ride.fv||0))*e;TS31.f=ride.fv}
  // 카메라에 너무 붙은 사람은 잠깐 감춘다
  const nr=P=>{const G=P.g.position;return Math.hypot(G.x-p[0],G.z-p[1])<.62};if(player)player.g.visible=!nr(player);for(const P of POOL)if(P.st==="bus"&&nr(P))P.g.visible=false;return r}}
