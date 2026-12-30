# d_ug.js 를 여러 층으로 바꾸는 고침(원본 _d_ug_before_levels.js → d_ug.js). 새 코드는 stairs.js
import re
D='/tmp/w/pt30/';s=open(D+'_d_ug_before_levels.js',encoding='utf8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
# 계단통(막힌 벽감 대신 끝까지 걷는 계단)
cut("const door=(R,B,AT","const exitLab=",open(D+'stairs.js',encoding='utf8').read())
# 대합실
r("UG.Z.st={id:'st',ox:3000,oz:0,","UG.Z.st={id:'st',ox:3000,oz:0,y0:H1,")
r("  R.floor('floor',[[-42,-7.6],[42,-7.6],[42,7.6],[-42,7.6]]);R.ceil(","  this.sh=[];this.PQ=[];this.SK=[];floorHoles(R);R.ceil(")
r("const e=p>900?42:p-1.95;","const e=p>900?42:p-SW;")
r("R.wall('wall',s<0?[p-1.95,-7.6]:[p+1.95,7.6],s<0?[p+1.95,-7.6]:[p-1.95,7.6],2.7,H)}x=p+1.95}","R.wall('wall',s<0?[p-SW,-7.6]:[p+SW,7.6],s<0?[p+SW,-7.6]:[p-SW,7.6],2.7,H)}x=p+SW}")
r("door(R,B,AT,x,s*7.6,0,s,n,exitLab(n,EXG[n]));","shaft(this,R,B,GL,AT,x,s*7.6,0,s,EXS.find(e=>e.n===n),exitLab(n,EXG[n]),H);")
r("for(const x of[-22,10]){for(const z of","for(const x of[-25,13]){for(const z of")
r("GL.b(-6,.6,s*4,32,1.0,.03,'#fff');B.b(-6,1.12,s*4,32,.05,.07,'#9aa2a8');this.L.push([-22,10,s*4-.12,s*4+.12]);for(const x of[-14,-2,10,-22,22,30,-30]){","GL.b(-6,.6,s*4,38,1.0,.03,'#fff');B.b(-6,1.12,s*4,38,.05,.07,'#9aa2a8');this.L.push([-25,13,s*4-.12,s*4+.12]);for(const x of[-14,-2,9,-20,25,31,-33]){")
cut("  // 승강장으로 내려가는 계단 구멍","  const pc=AT.cell(500,110","")
r("B.b(-3.5,2.75,0,.08,.7,3.1,LINE);for(const s of[1,-1])AT.quad(pc,-3.5+s*.05,2.75,0,3.0,.66,s,0);","for(const x of[-8.7,-2.3]){B.b(x,2.8,0,.08,.7,3.6,LINE);for(const s of[1,-1])AT.quad(pc,x+s*.05,2.8,0,3.0,.66,s,0)}")
cut("  B.b(4,1.5,0,2.1,3,2.1,'#aeb8be');","  for(let i=0;i<4;i++){const x=-8+i*1.5;","")
r("for(let i=0;i<9;i++){const z=[5.6,-5.6,2.6,6.4,-6.3,-2.6][i%6],x=-34+i*8.3","for(let i=0;i<5;i++){const z=[5.6,-5.6,6.4,-6.3][i%4],x=-34+i*14")
r("f:()=>UG.card('fare')}]},","f:()=>UG.card('fare')}];fun(this,G)},")
r(" walk(x,z){if(Math.abs(x)<41.7&&Math.abs(z)<7.4)return!inR(this.L,x,z)&&!(x<-6.6&&x>-11&&Math.abs(z)<1.7);for(const[,px,s]of PO)if(Math.abs(x-px)<1.8&&s*z>=7.3&&s*z<9.6)return true;return false},"," walk(x,z,y=pos.y){const k=kwalk(x,z,y);if(k!==null)return k;if(Math.abs(x)<41.7&&Math.abs(z)<7.4)return!inR(this.L,x,z);return shWalk(this,x,z)},")
r("&&this.walk(a,b)&&!(Math.abs(a+6.7)<5&&Math.abs(b)<2.4),dt);","&&Math.abs(b)>4.3&&this.walk(a,b,H1),dt);")
r("const p=x<-22?-1:x>10?1:0;","const p=x<-25?-1:x>13?1:0;")
cut("  if(UG.cool>0)return;if(x<-4.9&&x>-7","\n map(D){D.rect(-42","  stairsTick(this,dt,t,x,z)},")
r("D.rect(-22,-4,10,4,'#cfeaf5');D.rect(-11,-1.7,-3.5,1.7,'#8b98a2');for(const[n,x,s]of PO){D.rect(x-1.9,s>0?7.6:-10,x+1.9,s>0?10:-7.6,'#e9e4d8');D.dot(x,s*9,String(n))}","D.rect(-25,-4,13,4,'#cfeaf5');for(const k of KS)D.rect(Math.min(k.x,k.x+k.D*11),-2,Math.max(k.x,k.x+k.D*11),2,'#8b98a2');D.rect(-6.6,-1.1,-4.4,1.1,'#1e63b5');for(const[n,x,s]of PO){D.rect(x-1.3,s>0?7.6:-21.6,x+1.3,s>0?21.6:-7.6,'#c9c4b6');D.dot(x,s*10,String(n))}")
# 승강장
r("UG.Z.pf={id:'pf',ox:3000,oz:300,","UG.Z.pf={id:'pf',ox:3000-PX,oz:-PZ,y0:0,")
r("R.ceil('ceil',[f(x,-4.6),f(y,-4.6),f(y,4.6),f(x,4.6)],H,2.4);","{const q=ceilHole(x+.75),g=(v,w)=>[v,PZ+w];if(q){R.ceil('ceil',[f(x,-4.6),f(y,-4.6),g(y,-q),g(x,-q)],H,2.4);R.ceil('ceil',[g(x,q),g(y,q),f(y,4.6),f(x,4.6)],H,2.4)}else R.ceil('ceil',[f(x,-4.6),f(y,-4.6),f(y,4.6),f(x,4.6)],H,2.4)}")
r("for(let x=-54;x<=54;x+=6)for(const l of[-2.2,2.2])R.lt.b(","for(let x=-54;x<=54;x+=6)for(const l of[-3.1,3.1])R.lt.b(")
r("for(const x of[-50,-41,-32,-23,-14,14,23,32,41,50]){const z=c(x);","for(const x of[-50,-41,-32,-23,-14,-5,4,51]){const z=c(x);")
r("for(const x of[-46,-27.5,27.5,46,18.5]){","for(const x of BEN){")
cut("  {const z=c(-4);for(let i=0;i<14;i++)B.b(.6-i*.42","   const s=AT.cell(560,96","  {")
r("B.b(1.2,2.85,z,.08,.6,3.4,'#1b1f24');for(const q of[1,-1])AT.quad(s,1.2+q*.05,2.85,z,3.3,.56,q,0)}","for(const x of[14.2,42.8]){B.b(x,2.85,PZ,.08,.6,3.6,'#1b1f24');for(const q of[1,-1])AT.quad(s,x+q*.05,2.85,PZ,3.3,.56,q,0)}}")
r("for(const x of[-36,-18.5,9.5,36]){const z=c(x);for(const l of[-2.3,2.3]){","for(const x of[-36,-18.5,7,49]){const z=c(x);for(const l of[-2.3,2.3]){")
r("for(const x of[-30,5.5,41-13]){","for(const x of[-30,1,48]){")
r("this.Q=[];for(let i=0;i<14;i++){const s=i%2?1:-1,d=DX[(i*5+3)%24],x=d+(HF(i,2)-.5)*1.6;const P=mkP(G,i+60,x,c(x)+s*2.7,s>0?0:Math.PI);this.Q.push({P,s,x,z:c(x)+s*2.7,","this.Q=[];for(let i=0;i<10;i++){const s=i%2?1:-1,d=DX[(i*5+3)%24],x=d+(HF(i,2)-.5)*1.6;const P=mkP(G,i+60,x,c(x)+s*3.05,s>0?0:Math.PI);this.Q.push({P,s,x,z:c(x)+s*3.05,")
r("this.C=[{x:5.5,z:c(5.5),r:3,f:()=>UG.card('train')}]},","this.C=[{x:1,z:c(1),r:2.4,f:()=>UG.card('train')}]},")
r(" walk(x,z){const l=z-this.c(x),a=Math.abs(l);"," walk(x,z,y=pos.y){const k=kwalk(x-PX,z-PZ,y);if(k!==null)return k;const l=z-this.c(x),a=Math.abs(l);")
r("P.g.position.set(2.4,0,this.c(2.4)+w.s*2.9)","P.g.position.set(w.x>9?46:7,0,this.c(w.x>9?46:7)+w.s*3)")
r("dz=l*2+dx*Math.tan(this.th(px))}","dz=l*2+dx*Math.tan(this.th(px))}",1)
cut("  if(UG.cool<=0&&x<.1&&x>-2","\n map(D){for(let x=-56","  stairsTick(this,dt,t,x-PX,z-PZ)},")
r("const z=this.c(-4);D.rect(-8,z-1.6,.8,z+1.6,'#ffcf1f');","for(const k of KS)D.rect(PX+Math.min(k.x,k.x+k.D*11),PZ-2,PX+Math.max(k.x,k.x+k.D*11),PZ+2,'#ffcf1f');D.rect(PX-6.6,PZ-1.1,PX-4.4,PZ+1.1,'#1e63b5');")
r("tick(dt,t,x,z){this.pose();{const l=z-this.c(x);if(UG.cool<=0&&","tick(dt,t,x,z){this.pose();if(UG.z===this){const l=z-this.c(x);if(UG.cool<=0&&")
r("{const _b=inBlocked;inBlocked=function(x,z){return UG.z?!UG.z.walk(x-UG.z.ox,z-UG.z.oz):_b(x,z)}}","{const _b=inBlocked;inBlocked=function(x,z){return UG.z?UG.sp?!UG.sp.walk(x-UG.sp.ox,z-UG.sp.oz,LV31.y,LV31):!UG.z.walk(x-UG.z.ox,z-UG.z.oz):_b(x,z)}}")
r("this.lp=null;\n","this.lp=null;\n") if 0 else None
r("toast(m);say(m,LANG)}else if(q.k==='on'){","if(UG.z===this)toast(m);say(m,LANG)}else if(q.k==='on'){")
r("if(Math.abs(z)<4&&this.lp!=null","if(UG.z!==this)this.lp=null;if(Math.abs(z)<4&&this.lp!=null")
# 지하보도
r("nm:'숭례문 지하보도',L:[],e,","nm:'숭례문 지하보도',L:[],y0:0,e,")
r("const old=e==='1970',R=new Room(G),B=new Box3(true),AT","const old=e==='1970',R=new Room(G),B=new Box3(true),GL=new Box3(),AT")
r("R.wall('wall',[X1,-W],[X1,-1.95],0,H);R.wall('wall',[X1,1.95],[X1,W],0,H);R.wall('wall',[X0,W],[X0,1.95],0,H);R.wall('wall',[X0,-1.95],[X0,-W],0,H);R.wall('wall',[-W,Z0],[-1.95,Z0],0,H);R.wall('wall',[1.95,Z0],[W,Z0],0,H);","this.sh=[];this.PQ=[];this.SK=[];R.wall('wall',[X1,-W],[X1,-SW],0,H);R.wall('wall',[X1,SW],[X1,W],0,H);R.wall('wall',[X0,W],[X0,SW],0,H);R.wall('wall',[X0,-SW],[X0,-W],0,H);R.wall('wall',[-W,Z0],[-SW,Z0],0,H);R.wall('wall',[SW,Z0],[W,Z0],0,H);")
r("door(R,B,AT,x,z,a,b,n,lab(UPS.find(q=>q.n===n)),1.95,2.15,3.4);","shaft(this,R,B,GL,AT,x,z,a,b,UPS.find(q=>q.n===n),lab(UPS.find(q=>q.n===n)),H,old);")
r("  B.mesh(G,BAS);AT.mesh(G);R.done(UG.mats(old?'old':'ub'));","  B.mesh(G,BAS);GL.mesh(G,BASG);AT.mesh(G);R.done(UG.mats(old?'old':'ub'));")
r("||Math.abs(z)<1.8&&(x>=30&&x<32||x<=-52&&x>-54)||Math.abs(x)<1.8&&z<=-26&&z>-28},","||shWalk(this,x,z)},")
r("if(UG.cool>0)return;const n=x>31.1?1:z<-27.1?2:x<-53.1?3:0;if(n)UG.leave(UPS.find(q=>q.n===n))},","stairsTick(this,dt,t,x,z)},")
r("this.C=[{x:0,z:2.2,r:3,f:()=>UG.card('ub')}]},","this.C=[{x:0,z:2.2,r:3,f:()=>UG.card('ub')}];shDone(this,G);this.SP=stairPeople(this,G,e)},")
# 들어가고 나오기
cut("UG.go=(id,lx,lz,hd)=>{","UG.off=()=>{",'''UG.mk=Z=>{if(Z.G)return;const s0=seed,t=performance.now();Z.G=new THREE.Group();Z.G.position.set(Z.ox,Z.y0||0,Z.oz);Z.G.visible=false;scene.add(Z.G);Z.build(Z.G);seed=s0;PT30.n['ms_'+Z.id]=Math.round(performance.now()-t)};
UG.pair=Z=>Z.id==='st'||Z.id==='pf'?[UG.Z.st,UG.Z.pf]:[Z];
UG.go=(id,lx,lz,hd,o={})=>{const Z=id==='ub'&&era==='1970'?UG.Z.ub70:UG.Z[id],A=UG.pair(Z);A.forEach(UG.mk);if(A.length>1)LK.mk();else if(Z.sh&&!Z.sp){const S=Z.sp=new LV31.Space({ox:Z.ox,oz:Z.oz});S.floor(0,(x,z)=>Z.walk(x,z));for(const q of Z.RP)S.ramp(Object.assign({},q));for(const[y,f]of Z.LF)S.floor(y,f)}for(const k in UG.Z)if(UG.Z[k].G)UG.Z[k].G.visible=A.includes(UG.Z[k]);LK.g.visible=A.length>1;
 if(UG.z&&UG.z!==Z&&UG.z.leave)UG.z.leave();UG.sit=null;UG.z=Z;window.__in={ug:Z.id};{const S=UG.sp=A.length>1?LK.sp:Z.sp||null,y=o.y!=null?o.y:Z.y0||0;if(S)LV31.enter(S,Z.ox+lx-S.ox,y,Z.oz+lz-S.oz);else{LV31.leave();pos.set(Z.ox+lx,0,Z.oz+lz);vy=0}}heading=hd;yaw=o.yaw!=null?o.yaw:hd+Math.PI;pitch=Math.min(pitch,.2);UG.cool=o.q?.5:.9;Z.lp=null;UG.light();if(!o.q)flash();else try{walk.fill(-1)}catch(e){}closeCard();if(!o.q)toast(TC(Z.nm));UG.st.in++;LK.vis()};
UG.enter=(id,q)=>{if(drive||ride||crash||race)return;if(tour)endTour(true);UG.dyn=night;const Z=id==='ub'&&era==='1970'?UG.Z.ub70:UG.Z[id];UG.pair(Z).forEach(UG.mk);const h=Z.sh.find(h=>h.q===q)||Z.sh[0],D=12.1,dl=Math.atan2(h.nx,h.nz)-Math.atan2(q.u[0],q.u[1]),y=yaw+dl;let hd=heading+dl;const near=Math.hypot(pos.x-q.x,pos.z-q.z)<7;if(!near)hd=Math.atan2(-h.nx,-h.nz);UG.go(id,h.x+h.nx*D,h.z+h.nz*D,hd,{y:(Z.y0||0)+shY(D),yaw:near?y:hd+Math.PI,q:near});toast(TC(Z.nm)+' · '+TC('계단을 걸어서 내려가요'))};
''')
r("UG.z=null;window.__in=null;for(const k in UG.Z)if(UG.Z[k].G)UG.Z[k].G.visible=false;","UG.sit=null;UG.sp=null;LV31.leave();pos.y=0;UG.z=null;window.__in=null;for(const k in UG.Z)if(UG.Z[k].G)UG.Z[k].G.visible=false;LK.g.visible=false;")
r("const last=UG.z;if(!UG.off())return;","const last=UG.z,wk=q&&last.sh&&last.sh.find(h=>h.q===q),y0=yaw,h0=heading;if(!UG.off())return;")
r("yaw=heading+Math.PI;flash();UG.st.out++;","yaw=heading+Math.PI;if(wk){const dl=Math.atan2(q.u[0],q.u[1])-Math.atan2(wk.nx,wk.nz);yaw=y0+dl;heading=h0+dl}else flash();UG.st.out++;")
r("Math.min(r,UG.z.cam?UG.z.cam(a,b):UG.z.id==='pf'?4.2:3.9):r","Math.min(r,UG.z.cam?UG.z.cam(a,b):lvCam(a,b)):r")
r("Z.tick(dt,t,x,z)}}","Z.tick(dt,t,x,z);if(UG.z===Z)lvTick(Z,dt,t)}}")
r("if(b){const f=exCard(b);","if(b){const f=exCard(b);",1)
r("PT30.TICK.push(dt=>{if(UG.z)return;UG.cool-=dt;","PT30.TICK.push(dt=>{if(UG.z)return;UG.cool-=dt;UG.pre();")
r("UG.z=Z;window.__in={ug:Z.id};{const S","UG.z=Z;window.__in={ug:Z.id};{const S")
open(D+'d_ug.js','w',encoding='utf8').write(s)
