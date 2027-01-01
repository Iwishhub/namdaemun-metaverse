# 이미 IB31이 들어 있는 최신 개발판(live.html)의 LV31·IB31 구간만 src로 바꾼다. python3 build2.py v10.N
import sys,re
s=open('live.html',encoding='utf8').read();R=lambda f:open('src/'+f,encoding='utf8').read()
def put(n,t):
    global s
    a=s.index(f'// ---------- {n} begin');e=f'// ---------- {n} end ----------';z=s.index(e)+len(e);assert s.count(e)==1;s=s[:a]+t.strip('\n')+s[z:]
put('LV31',R('lv31.js'));put('IB31',''.join(R(f'ib31{c}.js').rstrip('\n')+'\n' for c in 'akbcdefhijg').replace('// __I18N__\n',R('i18n.js')))
exec(open('extra.py',encoding='utf8').read()) if __import__('os').path.exists('extra.py') else None
if len(sys.argv)>1:
    m=re.search(r'(id="ver"[^>]*>)v[\d.]+',s);s=s.replace(m.group(0),m.group(1)+sys.argv[1],1)
open('site/index.html','w',encoding='utf8').write(s);print('ok',len(s))
