// ---------- LV31 begin: 층을 오르내리는 공용 도구 (2026-12-30, 건축물 내부 스레드) ----------
// 바닥 높이 찾기, 걸어서 오르는 계단, 움직이는 에스컬레이터, 층을 고르는 엘리베이터를 한 벌로 둔다. 건물 내부(IB31)와 역·지하보도(PT30)가 함께 쓴다.
// 쓰는 법: const S=new LV31.Space({ox,oz}); S.floor(y,(x,z)=>참/거짓); S.ramp({x,z,ux,uz,run,w,y0,y1,kind:'stair'|'esc',v}); S.lift({x,z,ux,uz,stops:[{y,n}]});
//        LV31.enter(S,x,y,z) 로 들어가고 LV31.leave() 로 나온다. 좌표는 구역 좌표(세계 좌표 - ox,oz). 높이만 필요하면 S.H(x,z,지금높이).
const LV31=window.LV31={cur:null,y:0,lift:null,v:31};
(()=>{const L=LV31,TOL=.62;
class Space{
 constructor(o){Object.assign(this,{ox:0,oz:0,floors:[],ramps:[],lifts:[],sol:[]},o||{})}
 // ok(x,z): 그 층 바닥이 있는 자리인가(함수라 굽은 승강장도 됨). holes: [x0,x1,z0,z1] 뚫린 자리
 floor(y,ok,o){const f=Object.assign({y,ok,holes:[]},o||{});this.floors.push(f);return f}
 // (x,z)=아래 끝 줄의 가운데, (ux,uz)=올라가는 쪽, run=바닥에서 잰 길이. esc는 v>0이면 위로, v<0이면 아래로 실어 나른다
 ramp(o){const r=Object.assign({w:1.2,kind:'stair',v:0},o),l=Math.hypot(r.ux,r.uz)||1;r.ux/=l;r.uz/=l;r.k=(r.y1-r.y0)/r.run;this.ramps.push(r);return r}
 // (x,z)=칸 가운데, (ux,uz)=문이 보는 쪽, stops=[{y,n:'층 이름'}] 아래에서 위로
 lift(o){const c=Object.assign({w:1.7,d:1.7,dw:1.1,k:0,door:0,st:'idle',q:[],t:0,wt:0,hold:0},o);c.y=c.stops[c.k].y;this.lifts.push(c);return c}
 // 벽·가구처럼 못 지나가는 네모
 solid(x0,x1,z0,z1,y0=-1e9,y1=1e9){this.sol.push([x0,x1,z0,z1,y0,y1])}
 hit(x,z,y){for(const q of this.sol)if(x>q[0]&&x<q[1]&&z>q[2]&&z<q[3]&&y+.3>q[4]&&y+.3<q[5])return true;return false}
 on(r,x,z){const dx=x-r.x,dz=z-r.z,a=dx*r.ux+dz*r.uz;if(a<0||a>r.run)return null;return[a,dz*r.ux-dx*r.uz]}
 // 지금 높이 y에서 (x,z)로 갔을 때 발밑 높이. 갈 수 없으면 null
 H(x,z,y,who){
  for(const c of this.lifts){const dx=x-c.x,dz=z-c.z,a=dx*c.ux+dz*c.uz,b=dz*c.ux-dx*c.uz,A=c.d/2,B=c.w/2;
   const inn=Math.abs(a)<=A&&Math.abs(b)<=B,me=who&&who.lift===c,open=c.door>.55&&c.st!=='move';
   if(me&&!open)return inn?c.y:null;
   if(inn)return open&&Math.abs(c.y-y)<TOL?c.y:null;
   if(a>-A-.14&&a<A+.16&&Math.abs(b)<B+.14)return open&&Math.abs(c.y-y)<TOL&&a>A&&Math.abs(b)<c.dw/2+.3?c.y:null}
  let best=null,bd=TOL,ext=null,ed=TOL;const cov=[];
  for(const r of this.ramps){if(y<r.y0-2.8||y>r.y1+2.8)continue;const q=this.on(r,x,z);if(!q)continue;const b=Math.abs(q[1]);if(b>r.w/2+.24)continue;const h=r.y0+q[0]*r.k,d=Math.abs(h-y);
   if(b<=r.w/2){cov.push(r,h);if(d<bd){bd=d;best=h}}else if(d<ed){ed=d;ext=h}}
  o:for(const f of this.floors){const d=Math.abs(f.y-y);if(d>=bd)continue;for(const h of f.holes)if(x>h[0]&&x<h[1]&&z>h[2]&&z<h[3])continue o;
   for(let i=0;i<cov.length;i+=2){const h=cov[i+1];if(h>f.y+.02&&h<f.y+2||cov[i].y1>=f.y-.01&&h<f.y-.02&&h>f.y-2.6)continue o}
   if(!f.ok(x,z))continue;bd=d;best=f.y}
  return best!=null?best:ext}
 walk(x,z,y,who){const h=this.H(x,z,y,who);return h!=null&&!this.hit(x,z,h)}
 // 지금 밟고 있는 계단·에스컬레이터
 at(x,z,y,kind){for(const r of this.ramps){if(kind&&r.kind!==kind)continue;const q=this.on(r,x,z);if(q&&Math.abs(q[1])<=r.w/2+.24&&Math.abs(r.y0+q[0]*r.k-y)<.5)return r}return null}
 tick(dt){for(const c of this.lifts)lift(c,dt)}
 call(c,k){if(k<0||k>=c.stops.length)return;if(c.k===k&&c.st!=='move'){if(c.st==='idle'||c.st==='close')c.st='open';c.wt=4;return}if(!c.q.includes(k))c.q.push(k)}}
// 엘리베이터 한 칸: 문 닫힘 → 이동(거리에 따라 빨라짐) → 문 열림 → 기다림
function lift(c,dt){const ev=c.on||(()=>{});
 if(c.st==='idle'){if(!c.q.length)return;const k=c.q.shift();if(k===c.k){c.st='open';return}const d=Math.abs(c.stops[k].y-c.y);c.ya=c.y;c.yb=c.stops[k].y;c.to=k;c.t=0;c.T=d/(d>40?6:d>12?3:1.7)+1.2;c.st='move';ev('go',c)}
 else if(c.st==='move'){c.t+=dt;const u=Math.min(1,c.t/c.T),e=u*u*(3-2*u);c.y=c.ya+(c.yb-c.ya)*e;let b=0,bd=1e9;c.stops.forEach((s,i)=>{const d=Math.abs(s.y-c.y);if(d<bd){bd=d;b=i}});if(b!==c.k){c.k=b;ev('pass',c)}if(u>=1){c.y=c.yb;c.k=c.to;c.st='open';ev('arrive',c)}}
 else if(c.st==='open'){c.door=Math.min(1,c.door+dt/1.1);if(c.door>=1){c.st='wait';c.wt=4.5}}
 else if(c.st==='wait'){c.wt-=dt;if(c.hold)c.wt=Math.max(c.wt,.7);if(c.q.length)c.wt=Math.min(c.wt,1.1);if(c.wt<0){c.st='close';ev('close',c)}}
 else if(c.st==='close'){if(c.hold){c.st='open';return}c.door=Math.max(0,c.door-dt/1.1);if(c.door<=0)c.st='idle'}}
L.Space=Space;L.liftTick=lift;
L.enter=(S,x,y,z)=>{L.cur=S;L.y=y;L.lift=null;pos.set(S.ox+x,y,S.oz+z);vy=0};
L.leave=()=>{L.cur=null;L.lift=null;L.y=0};
// 주인공의 바닥 높이(매 프레임, 움직인 뒤·중력 전에 한 번). 에스컬레이터 위면 실어 나르고, 엘리베이터 안이면 칸을 따라간다
L.step=dt=>{const S=L.cur;let x=pos.x-S.ox,z=pos.z-S.oz;const up=pos.y>L.y+.02&&vy>0;
 const r=S.at(x,z,L.y,'esc');if(r&&r.v&&!up){const nx=x+r.ux*r.v*dt,nz=z+r.uz*r.v*dt;const h=S.H(nx,nz,L.y,L);if(h!=null){x=nx;z=nz;pos.x=x+S.ox;pos.z=z+S.oz}}L.esc=r;
 let inn=null;for(const c of S.lifts){const dx=x-c.x,dz=z-c.z,a=dx*c.ux+dz*c.uz,b=dz*c.ux-dx*c.uz;const I=Math.abs(a)<=c.d/2+.02&&Math.abs(b)<=c.w/2+.02&&Math.abs(c.y-L.y)<1.2;if(I)inn=c;c.hold=c.st!=='move'&&Math.abs(c.y-L.y)<.6&&a>c.d/2-.38&&a<c.d/2+.5&&Math.abs(b)<c.dw/2+.35?1:0}
 L.lift=inn;const g=pos.y<=L.y+.02;
 if(inn){L.y=inn.y;if(g||inn.st==='move'&&vy<=0)pos.y=L.y;return L.y}
 const h=S.H(x,z,L.y,L);if(h!=null){if(vy<=0&&(g||pos.y-h<.45&&pos.y<=L.y+.02))pos.y=h;L.y=h}return L.y};
L.base=()=>L.cur?L.y:window.SKW&&SKW.on?SKW.y:0;
// ---- 모양: 꼭짓점 색에 밝기를 미리 넣어(bake) 불빛 계산 없는 재질로 그릴 수 있고, 재질은 부르는 쪽이 정한다 ----
class Geo{constructor(bake=true){this.p=[];this.n=[];this.c=[];this.i=[];this.nv=0;this.k=bake;this.col=new THREE.Color();this.f=[0,0,0,1,0]}
 at(x=0,y=0,z=0,ry=0){this.f=[x,y,z,Math.cos(ry),Math.sin(ry)];return this}
 v(x,y,z,nx,ny,nz,k){const f=this.f;this.p.push(f[0]+x*f[3]+z*f[4],f[1]+y,f[2]-x*f[4]+z*f[3]);const a=nx*f[3]+nz*f[4],b=-nx*f[4]+nz*f[3];this.n.push(a,ny,b);const s=this.k?k*(ny>.5?1:ny<-.5?.56:.80+.09*a+.05*b):1,c=this.col;this.c.push(Math.min(255,c.r*s*255),Math.min(255,c.g*s*255),Math.min(255,c.b*s*255));return this.nv++}
 // 네모 상자: 가운데, 크기, 색, ry(세로축 돌림), rz(길이 방향 기울기: 난간)
 b(x,y,z,w,h,d,col,ry=0,rz=0,sk=''){this.col.set(col);const X=w/2,Y=h/2,Z=d/2,c=Math.cos(ry),s=Math.sin(ry),e=Math.cos(rz),t=Math.sin(rz);
  const F=(q,nx,ny,nz)=>{const a0=nx*e-ny*t,b0=nx*t+ny*e,N=[a0*c+nz*s,b0,-a0*s+nz*c];const I=q.map(v=>{const a=v[0]*e-v[1]*t,b=v[0]*t+v[1]*e;return this.v(x+a*c+v[2]*s,y+b,z-a*s+v[2]*c,N[0],N[1],N[2],v[1]<0&&!ny?.86:1)});this.i.push(I[0],I[1],I[2],I[0],I[2],I[3])};
  if(!sk.includes('t'))F([[-X,Y,Z],[X,Y,Z],[X,Y,-Z],[-X,Y,-Z]],0,1,0);if(!sk.includes('b'))F([[-X,-Y,-Z],[X,-Y,-Z],[X,-Y,Z],[-X,-Y,Z]],0,-1,0);
  F([[X,-Y,Z],[X,-Y,-Z],[X,Y,-Z],[X,Y,Z]],1,0,0);F([[-X,-Y,-Z],[-X,-Y,Z],[-X,Y,Z],[-X,Y,-Z]],-1,0,0);F([[-X,-Y,Z],[X,-Y,Z],[X,Y,Z],[-X,Y,Z]],0,0,1);F([[X,-Y,-Z],[-X,-Y,-Z],[-X,Y,-Z],[X,Y,-Z]],0,0,-1);return this}
 // 원기둥·뿔대: 아래 반지름 r0, 위 반지름 r1
 cy(x,y,z,r0,r1,h,col,seg=8){this.col.set(col);const A=[],B=[];for(let j=0;j<=seg;j++){const a=j/seg*6.2832,c=Math.cos(a),s=Math.sin(a);A.push(this.v(x+c*r0,y,z+s*r0,c,0,s,.86));B.push(this.v(x+c*r1,y+h,z+s*r1,c,0,s,1))}for(let j=0;j<seg;j++)this.i.push(A[j],B[j],B[j+1],A[j],B[j+1],A[j+1]);
  const T=[];for(let j=0;j<seg;j++){const a=j/seg*6.2832;T.push(this.v(x+Math.cos(a)*r1,y+h,z+Math.sin(a)*r1,0,1,0,1))}for(let j=1;j<seg-1;j++)this.i.push(T[0],T[j+1],T[j]);return this}
 // 면 하나(보이는 쪽에서 반시계 방향)
 quad(a,b,c,d,col,nx,ny,nz){this.col.set(col);const I=[a,b,c,d].map(v=>this.v(v[0],v[1],v[2],nx,ny,nz,1));this.i.push(I[0],I[1],I[2],I[0],I[2],I[3]);return this}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(this.c),3,true));g.setIndex(this.nv>65535?new THREE.Uint32BufferAttribute(this.i,1):new THREE.Uint16BufferAttribute(this.i,1));return g}
 mesh(par,mat){if(!this.nv)return null;const m=new THREE.Mesh(this.geo(),mat);m.matrixAutoUpdate=false;par.add(m);return m}}
