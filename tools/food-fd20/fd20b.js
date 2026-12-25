// ---- FD20 eating: the thing in the hand is placed first (where the food should be), the arm follows it; NB3 closes the fingers round it by userData.fd
{const {V3,Qn,bite,UT,cl,sm,mix}=FD20,U=new V3(0,1,0),D=7.2,q0=new Qn(),q1=new Qn(),m0=new THREE.Matrix4(),X_=new V3(),Y_=new V3(),Z_=new V3();
// how each hand food is held: [grip, r, tilt from the side at the bite, rest height]
const GR=F=>{const d=F.d;if(F.k==='stick')return'stick';return d.r>=.028&&!d.two?'pinch':'bar'};
const basis=(y,zh,o)=>{Y_.copy(y).normalize();Z_.copy(zh).addScaledVector(Y_,-zh.dot(Y_));if(Z_.lengthSq()<1e-6)Z_.set(1,0,0);Z_.normalize();X_.crossVectors(Y_,Z_);m0.makeBasis(X_,Y_,Z_);return o.setFromRotationMatrix(m0)};
// put an object at a place and turn of the world, whatever the arm it hangs on does
const lay=(o,p,q)=>{const a=o.parent;a.updateMatrixWorld(true);o.position.copy(a.worldToLocal(X_.copy(p)));a.getWorldQuaternion(q0);o.quaternion.copy(q0.invert()).multiply(q);o.updateMatrixWorld(true)};
// the arm: shoulder x y z, elbow x z, a few damped steps a frame from where it was; it leans towards a natural eating pose
const e_=new THREE.Euler(),qa=new Qn(),qb=new Qn(),h_=new V3(),HO=new V3(0,-.27,0),R0=[[-1.05,.45,-.05,-1.95,.25],[-.45,-.60,.05,-1.65,-.05]];
const fk=(A,p,out)=>{qa.setFromEuler(e_.set(p[0],p[1],p[2]));qb.setFromEuler(e_.set(p[3],0,p[4]));return out.copy(HO).applyQuaternion(qb).add(A.el.position).applyQuaternion(qa).add(A.position)};
function reach(P,i,T,st,first){const A=P.arms[i];if(!A||!A.el)return;const t=A.parent.worldToLocal(X_.copy(T)).clone(),r0=R0[i],p=st[i]||(st[i]=r0.slice()),w=.035,c=new V3(),d=new V3();
 for(let k=0;k<(first?40:4);k++){fk(A,p,c);const J=[],r=[t.x-c.x,t.y-c.y,t.z-c.z];for(let j=0;j<5;j++){const o=p[j];p[j]+=.002;fk(A,p,d);p[j]=o;J.push([(d.x-c.x)/.002,(d.y-c.y)/.002,(d.z-c.z)/.002])}
  const M=[];for(let a=0;a<5;a++){M.push([]);for(let b=0;b<5;b++)M[a].push(J[a][0]*J[b][0]+J[a][1]*J[b][1]+J[a][2]*J[b][2]+(a===b?w*w+.0008:0));M[a].push(J[a][0]*r[0]+J[a][1]*r[1]+J[a][2]*r[2]+w*w*(r0[a]-p[a]))}
  for(let a=0;a<5;a++){const v=M[a][a];for(let b=a;b<6;b++)M[a][b]/=v;for(let g=0;g<5;g++)if(g!==a){const f=M[g][a];for(let b=a;b<6;b++)M[g][b]-=f*M[a][b]}}
  for(let a=0;a<5;a++)p[a]+=cl(M[a][5],-.5,.5);p[3]=cl(p[3],-2.6,-.05)}
 A.rotation.set(p[0],p[1],p[2]);A.el.rotation.set(p[3],0,p[4])}
// small things in the air: steam, crumbs, a chewing-gum bubble
const FX=[];let SG=null;
const puff=(p,v,s,life,c,o)=>{if(!SG)SG=new THREE.SphereGeometry(1,8,6);let f=FX.find(f=>!f.m.visible);if(!f){if(FX.length>=22)return;f={m:new THREE.Mesh(SG,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}))};f.m.renderOrder=7;scene.add(f.m);FX.push(f)}f.m.material.color.set(c);f.m.material.depthWrite=o>=1;f.o=o;f.m.position.copy(p);f.v=v;f.s=s;f.t=0;f.life=life;f.m.scale.setScalar(s);f.m.material.opacity=o>=1?1:0;f.m.visible=true};
const fxTick=dt=>{for(const f of FX){if(!f.m.visible)continue;f.t+=dt;if(f.t>f.life){f.m.visible=false;continue}const k=f.t/f.life;f.m.position.addScaledVector(f.v,dt);if(f.o>=1){f.v.y-=3.2*dt;f.m.scale.setScalar(f.s)}else{f.m.scale.setScalar(f.s*(1+1.6*k));f.m.material.opacity=f.o*Math.sin(Math.PI*Math.min(1,.12+k*.88))*Math.max(0,Math.min(1,(f.m.position.distanceTo(camera.position)-.6)/.6))}}};
FD20.clearFx=()=>{for(const f of FX){scene.remove(f.m);f.m.material.dispose()}FX.length=0};
const rnd1=()=>Math.random()-.5;
const free=o=>o&&o.traverse(m=>{if(m.geometry)m.geometry.dispose()});
const WORD=F=>{const n=F.n;return F.o.gum||F.d.gum?'질겅질겅':/꽈배기|엿|곶감|인절미|떡(?!볶)/.test(n)&&!/붕어|호떡|빈대/.test(n)?'쫄깃쫄깃!':/튀김|군만두|비스킷|빈대떡|초콜릿|달고나/.test(n)?'바삭!':F.d.nood?'후루룩!':/떡볶이|무침|조림/.test(n)?'매콤해요!':/배|과일/.test(n)&&!/꽈배/.test(n)?'아삭, 달아요!':F.k==='drink'?(/생수|두유/.test(n)?'꿀꺽꿀꺽':'호로록'):/호떡|붕어빵|찐빵|캔디/.test(n)?'달콤해요!':'냠냠'};
try{Object.assign(I18N.CT,{'질겅질겅':['Chew, chew','くちゃくちゃ','嚼嚼'],'쓱쓱 비벼요!':['Mix it up!','まぜまぜ!','拌一拌!'],'쫄깃쫄깃!':['So chewy!','もちもち!','好有嚼劲!'],'바삭!':['Crunch!','サクッ!','酥脆!'],'후루룩!':['Slurp!','ずるずる!','吸溜!'],'매콤해요!':['Nice and spicy!','ピリ辛!','香辣!'],'아삭, 달아요!':['Crisp and sweet!','シャキッ、甘い!','又脆又甜!'],'꿀꺽꿀꺽':['Gulp, gulp','ごくごく','咕咚咕咚'],'호로록':['Sip','ずずっ','啜一口'],'달콤해요!':['So sweet!','甘い!','好甜!'],'후~ 후~':['Phew, hot!','ふー、ふー','呼~呼~'],'잘 먹었다!':['That was good!','おいしかった!','真好吃!']})}catch(e){}
const drop=R=>{if(!R||R.gone)return;R.gone=1;for(const o of[R.obj,R.tool,R.dish,R.aid,R.gumB])if(o){if(o.parent)o.parent.remove(o);free(o)}for(const c of R.hid||[])c.visible=true;const P=R.P;for(const A of P.arms){A.rotation.set(0,0,0);if(A.el)A.el.rotation.set(0,0,0)}P.head.rotation.x=P.head.rotation.z=0;try{chewMouth(P.head,0,false)}catch(e){}try{h50Face(P,null)}catch(e){}};
// a little larger than life, so the food reads on a small screen
const big=F=>{const k=F.k==='dish'?1.24:F.k==='drink'?1.30:F.k==='stick'?1.25:F.d.two?1.2:1.36,d=F.d,g=m=>{if(m)m.traverse(o=>{if(o.geometry)o.geometry.scale(k,k,k);if(o!==m)o.position.multiplyScalar(k)})},all=m=>{if(m){g(m);m.position.multiplyScalar(k)}};
 all(d.body);(d.still||[]).forEach(all);(d.m||[]).forEach(all);if(d.V){all(d.V.m);all(d.fix);(d.pcs||[]).forEach(all);d.V.top*=k;d.V.rad*=k}for(const q of['y0','y1','r','L','two','h','R'])if(d[q])d[q]*=k;for(const q of['straw','dip','at'])if(d[q])d[q]=d[q].map(v=>v*k);return F};
