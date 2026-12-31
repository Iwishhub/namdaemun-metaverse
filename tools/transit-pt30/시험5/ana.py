import csv,zipfile,io,collections,datetime,json
z=zipfile.ZipFile('pur.zip');T=collections.defaultdict(float);D=collections.Counter();bad=0;codes=collections.Counter();n=0;days=[]
AG=collections.defaultdict(float)
for nm in z.namelist():
    d=nm[-12:-4];dt=datetime.date(int(d[:4]),int(d[4:6]),int(d[6:]));k='wd' if dt.weekday()<5 else 'we';D[k]+=1
    for r in csv.DictReader(io.TextIOWrapper(z.open(nm),encoding='utf-8-sig')):
        codes[r['move_purpose']]+=1
        if r['d_admdong_cd']!='11140540':continue
        n+=1
        v=[r[c] for c in r if c.startswith(('male_','feml_'))]
        try: f=[float(x or 0) for x in v]
        except: bad+=1;continue
        t=float(r['total_cnt'])
        if abs(sum(f)-t)>.1:bad+=1
        T[k,int(r['time_cd'][:2]),r['move_purpose']]+=t
        for i,x in enumerate(f): AG[k,int(r['time_cd'][:2]),r['move_purpose'],i]+=x
print(D,codes,n,bad)
for k in('wd','we'):
    print(k)
    for h in range(24): print(h,[round(T[k,h,str(p)]/D[k]) for p in range(1,8)])
json.dump({'D':dict(D),'AG':[[*k,v] for k,v in AG.items()]},open('pur.json','w'))
