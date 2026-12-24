// ---- v10.2xx HB20 (user 2026-12-24: "there is a problem with where busking happens: no busking on a heritage site or too close to one") ----
// The street-event busker (EV9 'busk') played 6 m from wherever the player stood, so beside or on the Sungnyemun plaza, at the gate
// and by the old walls too. Now a heritage keep-out: 40 m from the gate, 25 m from the city wall (every wall piece shown in this era)
// and from the other heritage spots of the era (1897 pond and wall, 1970 lawn island). The busker comes only when the player is
// far enough out that a playing spot can be found outside it, and the spot itself is checked. ('다시봄' is handled by its own thread.)
const HB20={GATE:40,NEAR:25,st:{skip:0,ok:0,moved:0},bx:null,be:''};window.HB20=HB20;
function hb20Boxes(){if(HB20.be===era&&HB20.bx)return HB20.bx;const B=[],b=new THREE.Box3();try{for(const m of EO.walls){if(!m.visible||!m.isMesh)continue;b.setFromObject(m);B.push([b.min.x,b.min.z,b.max.x,b.max.z])}}catch(e){}HB20.bx=B;HB20.be=era;return B}
function hb20Dist(x,z){let d=1e9;try{const g=FP.gate;if(g)d=Math.min(d,Math.hypot(x-g.px,z-g.pz)-(HB20.GATE-HB20.NEAR))}catch(e){}
 try{for(const F of FEAT)if(F&&F.px!=null&&/^국가유산/.test(F.cat||'')&&inEra(F))d=Math.min(d,Math.hypot(x-F.px,z-F.pz)-(F.id==='gate'||F.id==='e70_gate'?HB20.GATE-HB20.NEAR:0))}catch(e){}
 for(const[a,b,c,e]of hb20Boxes()){const dx=Math.max(a-x,0,x-c),dz=Math.max(b-z,0,z-e);d=Math.min(d,Math.hypot(dx,dz))}return d}// metres past the 25 m line
function hb20Ok(x,z){return hb20Dist(x,z)>=HB20.NEAR}
{const B=EV9D.busk,_need=B.need,_start=B.start;
 B.need=function(){if(!_need())return false;if(hb20Dist(pos.x,pos.z)<HB20.NEAR+4){HB20.st.skip++;return false}return true};
 B.start=function(t){const S=_start(t);try{if(S&&!hb20Ok(S.x,S.z)){let best=null;for(let k=0;k<16;k++){const[sx,sz]=e9Spawn(pos.x,pos.z,18,26),dl=Math.hypot(sx-pos.x,sz-pos.z)||1,x=pos.x+(sx-pos.x)/dl*6,z=pos.z+(sz-pos.z)/dl*6;if(hb20Ok(x,z)&&hb20Ok(sx,sz)){best=[sx,sz,x,z];break}}
   if(!best){S.P.g.visible=false;if(S.gt)S.gt.visible=false;HB20.st.skip++;return null}S.P.g.position.set(best[0],0,best[1]);S.P.g.rotation.y=Math.atan2(best[2]-best[0],best[3]-best[1]);S.x=best[2];S.z=best[3];HB20.st.moved++}if(S)HB20.st.ok++}catch(e){}return S}}
HB20.D=hb20Dist;HB20.gate=()=>[FP.gate.px,FP.gate.pz];HB20.need=()=>EV9D.busk.need();window.HB20D=hb20Dist;HB20.sum=()=>({...HB20.st,here:+hb20Dist(pos.x,pos.z).toFixed(1)});