// one mesh out of many (for other people: fewer things to draw)
const melt=L=>{const A={p:[],c:[],i:[],n:0},v=new V3(),out=[];for(const m of L){m.updateMatrixWorld(true);m.traverse(o=>{if(!o.isMesh||!o.visible)return;if(o.material.transparent||!o.geometry.attributes.color){return}const p=o.geometry.attributes.position,c=o.geometry.attributes.color;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);A.p.push(v.x,v.y,v.z);A.c.push(c.array[i*3],c.array[i*3+1],c.array[i*3+2])}for(const i of o.geometry.index.array)A.i.push(A.n+i);A.n+=p.count;o.geometry.dispose()})}return FD20.mesh(A,1)};
const dress=(P,n,npc)=>{FD20.fine(npc?.62:1);let F;try{F=big(FD20.make(n))}finally{FD20.fine(1)}F.n=String(n);const R={P,F,fd20:1,npc,kind:F.k,n,st:[],t:0,b:0,said:{},hid:[]};
 // what is already in the hands (bags, flowers) waits out of sight until the meal is over
 for(const A of P.arms)for(const c of[...A.children,...(A.el?A.el.children:[])])if(c.userData.wear&&c.visible){c.visible=false;R.hid.push(c)}
 const grp=(i,grip,r,L)=>{const g=new THREE.Group();g.userData.fd={grip,r,L};P.arms[i].el.add(g);return g},d=F.d;
 if(F.k==='hand'||F.k==='stick'){const c=GR(F)==='pinch'?(d.y0+d.y1)/2:0;R.c=c;R.obj=grp(0,GR(F),d.r,d.L||d.y1-d.y0);for(const m of npc?[melt([d.body,...(d.still||[])])]:[d.body,...(d.still||[])]){m.position.y-=c;R.obj.add(m)}R.y=d.y1;R.nb=d.pop?1:3;if(d.two)R.aid=grp(1,'bar',d.r,.05)}
 else if(F.k==='drink'){R.obj=grp(0,'cup',d.r,d.h);d.m.forEach(m=>R.obj.add(m));R.nb=3}
 else{R.dish=grp(1,'palm',.002,.02);if(npc)R.dish.add(melt([d.V.m,...(d.fix?[d.fix]:[]),...(d.pcs||[])]));else{R.dish.add(d.V.m);if(d.fix)R.dish.add(d.fix);for(const q of d.pcs||[])R.dish.add(q)}const T=UT[d.ut]();R.T=T;R.tool=grp(0,d.ut==='finger'?'pick':'pick',d.ut==='finger'?.008:.003,T.L);R.tool.add(T.m);R.load=d.load();R.load.visible=false;R.tool.add(R.load);R.nb=3}
 R.pre=d.mix?1.9:F.o.hot||d.hot?1.15:.45;return R};