L.Geo=Geo;
const P=(r,a,b)=>[r.x+r.ux*a-r.uz*b,r.z+r.uz*a+r.ux*b];L.P=P;
// 계단 한 줄. o: tread·riser·nose·rail 색, side 'lr'(난간을 세울 쪽), solid(난간을 벽으로), open(디딤판만 있는 나무 계단)
L.stairMesh=(G,r,o={})=>{const H=r.y1-r.y0,n=Math.max(2,Math.round(H/.175)),sw=r.run/n,sh=H/n,ry=-Math.atan2(r.uz,r.ux),t=o.tread||'#b8b3a8',u=o.riser||'#a39d91',ns=o.nose||'#6f6a60';
 for(let i=0;i<n;i++){const top=r.y0+(i+.62)*sh,p=P(r,(i+.5)*sw,0);if(o.open)G.b(p[0],top-.025,p[1],sw*1.12,.05,r.w,i%2?t:u,ry);else{const h=Math.min(sh+.2,top-r.y0+.06);G.b(p[0],top-h/2,p[1],sw,h,r.w,t,ry)}const q=P(r,i*sw+.03,0);G.b(q[0],top+.004,q[1],.06,.012,r.w-.04,ns,ry)}
 const rz=Math.atan2(H,r.run),len=Math.hypot(H,r.run),mid=(r.y0+r.y1)/2;
 if(o.open)for(const s of[-1,1]){const p=P(r,r.run/2,s*r.w/2);G.b(p[0],mid-.1,p[1],len,.2,.05,ns,ry,rz)}
 for(const c of o.side==null?'lr':o.side){const s=c==='l'?-1:1,b=s*(r.w/2+.03),p=P(r,r.run/2,b);if(o.solid)G.b(p[0],mid+.38,p[1],len,.8,.08,o.rail||'#c9c4b8',ry,rz);else for(let a=.12;a<r.run;a+=.42){const q=P(r,a,b);G.b(q[0],r.y0+a*r.k+.45,q[1],.03,.9,.03,o.post||'#6d7276',ry)}
  G.b(p[0],mid+.92,p[1],len+.1,.05,.07,o.hand||'#7a5638',ry,rz)}return G};
