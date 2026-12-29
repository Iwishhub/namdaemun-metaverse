// ========== PT30 대중교통·교통시설 (2026-12-30, '대중교통·교통시설 종합 고도화하기' 스레드) ==========
// 버스정류장 17곳·도착 안내판·새 버스(승객으로 타기), 실제 횡단보도 10곳과 횡단보도별 신호·남은 시간, 회현역 출구 7곳과 역 안(대합실·승강장·열차), 숭례문 지하보도(현재·1970).
// 자료: 서울시 버스정류소 위치정보 OA-15067(2026-11), 버스 노선 정보 OA-1095, 교차로·횡단보도 OA-23081(2026-08), 지하철 출입구 OA-21211·21212. 검토·추정 구분은 namdaemun/transit-pt30/자료-검토-기록.md.
// 끄기: 주소 #pt=old 또는 localStorage ndm-pt30=off. 돈·아이템·미션 기록은 건드리지 않는다(요금 없음).
const PT30=window.PT30={on:PTON,n:{},err:null};
if(PTON)try{(()=>{
const HF=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const NOW=()=>performance.now()/1000,FONT='"Noto Sans KR","Malgun Gothic",sans-serif';
const RT=r=>/^N/.test(r)?['#1f2a44','심야']:/^9\d{3}/.test(r)?['#d23a30','광역']:/^6\d{3}/.test(r)?['#6b5b95','공항']:/^01/.test(r)?['#e0a21b','순환']:/^종로/.test(r)?['#3c9a3c','마을']:/^\d{4}/.test(r)?['#3c9a3c','지선']:['#2b6cc4','간선'];
// ---- 한 덩어리로 합치는 상자 묶음(꼭짓점 색). shade=true면 불빛 없이도 면마다 밝기가 다르게(실내용) ----
class Box3{constructor(shade){this.P=[];this.N=[];this.C=[];this.sh=shade;this.c=new THREE.Color()}
 q(a,b,c,d,n,k){for(const v of[a,b,c,a,c,d]){this.P.push(v[0],v[1],v[2]);this.N.push(n[0],n[1],n[2]);this.C.push(this.c.r*k,this.c.g*k,this.c.b*k)}}
 // 가운데 (x,y,z), 크기 w(ry 방향 앞뒤)×h×d(옆)
 b(x,y,z,w,h,d,col,ry=0,skip=''){this.c.set(col);const c=Math.cos(ry),s=Math.sin(ry),X=w/2,Y=h/2,Z=d/2,T=(a,b,e)=>[x+a*c+e*s,y+b,z-a*s+e*c],R=(a,b,e)=>[a*c+e*s,b,-a*s+e*c],K=this.sh?[1,.55,.9,.82,.96,.76]:[1,1,1,1,1,1];
  if(!skip.includes('t'))this.q(T(-X,Y,Z),T(X,Y,Z),T(X,Y,-Z),T(-X,Y,-Z),[0,1,0],K[0]);if(!skip.includes('b'))this.q(T(-X,-Y,-Z),T(X,-Y,-Z),T(X,-Y,Z),T(-X,-Y,Z),[0,-1,0],K[1]);
  this.q(T(X,-Y,Z),T(X,-Y,-Z),T(X,Y,-Z),T(X,Y,Z),R(1,0,0),K[2]);this.q(T(-X,-Y,-Z),T(-X,-Y,Z),T(-X,Y,Z),T(-X,Y,-Z),R(-1,0,0),K[3]);
  this.q(T(-X,-Y,Z),T(X,-Y,Z),T(X,Y,Z),T(-X,Y,Z),R(0,0,1),K[4]);this.q(T(X,-Y,-Z),T(-X,-Y,-Z),T(-X,Y,-Z),T(X,Y,-Z),R(0,0,-1),K[5]);return this}
 // 바퀴·기둥: 눕힌 원기둥(ax='z') 또는 선 원기둥
 cy(x,y,z,r,h,col,ax='y',seg=10){this.c.set(col);const p=(a,t)=>ax==='y'?[x+Math.cos(a)*r,y+t,z+Math.sin(a)*r]:[x+Math.cos(a)*r,y+Math.sin(a)*r,z+t],n=a=>ax==='y'?[Math.cos(a),0,Math.sin(a)]:[Math.cos(a),Math.sin(a),0],H=h/2;
  for(let i=0;i<seg;i++){const a=i/seg*6.2832,b=(i+1)/seg*6.2832,m=n((a+b)/2),k=this.sh?.8+.2*m[ax==='y'?2:1]:1;if(ax==='y')this.q(p(b,-H),p(a,-H),p(a,H),p(b,H),m,k);else this.q(p(a,-H),p(b,-H),p(b,H),p(a,H),m,k);
   for(const s of[1,-1]){const o=ax==='y'?[x,y+s*H,z]:[x,y,z+s*H],A=p(a,s*H),B=p(b,s*H),nn=ax==='y'?[0,s,0]:[0,0,s];const f=(ax==='y')===(s>0);for(const v of f?[o,B,A]:[o,A,B]){this.P.push(...v);this.N.push(...nn);this.C.push(this.c.r*k,this.c.g*k,this.c.b*k)}}}return this}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.C,3));return g}
 mesh(par,mat,cast=false){if(!this.P.length)return null;const m=new THREE.Mesh(this.geo(),mat);m.castShadow=cast;m.receiveShadow=!!mat.isMeshLambertMaterial;par.add(m);return m}}