FD20.start=n=>{const P=player;if(!P||!eating||!P.arms[0].el)return false;drop(FD20.R);try{if(eating.m&&eating.m.parent)eating.m.parent.remove(eating.m)}catch(e){}const R=dress(P,n);FD20.R=R;eating.e10=R;eating.m=new THREE.Group();FD20.step(0,R,true);return true};
const mouth=(H,o,w)=>{const m=H.userData.mouth;if(!m)return;m.visible=o>.03;m.scale.set(w||.85,Math.max(.12,o),1)};
const A0=new V3(),A1=new V3(),O=new V3(),dA=new V3(),dB=new V3(),dd=new V3(),M=new V3(),F_=new V3(),R_=new V3(),TP=new V3(),G=new V3();
FD20.step=(dt,R,first)=>{const P=R.P,F=R.F,d=F.d,H=P.head,np=R.npc,yaw=np?Math.atan2(F_.setFromMatrixColumn(P.g.matrixWorld,2).x,F_.z):P.g.rotation.y;R.t+=dt;const t=np?1:R.t;
 F_.set(Math.sin(yaw),0,Math.cos(yaw));R_.set(-Math.cos(yaw),0,Math.sin(yaw));// F_ ahead, R_ their right hand
 const at=(o,f,r,u)=>o.copy(M).addScaledVector(F_,f*s).addScaledVector(R_,r*s).addScaledVector(U,u*s),dir=(o,f,r,u)=>o.set(0,0,0).addScaledVector(F_,f).addScaledVector(R_,r).addScaledVector(U,u).normalize();
 const cyc=(D-.95-R.pre)/R.nb,b=np?0:Math.min(R.nb-1,Math.max(0,Math.floor((t-R.pre)/cyc))),u=np?Math.min(1,R.u):t<R.pre?-1:t>D-.95?2:(t-R.pre)/cyc-b,blow=np||d.mix?0:u<0&&R.pre>1?sm(.12,.4,t)*(1-sm(.92,1.12,t)):0;
 // the head first (the mouth moves with it), from the clock of this bite
 let hx=0,hz=0,op=0,ow=.85,chew=0;const say=(k,w,l)=>{if(R.said[k])return;R.said[k]=1;if(SHOW&&SHOW.kind==='eat'){SHOW.e=99;emote(P,TC(w),l||1.3)}};
 const bitePh=(a,c)=>u<0||u>1?0:sm(a-.10,a,u)*(1-sm(c,c+.10,u));
 if(blow){op=.32;ow=.45;hx=.05*blow;say('blow','후~ 후~')}
 if(F.k==='hand'||F.k==='stick'){op=Math.max(op,bitePh(.24,.36));const tg=F.o.tug?sm(.38,.46,u)*(1-sm(.56,.70,u)):0;hx+=.07*bitePh(.26,.38)-.13*tg;hz=.05*tg;if(u>.44)chew=1}
 else if(F.k==='drink'){const k=bitePh(.26,.68);hx+=-(d.back||.09)*k;op=Math.max(op,.22*k);ow=k>.1?.5:ow}
 else{const n=d.nood,k=bitePh(.52,n?.80:.62);hx+=(n?.22:.13)*(1-.55*k);op=Math.max(op,(n?.42:.9)*k);if(n&&k>.1)ow=.5;if(u>(n?.90:.72)||(u<.30&&b>0))chew=1}
 if(u>1){chew=t<D-.45?1:0}if(!R.dish&&!R.aid){const A=P.arms[1];A.rotation.set(0,0,0);A.el.rotation.set(-.12,0,0)}if(chew)hx+=.018*Math.sin(t*9);H.rotation.x=hx;if(!np)H.rotation.z=hz;else chew=chew&&R.u<1.9;
 if(chew&&op<.05)chewMouth(H,t*(d.gum?.7:1),true),H.userData.mouth&&H.userData.mouth.scale.set(.62,.10+.34*Math.abs(Math.sin(t*8)),1);else mouth(H,op,ow);
 P.g.updateMatrixWorld(true);const s=P.arms[0].getWorldScale(X_).y||1;const mo=H.userData.mouth;if(mo)mo.getWorldPosition(M);else H.getWorldPosition(M);
 const steam=()=>{if(np||!(F.o.hot||d.hot)||t>D-1.6)return;R.ste=(R.ste||0)-dt;if(R.ste<0){R.ste=.28;puff(G,new V3(rnd1()*.03,.11+.04*Math.random(),rnd1()*.03).addScaledVector(F_,blow*.35),.012+.008*Math.random(),1.1,'#ffffff',.30)}},crumbs=c=>{for(let i=0;i<5;i++)puff(TP.copy(M).addScaledVector(F_,.012),new V3(rnd1()*.25,.10*Math.random(),rnd1()*.25).addScaledVector(F_,.12),.0022+.0018*Math.random(),.55,c,1)};
 const done=t>D-.95?sm(D-.95,D-.5,t):0,rest=t>D-.5?sm(D-.5,D,t):0;
 if(F.k==='hand'||F.k==='stick'){const L=d.y1-d.y0,cut=i=>d.y1-L*(i+1)/R.nb*(F.k==='stick'?1:.93),yn=d.pop?d.y1:cut(b),side=F.k==='stick'?.95:d.two?0:L>.11&&!d.two?.70:.38;
  // rest: before the chest, the pretty side to the front; bite: the next bite line lies on the lips
  dir(dA,-.10,-.16,1);dir(dB,d.two?-.72:-.42,-side,d.two?.62:F.k==='stick'?.16:.55);const top=R.y;
  at(A0,F.k==='stick'?.17:.19,d.two?0:F.k==='stick'?.10:.055,F.k==='stick'?-.245:-.10-Math.max(.05,top)-.02);
  A1.copy(M).addScaledVector(F_,.004*s).addScaledVector(dB,-yn*s);if(F.k==='stick')A1.addScaledVector(F_,.004*s);
  let k=u<0?0:u>1?0:sm(.02,.24,u)*(1-sm(F.o.tug?.40:.42,.72,u));dd.copy(dA).lerp(dB,k).normalize();O.copy(A0).lerp(A1,k);
  if(blow){at(A1,.115,.03,-.045-top);O.lerp(A1,blow*.85);if(F.k==='stick'){dir(dd,-.35,-.75,.55);O.copy(A0).lerp(at(A1,.13,.03,-.02).addScaledVector(dd,-(top-.02)*s),blow*.85);dd.copy(dA).lerp(dir(X_.clone(),-.35,-.75,.55),blow*.85).normalize()}}
  if(F.o.tug&&u>0){const tg=sm(.38,.46,u)*(1-sm(.56,.70,u));O.addScaledVector(dB,-.030*tg*s)}
  if(!np&&u>=.36&&u<=1&&R.b<=b){R.b=b+1;if(d.pop)R.obj.visible=false;else{R.y=yn;bite(d.body,R.b===R.nb&&F.k!=='stick'?d.y0:yn,d.fill)}if(b===0)say('w',WORD(F));if(F.o.crumb)crumbs(F.o.crumb);if(F.o.drip)crumbs('#fbf6dc')}
  // the last morsel goes in with the paper lowered; bare sticks and empty paper are put down
  if(done){O.addScaledVector(U,-.22*done*s);if(done>.6)R.obj.visible=false}
  const ob=R.obj;basis(dd,F_,q1);G.copy(O).addScaledVector(dd,R.c*s);reach(P,0,G,R.st,first);P.arms[0].updateMatrixWorld(true);lay(ob,G,q1);
  if(R.aid){TP.copy(O).addScaledVector(R_,-d.two*s);G.copy(TP);reach(P,1,G,R.st,first);lay(R.aid,G,q1);const q=TP.copy(O).addScaledVector(R_,d.two*.9*s);reach(P,0,q,R.st);lay(ob,O,q1)}
  G.copy(O).addScaledVector(dd,R.y*s);steam();
  if(!np&&d.gum&&t>D-3.2&&t<D-.7){if(!R.gumB){R.gumB=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshLambertMaterial({color:'#ffa9bb',transparent:true,opacity:.86}));R.gumB.renderOrder=6;H.add(R.gumB)}const g=sm(D-3.2,D-1.2,t)*.036+.001;R.gumB.visible=t<D-1.05;R.gumB.scale.setScalar(g);if(mo)R.gumB.position.copy(mo.position);R.gumB.position.z+=g*.95;if(t>D-1.05)say('pop','펑!')}}
 else if(F.k==='drink'){const k=u<0||u>1?0:sm(.02,.26,u)*(1-sm(.70,.92,u)),th=(d.tilt*(.62+.19*b))*sm(.22,.42,u)*(1-sm(.62,.76,u)),lean=.10;
  dir(dA,-Math.sin(lean)*.4,-.06,1);dB.set(0,0,0).addScaledVector(U,Math.cos(Math.max(lean,th))).addScaledVector(F_,-Math.sin(Math.max(lean,th)));dd.copy(dA).lerp(dB,k).normalize();
  if(d.straw){Y_.copy(U);at(A1,.004,0,.006);const z=d.straw[2],y=d.straw[1];O.copy(A1).addScaledVector(dB,-y*s).addScaledVector(F_,-z*s)}
  else{const ta=Math.max(lean,th);dA.set(0,0,0).addScaledVector(F_,Math.cos(ta)).addScaledVector(U,Math.sin(ta));O.copy(M).addScaledVector(F_,.006*s).addScaledVector(dB,-d.h*s).addScaledVector(dA,d.R*s)}
  at(A0,.21,.055,-.235);if(blow)A0.lerp(at(TP,.11,.02,-.055-d.h),blow*.9);A0.lerp(O,k);O.copy(A0);if(!np&&u>.4&&b===0)say('w',WORD(F));
  basis(dd,d.straw?dir(dB,1,0,0):F_,q1);G.copy(O);reach(P,0,G,R.st,first);P.arms[0].updateMatrixWorld(true);lay(R.obj,O,q1);G.copy(O).addScaledVector(dd,d.h*s);if(!d.straw)steam()}
 else{const V=d.V,n=d.nood,lift=(n?.045:0)*bitePh(.46,.82),B=at(A0,V.bare?.20:.215,-.035,(n?-.20:-.235)-V.top+lift).clone();
  basis(U,F_,q1);reach(P,1,B,R.st,first);P.arms[1].updateMatrixWorld(true);lay(R.dish,B,q1);const C=B.clone().addScaledVector(U,V.top*s);G.copy(C);
  const T=R.T,N=d.pcs?d.pcs.length:0,ix=N?Math.min(N-1,Math.floor(b*N/R.nb)):0,pc=N?d.pcs[ix]:null,dp=C.clone();if(pc&&pc.userData.eat!=='shrink'&&pc.position.lengthSq()>1e-5&&!d.tear)dp.addScaledVector(R_,-pc.position.x*s*.9).addScaledVector(F_,pc.position.z*s*.9).addScaledVector(U,.006*s);else if(d.at)dp.addScaledVector(R_,-(d.at[0]+.012*(b-1))*s).addScaledVector(F_,d.at[1]*s);else dp.addScaledVector(R_,(.022-.02*b)*s);
  // key places of the tip: above the dish, in it, at the lips
  const hov=C.clone().addScaledVector(U,.075*s).addScaledVector(R_,.045*s),lip=at(TP,d.ut==='spoon'?.010:.004,0,d.ut==='spoon'?-.004:n?.012:0).clone(),v=u<0||u>1?-1:u;
  const sp=d.ut==='spoon',fi=d.ut==='finger',down=dir(dA,-.22,-.50,sp?-.55:-.95).clone(),toM=dir(dB,sp?-.62:-.58,-.70,fi?.62:n?.30:sp?-.06:.10).clone(),tip=hov.clone(),y=down.clone();
  if(v>=0){const a=sm(0,.18,v)*(1-sm(.26,.50,v)),m=sm(.28,.52,v)*(1-sm(n?.80:.64,.96,v));tip.lerp(dp,a);if(v>.10&&v<.30&&(d.tear||n||sp))tip.addScaledVector(R_,.007*s*Math.sin(v*90));if(n&&v>.22&&v<.5)tip.addScaledVector(U,.03*s*Math.sin((v-.22)/.28*Math.PI));tip.lerp(lip,m);y.lerp(toM,Math.max(m,sp?.55*(1-a):0)).normalize()}
  if(d.mix&&u<0&&!np){/* stir the sauce in: round and round, the noodles pulled up a little each turn */const k=sm(.12,.40,t)*(1-sm(1.62,1.88,t)),a=t*10;tip.lerp(C.clone().addScaledVector(R_,Math.cos(a)*V.rad*.45*s).addScaledVector(F_,Math.sin(a)*V.rad*.40*s).addScaledVector(U,(.004+.012*Math.max(0,Math.sin(a*.5)))*s),k);R.dish.rotation.y+=.10*k*Math.sin(a);if(k>.5)say('mix','쓱쓱 비벼요!')}
  if(d.mix&&!np&&t>1.0&&!d.mix[1].visible){d.mix[0].visible=false;d.mix[1].visible=true}
  if(blow&&!fi){const q=at(TP,.10,.015,-.035).clone();tip.lerp(q,blow*.8);y.lerp(toM,blow*.8).normalize();R.load.visible=blow>.05||(t>.35&&t<1);}
  else if(u<0)R.load.visible=false;
  if(v>=0){const got=v>.24&&v<(n?.80:.585);R.load.visible=got;R.load.scale.set(1,n?Math.max(.06,Math.min(1-sm(.54,.78,v),(tip.y-C.y+.010*s)/(.128*s))):1,1);/* noodles never hang through the bowl */
   if(!np&&v>.24&&R.b<=b){R.b=b+1;if(N){const e=Math.floor((b+1)*N/R.nb);for(let i=0;i<e&&i<N;i++){const q=d.pcs[i];if(q.userData.eat==='shrink')q.scale.set(1,1,1-.24*R.b);else q.visible=false}}if(d.fix){d.fix.position.y-=V.top*(N?.02:.13);if(!N)d.fix.scale.setScalar(d.V.top>.03?1-.035*R.b:1)}}
   if(!np&&v>.56&&b===0){say('w',WORD(F));if(d.crumb&&!R.cr){R.cr=1;crumbs(d.crumb)}}}
  if(done&&!first){tip.addScaledVector(U,-.03*done*s)}
  if(d.dip&&v>.27&&v<.36){/* a touch of soy sauce on the way */tip.lerp(C.clone().addScaledVector(R_,-d.dip[0]*s).addScaledVector(F_,d.dip[1]*s).addScaledVector(U,.012*s),Math.sin((v-.27)/.09*Math.PI)*.8)}
  if(R.T.two&&!np){const g=(v>.12&&v<.62)||blow?0:1;R.T.two.forEach((q,i)=>q.rotation.z=(i?-1:1)*(g?-.035:.012))}
  basis(y,sp?U:F_,q1);O.copy(tip).addScaledVector(Y_.copy(y),-T.L*s);const gp=O.clone();reach(P,0,gp,R.st,first);P.arms[0].updateMatrixWorld(true);basis(y,sp?U:F_,q1);lay(R.tool,gp,q1);
  R.load.position.set(0,T.L,0);basis(U,F_,q1);R.tool.getWorldQuaternion(q0);R.load.quaternion.copy(q0.invert()).multiply(q1);if(sp){R.load.position.z+=-.001}steam()}
 if(rest)for(const A of P.arms){if(rest>.15)for(const o of[R.obj,R.aid,R.dish,R.tool])if(o)o.visible=false;const k=1-rest;{A.rotation.set(A.rotation.x*k,A.rotation.y*k,A.rotation.z*k);A.el.rotation.set(A.el.rotation.x*k,0,A.el.rotation.z*k)}}
 if(!np&&t>D-.9&&!R.smile){R.smile=1;try{h50Face(P,'star')}catch(e){}say('end','잘 먹었다!',1.2)}};
