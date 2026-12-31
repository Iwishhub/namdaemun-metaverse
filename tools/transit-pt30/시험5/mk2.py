import json,collections,re,math
exec(open('mk.py').read().split("out={};val=")[0])
t=json.load(open('out/tab0.json'))
# 버스 안 인원: 하루 전체로 누적한 뒤 노선의 시간대 이용량으로 나눔(시간대별 누적은 타고 내리는 시각이 어긋나 0으로 잘리는 오류가 있었음)
num=collections.defaultdict(lambda:[0]*24);den=collections.defaultdict(lambda:[0]*24)
for (rt,nm),L in by.items():
    L=sorted(L,key=lambda q:q[0]);use=[0]*24
    for _,r in L:
        for h in range(24): use[h]+=int(r[6+2*h] or 0)+int(r[7+2*h] or 0)
    U=sum(use) or 1;c=0
    for _,r in L:
        x=[int(a or 0) for a in r[6:54]];c=max(0,c+sum(x[0::2])-sum(x[1::2]))
        a=r[4]
        if a in st and rt in st[a]['r']:
            for h in range(24):
                if use[h]/U<.002: continue
                num[a][h]+=c/D*use[h]/U;den[a][h]+=BH(rt,h)
for a in t['S']:
    t['S'][a]['ld']=[round(n/d,1) if d else 0 for n,d in zip(num[a],den[a])]
    print(a,st[a]['n'],t['S'][a]['ld'])
p=json.load(open('pur.json'));DD=p['D'];T=collections.defaultdict(float);AG=collections.defaultdict(float)
for k,h,q,i,v in p['AG']: T[k,q,h]+=v/DD[k];AG[k,q,i]+=v
IN={};OUT={}
P=['1','2','3','4','5','7'] # 출근 등교 귀가 쇼핑 관광 기타
def cv(f,w): return [sum(f[(h-l)%24]*x for l,x in w.items()) for h in range(24)]
W={'1':{7:.05,8:.2,9:.45,10:.2,11:.1},'2':{7:.5,8:.5},'4':{1:.4,2:.4,3:.2},'5':{1:.2,2:.4,3:.4},'7':{0:.3,1:.4,2:.2,3:.1}}
def corr(a,b):
    ma,mb=sum(a)/len(a),sum(b)/len(b);return sum((x-ma)*(y-mb) for x,y in zip(a,b))/math.sqrt(sum((x-ma)**2 for x in a)*sum((y-mb)**2 for y in b))
for k in('wd','we'):
    A={q:[T[k,q,h] for h in range(24)] for q in P};IN[k]=A
    O={q:cv(A[q],W[q]) for q in W};O['3']=[A['3'][(h+10)%24] for h in range(24)];OUT[k]=O
    s=t['sub'][k]['회현'];tot=[sum(A[q][h] for q in P) for h in range(24)];to=[sum(O[q][h] for q in O) for h in range(24)]
    print(k,'도착 vs 회현역 하차 r=%.2f'%corr(tot[6:23],s[1][1:18]),'출발 추정 vs 회현역 승차 r=%.2f'%corr(to[6:23],s[0][1:18]))
    bo=[sum(v['onh'][h] for v in t['S'].values()) for h in range(24)];print('  출발 추정 vs 버스 승차 r=%.2f'%corr(to[6:23],bo[6:23]))
pc=lambda M:[[round(100*M[q][h]/(sum(M[x][h] for x in M) or 1)) for h in range(24)] for q in P]
tab={'in':{k:pc(IN[k]) for k in IN},'out':{k:pc(OUT[k]) for k in OUT}}
for k in('wd','we'):
    for d in('in','out'):print(k,d,[ [r[h] for r in tab[d][k]] for h in(6,8,12,15,18,21)])
ag={}
for k in('wd','we'):
    ag[k]=[]
    for q in P:
        v=[AG[k,q,i] for i in range(16)];s=sum(v) or 1;ag[k].append([round(1000*x/s) for x in v])
# 생활인구 0~9세 비율
lp=json.load(open('/mnt/project-files/namdaemun/city-data/가공/hoehyeon_dong_202607.json'))['local'];c=lp['cols'];i0=[c.index('남자0세부터9세생활인구수'),c.index('여자0세부터9세생활인구수')]
kid={k:[round(100*sum(lp['v'][f'{k}_{h:02d}'][i] for i in i0)/lp['v'][f'{k}_{h:02d}'][0],1) for h in range(24)] for k in('wd','sat','sun')}
print(kid)
sub={k:{n:[[round(x) for x in c] for c in t['sub'][k][n]] for n in t['LN']} for k in t['sub']}
# 게임용으로 줄이기: 시간대 24칸 → 한 글자씩(0~9,a~z = .25명 단위)
S36='0123456789abcdefghijklmnopqrstuvwxyz'
e4=lambda A,u:''.join(S36[min(35,round(x/u))] for x in A)
stp={a:[e4(v['on'],.25),e4(v['of'],.25),e4(v['ld'],1),[[g,round(w*100),r] for g,w,r in v['d']],[[g,round(w*100)] for g,w in v['o']]] for a,v in t['S'].items()}
su={k:[[e4([x/((44 if i in(2,3,12,13) else 24 if 0<i<17 else 12)*10) for i,x in enumerate(c)],.5) for c in sub[k][n]] for n in t['LN']] for k in sub}
J={'G':t['GN'],'R':t['R'],'S':stp,'P':tab,'A':ag,'T':su}
s=json.dumps(J,ensure_ascii=False,separators=(',',':'));open('out/ridedata.json','w').write(s);print(len(s.encode()))
json.dump({'정류장':t['S'],'이동목적_도착_하루평균':{k:{q:[round(x,1) for x in IN[k][q]] for q in P} for k in IN},'이동목적_출발_추정':{k:{q:[round(x,1) for x in OUT[k][q]] for q in OUT[k]} for k in OUT},'목적코드':dict(zip(P,['출근','등교','귀가','쇼핑','관광','기타'])),'나이성별_천분율':ag,'지하철_2025_중앙값':sub,'구':t['GN'],'노선':t['R'],'0_9세_생활인구_백분율':kid},open('out/대중교통_시간대표_2026.json','w'),ensure_ascii=False)
print(su['wd'][6],su['wd'][7])
