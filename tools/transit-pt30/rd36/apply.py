# RD36: 찻길 가장자리 정리. 사용: apply.py 입력 출력 [옛판번호 새판번호]
# 도로마다 따로 그리던 연석·가장자리 선을, 찻길 전체를 합친 모양의 테두리 하나로 다시 그린다. 끄기 #road=old
import sys
a=sys.argv;s=open(a[1],encoding='utf8').read()
def r(o,n):
    global s
    assert s.count(o)==1,(s.count(o),o[:90]);s=s.replace(o,n)
r("MKs('rd0');asphalt.mesh(","""// ---------- RD36 begin: 찻길을 모두 합친 테두리 (사용자 제보 2027-01-01 "일부 도로선형 등이 마무리가 덜된 곳이 있음"). 끄기 #road=old ----------
// RD36.C: 테두리 점 줄 [[x,z,nx,nz,w],..] (n은 찻길 바깥쪽, w는 가까운 찻길 너비의 절반). 14제곱미터보다 작은 틈은 아스팔트로 메운다.
const RD36={on:!/[#&]road=old/.test(location.hash),C:[],fill:0};if(RD36.on)try{const H=1.25,A=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 for(const n of roadNet){if(/footway|service|pedestrian|path|steps|track|cycle/.test(n.r.t)||n.pts.length<2)continue;for(let i=0;i<n.pts.length-1;i++){const a=n.pts[i],b=n.pts[i+1],w=Math.max(n.W[i],n.W[i+1])/2;A.push([a,b,w]);x0=Math.min(x0,a[0]-w,b[0]-w);x1=Math.max(x1,a[0]+w,b[0]+w);z0=Math.min(z0,a[1]-w,b[1]-w);z1=Math.max(z1,a[1]+w,b[1]+w)}}
 x0-=4;z0-=4;const nx=Math.ceil((x1-x0+8)/H),nz=Math.ceil((z1-z0+8)/H),F=new Float32Array(nx*nz).fill(9),Wd=new Float32Array(nx*nz);
 for(const[a,b,w]of A){const m=w+3,i0=Math.max(0,Math.floor((Math.min(a[0],b[0])-m-x0)/H)),i1=Math.min(nx-1,Math.ceil((Math.max(a[0],b[0])+m-x0)/H)),j0=Math.max(0,Math.floor((Math.min(a[1],b[1])-m-z0)/H)),j1=Math.min(nz-1,Math.ceil((Math.max(a[1],b[1])+m-z0)/H)),ux=b[0]-a[0],uz=b[1]-a[1],L2=ux*ux+uz*uz||1;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const px=x0+i*H-a[0],pz=z0+j*H-a[1],t=Math.max(0,Math.min(1,(px*ux+pz*uz)/L2)),d=Math.hypot(px-ux*t,pz-uz*t)-w,k=j*nx+i;if(d<F[k]){F[k]=d;Wd[k]=w}}}
 // 작은 틈(보도블록 조각이 길 가운데 남던 곳) 메우기
 {const seen=new Uint8Array(nx*nz),uv=(x,z)=>[x/4,z/4];for(let k0=0;k0<F.length;k0++){if(seen[k0]||F[k0]<=0||F[k0]>=9)continue;const Q=[k0];seen[k0]=1;let big=0;for(let q=0;q<Q.length;q++){const k=Q[q],i=k%nx,j=(k-i)/nx;if(F[k]>=3||Q.length>70)big=1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+a,J=j+b;if(I<0||J<0||I>=nx||J>=nz)continue;const K=J*nx+I;if(!seen[K]&&F[K]>0&&F[K]<9){seen[K]=1;Q.push(K)}}}
   if(big||Q.length*H*H>14)continue;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const k of Q){F[k]=-.3;const x=x0+(k%nx)*H,z=z0+Math.floor(k/nx)*H;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z);const h=H*.9;asphalt.quad([x-h,.034,z-h],[x-h,.034,z+h],[x+h,.034,z+h],[x+h,.034,z-h],uv(x-h,z-h),uv(x-h,z+h),uv(x+h,z+h),uv(x+h,z-h),true)}RD36.fill++}}
 // 테두리 잇기(마칭 스퀘어). 찻길은 늘 왼쪽
 const E=new Map(),V=new Map(),pt=(k,l)=>{const q=Math.min(k,l)*2+(Math.abs(k-l)===1?0:1);if(!V.has(q)){const t=F[k]/(F[k]-F[l]),ax=k%nx,az=Math.floor(k/nx),bx=l%nx,bz=Math.floor(l/nx);V.set(q,[x0+(ax+(bx-ax)*t)*H,z0+(az+(bz-az)*t)*H,Wd[F[k]<F[l]?k:l]])}return q};
 for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const k=j*nx+i,c=[k,k+1,k+1+nx,k+nx];let m=0;for(let q=0;q<4;q++)if(F[c[q]]<=0)m|=1<<q;if(!m||m===15)continue;const X=[];for(let q=0;q<4;q++){const a=m>>q&1,b=m>>(q+1&3)&1;if(a!==b)X.push([a,pt(c[q],c[q+1&3])])}
  if(X.length===2){const[o,e]=X[0][0]?[X[0],X[1]]:[X[1],X[0]];E.set(o[1],e[1])}else for(let q=0;q<4;q++)if(X[q][0])E.set(X[q][1],X[q+1&3][1])}
 const done=new Set(),to=new Set(E.values()),st=[...E.keys()].sort((a,b)=>to.has(a)-to.has(b));for(const s0 of st){if(done.has(s0))continue;let P=[],s=s0;while(s!=null&&!done.has(s)){done.add(s);P.push(V.get(s));s=E.get(s)}const loop=s===s0;if(s!=null&&!loop)P.push(V.get(s));if(P.length<5)continue;
  // 1.5m 간격으로 고르고 한 번 부드럽게
  const R=[P[0]];let acc=0;const PP=loop?P.concat([P[0]]):P;for(let i=1;i<PP.length;i++){const a=PP[i-1],b=PP[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let t=1.5-acc;while(t<=l){R.push([a[0]+(b[0]-a[0])*t/l,a[1]+(b[1]-a[1])*t/l,b[2]]);t+=1.5}acc=l-(t-1.5)}if(R.length<4)continue;
  if(loop&&Math.hypot(R[0][0]-R[R.length-1][0],R[0][1]-R[R.length-1][1])<.7)R.pop();const n=R.length,g=i=>loop?R[(i+n)%n]:R[Math.max(0,Math.min(n-1,i))];let S=R.map((p,i)=>{const a=g(i-1),b=g(i+1);return[p[0]*.5+(a[0]+b[0])*.25,p[1]*.5+(a[1]+b[1])*.25,p[2]]});
  const C=S.map((p,i)=>{const a=loop?S[(i-1+n)%n]:S[Math.max(0,i-1)],b=loop?S[(i+1)%n]:S[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[p[0],p[1],(b[1]-a[1])/l,-(b[0]-a[0])/l,p[2]]});
  {// 바깥 방향 확인
   let v=0;for(const p of C){const i=Math.round((p[0]+p[2]*1.5-x0)/H),j=Math.round((p[1]+p[3]*1.5-z0)/H);v+=(F[j*nx+i]>0)?1:-1}if(v<0)for(const p of C){p[2]*=-1;p[3]*=-1}}
  if(loop)C.push(C[0]);RD36.C.push(C)}
 // 보도 띠가 끊기던 모서리와 이음매를 테두리를 따라 보도블록으로 잇는다(원래 띠보다 조금 낮게)
 {const uv=p=>[p[0]/4,p[2]/4],o=(p,d)=>[p[0]+p[2]*d,.05,p[1]+p[3]*d];for(const C of RD36.C)for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],w=a[4]>=5?3.3:a[4]>=3.4?2.3:1.5,A0=o(a,-.05),B0=o(b,-.05),A1=o(a,w),B1=o(b,w);if(onAspF(A1[0],A1[2],.1)||onAspF(B1[0],B1[2],.1)||a[2]*b[2]+a[3]*b[3]<.3)continue;const up=(B0[2]-A0[2])*(A1[0]-A0[0])-(B0[0]-A0[0])*(A1[2]-A0[2]);if(up>0)pave.quad(A0,B0,B1,A1,uv(A0),uv(B0),uv(B1),uv(A1),true);else pave.quad(A1,B1,B0,A0,uv(A1),uv(B1),uv(B0),uv(A0),true)}}
}catch(e){console.warn('RD36',e);RD36.err=String(e);RD36.on=false}
// ---------- RD36 end ----------
MKs('rd0');asphalt.mesh(""")
r("  for(const n of AS){for(let i=0;i<n.pts.length-1;i++){const a=n.pts[i],b=n.pts[i+1],L=Math.hypot","""  // RD36: 합친 테두리를 따라 연석과 가장자리 선을 끊김 없이. 횡단보도와 골목 어귀에서만 끊고, 4.5m보다 짧은 토막은 안 그린다
  if(RD36.on){const cwd=(x,z,c)=>{const[a,b]=c,L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];return segDist(x,z,[a[0]-d[0]*2,a[1]-d[1]*2],[b[0]+d[0]*2,b[1]+d[1]*2])[0]<3};
   const mouth=(x,z,nx,nz)=>{for(const sg of G.get(Math.floor(x/C)+','+Math.floor(z/C))||[]){if(!sg.pv||sg.w<1.2||sg.n.r.t==='footway'&&!sg.n.r.n)continue;const q=segDist(x,z,sg.a,sg.b);if(q[0]>sg.w+.2)continue;const ux=sg.b[0]-sg.a[0],uz=sg.b[1]-sg.a[1];if(Math.abs(ux*nx+uz*nz)/(Math.hypot(ux,uz)||1)>.6)return true}return false};
   for(const K of RD36.C){const T=[];for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,c0=cwd(x,z,CW[0]),c1=CW.slice(1).some(c=>cwd(x,z,c));T.push(c1||mouth(x,z,a[2],a[3])?0:c0?2:1)}
    for(let i=0;i<T.length;){let j=i;while(j<T.length&&T[j]===T[i])j++;if(T[i]===1&&j-i<3)for(let k=i;k<j;k++)T[k]=0;i=j}
    for(let i=0;i<T.length;i++){if(!T[i])continue;const a=K[i],b=K[i+1],KT=T[i]===2?KP70:KP,WT=T[i]===2?Wh70:Wh,P=(p,o,y)=>[p[0]+p[2]*o,y,p[1]+p[3]*o];
     push(KT,P(a,-.04,kh),P(b,-.04,kh),P(b,.24,kh),P(a,-.04,kh),P(b,.24,kh),P(a,.24,kh));push(KT,P(a,-.04,.01),P(b,-.04,.01),P(b,-.04,kh),P(a,-.04,.01),P(b,-.04,kh),P(a,-.04,kh));
     if(Math.min(a[4],b[4])>=3.5)push(WT,P(a,-.38,.046),P(b,-.38,.046),P(b,-.52,.046),P(a,-.38,.046),P(b,-.52,.046),P(a,-.52,.046))}}}
  else for(const n of AS){for(let i=0;i<n.pts.length-1;i++){const a=n.pts[i],b=n.pts[i+1],L=Math.hypot""")