eat10Start=n=>{try{if(eating&&eating.e10)eat10Clear();if(FD20.start(n)&&!(SHOW&&SHOW.kind==='eat'&&SHOW.t<.3))showcase('eat',n);if(SHOW&&SHOW.kind==='eat'){SHOW.dur=D;SHOW.e=99}}catch(e){console.warn('fd20',e)}};
{const _c=eat10Clear;eat10Clear=function(){const R=eating&&eating.e10;if(R&&R.fd20){drop(R);eating.e10=null;FD20.R=null;return}_c()}}
{const _t=eatTick;eatTick=function(dt,t){const R=eating&&eating.e10,mine=R&&R.fd20;_t(mine?dt*6/D:dt,t);if(FX.length)fxTick(dt);
  if(mine&&eating&&eating.e10===R&&R.P===player){try{FD20.step(dt,R)}catch(e){if(!FD20.err){FD20.err=e;console.error('fd20',e)}}}else if(!eating&&FD20.R){drop(FD20.R);FD20.R=null}else if(!eating&&FX.length&&!FX.some(f=>f.m.visible))FD20.clearFx()}}
{const _c=showCam;showCam=function(dt){_c(dt);const R=eating&&eating.e10;if(!SHOW||SHOW.kind!=='eat'||!R||!R.fd20||!player)return;const P=player,m=P.head.userData.mouth;(m||P.head).getWorldPosition(M);const dish=!!R.dish,port=innerHeight>innerWidth,e=sm(0,.9,SHOW.t)*(SHOW.t>SHOW.dur-.45?Math.max(0,(SHOW.dur-SHOW.t)/.45):1),kid=P.age8==='child'?.88:1,near=(dish?1.12:.98)*(port?1.22:1)*kid,dist=2.2+(near-2.2)*e,h=SHOW.h+.42+((dish?.40:.20)-.42)*e,hy=R.my==null?R.my=M.y:R.my+=(M.y-R.my)*.1,ly=hy-(dish?.135:.075)*kid;
  camera.position.set(pos.x+Math.sin(h)*dist,pos.y+1.55+(hy+(dish?.10:.02)-pos.y-1.55)*e,pos.z+Math.cos(h)*dist);camera.lookAt(pos.x,pos.y+1.2+(ly-pos.y-1.2)*e,pos.z)}}
