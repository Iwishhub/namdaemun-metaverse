import sys
# patch_pave.py <index.html> <out> : 큰길 옆 보도를 길과 나란하게 (배경팀, 2026-12-24, 사용자 제보 "도로옆의 보도 페이빙이 이상함")
#  1) 찻길(아스팔트) 양옆에 일정한 폭의 보도 띠를 깐다. 기존 보도블록 묶음(pave)에 넣어 그리기 호출은 늘지 않고, 시대별 바닥 바꾸기도 그대로 따른다.
#  2) 찻길 바로 옆을 따라가는 이름 없는 보행로(지도 데이터의 인도)는 따로 그리지 않고 보도 띠가 대신한다. 찻길 가까이에서는 골목 구불거림·폭 변화도 끈다.
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
if 'PV22' in s: sys.exit('already patched')
SWF="(t=>/^(primary|secondary)$/.test(t)?3.4:/_link$/.test(t)?2.4:1.6)"
# 찻길마다 보도 폭(sw)을 함께 적어 두고, '보도 띠 안인가'(onSw)를 만든다
rep("map(r=>({p:r.p,w:roadW(r)/2})),onAsp=",
    "map(r=>({p:r.p,w:roadW(r)/2,sw:"+SWF+"(r.t),b:r.p.reduce((b,q)=>[Math.min(b[0],q[0]),Math.max(b[1],q[0]),Math.min(b[2],q[1]),Math.max(b[3],q[1])],[1e9,-1e9,1e9,-1e9])})),PV22=!/[#&]pave=old/.test(location.hash),pvFar=(a,x,z,m)=>x<a.b[0]-m||x>a.b[1]+m||z<a.b[2]-m||z>a.b[3]+m,onAspF=(x,z,m)=>ASPX.some(a=>{if(pvFar(a,x,z,a.w+m))return false;for(let i=0;i<a.p.length-1;i++)if(segDist(x,z,a.p[i],a.p[i+1])[0]<a.w+m)return true;return false}),onSw=(x,z)=>PV22&&ASPX.some(a=>{if(pvFar(a,x,z,a.w+a.sw))return false;for(let i=0;i<a.p.length-1;i++)if(segDist(x,z,a.p[i],a.p[i+1])[0]<a.w+a.sw-.1)return true;return false}),aspNear=(x,z)=>{let bd=1e9,bx=1,bz=0;for(const a of ASPX){if(pvFar(a,x,z,a.w+Math.min(bd,30)))continue;for(let i=0;i<a.p.length-1;i++){const d=segDist(x,z,a.p[i],a.p[i+1])[0]-a.w;if(d<bd){bd=d;bx=a.p[i+1][0]-a.p[i][0];bz=a.p[i+1][1]-a.p[i][1]}}}const l=Math.hypot(bx,bz)||1;return[bd,bx/l,bz/l]},PVGF=gateFoot.map(([x,z])=>[GC[0]+(x-GC[0])*1.9,GC[1]+(z-GC[1])*1.9]),PVF=[market,plaza,PVGF].map(p=>({p,b:p.reduce((b,q)=>[Math.min(b[0],q[0]),Math.max(b[1],q[0]),Math.min(b[2],q[1]),Math.max(b[3],q[1])],[1e9,-1e9,1e9,-1e9])})),inF=(x,z)=>PVF.some(f=>x>=f.b[0]&&x<=f.b[1]&&z>=f.b[2]&&z<=f.b[3]&&pip(x,z,f.p)),onAsp=")
