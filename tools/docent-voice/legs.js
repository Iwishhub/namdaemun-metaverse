// Runs inside the game page: for each era tour and level, walks the docent's real route stop by stop (from the default
// start spot) and asks the game's own planner (dwPlan) what it would say on each leg, with the walking time and the
// talking time of the chosen lines (recording length where a recording exists).
(()=>{const out=[];const saved=tour;try{for(const T0 of TOURS.filter(t=>t.era))for(const lv of['adult','kid']){
 let x=pos.x+Math.sin(heading)*2.5,z=pos.z+Math.cos(heading)*2.5;[x,z]=nearFree(x,z,8);const T={T:T0,i:0,lv,path:[],pi:0,x,z,state:'walk'};
 T0.stops.forEach((id,i)=>{const f=FP[id];T.i=i;T.path=docRoute(f,T.x,T.z);T.pi=0;tour=T;const P=dwPlan(T,f);
  const rec=P.L.map(t=>{const c=VIDX['doc_'+LANG]&&VIDX['doc_'+LANG][String(t).trim()];return c&&c.dc?+(c.dc[1]/6000).toFixed(2):null});
  out.push({tour:T0.id,lv,leg:i,to:fN(f),walk:+P.walkT.toFixed(1),talk:+P.need.toFixed(1),kind:P.kind,lines:P.L,rec});
  const e=T.path[T.path.length-1];if(e){T.x=e[0];T.z=e[1]}})}}finally{tour=saved}return out})()
