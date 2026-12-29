// ---------- PT30-1 횡단보도: 실제 자리 10곳 더하기, 횡단보도별 신호, 남은 시간, 바닥 신호등, 점자블록 ----------
{const Z=new Box3(),zb=new Batch(),G=OUT,N=CW.length,LP=[],FL=[],DG=[];
 // 앞 교차로 신호와 같은 정지선이면 그 신호에 맞추고, 아니면 60초에 한 번
 for(let i=5;i<N;i++){const[a,b]=CW[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let f=null;for(const p of NET){for(const st of p.stops||[]){const c=cAt(p,st);if(segDist(c[0],c[1],a,b)[0]>1.5)continue;for(const s of p.sg||[]){const d=Math.abs(s.s-st);if(d<45&&(!f||d<f.d))f={d,J:s.J,g:s.g}}}}
  PTCW.P[i]=f?{T:36,off:f.J.off-(f.g?35:17),dur:L>24?18.5:17}:{T:60,off:i*17,dur:L>24?21:17}}
 PT30.n.cw=N-5;PT30.n.cwJ=PTCW.P.filter(p=>p&&p.T===36).length;
 CW.forEach(([a,b],i)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]],pt=(t,o,y)=>[a[0]+d[0]*t+n[0]*o,y,a[1]+d[1]*t+n[1]*o],ry=-Math.atan2(d[1],d[0]);
  if(i>4){// 첫 횡단보도(회현역 앞)는 서울로 7017 교통섬 끝을 지난다: 섬 위로 이어지는 낮은 판
   let m0=0,m1=0;if(i===5){for(let t=8;t<L-8;t+=.25){const q=pt(t,0,0);if(!onAsph(q[0],q[2])){m0=m0||t;m1=t}}if(m1){const q=pt((m0+m1)/2,0,0);Z.b(q[0],.09,q[2],m1-m0+1.1,.18,5.2,'#4a4d52',ry,'b');for(const t of[m0-.1,m1+.1]){const q=pt(t,0,0);Z.b(q[0],.185,q[2],.4,.02,4.4,'#e6b322',ry,'b')}}}
   for(let t=.5;t<L-.3;t+=1.1){const y=m1&&t>m0-.8&&t<m1+.8?.196:.07;zb.quad(pt(t-.3,-2.2,y),pt(t+.3,-2.2,y),pt(t+.3,2.2,y),pt(t-.3,2.2,y),[0,0],[1,0],[1,1],[0,1],true)}
   // 건너는 방향 화살표(오른쪽 걷기)
   for(const s of[1,-1]){const t0=s>0?L*.28:L*.72,o=s*1.1*1,q=(u,v)=>pt(t0+s*u,o+s*v,.074);PT30.arr=PT30.arr||new Batch();PT30.arr.tri(q(.75,0),q(-.2,.5),q(-.2,-.5),[0,0],[0,0],[0,0],true);PT30.arr.quad(q(-.2,.17),q(-.2,-.17),q(-1,-.17),q(-1,.17),[0,0],[0,0],[0,0],[0,0],true)}}
  [a,b].forEach((e,k)=>{const s=k?1:-1,sx=e[0]+n[0]*2.8*(k?1:-1),sz=e[1]+n[1]*2.8*(k?1:-1),yaw=Math.atan2(-d[0]*s,-d[1]*s);// 건너편을 보는 쪽(찻길 쪽)
   if(i>4){Z.cy(sx,1.6,sz,.07,3.2,'#55595e');Z.b(sx,3.1,sz,.3,.78,.42,'#2b2b2d',ry)}
   // 남은 시간 숫자 상자
   Z.b(sx,2.45,sz,.26,.42,.5,'#2b2b2d',ry);DG.push({i,x:sx-d[0]*s*.14,z:sz-d[1]*s*.14,dx:-d[0]*s,dz:-d[1]*s});
   if(i>4)LP.push({i,x:sx-d[0]*s*.16,z:sz-d[1]*s*.16,yaw});
   FL.push({i,x:e[0]+d[0]*s*.55,z:e[1]+d[1]*s*.55,ry});
   // 점자블록: 턱 앞 노란 줄과 이어지는 길
   Z.b(e[0]+d[0]*s*.95,.045,e[1]+d[1]*s*.95,.5,.03,4.2,'#e6b322',ry,'b');if(!blocked(e[0]+d[0]*s*2.6,e[1]+d[1]*s*2.6))Z.b(e[0]+d[0]*s*1.9,.045,e[1]+d[1]*s*1.9,1.4,.03,.45,'#e6b322',ry,'b')})});
 const zm=new THREE.MeshBasicMaterial({color:'#fbfbf8',polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),z1=zb.mesh(zm);scene.remove(z1);G.add(z1);
 if(PT30.arr){const m=PT30.arr.mesh(new THREE.MeshBasicMaterial({color:'#d9d9d4',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));scene.remove(m);G.add(m);delete PT30.arr}
 Z.mesh(G,LAMB);
 const RED=new THREE.Color('#e2453a'),GRN=new THREE.Color('#35c46a'),o=new THREE.Object3D(),W=new THREE.MeshBasicMaterial({color:'#ffffff'});
 const lamp=new THREE.InstancedMesh(new THREE.PlaneGeometry(.26,.3),W,Math.max(1,LP.length)),strip=new THREE.InstancedMesh(new THREE.BoxGeometry(.22,.03,4.3),W,FL.length);
 LP.forEach((q,j)=>{o.position.set(q.x,3.12,q.z);o.rotation.set(0,q.yaw,0);o.updateMatrix();lamp.setMatrixAt(j,o.matrix);lamp.setColorAt(j,RED)});FL.forEach((q,j)=>{o.position.set(q.x,.055,q.z);o.rotation.set(0,q.ry,0);o.updateMatrix();strip.setMatrixAt(j,o.matrix);strip.setColorAt(j,RED)});
 lamp.frustumCulled=strip.frustumCulled=false;G.add(lamp,strip);
 // 숫자: 0~9 그림 한 장, 판 두 개씩
 const dt=canvasTex(704,96,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);for(let k=0;k<10;k++)TX(g,String(k),k*64+32,52,84,'#ffffff',{al:'center',wt:900})}),dp=[],du=new Float32Array(DG.length*2*12),dc=new Float32Array(DG.length*2*18);
 DG.forEach(q=>{const rx=q.dz,rz=-q.dx;for(const s of[-.115,.115]){const x=q.x+rx*s,z=q.z+rz*s,w=.11,h=.17,y=2.45,A=[x-rx*w,y-h,z-rz*w],B=[x+rx*w,y-h,z+rz*w],C=[x+rx*w,y+h,z+rz*w],D=[x-rx*w,y+h,z-rz*w];dp.push(...A,...B,...C,...A,...C,...D)}});
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));const ua=new THREE.BufferAttribute(du,2),ca=new THREE.BufferAttribute(dc,3);dg.setAttribute('uv',ua);dg.setAttribute('color',ca);const dm=new THREE.Mesh(dg,new THREE.MeshBasicMaterial({map:dt,vertexColors:true,side:THREE.DoubleSide}));dm.frustumCulled=false;G.add(dm);
 const last=[];const setD=(j,ch,c)=>{const u=ch<0?10:ch,x0=u/11,x1=(u+1)/11,o=j*12;du.set([x0,0,x1,0,x1,1,x0,0,x1,1,x0,1],o);for(let k=0;k<6;k++){dc[j*18+k*3]=c.r;dc[j*18+k*3+1]=c.g;dc[j*18+k*3+2]=c.b}};
 PTCW.left=i=>{if(!cwR[i])return 0;const P=PTCW.P[i];return Math.max(0,Math.ceil(P?P.dur-PTCW.ph(i):17-xsPhase()))};
 const paint=()=>{let ch=0;CW.forEach((_,i)=>{const v=cwR[i]?PTCW.left(i):-1;if(last[i]===v)return;const on=v>=0,was=last[i]>=0;last[i]=v;ch=1;DG.forEach((q,j)=>{if(q.i!==i)return;const n=on&&v>0?v:-1;setD(j*2,n<0?-1:n>9?n/10|0:-1,GRN);setD(j*2+1,n<0?-1:n%10,GRN)});
   if(on!==was||was===undefined){LP.forEach((q,j)=>{if(q.i===i)lamp.setColorAt(j,on?GRN:RED)});FL.forEach((q,j)=>{if(q.i===i)strip.setColorAt(j,on?GRN:RED)});if(lamp.instanceColor)lamp.instanceColor.needsUpdate=true;strip.instanceColor.needsUpdate=true}});if(ch){ua.needsUpdate=true;ca.needsUpdate=true}};
 PT30.TICK.push(()=>{if(era==='now')paint()});
 // 건너는 사람: 새 횡단보도마다 2명
 const s0=seed;for(let i=5;i<N;i++){const[a,b]=CW[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(let k=0;k<2;k++){const p=person(pick2(pc,k*3+i),pick2(bc,k+i),.95+HF(i,k)*.08,HF(i,k+9)<.5);p.g.traverse(o=>o.castShadow=false);const off=k?.8:-.8;
   p.ends=[[a[0]-d[0]*1.6,a[1]-d[1]*1.6],[b[0]+d[0]*1.6,b[1]+d[1]*1.6]].map(e=>[e[0]-d[1]*off,e[1]+d[0]*off]);p.at=k;p.st='wait';p.u=0;p.g.position.set(p.ends[k][0],0,p.ends[k][1]);p.wait=HF(i,k+4)*2;p.ci=i;p.csp=Math.max(1.25,(L+3.2)/((PTCW.P[i].dur)-1.4));crossers.push(p)}}seed=s0;
 setTimeout(()=>{XW25.green=(x,z)=>x==null?!!carRed:cwRedAt(x,z)},0)}
