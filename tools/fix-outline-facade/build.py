import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a));s=s.replace(a,b)
# 1) 윤곽선: 바깥 실루엣만, 깊이 텍스처 highp(폰에서 등고선 같은 잔선이 생기던 원인), 부드러운 2px 선, MSAA
old=open('/home/user/an1/an1.v115.js',encoding='utf8').read();new=open('/home/user/an1/an1.js',encoding='utf8').read()
rep(old,new)
# 2) 시장 상가 외벽(무늬 5): 층마다 되풀이되던 원색 간판 띠·가짜 글자 블록을 없애고, 창 위에 얇은 차분한 띠만
rep("""R(cc[0],x0+6,8,244,70);HR(200,x0+6,8,244,70);R('rgba(255,255,255,.12)',x0+6,8,244,8);R('rgba(0,0,0,.18)',x0+6,74,244,4);
      g.fillStyle=cc[1];for(let k=0;k<4;k++)g.fillRect((x0+30+k*50)*S,30*S,36*S,26*S);g.fillRect((x0+30)*S,62*S,180*S,6*S);
      streaks(g,(x0+8)*S,(x0+248)*S,80*S,30*S,.2);""",
    """{const q5=['#8fa3b8','#b98f86','#c9bfa8','#93ab9f','#cdb98a','#b5b0a8','#9a9aa6'][Math.floor(hash(i,77)*7)];R(q5,x0+14,70,228,12);HR(190,x0+14,70,228,12);R('rgba(255,255,255,.18)',x0+14,70,228,3);R('rgba(0,0,0,.14)',x0+14,81,228,2)}""")
rep("""g.fillStyle=lit?'#000':c[0];g.fillRect(x0+6,8,244,70);
      if(!lit){g.fillStyle=c[1];for(let k=0;k<4;k++)g.fillRect(x0+30+k*50,30,36,26);g.fillRect(x0+30,62,180,6)}""",
    """if(!lit){g.fillStyle=['#8fa3b8','#b98f86','#c9bfa8','#93ab9f','#cdb98a','#b5b0a8','#9a9aa6'][Math.floor(hash(i,77)*7)];g.fillRect(x0+14,70,228,12)}""")
# 3) 유리창: 양쪽 커튼·겹친 반사를 덜어 한 장의 유리로 읽히게
rep("""const r=hash(k,91);if(r<.35){g.fillStyle='rgba(235,232,222,.55)';for(let yy=y+3;yy<y+h*(.4+hash(k,92)*.5);yy+=4)g.fillRect(x+2,yy,w-4,2)}else if(r<.6){g.fillStyle=hash(k,93)<.5?'rgba(214,196,160,.7)':'rgba(170,190,200,.6)';g.fillRect(x+2,y+2,w*.32,h-4);g.fillRect(x+w*.68-2,y+2,w*.32,h-4)}""",
    """const r=hash(k,91);if(r<.3){g.fillStyle='rgba(235,232,222,.34)';g.fillRect(x,y,w,h*(.25+hash(k,92)*.3))}""")
rep("g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(x+w*.18,y);g.lineTo(x+w*.46,y);g.lineTo(x+w*.16,y+h);g.lineTo(x-w*.12,y+h);","g.fillStyle='rgba(255,255,255,.11)';g.beginPath();g.moveTo(x+w*.18,y);g.lineTo(x+w*.46,y);g.lineTo(x+w*.16,y+h);g.lineTo(x-w*.12,y+h);")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
