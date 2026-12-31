import csv,io,json,collections,re,datetime,statistics as S
GU=dict(zip('01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25'.split(),'종로구 중구 용산구 성동구 광진구 동대문구 중랑구 성북구 강북구 도봉구 노원구 은평구 서대문구 마포구 양천구 강서구 구로구 금천구 영등포구 동작구 관악구 서초구 강남구 송파구 강동구'.split()))
GL=list(GU);GN=[GU[g] for g in GL]+['경기도']
st=json.load(open('/mnt/project-files/namdaemun/transit-pt30/자료/stops.json'))
R=list(csv.reader(io.StringIO(open('bus11.csv','rb').read().decode('cp949','replace'))))[1:]
by=collections.defaultdict(list);noseq=0
for r in R:
    m=re.search(r'\((\d+)\)$',r[5])
    if m: by[(r[1],r[2])].append((int(m.group(1)),r))
    else: noseq+=1
print('noseq',noseq)
D=30
def gi(ars):
    return GL.index(ars[:2]) if ars[:2] in GU else 25
def BH(rt,h): # 시간당 버스 수: 추정(노선 종류별 배차)
    if rt[0]=='N': return 2.2
    if rt[0]=='9': return 6
    b=7 if h in(7,8,9,17,18,19) else 6 if 6<=h<=20 else 4 if h in(5,21,22) else 2.5
    return b
out={};val=collections.Counter()
allr=sorted({r for v in st.values() for r in v['r']})
for ars,v in st.items():
    on=[0]*24;of=[0]*24;bus=[0]*24;ld=[0]*24;dest=collections.defaultdict(lambda:collections.defaultdict(float));org=collections.defaultdict(float)
    for (rt,nm),L in by.items():
        if rt not in v['r']:continue
        L=sorted(L,key=lambda q:q[0]);cum=[0]*24
        hit=[i for i,(s,r) in enumerate(L) if r[4]==ars]
        for i,(s,r) in enumerate(L):
            x=[int(a or 0) for a in r[6:54]]
            cum=[max(0,c+x[2*h]-x[2*h+1]) for h,c in enumerate(cum)]
            if i in hit:
                T=sum(x)
                for h in range(24):
                    act=1 if (rt[0]!='N' or h<5) and x[2*h]+x[2*h+1]+cum[h]>0 else 0
                    on[h]+=x[2*h]/D;of[h]+=x[2*h+1]/D;bus[h]+=BH(rt,h)*act;ld[h]+=cum[h]/D
                a=sum(x[0::2])/D;b=sum(x[1::2])/D
                dn=L[i+1:i+26];up=L[max(0,i-25):i]
                w=[(gi(r2[4]),sum(int(q or 0) for q in r2[7:54:2])) for _,r2 in dn];tw=sum(q[1] for q in w) or 1
                for g,c in w: dest[g][rt]+=a*c/tw
                w=[(gi(r2[4]),sum(int(q or 0) for q in r2[6:54:2])) for _,r2 in up];tw=sum(q[1] for q in w) or 1
                for g,c in w: org[g]+=b*c/tw
    if not sum(on)+sum(of): continue
    f=lambda A:[round(a/b,2) if b else 0 for a,b in zip(A,bus)]
    td=sum(sum(x.values()) for x in dest.values()) or 1
    ds=[]
    for g,x in sorted(dest.items(),key=lambda q:-sum(q[1].values())):
        w=sum(x.values())/td
        if w<.03: continue
        t=sum(x.values());ds.append([g,round(w,3),[allr.index(r) for r,c in sorted(x.items(),key=lambda q:-q[1]) if c>t*.02]])
    to=sum(org.values()) or 1
    os_=[[g,round(c/to,3)] for g,c in sorted(org.items(),key=lambda q:-q[1]) if c/to>=.04][:8]
    out[ars]={'on':f(on),'of':f(of),'ld':[round(l/b,1) if b else 0 for l,b in zip(ld,bus)],'d':ds,'o':os_,'onh':[round(x) for x in on]}
    print(ars,v['n'],'on/bus',out[ars]['on'][8],out[ars]['on'][14],out[ars]['on'][18],'off',out[ars]['of'][8],out[ars]['of'][14],out[ars]['of'][18],'load',out[ars]['ld'][8],out[ars]['ld'][14],out[ars]['ld'][18],[(GN[g],w,len(r)) for g,w,r in ds[:5]],[(GN[g],w) for g,w in os_[:4]])
# --- 지하철
LN=['동작','이촌','신용산','삼각지','숙대입구','서울역','회현','명동','충무로','동대문역사문화공원','동대문','혜화']
A=collections.defaultdict(list);names=set();bad=0
for r in csv.reader(io.StringIO(open('sub25.csv','rb').read().decode('cp949','replace'))):
    if len(r)<26 or r[2]!='4호선':continue
    n=r[4].split('(')[0];names.add(n)
    if n not in LN: continue
    d=datetime.date.fromisoformat(r[1]);k='wd' if d.weekday()<5 else 'we'
    x=[int(q or 0) for q in r[6:26]]
    if sum(x)==0: bad+=1;continue
    A[n,k,r[5]].append(x)
print('missing',[n for n in LN if n not in names],'zero',bad)
sub={}
for k in('wd','we'):
    sub[k]={}
    for n in LN:
        e=[]
        for c in('승차','하차'):
            L=A[n,k,c]
            m=[round(S.median(c2)) for c2 in zip(*L)] if L else None
            e.append(m)
        sub[k][n]=e;print(k,n,len(A[n,k,'승차']),e[0][3] if e[0] else 0,e[0][8] if e[0] else 0,e[0][13] if e[0] else 0,'|',e[1][3] if e[1] else 0,e[1][8] if e[1] else 0,e[1][13] if e[1] else 0)
json.dump({'GN':GN,'R':allr,'S':out,'sub':sub,'LN':LN},open('out/tab0.json','w'),ensure_ascii=False)
