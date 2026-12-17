import re
D='영일이삼사오육칠팔구'
def sino(n):
    if n==0:return '영'
    out='';units=[(10000,'만'),(1000,'천'),(100,'백'),(10,'십')]
    for u,nm in units:
        q=n//u
        if q: out+=('' if q==1 else sino(q) if u==10000 else D[q])+nm;n%=u
    if n: out+=D[n]
    return out
NAT1=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉'];NAT10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔']
def native(n):
    t,o=divmod(n,10);s=NAT10[t]+NAT1[o]
    if n==20:s='스무'
    return s
NATC='곳|개|명|마리|살|시간|번|장|벌|채|가지|겹|군데|척|그루|권'
def num_ko(t):
    def rep(m):
        raw=m.group(1);n=int(raw.replace(',',''));suf=m.group(2) or ''
        if suf.startswith('월'):
            w={6:'유',10:'시'}.get(n,sino(n));return w+suf
        if re.match('(%s)'%NATC,suf) and n<100 and not suf.startswith('번째'):
            return native(n)+' '+suf
        if suf.startswith('%'):return sino(n)+' 퍼센트'+suf[1:]
        sp='' if (suf=='' or suf.startswith(('여','대 ','대'))) else ' '
        if suf.startswith('대') and not suf.startswith('대로'):sp=''
        return sino(n)+sp+suf
    return re.sub(r'(\d[\d,]*\d|\d)(%|[가-힣]*)',rep,t)
def norm(t):
    t=t.replace('이현(배오개)과','이현, 곧 배오개와').replace('여장(낮은 담)의','여장, 곧 낮은 담의').replace('중앙상가 (1969년 완공)','1969년에 완공된 중앙상가')
    t=t.replace('「','').replace('」','')
    t=re.sub(r'\s*\(([^)]*)\)',r', \1,',t)
    t=t.replace('·',', ').replace('~','에서 ')
    t=t.replace('U.S.','유에스').replace('PX','피엑스').replace('D동','디동').replace('E동','이동')
    t=num_ko(t)
    t=re.sub(r',\s*,',',',t);t=re.sub(r',\s*([.?!])',r'\1',t);t=re.sub(r'\s+',' ',t).strip()
    return t
if __name__=='__main__':
    import json,sys
    L=json.load(open(sys.argv[1]))
    for x,w in L:
        n=norm(x)
        if n!=x.replace('「','').replace('」',''):print(x,'\n  ->',n)
