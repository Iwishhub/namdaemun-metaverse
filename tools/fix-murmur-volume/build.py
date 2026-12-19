import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
# 시장 웅성거림(띠 잡음 두 겹): 음량을 40%로(약 -8dB). 일렁임 비율은 그대로. 모든 시대 공통.
rep("const g=AC.createGain();g.gain.value=.5;bp.connect(g);g.connect(mur);loopNoise('white',bp);","const g=AC.createGain();g.gain.value=.2;bp.connect(g);g.connect(mur);loopNoise('white',bp);")
rep("lfo.frequency.value=.13+Math.random()*.2;lg.gain.value=.25;lfo.connect(lg);lg.connect(g.gain);","lfo.frequency.value=.13+Math.random()*.2;lg.gain.value=.1;lfo.connect(lg);lg.connect(g.gain);")
# 사람 많은 곳의 웅성거림(env9): 절반으로
rep("E9S.crowd.gain.setTargetAtTime(inside?0:Math.min(.32,n*.035)*","E9S.crowd.gain.setTargetAtTime(inside?0:Math.min(.16,n*.018)*")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
