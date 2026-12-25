// ========== ND2 NPC 디자인 2회차 (사용자 승인 2026-12-25 "추천대로 넣기"): 군중 옷 색 리듬 CR2(현대·1970) + 발밑 접지 그림자 CS2(전 시대) ==========
// Cinematographer/photographer panel (Claude playing the roles): the plaza crowd read as one navy-grey mass and people standing
// still looked pasted on the grass. CR2 re-picks each NPC top (and half the bottoms) from an era palette with a value rhythm
// (about 3 light : 4-5 mid : 2-3 dark, accents under 15%), inside the CL15 ceilings. Only the now and 1970 eras; 1897 and 1950 keep
// their own colours (1950 would lose its army-surplus look). Player, star NPCs, event figures and robes are left alone.
// The robe test (P.nb3.g==='robe') needs the new body, so a person is coloured only once it has one; P.nb3.t=0 makes it re-read at once.
// Colours are given once, when a person first turns up (a few per tick, so no frame spike), never all at once.
// CS2: one InstancedMesh (one draw call) of soft contact shadows under people within 40 m of the camera.
// Off: localStorage ndm-nd2="off" (both), ndm-nd2c="off" (colour only), ndm-nd2s="off" (shadow only); live: ND2.set(0/1).
const ND2={on:0,col:1,sh:1,R:40,max:160,per:24,saved:new Map(),ERA:null,
 P:{now:{t:[['#e9e4d6',3],['#c9d3dc',2],['#d8c7a8',2],['#f2f0ea',2],['#8fa58a',2],['#c08f8a',2],['#b08a5a',2],['#5b7290',3],['#c9a24a',1],['#4f8a8b',1],['#2f3a4f',2],['#3a3a3e',2],['#55593a',1],['#6e2f36',1]],
         b:[['#3f5674',4],['#2a2a2d',3],['#bfae8e',2],['#6d6e72',2],['#8a7f5e',1]]},
    '1970':{t:[['#e6dcc4',3],['#f0ece2',2],['#8fa9c0',2],['#9bb5a0',2],['#b8913c',1],['#a0583a',1],['#7a5232',2],['#6c6b3a',2],['#c4a88a',2],['#6a3338',1],['#2e3548',2]],
         b:[['#5a4330',3],['#2e3548',3],['#5f5f62',2],['#b7a585',2]]}},
 pick(L,h){let s=0;for(const a of L)s+=a[1];let r=h*s;for(const a of L){r-=a[1];if(r<0)return a[0]}return L[0][0]},
 hash(i,k){let x=(i*2654435761+k*40503)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return (x>>>0)/4294967296},
 skip(P){return !P||!P.g||P.cl15==='skip'||/^r/.test(P.nc||'')||(P.nb3&&P.nb3.g==='robe')||(typeof player!=='undefined'&&P===player)||P.ds14m||P.eb8||P.fig||P.star||P.cer8||P.cer},
 // a few new people per call; the rest wait for the next tick
 colStep(){if(!ND2.on||!ND2.col)return;if(ND2.ERA!==era){ND2.colUndo();ND2.ERA=era}const L=ND2.P[era];if(!L||typeof NB3R==='undefined')return;let n=0,i=0;
   for(const P of NB3R){i++;if(!P.nb3||ND2.saved.has(P)||ND2.skip(P)||!P.tm||!P.bm)continue;if(n++>=ND2.per)break;
   ND2.saved.set(P,[P.tm,P.bm]);const k=(P.nb3g&&P.nb3g.seed!=null?P.nb3g.seed:i);P.tm=P.tm.clone();P.tm.color.set(ND2.pick(L.t,ND2.hash(k,1)));
   if(ND2.hash(k,2)<.5){P.bm=P.bm.clone();P.bm.color.set(ND2.pick(L.b,ND2.hash(k,3)))}P.nb3.t=0}
   // people the game has let go
   if(ND2.saved.size>NB3R.length){const live=new Set(NB3R);for(const[P,[t,b]]of ND2.saved)if(!live.has(P)){if(P.tm!==t)P.tm.dispose();if(P.bm!==b)P.bm.dispose();ND2.saved.delete(P)}}},
 colUndo(){for(const[P,[t,b]]of ND2.saved){if(P.tm!==t)P.tm.dispose();if(P.bm!==b)P.bm.dispose();P.tm=t;P.bm=b;if(P.nb3)P.nb3.t=0}ND2.saved.clear()},
 mk(){if(ND2.im)return ND2.im;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.72)');r.addColorStop(.45,'rgba(0,0,0,.38)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
   const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
   const im=new THREE.InstancedMesh(geo,m,ND2.max);im.frustumCulled=false;im.renderOrder=1;im.raycast=()=>{};im.count=0;im.name='nd2cs';ND2.im=im;ND2.L=[];ND2.t=0;
   const M4=new THREE.Matrix4(),V=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3();
   im.onBeforeRender=(r,sc,cam)=>{const now=performance.now();if(now-ND2.t>500||ND2.cam!==cam){ND2.t=now;ND2.cam=cam;ND2.L=ND2.list(cam)}let n=0;for(const P of ND2.L){if(n>=ND2.max)break;if(!P.g.visible)continue;P.g.getWorldPosition(V);const w=(P.nb3g&&P.nb3g.kid)?.55:.8;V.y+=.018;S.set(w,1,w*.85);M4.compose(V,Q,S);im.setMatrixAt(n++,M4)}im.count=n;im.instanceMatrix.needsUpdate=true};
   // three r128 uploads instance matrices before an object's own onBeforeRender, so filling them there drew last frame's spots for one frame
   // (a shadow on empty ground when someone appeared or was hidden). Fill them from scene.onBeforeRender instead, after NB3 has hidden people.
   {const f=im.onBeforeRender,o=scene.onBeforeRender;im.onBeforeRender=()=>{};scene.onBeforeRender=function(r,sc,cam){o.apply(this,arguments);if(ND2.on&&im.parent)f.call(im,r,sc,cam)}}
   return im},
 list(cam){const out=[],cx=cam?cam.position.x:pos.x,cz=cam?cam.position.z:pos.z;const seen=new Set();const add=P=>{if(!P||!P.g||seen.has(P)||(typeof player!=='undefined'&&P===player)||P.sit8||!P.g.parent)return;seen.add(P);P.g.getWorldPosition(ND2.v||(ND2.v=new THREE.Vector3()));if(Math.abs(ND2.v.x-cx)+Math.abs(ND2.v.z-cz)>ND2.R*1.3)return;
   let a=P.g;while(a&&a!==scene){if(!a.visible)return;a=a.parent}out.push(P)};
   try{idlers.forEach(add)}catch(e){}try{(typeof NB3R!=='undefined'?NB3R:[]).forEach(add)}catch(e){}return out},
 set(v){v=!!v;ND2.on=v;if(v){ND2.colStep();if(ND2.sh)scene.add(ND2.mk())}else{ND2.colUndo();if(ND2.im)scene.remove(ND2.im)}return v}};
window.ND2=ND2;
try{const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}};if(ls('ndm-nd2c')==='off')ND2.col=0;if(ls('ndm-nd2s')==='off')ND2.sh=0;if(ls('ndm-nd2')!=='off')ND2.set(1)}catch(e){}
setInterval(()=>{try{ND2.colStep()}catch(e){}},500);