// 에스컬레이터: 움직이지 않는 몸은 G에, 유리는 GL에 넣고, 움직이는 디딤판은 돌려주는 메시. 매 프레임 .run(dt)
const STEP=(()=>{let g=null;return()=>{if(g)return g;const G=new Geo();G.b(0,-.16,0,.39,.32,1,'#55595e');G.b(0,.003,0,.35,.006,.94,'#7b8086');for(const z of[-.47,.47])G.b(0,.006,z,.39,.008,.05,'#f2c230');G.b(-.18,.006,0,.03,.008,.98,'#f2c230');return g=G.geo()}})();
L.escMesh=(G,GL,r,mat,o={})=>{const H=r.y1-r.y0,ry=-Math.atan2(r.uz,r.ux),rz=Math.atan2(H,r.run),len=Math.hypot(H,r.run),mid=(r.y0+r.y1)/2,F=.75;
 for(const s of[-1,1]){const b=s*(r.w/2+.11),p=P(r,r.run/2,b);G.b(p[0],mid-.02,p[1],len,.36,.2,'#c4c9cd',ry,rz);GL.b(p[0],mid+.52,p[1],len,.74,.03,'#ffffff',ry,rz);G.b(p[0],mid+.92,p[1],len+.06,.08,.1,o.hand||'#1c1d20',ry,rz);
  for(const[a,y]of[[-F/2,r.y0],[r.run+F/2,r.y1]]){const q=P(r,a,b);G.b(q[0],y+.08,q[1],F,.2,.2,'#c4c9cd',ry);GL.b(q[0],y+.52,q[1],F,.7,.03,'#ffffff',ry);G.b(q[0],y+.92,q[1],F+.1,.08,.1,o.hand||'#1c1d20',ry);const e=P(r,a<0?-F-.03:r.run+F+.03,b);G.b(e[0],y+.52,e[1],.08,.86,.1,o.hand||'#1c1d20',ry)}}
 for(const[a,y]of[[-F-.22,r.y0],[r.run+F+.22,r.y1]]){const q=P(r,a,0);G.b(q[0],y+.012,q[1],.62,.02,r.w+.05,'#8f959a',ry);const e=P(r,a<0?-F+.06:r.run+F-.06,0);G.b(e[0],y+.02,e[1],.05,.03,r.w,'#f2c230',ry)}
 {const a0=Math.min(r.run*.4,1.25),p=P(r,(a0+r.run)/2,0);G.b(p[0],mid-.55+a0/2*r.k,p[1],len*(1-a0/r.run),.3,r.w+.4,'#9aa0a5',ry,rz)}
 const n=Math.ceil((r.run+F*2)/.4),m=new THREE.InstancedMesh(STEP(),mat,n),d=new THREE.Object3D();m.frustumCulled=false;let ph=0;
 m.step=dt=>{ph=((ph+dt*(r.v||0)/.4)%1+1)%1;for(let i=0;i<n;i++){const a=-F+(i+ph)*.4,q=P(r,a,0);d.position.set(q[0],r.y0+Math.max(0,Math.min(1,a/r.run))*H+.01,q[1]);d.rotation.set(0,ry,0);d.scale.set(1,1,r.w-.02);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true};m.step(0);return m};
// 엘리베이터: 칸(움직임) 하나와 층마다 있는 문. mat=꼭짓점 색 재질. 돌려주는 것 {cab, door(y,par), tick()}
L.liftMesh=(c,mat,par,o={})=>{const ry=-Math.atan2(c.uz,c.ux),A=c.d/2,B=c.w/2,hh=2.35,wall=o.wall||'#b9bfc3',R={doors:[]};const g=new THREE.Group();g.position.set(c.x,0,c.z);g.rotation.y=ry;par.add(g);
 const G=new Geo();G.b(0,-.05,0,c.d,.1,c.w,'#6a5a4c');G.b(0,hh+.04,0,c.d,.08,c.w,'#eef1f2');G.b(0,hh-.01,0,c.d*.7,.02,c.w*.6,'#ffffff');G.b(-A,hh/2,0,.05,hh,c.w,wall);G.b(-A+.04,1.45,0,.02,1.3,c.w*.7,'#dfe8ec');for(const s of[-1,1]){G.b(0,hh/2,s*B,c.d,hh,.05,wall);G.b(-.1,.95,s*(B-.07),c.d*.7,.05,.04,'#8b9196');G.b(A,hh/2,s*(c.dw/2+(B-c.dw/2)/2),.05,hh,B-c.dw/2,'#a7adb1')}
 G.b(A-.05,1.25,-(c.dw/2+.12),.03,.62,.16,'#33383d');for(let i=0;i<6;i++)G.b(A-.07,1.0+i*.09,-(c.dw/2+.12),.02,.05,.07,i===5?'#e2463b':'#f4e6b0');
 const cab=new THREE.Mesh(G.geo(),mat);g.add(cab);const leaf=new Geo();leaf.b(0,0,0,.035,2.12,1,'#aab1b6');leaf.b(.02,0,.46,.01,2.1,.03,'#8a9196');const LG=leaf.geo();
 const mk=(x,p)=>[-1,1].map(s=>{const m=new THREE.Mesh(LG,mat);m.scale.z=c.dw/2*(s>0?1:-1);m.position.x=x;p.add(m);m.s=s;return m});const set=(L2,k)=>{for(const m of L2)m.position.z=m.s*(c.dw/4+k*c.dw/2*.94)};const cd=mk(A-.02,g);cd.forEach(m=>m.position.y=0);R.cab=cab;R.g=g;
 R.door=(y,p2,k)=>{const q=new THREE.Group();q.position.set(c.x,y,c.z);q.rotation.y=ry;(p2||par).add(q);const D={k,L:mk(A+.12,q)};D.L.forEach(m=>m.position.y=1.06);set(D.L,0);R.doors.push(D);D.g=q;return D};R.drop=k=>{R.doors=R.doors.filter(D=>D.k!==k)};
 R.tick=()=>{cab.position.y=c.y;cd.forEach(m=>m.position.y=c.y+1.06);set(cd,c.door);for(const D of R.doors)set(D.L,D.k===c.k&&c.st!=='move'?c.door:0)};R.tick();return R};
// 층마다 있는 문틀(움직이지 않음)
L.liftFrame=(G,c,y,H,o={})=>{const ry=-Math.atan2(c.uz,c.ux),A=c.d/2,B=c.w/2,p=(a,b)=>P(c,a,b),w=o.wall||'#cfcabf';for(const s of[-1,1]){const q=p(A+.12,s*(c.dw/2+(B+.14-c.dw/2)/2));G.b(q[0],y+H/2,q[1],.1,H,B+.14-c.dw/2,w,ry);const e=p(A+.175,s*(c.dw/2+.05));G.b(e[0],y+1.08,e[1],.03,2.2,.1,'#8b9196',ry);const f=p(0,s*(B+.1));G.b(f[0],y+H/2,f[1],c.d+.3,H,.08,w,ry)}
 {const q=p(A+.12,0);G.b(q[0],y+2.15+(H-2.15)/2,q[1],.1,H-2.15,c.dw,w,ry);const e=p(A+.18,c.dw/2+.26);G.b(e[0],y+1.15,e[1],.03,.24,.12,'#33383d',ry);G.b(e[0]+c.ux*.02,y+1.2,e[1]+c.uz*.02,.01,.05,.05,'#ffcf5a',ry);const k=p(-A-.1,0);G.b(k[0],y+H/2,k[1],.08,H,c.w+.3,w,ry)}};
// ---- 게임에 잇기: 부딪힘은 지금 구역의 지금 높이로 본다 ----
{const _b=inBlocked;inBlocked=function(x,z){const S=L.cur;return S?!S.walk(x-S.ox,z-S.oz,L.y,L):_b(x,z)}}
})();
// ---------- LV31 end ----------