# 외톨이 선 조각 지우기: 노란 중앙선 토막(10m 미만), 혼자 남은 차선 점선
r(" // stop lines in front of each signal\n",""" if(RD36.on){const keep=(A,gap,min)=>{const n=A.length/18,X=[],g=new Map();for(let i=0;i<n;i++){const o=i*18,x=(A[o]+A[o+6])/2,z=(A[o+2]+A[o+8])/2;X.push([x,z]);const k=Math.floor(x/gap)+','+Math.floor(z/gap);if(!g.has(k))g.set(k,[]);g.get(k).push(i)}const sn=new Uint8Array(n),out=[];for(let i=0;i<n;i++){if(sn[i])continue;const Q=[i];sn[i]=1;for(let q=0;q<Q.length;q++){const[x,z]=X[Q[q]],a=Math.floor(x/gap),b=Math.floor(z/gap);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const j of g.get((a+u)+','+(b+v))||[])if(!sn[j]&&Math.hypot(X[j][0]-x,X[j][1]-z)<gap){sn[j]=1;Q.push(j)}}if(Q.length>=min)for(const j of Q)for(let k=0;k<18;k++)out.push(A[j*18+k])}A.length=0;for(const v of out)A.push(v)};keep(Y,2.6,12);keep(Y70,2.6,4);keep(Wh,8.6,3)}
 // stop lines in front of each signal
""")
# 정지선은 연석 가까이까지 늘린다
r("for(const J of JN)for(const t of J.st){const p=t.p,a0=p.ow?-p.nL*p.lw/2:.3,a1=p.ow?p.nL*p.lw/2:.3+p.nL*p.lw,s=t.s+t.dir*.6,sg=t.dir;","for(const J of JN)for(const t of J.st){const p=t.p,s=t.s+t.dir*.6,sg=t.dir;let a0=p.ow?-p.nL*p.lw/2:.3,a1=p.ow?p.nL*p.lw/2:.3+p.nL*p.lw;if(RD36.on){const ok=o=>{const q=on(p,s,o*sg);return onAsph(q[0],q[1])};for(let k=0;k<8&&ok(a1+.75);k++)a1+=.25;if(p.ow)for(let k=0;k<8&&ok(a0-.75);k++)a0-=.25}")
# 횡단보도 앞 정지선이 중앙 보도나 인도 위로 지나가지 않게 찻길 위에서만
r("for(const sd of[1,-1]){const o=sd*4.2;push(WS,","for(const sd of[1,-1]){const o=sd*4.2;if(RD36.on){const ok=t=>{const u=q(t,o,0);return onAsph(u[0],u[2])};for(let t=.1,t0=null;t<L+4;t+=.3){const k=t<L+2.6&&ok(t);if(k&&t0==null)t0=t;if(!k&&t0!=null){const e=t-.6,b=t0+.3;if(e-b>1.2)push(WS,q(b,o-.22,.047),q(e,o-.22,.047),q(e,o+.22,.047),q(b,o-.22,.047),q(e,o+.22,.047),q(b,o+.22,.047));t0=null}}continue}push(WS,")
if len(a)>4:
    assert a[3] in s;s=s.replace(a[3],a[4])
open(a[2],'w',encoding='utf8').write(s)
