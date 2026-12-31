import csv,io,json,collections
st=json.load(open('/mnt/project-files/namdaemun/transit-pt30/자료/stops.json'))
rows=list(csv.reader(io.StringIO(open('bus11.csv','rb').read().decode('cp949','replace'))));H=rows[0];R=rows[1:]
ids={k:v for k,v in st.items()}
G=collections.defaultdict(list);neg=0;dup=collections.Counter()
for r in R:
    if len(r)!=len(H): print('len',len(r));continue
    if r[4] in ids: G[r[4]].append(r)
    dup[(r[1],r[3],r[5])]+=1
print('rows',len(R),'dup',sum(v>1 for v in dup.values()))
tot={}
for k,v in ids.items():
    L=G.get(k,[]);on=[0]*24;of=[0]*24;rs=set();miss=[]
    for r in L:
        x=[int(a or 0) for a in r[6:54]]
        rs.add(r[1])
        if r[1] not in v['r']:continue
        for h in range(24): on[h]+=x[2*h];of[h]+=x[2*h+1]
    tot[k]=(on,of)
    print(k,v['n'],'game',len(v['r']),'data',len(rs),'missing',[r for r in v['r'] if r not in rs],'extra',sorted(rs-set(v['r']))[:8],'on/day',sum(on)//30,'off/day',sum(of)//30)
on=[sum(t[0][h] for t in tot.values())//30 for h in range(24)];of=[sum(t[1][h] for t in tot.values())//30 for h in range(24)]
print('on',on);print('off',of)
json.dump(tot,open('bus.json','w'))
