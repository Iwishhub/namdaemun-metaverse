# mk_trees.py : 가로수-2026.json(서울시 OA-22904, 교통팀이 게임 좌표로 바꿈) 검토 → trees.txt (게임 블록에 넣는 줄), review.json
import json,math,collections,statistics
d=json.load(open('/mnt/project-files/namdaemun/traffic-tf1/대여소-주변/가로수-2026.json',encoding='utf8'))
T=[t for t in d['trees'] if t['inMap']]
CLS={'은행나무':'g','은행나무 암나무':'g','소나무':'p','금강송':'p','이팝나무':'i','산수유':'s','배롱나무':'s','아그배나무':'s','팽나무':'z','느티나무':'z','양버즘나무':'z','단풍나무':'m'}
rev={'source':d['source'],'in_map':len(T),'species':collections.Counter(t['species'] for t in T).most_common()}
# 1) 빈 값·범위
bad=[t for t in T if not isinstance(t.get('x'),(int,float)) or not isinstance(t.get('z'),(int,float)) or not t.get('species')]
rev['missing_or_bad']=len(bad)
# 2) 나무가 아닌 줄: '공분'(빈 식수대로 읽음 — 뜻은 원자료 설명에서 확인 못 함)
unk=[t for t in T if t['species'] not in CLS];rev['not_a_tree_or_unknown']=collections.Counter(t['species'] for t in unk).most_common()
T=[t for t in T if t['species'] in CLS]
# 3) 겹친 점(1m 안)
dup=[];keep=[]
for t in T:
    if any(math.hypot(t['x']-k['x'],t['z']-k['z'])<1.0 for k in keep): dup.append(t)
    else: keep.append(t)
rev['duplicates_within_1m']=len(dup);T=keep
# 4) 길마다 이웃 나무까지 거리(가로수는 보통 6~8m 간격) — 좌표가 엉뚱하면 여기서 튄다
byroad=collections.defaultdict(list)
for t in T: byroad[t['road']].append(t)
sp={}
for r,L in byroad.items():
    nn=[min(math.hypot(a['x']-b['x'],a['z']-b['z']) for b in L if b is not a) for a in L] if len(L)>1 else []
    if nn: sp[r]={'n':len(L),'median_nn':round(statistics.median(nn),1),'p90_nn':round(sorted(nn)[int(len(nn)*.9)],1),'max_nn':round(max(nn),1)}
rev['spacing_by_road']=sp
allnn=[min(math.hypot(a['x']-b['x'],a['z']-b['z']) for b in T if b is not a) for a in T]
rev['nn_all']={'median':round(statistics.median(allnn),1),'p10':round(sorted(allnn)[len(allnn)//10],1),'p90':round(sorted(allnn)[len(allnn)*9//10],1),'isolated_over_40m':sum(1 for v in allnn if v>40)}
rev['kept_for_game']=len(T);rev['class_counts']=collections.Counter(CLS[t['species']] for t in T).most_common()
open('trees.txt','w').write(';'.join('%s%d,%d'%(CLS[t['species']],round(t['x']*10),round(t['z']*10)) for t in T))
json.dump(rev,open('review.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(json.dumps(rev,ensure_ascii=False)[:2500]);print(len(open('trees.txt').read()))
