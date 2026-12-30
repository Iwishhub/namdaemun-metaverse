# swap.py 현재판 나갈판 판번호 : 살아 있는 판 안의 PT30 블록만 새 블록으로 바꾼다 (바깥 수정 14곳은 이미 들어 있음)
import sys,re,runpy,json
src,out,ver=sys.argv[1:4]
D='/tmp/w/pt30/'
sys.argv=['build.py','/tmp/w/pre/index.html','/tmp/w/out/_old.html']
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): runpy.run_path(D+'build.py')
blk=open('/tmp/w/block.js',encoding='utf8').read()
h=open(src,encoding='utf8').read()
s='// ========== PT30 대중교통';e='// ========== PT30 end ==========\n'
assert h.count(s)==1 and h.count(e)==1
a=h.index(s);b=h.index(e)+len(e);h=h[:a]+blk+h[b:]
if 'LV31 begin' not in h:
    lv=open(D+'lv31.js',encoding='utf8').read().rstrip('\n')+'\n';h=h.replace(s,lv+s,1)
    def rep(a,b):
        global h
        assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
    rep("const FL13=(window.SKW&&SKW.on?SKW.y:0);","const FL13=window.LV31&&LV31.cur?LV31.step(dt):(window.SKW&&SKW.on?SKW.y:0);")
    rep("(pos.y-(window.SKW&&SKW.on?SKW.y:0))*.5+(window.SKW&&SKW.on?SKW.y:0),pos.z);camDir","(pos.y-(window.LV31?LV31.base():0))*.5+(window.LV31?LV31.base():0),pos.z);camDir")
    m=re.search(r"if\(pos\.y<=\(window\.SKW&&SKW\.on\?SKW\.y:0\)\+0?\.001\)",h);rep(m.group(0),"if(pos.y<=(window.LV31?LV31.base():0)+.001)")
if 'c.ptN||1.5' not in h:   # 정류장에 붙는 버스는 인도 끝에 선 이용자 때문에 멈추지 않는다
    assert h.count('if(lat>1.5||(!q[2]')==1;h=h.replace('if(lat>1.5||(!q[2]','if(lat>(c.ptN||1.5)||(!q[2]')
if ver!='-': h,n=re.subn(r'<div id="ver">[^<]*</div>','<div id="ver">'+ver+'</div>',h,1); assert n==1
open(out,'w',encoding='utf8').write(h); print('ok',len(blk))
