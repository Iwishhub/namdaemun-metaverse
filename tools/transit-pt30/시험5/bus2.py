import csv,io,json,collections,re
st=json.load(open('/mnt/project-files/namdaemun/transit-pt30/자료/stops.json'))
R=list(csv.reader(io.StringIO(open('bus11.csv','rb').read().decode('cp949','replace'))))[1:]
by=collections.defaultdict(list)
for r in R:
    m=re.search(r'\((\d+)\)$',r[5]); 
    if m: by[(r[1],r[2])].append((int(m.group(1)),r))
gr={r for v in st.values() for r in v['r']}
bad=0
for k,L in sorted(by.items()):
    if k[0] not in gr: continue
    L.sort(key=lambda q:q[0]);on=of=0;mn=0;pk=0
    for s,r in L:
        x=[int(a or 0) for a in r[6:54]];on+=sum(x[0::2]);of+=sum(x[1::2]);mn=min(mn,on-of);pk=max(pk,on-of)
    print(k[0],len(L),'on',on//30,'off',of//30,'peakload',pk//30,'min',mn//30)
