# CS31 2차: 횡단보도 위에 서는 차 줄이기. 사용: apply.py 입력 출력 [버전전 버전후]
import sys
a=sys.argv;s=open(a[1],encoding='utf8').read()
def r(o,n):
    global s
    assert s.count(o)==1,(s.count(o),o[:80]);s=s.replace(o,n)
# 1) 정지선을 이미 지난 차는, 정지선이 줄무늬 위에 있는 교차로 신호에서 서지 않고 빠져나간다
r("if(ah<-.3||ah>45)continue;const st=sigState(q.J,q.g);if(st===2||(st===1&&ah>(c.v||0)*(c.v||0)/10+1))","if(ah<-.3||ah>45||c.cwS!=null&&c.cwP===p&&Math.abs(q.s-c.cwS)<5)continue;const st=sigState(q.J,q.g);if(st===2||(st===1&&ah>(c.v||0)*(c.v||0)/10+1))")
r("function cwHold(c,x,z,dx,dz){c.cwH=0;const p=c.path;","function cwHold(c,x,z,dx,dz){c.cwH=0;c.cwS=null;const p=c.path,p0=p;")
r("if(g<-1)continue;const can=v*v/16<g+1.1;if(!can)continue;","const can=g>=-1&&v*v/16<g+1.1;if(!can){if(p===p0&&v>.5){c.cwS=st;c.cwP=p}continue}")
# 1-2) 이미 밟고 있는 횡단보도가 다음 길에도 걸쳐 있으면 거기서 다시 서지 않는다
r("const i=cwOf(p,st),[a,b]=CW[i],l=Math.hypot","const i=cwOf(p,st),[a,b]=CW[i];if(p!==p0&&(segDist(x+dx*hl,z+dz*hl,a,b)[0]<2.5||segDist(x,z,a,b)[0]<2.5))continue;const l=Math.hypot")
# 3) 횡단보도 바로 뒤에서 길이 끝나고 다음 길로 합쳐지는 곳: 다음 길 어귀가 차 있거나 옆 차로 차가 먼저 들어가는 중이면 정지선에서 기다린다 (30초까지)
r("  if(h){const t=Math.max(0,g*1.2);","  if(!h&&p===p0&&!p.tram&&c.nxt&&c.nxt.p&&(c.cwK||0)<30){const left=(dir>0?L-st:st);if(left<2*hl+3){const q=c.nxt,[ex,ez]=onPath({path:q.p,s:q.s+q.dir*5,dir:q.dir,ln:c.ln}),me=dir>0?L-s:s;for(const o of cars){if(o===c||!o.g.visible||o.out!=null||o.parked)continue;const near=Math.hypot(o.g.position.x-ex,o.g.position.z-ez);if(near<5.5+(netBus(c)?4:0)&&(o.v||0)<7||o.path!==p&&o.nxt&&o.nxt.p===q.p&&o.path.L&&!o.cwH&&(o.dir>0?o.path.L-o.s:o.s)<Math.min(14,me-1)){full=1;h=2;break}}}}\n  if(h){const t=Math.max(0,g*1.2);")
# 4) 굽은 길에서는 앞차가 정면에 안 보일 수 있으니 같은 길 같은 차로의 앞차까지 거리로 한 번 더 본다
r("  if(h){const t=Math.max(0,g*1.2);","  if(!h&&p===p0&&!p.tram&&(c.cwK||0)<30)for(const o of TF1.V){if(o===c||o.path!==p||o.dir!==dir||o.ln!==c.ln||!o.g.visible||o.out!=null||(o.v||0)>=(netBus(o)?9:7))continue;const rr=(o.s-st)*dir-vDims(o)[0];if(rr>-3&&rr<2*hl+4.8){full=1;h=2;break}}\n  if(h){const t=Math.max(0,g*1.2);")
# 2) 신호가 바뀌어도 아직 건너는 사람이 차 앞에 있으면 사람 코앞이 아니라 정지선에서 기다린다 (15초까지)
r("  if(!h&&c.bk&&!p.tram&&(c.bk.v||0)<3&&","  if(!h&&(c.cwW||0)<15&&CW[i])for(const q of TF1.P){const rx=q.x-x,rz=q.z-z,f=rx*dx+rz*dz;if(Math.abs(f-D)>4||Math.abs(rx*dz-rz*dx)>aw+1.3)continue;const t=((q.x-a[0])*(b[0]-a[0])+(q.z-a[1])*(b[1]-a[1]))/l;if(t<.6||t>l-.6||Math.abs((q.x-a[0])*nx+(q.z-a[1])*nz)>2)continue;h=3;break}\n  if(!h&&c.bk&&!p.tram&&(c.bk.v||0)<(netBus(c.bk)?9:7)&&")
r("c.cwK=full?(c.cwK||0)+1/60:0;return tgt}\n// ---------- CS31 end","c.cwK=full?(c.cwK||0)+1/60:0;c.cwW=c.cwH===3?(c.cwW||0)+1/60:Math.max(0,(c.cwW||0)-1/240);return tgt}\n// ---------- CS31 end")
r("// c.cwH: 1 신호로 기다림, 2 건너편이 막혀 기다림","// c.cwH: 1 신호로 기다림, 2 건너편이 막혀 기다림, 3 아직 건너는 사람을 기다림")
if len(a)>4:
    assert a[3] in s;s=s.replace(a[3],a[4])
open(a[2],'w',encoding='utf8').write(s)
