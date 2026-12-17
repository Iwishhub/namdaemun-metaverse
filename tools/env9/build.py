import sys
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read();env=open('/home/user/live9/env9.js',encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep("let night=false;\n",env+"\nlet night=false;\n")
rep("$('#bNight').onclick=()=>setNight(!night);","$('#bNight').onclick=()=>env9Cycle();$('#bRain').onclick=()=>{if(ENV9.raining)e9StopRain();else e9StartRain()};")
rep("SAFE(()=>emo9Tick(dt,t));","SAFE(()=>emo9Tick(dt,t));SAFE(()=>env9Tick(dt,t));")
rep("skyU.top.value.copy(tmpC);","skyU.top.value.copy(tmpC);if(window.ENV9S&&ENV9S.k>0)skyU.top.value.lerp(ENV9S.top,Math.min(1,ENV9S.k));")
rep('<button id="bNight">밤 보기</button>','<button id="bNight">노을 보기</button><button id="bRain" title="소나기">☔</button>')
rep('<div id="ver">v10.49</div>','<div id="ver">v10.50</div>')
rep('#bNight{border:1px solid var(--ink);border-radius:999px;min-height:34px;font-size:13px;padding:0 14px;white-space:nowrap}\n','#bNight{border:1px solid var(--ink);border-radius:999px;min-height:34px;font-size:13px;padding:0 14px;white-space:nowrap}\n#bRain{border:1px solid var(--line);border-radius:999px;min-height:34px;min-width:34px;font-size:15px;padding:0 8px;margin-left:6px}\n')
open(out,'w',encoding='utf8').write(s)
