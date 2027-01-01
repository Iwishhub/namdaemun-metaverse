// ---- v10.3xx GF35 group formation and group kinds (NPC 감정 3단계). Research basis: Moussaïd et al. 2010 (PLoS ONE 5:e10047):
// in commercial streets most walkers are in groups; pairs walk side by side, threes form a V (middle a little behind) as it gets
// busier and a line at low density, fours a U, and when it is crowded or narrow the group folds into a column ('river-like').
// Groups walk slower the bigger they are. Spacing by kind of group (couples and arm-linked friends closer, coworkers wider,
// tourists wider and slower) follows the same studies' tendencies; the exact numbers are ours (staging).
// Only lateral target (lat0) and a small along-path catch-up (max ±30% of own speed) are set; the lane finder still avoids walls
// and people, so obstacles win over formation. Rain, spectators (sc29/n11), a stall step-out (jpl), talks and stops are left alone.
{window.GF35={on:1,chg:{},R:60,st:{groups:0,pair:0,col:0,line:0,V:0,U:0,box:0,tour:0,catch:0},kinds:{},ms:0};
 const GFK={couple:{sp:.32,v:1},shop2:{sp:.3,v:.93},elder:{sp:.34,v:.9},friends:{sp:.4,v:.97},cowork:{sp:.44,v:1.04},family:{sp:.38,v:.92},
  school:{sp:.42,v:1},tour:{sp:.45,v:.92},fx:{sp:.45,v:.93},grp:{sp:.4,v:.97}};
 const gfKind=n=>n.gt9||(n.cat==='fx'?(n.lead?'tour':'fx'):'grp');
 const gfSlots=(m,k,s)=>{/* [lateral, along(+ ahead)] in metres, centre 0 */
  if(m==='pair')return[[-s,0],[s,0]];if(m==='col')return k===2?[[0,.45],[0,-.45]]:k===3?[[-s,.5],[s,.5],[0,-.55]]:[[-s,.5],[s,.5],[-s,-.6],[s,-.6]];
  if(m==='line')return[[-2*s,0],[0,.05],[2*s,0]];if(m==='V')return[[-1.9*s,0],[0,-.45],[1.9*s,0]];
  if(m==='U')return[[-2.6*s,0],[-.9*s,-.5],[.9*s,-.5],[2.6*s,0]];if(m==='box')return[[-s,.5],[s,.5],[-s,-.6],[s,-.6]];return null};
 let gfT=0;const GI=new Map();
 const gfTick=function(dt){if(!GF35.on||!player||era!=='now'||typeof EMO9==='undefined')return;const t0=performance.now(),pp=player.g.position,now=t0/1000,re=now>gfT;if(re)gfT=now+.3;
  if(re){for(const k in GF35.st)if(k!=='catch'&&k!=='rejoin'&&k!=='turn')GF35.st[k]=0;GF35.kinds={}}
  /* out of the player's sight: a member left far behind simply rejoins (nobody sees it). Membership from all npcs, hidden ones too */
  if(re){if(!GF35.all&&EMO9.gd){GF35.all=new Map();for(const n of npcs)if(n.g9)(GF35.all.get(n.g9)||GF35.all.set(n.g9,[]).get(n.g9)).push(n)}
   if(GF35.all)for(const M of GF35.all.values()){const L=M[0];if(!L.path)continue;const far=q=>Math.abs(q.g.position.x-pp.x)+Math.abs(q.g.position.z-pp.z)>GF35.R+30;if(!far(L))continue;
    for(const q of M){if(q===L||q.path!==L.path||q.stop>0||!far(q))continue;if(Math.abs(q.s-L.s)>3+1.1*(q.k||1)||q.dir!==L.dir){q.s=L.s-L.dir*.8*(q.k||1);q.dir=L.dir;GF35.st.rejoin=(GF35.st.rejoin||0)+1}}}}
  for(const[g,M0]of EMO9.g9){if(M0.length<2)continue;const L=M0[0];if(!L.path)continue;if(Math.abs(L.g.position.x-pp.x)+Math.abs(L.g.position.z-pp.z)>GF35.R)continue;
   let G=GI.get(g);if(!G)GI.set(g,G={m:'',kind:gfKind(L),gc:null,rt:0,dens:0});
   if(M0.some(n=>n.rn9||n.cv9))continue;/* rain or a group talk: their own code */
   /* someone who turned the other way at a path end, or drifted off: turns back to the group ("어디 가?") */
   for(const q of M0){if(q!==L&&q.path===L.path&&q.dir!==L.dir&&!(q.stop>0)&&!q.sc29&&!q.n11){const away=(q.s-L.s)*q.dir>0;if(away){q.dir=L.dir;GF35.st.turn=(GF35.st.turn||0)+1}}}
   const W=M0.filter(n=>n.path===L.path&&n.dir===L.dir&&!n.sc29&&!n.n11&&typeof n.jpl!=='number'&&!n.rx12h);if(W.length<2)continue;
   const w=L.path.w||3,K=GFK[G.kind]||GFK.grp,n=W.length;
   if(re||!G.m){let cx=0,cz=0;for(const q of W){cx+=q.g.position.x;cz+=q.g.position.z}cx/=n;cz/=n;let d=0;for(const o of npcs){if(o.g9===g||!o.g.visible)continue;const dx=o.g.position.x-cx,dz=o.g.position.z-cz;if(dx*dx+dz*dz<12.25)d++}G.dens=d;
    const kid=W.some(q=>q.age8==='child'),tour=G.kind==='tour'||G.kind==='school'||n>4;let m;
    if(tour)m='tour';else if(n===2)m=(w<2.2||d>=4&&!kid||G.kind==='elder'&&d>=3)?'col':'pair';
    else if(n===3)m=(w<2.8||d>=6)?'col':(d<=1&&w>=4.5||kid)?'line':'V';else m=(w<3.2||d>=5)?'box':'U';
    if(m!==G.m){/* new shape: hand out places by where people walk now, so nobody crosses over; a child goes in the middle */
     G.m=m;GF35.chg[m]=(GF35.chg[m]||0)+1;const s=K.sp;let S;
     if(m==='tour'){const c=w>=4.5?3:2,ld=W.find(q=>q.lead),rest=W.filter(q=>q!==ld);S=[];if(ld)ld.gf={dl:0,ds:1.5};rest.sort((a,b)=>a.lat-b.lat);
      rest.forEach((q,i)=>{const r=Math.floor(i/c),cI=i%c,inR=Math.min(c,rest.length-r*c);q.gf={dl:(cI-(inR-1)/2)*.8,ds:-r*1.05+((q.k*37)%10)/40}})}
     else{S=gfSlots(m,n,s);const byLat=W.slice().sort((a,b)=>a.lat-b.lat),ord=S.map((v,i)=>i).sort((a,b)=>S[a][0]-S[b][0]||S[b][1]-S[a][1]);
      if(kid&&n===3&&m!=='col'){const c=byLat.find(q=>q.age8==='child'),o=byLat.filter(q=>q!==c);byLat.length=0;byLat.push(o[0],c,o[1])}
      byLat.forEach((q,i)=>{const sl=S[ord[i]];q.gf={dl:sl[0],ds:sl[1]}})}
     if(G.gc==null){let a=0;for(const q of W)a+=q.lat;G.gc=a/n}}
    if(re){GF35.st.groups++;GF35.st[m]=(GF35.st[m]||0)+1;GF35.kinds[G.kind]=(GF35.kinds[G.kind]||0)+1}}
   /* mood: closer when happy, a little apart when sad */
   const gm=EMO9.gm.get(g),mk=gm?(gm.v>.3?.85:gm.v<-.25?1.12:1):1;
   let lo=9,hi=-9;for(const q of W){if(!q.gf)continue;lo=Math.min(lo,q.gf.dl*mk);hi=Math.max(hi,q.gf.dl*mk)}const half=Math.max(.3,w/2-.3);
   let gc=G.gc;if(gc+hi>half)gc=half-hi;if(gc+lo<-half)gc=-half-lo;if(hi-lo>2*half)gc=0;G.gc=gc;
   let sc=0;for(const q of W)sc+=q.s-q.dir*((q.gf&&q.gf.ds)||0);sc/=n;
   for(const q of W){if(!q.gf)continue;q.lat0=gc+q.gf.dl*mk;if(q.stop>0)continue;
    const e=sc+q.dir*q.gf.ds-q.s;let cm=Math.abs(e)>5?.6:.3,c=Math.max(-cm,Math.min(cm,e*.6))*q.sp;if(c*q.dir>0&&typeof npcAt==='function'){const P2=walkPos({path:q.path,s:q.s+q.dir*.75,lat:q.lat});if(npcAt(P2[0],P2[1],q))c=0}q.s+=c*dt;if(Math.abs(e)>.6&&re)GF35.st.catch++;
    q.s+=q.dir*q.sp*dt*(K.v*(n>3?.96:1)-1)}}
  GF35.ms=GF35.ms*.95+(performance.now()-t0)*.05};
 if(typeof emo9Tick==='function'){const _g=emo9Tick;emo9Tick=function(dt,t){_g.apply(this,arguments);try{gfTick(dt)}catch(e){if(!GF35.err)GF35.err=String(e&&e.stack||e)}}}
 GF35.sum=()=>({...GF35.st,chg:GF35.chg,ms:+GF35.ms.toFixed(3),err:GF35.err||''});}