// ---- other people who eat (users see them at the stalls): real food from that stall instead of a ball, eaten the same way. Only the few near ones move; far away nothing is carried
FD20.menu=P=>{const e=P.era8||'now',g=P.g.position;let b=null,bd=12;if(typeof shops!=='undefined')for(const s of shops){if((s.era8||'now')!==e)continue;const l=Math.hypot(s.px-g.x,s.pz-g.z);if(l<bd){const c=CAT[s.cat]?s.cat:'h50_'+String(s.cat).slice(4);if(!CAT[c])continue;const L=CAT[c].slice(0,5).map(r=>r.split('|')).filter(r=>+r[1]>0&&itemKind(r[0])[0]==='eat').map(r=>r[0]);if(L.length){b=L;bd=l}}}return b};
{const NEAR=COARSE?9:14,MAXN=COARSE?4:7,L=[];let T=0;FD20.N=L;
 const tick=dt=>{const Q=window.FDST;if(Q&&era==='now')for(const q of Q){if(q[2])continue;if(Math.hypot(q[0].position.x-pos.x,q[0].position.z-pos.z)<38){q[2]=1;try{FD20.stall(q[0],q[1])}catch(e){console.warn('fd20 stall',e)}break}}if(!NC||!idlers.length)return;T-=dt;if(T<=0){T=.6;const C=[];for(const P of idlers){if(P.act!=='eat'||P.fd20x)continue;const l=P.g.visible?Math.hypot(P.g.position.x-pos.x,P.g.position.z-pos.z):99;if(l<NEAR)C.push([l,P]);
    if(!P.fd20o&&P.arms[0].el&&l<60){P.fd20o=[];P.arms[1].traverse(c=>{const q=c.isMesh&&!c.isSkinnedMesh&&c!==P.ph8&&!c.userData.wear&&c.geometry.parameters;if(q&&(q.radius===.055||q.radiusTop===.035&&q.height===.12||q.radiusTop===.05&&q.height===.08||q.radiusTop===.07&&q.height===.06||q.width===.1&&q.height===.03))P.fd20o.push(c)})}}
   C.sort((a,b)=>a[0]-b[0]);const S=new Set(C.slice(0,MAXN).map(c=>c[1]));for(let i=L.length-1;i>=0;i--)if(!S.has(L[i].P)){const R=L[i];L.splice(i,1);for(const o of[R.obj,R.tool,R.dish,R.aid])if(o){o.parent&&o.parent.remove(o);free(o)}for(const c of R.hid)c.visible=true;R.P.fdR=null;for(const c of R.P.fd20o||[])c.visible=true}
   for(const c of C.slice(0,MAXN)){const P=c[1];if(P.fdR||!P.fd20o)continue;if(P.bagArm&&P.sit8)continue;const m=P.fdM||(P.fdM=FD20.menu(P)||[]);if(!m.length){P.fd20x=1;continue}P.fdK=P.fdK==null?Math.floor(Math.random()*m.length):P.fdK;try{const R=dress(P,m[P.fdK%m.length],1);R.u=1+Math.random();R.w=1.6+Math.random()*2.5;P.fdR=R;L.push(R);for(const o of P.fd20o)o.visible=false;R.first=true}catch(e){P.fd20x=1;console.warn('fd20 npc',e)}break}}
  for(const R of L){const P=R.P;if(!P.g.visible||P.act!=='eat'||P.cv9)continue;R.u+=dt/2.1;if(R.u>R.w){R.u=0;R.w=1.7+Math.random()*3}try{P.g.updateMatrixWorld(true);FD20.step(dt,R,R.first);R.first=false}catch(e){P.fd20x=1;if(!FD20.err){FD20.err=e;console.error('fd20 npc',e)}}}};
 const _l=lifeTick;lifeTick=function(dt,t){_l(dt,t);tick(dt)}}
