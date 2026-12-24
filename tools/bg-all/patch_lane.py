import sys
# patch_lane.py <index.html> <out> : 교차로 차선 정리 (배경팀, 2026-12-24, 사용자 제보 "차선 정리가 필요")
#  1) 정지선을 가로지르는 찻길 밖으로 물린다(전에는 길 끝점들이 모인 한가운데에 놓였다). 차가 서는 자리도 같이 물러난다.
#  2) 정지선들로 둘러싸인 교차로 안에는 차선·중앙선을 그리지 않는다.
#  3) 나란히 겹친 두 찻길(갈라지는 상·하행)은 자기 중심선에 더 가까운 쪽 차선만 그린다(겹쳐 그리던 점선 정리).
#  4) 같은 이름의 두 찻길 사이가 1.8m보다 좁으면 그 틈에는 연석·가장자리 선을 세우지 않는다(선 여러 줄이 한 점으로 모이던 것).
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
if 'LN23' in s: sys.exit('already patched')
rep("function inJcore(x,z){",
"""// LN23 (사용자 제보 2026-12-24 "차선 정리가 필요"): 정지선을 가로지르는 찻길 밖으로 물리고, 정지선으로 둘러싸인 교차로 안(JBOX)은 차선을 비운다. 끄기 #lane=old
const JBOX=[],LN23=!/[#&]lane=old/.test(location.hash);
if(LN23)for(const J of JN){const pts=[];if(J.core)pts.push(...J.core);
 for(const t of J.st){const p=t.p,dir=t.dir,a0=p.ow?-p.nL*p.lw/2:.3,a1=p.ow?p.nL*p.lw/2:.3+p.nL*p.lw;
  const clear=s=>{const c=cAt(p,s);for(let k=0;k<=4;k++){const o=(a0+(a1-a0)*k/4)*dir,x=c[0]-c[3]*o,z=c[1]+c[2]*o;
    for(const q of NET){if(q===p||(q.nm&&q.nm===p.nm))continue;const[d,sq]=nearOn(q,x,z);if(d>=q.w/2+.3)continue;const cq=cAt(q,sq);if(Math.abs(cq[2]*c[2]+cq[3]*c[3])<.82)return false}}return true};
  let s=t.s,n=0;while(n<80&&!clear(s+dir*.9)){s-=dir*.5;n++;if(s<=1||s>=p.L-1){s=null;break}}
  if(s!=null&&n>0&&n<80){const sg=(p.sg||[]).find(q=>q.J===J&&q.dir===dir&&q.s===t.s);t.s=s;if(sg)sg.s=s;const c0=cAt(p,s);t.x=c0[0];t.z=c0[1];t.hx=c0[2]*dir;t.hz=c0[3]*dir}
  const c=cAt(p,t.s+dir*.9),h=p.w/2;pts.push([c[0]-c[3]*h,c[1]+c[2]*h],[c[0]+c[3]*h,c[1]-c[2]*h])}
 if(pts.length>=3)JBOX.push(jHull(pts))}
// 표시 한 조각(가운데 x,z, 자기 중심선에서 o만큼 떨어짐)을 그리지 말아야 하면 true: 교차로 안이거나, 나란한 다른 찻길의 중심선에 더 가까울 때
const lnSkip=(p,x,z,o)=>{if(!LN23)return false;for(const H of JBOX)if(pip(x,z,H))return true;let c=null;
 for(const q of NET){if(q===p)continue;const[d,sq]=nearOn(q,x,z);if(d>=q.w/2-.2||d>=Math.abs(o)-.05)continue;c=c||nearOn(p,x,z);const cp=cAt(p,c[1]),cq=cAt(q,sq);if(Math.abs(cq[2]*cp[2]+cq[3]*cp[3])>.8)return true}return false};
function inJcore(x,z){""")
# quad and quadV: add the test right after the asphalt test
a="{const mm=on(p,(s0+s1)/2,typeof o==='number'?o:(o0+o1)/2);if(!onAsph(mm[0],mm[1]))return}"
assert s.count(a)==2
s=s.replace(a,"{const o8=typeof o==='number'?o:(o0+o1)/2,mm=on(p,(s0+s1)/2,o8);if(!onAsph(mm[0],mm[1])||lnSkip(p,mm[0],mm[1],o8))return}")
# kerbs and edge lines: no kerb in a gap narrower than 1.8 m between two carriageways of the same name
rep("if(segDist(x,z,sg.a,sg.b)[0]<sg.w+(sg.pv?.6:-.05)+m)return true}return false};",
    "const q8=segDist(x,z,sg.a,sg.b);if(q8[0]<sg.w+(sg.pv?.6:-.05)+m)return true;if(LN23&&!sg.pv&&n.r&&sg.n.r&&sg.n.r.n&&sg.n.r.n===n.r.n&&q8[3]>.001&&q8[3]<.999&&q8[0]<sg.w+1.8)return true}return false};")
# 5) 같은 이름의 두 찻길 사이 틈이 1.8m보다 좁으면 그 틈을 아스팔트로 메운다(연석을 세우지 않는 틈과 같은 기준). PV22 구간 안.
rep("sw:(t=>/^(primary|secondary)$/.test(t)?3.4:/_link$/.test(t)?2.4:1.6)(r.t),b:","nm:r.n,sw:(t=>/^(primary|secondary)$/.test(t)?3.4:/_link$/.test(t)?2.4:1.6)(r.t),b:")
rep("    // 보도 띠 바깥과 바닥 채움",
"""    // LN23: 같은 이름의 다른 찻길과의 틈이 1.8m보다 좁은 곳은 틈의 절반까지 아스팔트로 메운다(두 길이 서로 절반씩)
    if(r.n&&!/[#&]lane=old/.test(location.hash))for(const sd of[1,-1]){const E0=at(i,0,sd),E1=at(i+1,0,sd),F0=at(i,1,sd),F1=at(i+1,1,sd),G=[];
     for(let k=0;k<=nS;k++){const t=k/nS,e=lp(E0,E1,t),f=lp(F0,F1,t);let ux=f[0]-e[0],uz=f[2]-e[2];const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;let g=9;
      for(const a of ASPX){if(a.p===r.p||a.nm!==r.n||pvFar(a,e[0],e[2],a.w+2))continue;for(let j=0;j<a.p.length-1;j++){const q=segDist(e[0],e[2],a.p[j],a.p[j+1]);if(q[3]>.001&&q[3]<.999)g=Math.min(g,q[0]-a.w)}}
      const h=g<1.8&&g>-.5?Math.max(0,g)/2+.12:0;G.push([[e[0],.03,e[2]],[e[0]+ux*h,.03,e[2]+uz*h],h])}
     for(let k=0;k<nS;k++){const P=G[k],Q=G[k+1];if(!P[2]&&!Q[2])continue;asphalt.quad(P[0],P[1],Q[1],Q[0],uv(P[0]),uv(P[1]),uv(Q[1]),uv(Q[0]),true)}}
    // 보도 띠 바깥과 바닥 채움""")
open(out,'w',encoding='utf8').write(s)
print('ok',len(s))
