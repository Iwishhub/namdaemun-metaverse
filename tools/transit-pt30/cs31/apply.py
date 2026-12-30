# apply.py 들어온판 나갈판 : CS31 정지선 고침(본문 3곳 + 블록). PT30이 없는 공개판에도 그대로 쓴다
import sys,os
h=open(sys.argv[1],encoding='utf8').read();B=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cs31.js'),encoding='utf8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:90]);h=h.replace(a,b)
assert 'CS31 begin' not in h
rep("for(const st of (era==='1970'&&c.path.stops70)||c.path.stops||[]){const ah=c.dir>0?st-sn:sn-st;if(ah>2.5&&ah<16&&cwR[cwOf(c.path,st)]){tgt=Math.min(tgt,Math.max(0,(ah-3.5)*1.4));break}}\n","\n")
rep("let me=false;tgt=Math.min(tgt,netTgt(c,hl,x,z,dx,dz));","let me=false;tgt=Math.min(tgt,netTgt(c,hl,x,z,dx,dz),cwHold(c,x,z,dx,dz));")
rep("if(!v.call)for(const st of(era==='1970'&&p.stops70)||p.stops||[]){const ah=(st-v.s)*v.dir;if(ah>2.5&&ah<16&&cwR[cwOf(p,st)])tgt=Math.min(tgt,Math.max(0,(ah-3.5)*1.4))}","if(!v.call)tgt=Math.min(tgt,cwHold(v,x,z,dx,dz));else v.cwH=0;")
rep("let honkT=0;\nfunction carsTick(dt){",B+"let honkT=0;\nfunction carsTick(dt){")
a="const redA=c=>{const p=c.path,hl=vDims(c)[0]"   # JM32(막힘 풀기)가 신호 기다리는 차를 막힌 차로 보지 않게
if h.count(a)==1: h=h.replace(a,"const redA=c=>{if(c.cwH===1)return true;const p=c.path,hl=vDims(c)[0]")
else: print('redA',h.count(a))
open(sys.argv[2],'w',encoding='utf8').write(h);print('CS31 ok')