// the same foods on the street stalls (built when somebody comes near)
FD20.stall=(G,ck)=>{const L=[],Y=.9,m0=Math.PI/2,lie=(o,x,y,z,a,s=1.25)=>{const g=new THREE.Group(),i=new THREE.Group();i.rotation.x=-m0;i.add(o);g.add(i);g.rotation.y=a;g.position.set(x,y,z);g.scale.setScalar(s);L.push(g)},one=f=>{const d=f();return d.still?melt([d.body,...d.still]):d.body},up=(f,x,y,z,a,s=1.25)=>{const g=new THREE.Group();for(const o of f())g.add(o);g.position.set(x,y,z);g.rotation.y=a;g.scale.setScalar(s);L.push(g)},cake=k=>()=>{const d=FD20.DISH.jeon(k);return d.pcs.map(p=>{p.position.y=0;return p})},H=FD20.HF;
 FD20.fine({r_st_kkwa:.3,r_st_toast:.32,r_hotteok:.6,r_st_jeon:.45}[ck]||.42);try{
 if(ck==='r_st_kkwa'){for(let q=0;q<10;q++)lie(one(H.twist),-.32+(q%5)*.155,Y+.045+Math.floor(q/5)*.05,.42+(q%2)*.02+Math.floor(q/5)*.05,.25*Math.sin(q*3),1.3);for(let q=0;q<6;q++)lie(one(H.fish),-.27+(q%3)*.26,Y+.205,-.55+Math.floor(q/3)*.22,.18*Math.sin(q*2),1.3)}
 else if(ck==='r_hotteok'){const K=['veg','seed','bean'],D=k=>()=>H.disc(k).body;for(let q=0;q<6;q++)lie(D(K[q%3])(),-.3+(q%3)*.3,Y+.072,.33+Math.floor(q/3)*.27,q,1.75);for(let q=0;q<4;q++)lie(D(K[q%3])(),.2+.01*(q%2),Y+.115+q*.034,-.45,q*1.3,1.6)}
 else if(ck==='r_st_jeon'){for(let q=0;q<3;q++)up(cake(q%2?'buchu':'bindae'),-.21+q*.21,Y+.055,.45+(q%2?.15:-.12),q,1.8);for(let q=0;q<4;q++)up(cake(q%2?'buchu':'bindae'),-.25,Y+.018+q*.04,-.45,q*.7,2);for(let q=0;q<5;q++)up(()=>[FD20.LD.lump('#e8b45a','#9c5a2a')],.15+(q%3)*.11,Y+.02,-.75-Math.floor(q/3)*.12,q,2.6)}
 else if(ck==='r_st_toast'){for(let q=0;q<3;q++)lie(H.toast(q%2).body,-.32+q*.32,Y+.075,.47,.1*q,1.6);for(let q=0;q<6;q++)up(()=>{const d=H.toast(q%2);return[melt([d.body,...d.still])]},-.3+(q%3)*.2,Y+.055,-.28-Math.floor(q/3)*.14,.2*Math.sin(q*2),1.15);for(let q=0;q<5;q++)lie(one(H.eggbread),.08+q*.085,Y+.12,-.78,0,1.25)}
 else if(ck==='r_st_tteok'){for(let q=0;q<6;q++){const g=new THREE.Group();g.add(one(FD20.SK.eomuk));g.position.set(-.47+q*.088,Y+.19,-.35);g.rotation.set(Math.PI-.35,q,0);g.scale.setScalar(1.35);L.push(g)}for(let q=0;q<15;q++)up(()=>{const m=FD20.LD.sundae();m.rotation.z=1.2;return[m]},.20+(q%5)*.055,Y+.035,-.20-Math.floor(q/5)*.12,0,2.6);for(let q=0;q<7;q++)up(()=>[FD20.LD.fry()],.16+(q%3)*.12,Y+.085,-.96+Math.floor(q/3)*.13,q,2.8)}
 if(L.length){const m=melt(L);m.castShadow=false;G.add(m);G.userData.fdStall=m}}finally{FD20.fine(1)}};
// the AI testers carry the same foods
at9FoodMesh=(n,drink)=>{const F=big(FD20.make(drink?'아메리카노':n||'만두')),d=F.d,G=new THREE.Group();G.add(melt(F.k==='dish'?[d.V.m,...(d.fix?[d.fix]:[]),...(d.pcs||[])]:F.k==='drink'?d.m:[d.body,...(d.still||[])]));G.userData.fd={grip:F.k==='dish'?'palm':F.k==='drink'?'cup':GR(F),r:d.r||.002,L:.1};return G};
}