// ---- 글자판 모음: 한 장의 그림에 여러 표지를 그려 한 번에 그린다. 언어가 바뀌면 다시 그린다 ----
class Atlas{constructor(W,H){this.W=W;this.H=H;this.x=this.y=this.h=0;this.L=[];this.P=[];this.U=[];const c=this.cv=document.createElement('canvas');c.width=W;c.height=H;this.g=c.getContext('2d');this.t=new THREE.CanvasTexture(c);this.t.anisotropy=4}
 cell(w,h,fn){if(this.x+w>this.W){this.x=0;this.y+=this.h+2;this.h=0}if(this.y+h>this.H)console.warn('PT30 atlas full');const r={x:this.x,y:this.y,w,h,fn};this.x+=w+2;this.h=Math.max(this.h,h);this.L.push(r);return r}
 // 판 하나: 가운데 (x,y,z), 앞면이 보는 쪽 (nx,nz)
 quad(r,x,y,z,w,h,nx,nz){const l=Math.hypot(nx,nz)||1,rx=nz/l*w/2,rz=-nx/l*w/2,a=[x-rx,y-h/2,z-rz],b=[x+rx,y-h/2,z+rz],c=[x+rx,y+h/2,z+rz],d=[x-rx,y+h/2,z-rz],u0=(r.x+.5)/this.W,u1=(r.x+r.w-.5)/this.W,v0=1-(r.y+r.h-.5)/this.H,v1=1-(r.y+.5)/this.H;
  this.P.push(...a,...b,...c,...a,...c,...d);this.U.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)}
 // 바닥에 눕힌 판. 글자 윗쪽이 (ux,uz)를 향함
 flat(r,x,y,z,w,h,ux,uz){const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;const rx=-uz*w/2,rz=ux*w/2,fx=ux*h/2,fz=uz*h/2,a=[x-rx-fx,y,z-rz-fz],b=[x+rx-fx,y,z+rz-fz],c=[x+rx+fx,y,z+rz+fz],d=[x-rx+fx,y,z-rz+fz],u0=(r.x+.5)/this.W,u1=(r.x+r.w-.5)/this.W,v0=1-(r.y+r.h-.5)/this.H,v1=1-(r.y+.5)/this.H;this.P.push(...a,...b,...c,...a,...c,...d);this.U.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)}
 draw(){for(const r of this.L){const g=this.g;g.save();g.beginPath();g.rect(r.x,r.y,r.w,r.h);g.clip();g.translate(r.x,r.y);g.clearRect(0,0,r.w,r.h);try{r.fn(g,r.w,r.h)}catch(e){console.warn('PT30 sign',e)}g.restore()}this.t.needsUpdate=true;this.lg=LANG+era}
 mesh(par,o={}){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.U,2));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial(Object.assign({map:this.t},o)));g.computeBoundingSphere();par.add(m);this.draw();ATL.push(this);return m}}
const ATL=[];let fontRe=0;try{document.fonts&&document.fonts.ready.then(()=>{fontRe=1})}catch(e){}
const TX=(g,s,x,y,px,col,o={})=>{g.fillStyle=col;g.textAlign=o.al||'left';g.textBaseline='middle';fitText(g,s,o.mw||1e4,px,o.wt||800,FONT);g.fillText(s,x,y)};
const RR=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
// 바깥 것 한 묶음(현재), 지하보도 입구(현재·1970)
const OUT=new THREE.Group(),OUT2=new THREE.Group();scene.add(OUT,OUT2);PT30.OUT=OUT;PT30.OUT2=OUT2;
const LAMB=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),GLASS=new THREE.MeshLambertMaterial({color:'#bfe0ec',transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false});
// ---- 부딪힘: 벽·의자·기둥 네모를 4m 칸에 나눠 담는다 ----
const HIT=new Map();PT30.HIT=HIT;let nHit=0;
const hit=(x,z,ux,uz,hl,hw,E=['now'])=>{const q={x,z,ux,uz,hl,hw,E},r=Math.hypot(hl,hw);nHit++;for(let a=Math.floor((x-r)/4);a<=Math.floor((x+r)/4);a++)for(let b=Math.floor((z-r)/4);b<=Math.floor((z+r)/4);b++){const k=a*4096+b;if(!HIT.has(k))HIT.set(k,[]);HIT.get(k).push(q)}};
{const _b=blocked;blocked=function(x,z){if(_b(x,z))return true;if(window.__in)return false;const L=HIT.get(Math.floor(x/4)*4096+Math.floor(z/4));if(L)for(const q of L){if(!q.E.includes(era))continue;const dx=x-q.x,dz=z-q.z;if(Math.abs(dx*q.ux+dz*q.uz)<q.hl&&Math.abs(-dx*q.uz+dz*q.ux)<q.hw)return true}return false}}
const chime=(seq,g=.35,ty='sine')=>{if(!AC||AC.state!=='running'||!(SND.vol>0)||SND.amb===false)return;let t=AC.currentTime+.02;for(const[m,d]of seq){if(m){const o=AC.createOscillator(),e=AC.createGain();o.type=ty;o.frequency.value=440*Math.pow(2,(m-69)/12);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.12*g*SND.vol,t+.01);e.gain.exponentialRampToValueAtTime(.0005,t+d*1.5);o.connect(e);e.connect(AC.destination);o.start(t);o.stop(t+d*1.6)}t+=d}};
PT30.TICK=[];