# 2) 찻길 옆(가장자리에서 5m 안)에서는 골목 구불거림·폭 변화 끄기, 보도 띠 안에서는 보행로를 따로 그리지 않음(띠가 대신함)
rep("const market=/footway|service|pedestrian|path/.test(r.t);\n","const market=/footway|service|pedestrian|path/.test(r.t),side=PV22&&r.t==='footway'&&!r.n,along=(x,z,i)=>{if(!side)return false;const a=pts[Math.max(0,Math.min(pts.length-2,i))],b=pts[Math.max(1,Math.min(pts.length-1,i+1))],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,q=aspNear(x,z);return q[0]<9&&Math.abs(q[1]*(b[0]-a[0])+q[2]*(b[1]-a[1]))/l>.8};\n")
rep("if(k<n){const w=(hash(ri*31+i,k)-.5)*1.4;","if(k<n&&!(PV22&&onAspF(x,z,side?12:5))){const w=(hash(ri*31+i,k)-.5)*1.4;")
rep("W=pts.map((_,i)=>market?base*(.72+.56*hash(ri,i)):base);","W=pts.map((p,i)=>market?base*(PV22&&onAspF(p[0],p[1],5)?1:.72+.56*hash(ri,i)):base);")
rep("if(onAsp(cx,cz,-.2))continue;","if(onAsp(cx,cz,-.2)||onSw(cx,cz)||along(cx,cz,i))continue;")
rep("pts.forEach((p,i)=>{if(market&&onAsp(p[0],p[1],W[i]/2-.2))return;","pts.forEach((p,i)=>{if(market&&(onAsp(p[0],p[1],W[i]/2-.2)||onSw(p[0],p[1])||along(p[0],p[1],i-1)||along(p[0],p[1],i)))return;")
# 1) 보도 띠: 찻길 가장자리 바로 안쪽(.3m)부터 바깥 sw까지, 양옆에 따로. 다른 찻길 위에 걸치는 조각은 빼서 아스팔트 밑에 겹쳐 깔리지 않게 한다.
rep("  const uv=p=>[p[0]/4,p[2]/4];\n",
"""  const uv=p=>[p[0]/4,p[2]/4];
  // PV22 (v10.242, 사용자 제보 2026-12-24 "도로옆의 보도 페이빙이 이상함"): 찻길 양옆에 폭이 일정한 보도 띠(큰길 3.4m, 연결로 2.4m, 이면도로 1.6m).
  //  높이 .056은 뒤에서 이 묶음을 3.4cm 내리는 것(반실사 재질 교체)을 셈한 값: 바닥 채움(.01~.014)보다 위, 아스팔트(.03)보다 아래. 띠는 찻길 가장자리에서 시작해 아스팔트 밑에 겹쳐 깔리지 않는다.
  //  기존 보도블록 묶음(pave)에 넣어 그리기 호출이 늘지 않고, 시대별 바닥 바꾸기도 그대로 따른다. 끄기 #pave=old
  if(!market&&PV22){const sw="""+SWF+"""(r.t),y2=.056,at=(i,d,sd)=>{const cx=pts[i][0],cz=pts[i][1],S=sd>0?L[i]:Rr[i],k=(W[i]/2+d)/(W[i]/2);return[cx+(S[0]-cx)*k,y2,cz+(S[2]-cz)*k]},lp=(A,B2,t)=>[A[0]+(B2[0]-A[0])*t,y2,A[2]+(B2[2]-A[2])*t],nA=sw>3?2:1;
   for(let i=0;i<pts.length-1;i++){const nS=Math.max(1,Math.ceil(Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1])/2.5));
    for(const sd of[1,-1])for(let a=0;a<nA;a++){const d0=sw*a/nA,d1=sw*(a+1)/nA,A0=at(i,d0,sd),A1=at(i+1,d0,sd),B0=at(i,d1,sd),B1=at(i+1,d1,sd);
     for(let k=0;k<nS;k++){const t0=k/nS,t1=(k+1)/nS,a0=lp(A0,A1,t0),b0=lp(B0,B1,t0),b1=lp(B0,B1,t1),a1=lp(A0,A1,t1),cx=(a0[0]+b0[0]+a1[0]+b1[0])/4,cz=(a0[2]+b0[2]+a1[2]+b1[2])/4;if(onAspF(cx,cz,-.25))continue;
      if(sd>0)pave.quad(b0,a0,a1,b1,uv(b0),uv(a0),uv(a1),uv(b1),true);else pave.quad(a0,b0,b1,a1,uv(a0),uv(b0),uv(b1),uv(a1),true)}}
    // 보도 띠 바깥과 바닥 채움(시장 바닥·광장 잔디·숭례문 둘레 돌바닥) 사이에 맨바닥이 16m 안으로 남으면 거기까지 보도블록으로 메운다(다른 찻길을 건너지는 않음)
    for(const sd of[1,-1]){const A0=at(i,sw-.05,sd),A1=at(i+1,sw-.05,sd),B0=at(i,sw+1,sd),B1=at(i+1,sw+1,sd),G=[];
     for(let k=0;k<=nS;k++){const t=k/nS,o=lp(A0,A1,t),e=lp(B0,B1,t);let ux=e[0]-o[0],uz=e[2]-o[2];const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;let g=0;
      if(!inF(o[0],o[2]))for(let d=1;d<=16;d++){if(!inF(o[0]+ux*d,o[2]+uz*d))continue;let ok=true;for(let e=1;e<d&&ok;e++)if(onAspF(o[0]+ux*e,o[2]+uz*e,0))ok=false;if(ok){let lo=d-1,hi=d;for(let q=0;q<4;q++){const m=(lo+hi)/2;if(inF(o[0]+ux*m,o[2]+uz*m))hi=m;else lo=m}g=hi+.6}break}
      G.push([o,[o[0]+ux*g,y2,o[2]+uz*g],g])}
     for(let k=0;k<nS;k++){const P=G[k],Q=G[k+1];if(!P[2]&&!Q[2])continue;if(sd>0)pave.quad(P[1],P[0],Q[0],Q[1],uv(P[1]),uv(P[0]),uv(Q[0]),uv(Q[1]),true);else pave.quad(P[0],P[1],Q[1],Q[0],uv(P[0]),uv(P[1]),uv(Q[1]),uv(Q[0]),true)}}}}
""")
open(out,'w',encoding='utf8').write(s)
print('ok',len(s))
