// ---- FL11 대도꽃종합상가 안쪽 (2026-12-19): the flower market behind the clear shop window.
// After published descriptions of the real market (E-월드 3층, 남대문시장4길 21): about seventy small stalls face each other
// across aisles; cut flowers stand sorted by kind on a platform a little above the aisle floor, in water pails; roses are the
// most numerous, with lilies, baby's breath, tulips, yellow freesia, carnations, hydrangea, gladiolus, gentian and alstroemeria;
// bunches are wrapped in newspaper and tied with string, and a paper price slip lies on the flowers; other stalls sell only
// artificial flowers and wreaths, baskets and vases, pot plants, and wrapping paper and ribbon.
// (경향신문 2017-08-31, 내 손안에 서울 2022·2026, 비짓서울, Creatrip.)  Staged, not recorded: the real market is upstairs on the
// 3rd floor (stairs only); here it is shown behind the ground-floor window so it can be seen from the lane. Stall positions,
// counts and colours of pails are an arrangement, not a survey. FL11.on=0 (localStorage ndm-fl11="off") gives the old two rows.
const FL11={on:(()=>{try{return localStorage.getItem('ndm-fl11')!=='off'}catch(e){return true}})()};window.FL11=FL11;
function fl11Flower(o){const{G,L,hall,inZ,put,ppl,IM,toFront,toBack,wx0}=o;
 let sd=20261219;const rr=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296,pk=a=>a[(rr()*a.length)|0];
 const I={pail:[],stem:[],head:[],leaf:[],pot:[],card:[],roll:[],bask:[],ring:[],news:[]};
 const add=(k,x,y,z,sx,sy,sz,col,rx,ry,rz)=>I[k].push([x,y,z*inZ,sx,sy,sz,col,rx||0,ry||0,(rz||0)*inZ]);
 const PAIL=['#5f6f7a','#2f4f6a','#3a3d40','#b9c0c4','#3f6b5a'],GREEN=['#3f7a3a','#4a8a44','#356b33'];
 const tint=(c,k)=>{const q=new THREE.Color(c);q.offsetHSL((rr()-.5)*.03,0,(rr()-.5)*k);return'#'+q.getHexString()};
 // kinds named in the sources; n heads, r head radius, h stem height above the pail, sp spread of the bunch
 const K={rose:{c:['#c4243a','#d93a55','#f08fb0','#f7c3cf','#f2cf4a','#f8f1e4','#f5b79a','#b01e30'],n:11,r:.062,h:.36,sp:.17},
  lily:{c:['#fbf7ee','#f6c6d2','#f2a53a'],n:6,r:.095,h:.5,sp:.18,ry:.6},gyp:{c:['#fdfdfa','#f4f6f2'],n:20,r:.042,h:.44,sp:.21},
  tulip:{c:['#d8283a','#f2c230','#f08fb0','#8f5ac8','#f7f1e6','#f2772a'],n:10,r:.05,h:.32,sp:.15,ry:1.4},
  freesia:{c:['#f6d42a','#f8de55'],n:13,r:.045,h:.36,sp:.17},carn:{c:['#e8567a','#f4a6bd','#c4243a','#fbeef0','#f2a65a'],n:11,r:.06,h:.34,sp:.17},
  hyd:{c:['#6f8fe0','#9b7bd6','#e79ac0','#bfe0c8'],n:5,r:.11,h:.34,sp:.15},glad:{c:['#e0475b','#f4a6bd','#fbf7ee','#f2a53a'],n:10,r:.055,h:.85,spike:1},
  gent:{c:['#4a55c8','#5a48b8'],n:9,r:.042,h:.5,spike:1},als:{c:['#f2772a','#f08fb0','#f6d42a'],n:12,r:.048,h:.36,sp:.17}};
 function bunch(kind,x,y,z,pail=true){const k=K[kind],col=pk(k.c),top=y+(pail?.32:0)+k.h;
  if(pail)add('pail',x,y+.16,z,.15,.32,.15,pk(PAIL));
  add('stem',x,top-k.h/2-.04,z,k.spike?.045:.06,k.h,k.spike?.045:.06,pk(GREEN));if(!k.spike)add('leaf',x,top-.13,z,k.sp*.85,.09,k.sp*.85,pk(GREEN));
  for(let j=0;j<k.n;j++){const a=j*2.39996+rr();if(k.spike){const t=j/(k.n-1);add('head',x+Math.cos(a)*.035,top-k.h*.55*(1-t),z+Math.sin(a)*.035,k.r,k.r*1.15,k.r,tint(col,.08))}
   else{const th=Math.acos(1-(j+.5)/k.n*.8),rad=Math.sin(th)*k.sp;add('head',x+Math.cos(a)*rad,top-.1+Math.cos(th)*k.sp*.75+rr()*.015,z+Math.sin(a)*rad,k.r,k.r*(k.ry||.9),k.r,tint(col,.08))}}
  if(rr()<.3)add('card',x+.03,top+.09,z-.02,.1,.07,.004,'#fffdf2',-.5,rr()-.5)}
 // a stall's display: a platform a little above the aisle floor, the back row one step higher
 const sm=['#62686c','#565c60'],farT=hall>=4.7?3:hall>=4.1?2:hall>=3.5?1:0;
 const stand=(x0,x1,z0,dir,tiers)=>{for(let t=0;t<tiers;t++){const d=.42,h=dir>0?.2+t*.2:.2+(tiers-1-t)*.2;add('card',(x0+x1)/2,h/2,z0+dir*(t*d+d/2),x1-x0,h,d,sm[t%2])}};
 const FRESH=[['rose','rose','carn','rose','gyp'],['lily','rose','freesia','tulip','rose'],['hyd','rose','als','gyp','glad'],['rose','tulip','rose','gent','carn'],['freesia','rose','lily','rose','tulip']];
 const xs=wx0+.35,xe=L/2-.35,n=Math.max(2,Math.round((xe-xs)/3)),sw=(xe-xs)/n,zb=hall-.2,TYPE=['f','f','a','f','p','f','w'];
 const boards={f:['생화','#b4436e'],a:['조화 · 리스','#7a3d8c'],p:['화분 · 화초','#2f6a4a'],w:['포장 · 리본','#9a5a1e']},bt={};
 for(let i=0;i<n;i++){const x0=xs+i*sw+.08,x1=xs+(i+1)*sw-.08,ty=TYPE[i%TYPE.length],mx=(x0+x1)/2,cnt=Math.max(3,Math.floor((x1-x0)/.42));
  // window side: two steps of pails, seen from the lane through the glass
  stand(x0,x1,.4,1,2);
  // far side of the aisle, against the inner wall: three steps
  stand(x0,x1,zb,-1,farT);
  const at=(row,far)=>far?[zb-(row*.42+.21),.2+(farT-1-row)*.2]:[.4+row*.42+.21,.2+row*.2];
  for(const far of[0,1])for(let row=0;row<(far?farT:2);row++){const[z,y]=at(row,far),mix=FRESH[(i+row+far*2)%FRESH.length];
   for(let k=0;k<cnt;k++){const x=x0+(k+.5)*(x1-x0)/cnt;
    if(ty==='f')bunch(mix[Math.floor(k*mix.length/cnt)],x,y,z);
    else if(ty==='a'){// artificial flowers stand in baskets, no water pails
     if(k%2===0){add('bask',x,y+.09,z,.16,.18,.16,pk(['#b98a4e','#a67a3e','#caa46a']));bunch(pk(['rose','hyd','tulip','carn']),x,y+.1,z,false)}
     else add('pot',x,y+.11,z,.1,.22,.1,pk(['#f4f1ea','#9fc5d6','#2f4f6a','#e9d9b0']))}
    else if(ty==='p'){add('pot',x,y+.09,z,.12,.18,.12,pk(['#b5603a','#c87a4e','#f4f1ea','#3a3d40']));const s=.13+rr()*.08,g=pk(GREEN);
     add('head',x,y+.18+s*.9,z,s,s*(1+rr()*.6),s,g);if(rr()<.4)for(let j=0;j<4;j++){const a=j*1.6+rr();add('head',x+Math.cos(a)*s*.6,y+.18+s*1.5,z+Math.sin(a)*s*.6,.035,.035,.035,pk(['#e8567a','#f6d42a','#fbf7ee','#9b7bd6']))}}
    else{// wrapping paper stands in rolls, ribbon on spools
     if(row===0&&!far||far&&row<2)for(let j=0;j<2;j++)add('roll',x+(j-.5)*.16,y+.42,z,.045,.84,.045,pk(['#f4c6d0','#f7e7a6','#cfe3f2','#d9c9a4','#f8f4ea','#c9dfc4','#e9b0a0']),(rr()-.5)*.12,0,(rr()-.5)*.12);
     else add('ring',x,y+.09,z,.11,.11,.07,pk(['#d8283a','#f6d42a','#f08fb0','#fbf7ee','#6f8fe0','#3f7a3a','#c9a25a']),Math.PI/2)}}}
  // wreaths on the wall behind the artificial-flower stall
  if(ty==='a'&&farT)for(let k=0;k<3;k++){const x=x0+(k+.5)*(x1-x0)/3,y=1.75+(k%2)*.35;for(let j=0;j<12;j++){const a=j/12*6.283;add('head',x+Math.cos(a)*.22,y+Math.sin(a)*.22,zb-.08,.075,.075,.05,j%3?pk(GREEN):pk(['#c4243a','#fbf7ee','#f6d42a','#f08fb0']))}}
  // the stall's trade on a small board hung over its window-side display
  const[txt,bg]=boards[ty];if(!bt[ty])bt[ty]=new THREE.MeshBasicMaterial({map:signTex(txt,bg,'#ffffff',512,128)});
  if(typeof readBack==='function'&&!bt[ty].rb){readBack(bt[ty]).side=THREE.DoubleSide;bt[ty].rb=1}
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(1.04,.24),bt[ty]);bd.position.set(mx,2.52,1.05*inZ);bd.rotation.y=inZ>0?Math.PI:0;G.add(bd)}
 // a dark low backdrop behind the far display, so the colours read against it
 if(farT)put(xe-xs,1.5,.03,IM('#55655e'),(xs+xe)/2,.75,zb+.02);
 // a work table in the aisle with bunches wrapped in newspaper, a ball of string and a pile of papers
 const az=(1.24+zb-farT*.42)/2,tx=Math.min(xe-1.2,xs+sw*1.5),tz=az;put(1.3,.06,.6,IM('#8a5a36'),tx,.78,tz);for(const sx of[-.58,.58])for(const sz of[-.24,.24])put(.06,.76,.06,IM('#6b4528'),tx+sx,.38,tz+sz);
 for(let k=0;k<3;k++){const x=tx-.42+k*.3;add('news',x,.86,tz,.07,.42,.07,'#d9d6cc',Math.PI/2,0,(rr()-.5)*.5);const kd=pk(['rose','tulip','carn']);for(let j=0;j<5;j++)add('head',x+(rr()-.5)*.1,.88+rr()*.04,tz+.24+rr()*.06,.04,.04,.04,tint(pk(K[kd].c),.06))}
 add('ring',tx+.5,.85,tz-.12,.06,.06,.08,'#c9a25a');put(.34,.1,.26,IM('#cfcbc0'),tx+.45,.86,tz+.1);
 // sellers and customers in the aisle
 const s1=ppl('#f4f1ea','#3f6b45',tx,tz+.55,toFront,true,false);s1.arms.forEach(a=>a.rotation.x=-1);
 const P=[['#3f6b45','#2a2a2a',xs+sw*.5,az+.3,toFront,true],['#9b6bd6','#2a2a2a',xs+sw*.9,az-.2,toFront,true],['#2f4f6a','#3a3a3a',xs+sw*2.6,az+.25,toBack,false],['#c8322a','#2a2a52',xs+sw*3.4,az,toFront,true],['#e8e2d0','#4a4a52',xs+sw*4.5,az+.2,toBack,true],['#6b7b5a','#2a2a2a',xs+sw*5.6,az-.1,toFront,false]];
 P.forEach((p,k)=>{if(p[2]>xe-.4)return;const q=ppl(p[0],p[1],p[2],p[3],p[4],p[5],false);q.arms[k%2].rotation.x=-.9});
 // one mesh per kind of thing
 const d=new THREE.Object3D(),c=new THREE.Color(),bs=new THREE.Sphere(new THREE.Vector3(0,1.4,hall/2*inZ),L/2+4),grp=new THREE.Group();G.add(grp);
 const mk=(k,geo)=>{const A=I[k];if(!A.length)return;geo.boundingSphere=bs;const m=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:'#ffffff'}),A.length);
  A.forEach((a,i)=>{d.position.set(a[0],a[1],a[2]);d.scale.set(a[3],a[4],a[5]);d.rotation.set(a[7],a[8],a[9]);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,c.set(a[6]))});
  m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=false;m.receiveShadow=false;grp.add(m)};
 mk('pail',new THREE.CylinderGeometry(1,.8,1,10));mk('stem',new THREE.CylinderGeometry(1,.55,1,7));mk('head',new THREE.IcosahedronGeometry(1,0));mk('leaf',new THREE.SphereGeometry(1,5,3));
 mk('pot',new THREE.CylinderGeometry(1,.72,1,10));mk('card',new THREE.BoxGeometry(1,1,1));mk('roll',new THREE.CylinderGeometry(1,1,1,8));mk('bask',new THREE.CylinderGeometry(1,.8,1,10));
 mk('ring',new THREE.CylinderGeometry(1,1,1,12));mk('news',new THREE.CylinderGeometry(1,.45,1,8));
 FL11.grp=grp;FL11.count=Object.fromEntries(Object.entries(I).map(([k,v])=>[k,v.length]));FL11.stalls=n;
 // the small things are drawn only when you are near
 setInterval(()=>{try{const w=G.getWorldPosition(new THREE.Vector3());grp.visible=Math.hypot(w.x-pos.x,w.z-pos.z)<L/2+90}catch(e){}},700)}
