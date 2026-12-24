# mk_blds.py : OSM(Overture 2026-12-16) 건물 바닥 모양을 게임 좌표 줄로 바꿈 → nw_blds.txt
import json,shapely,shapely.wkb,math
from shapely.affinity import affine_transform
k=json.load(open('/tmp/ov/k.json'));kx,kz=k['kx'],k['kz'];LAT0,LON0=37.5595,126.9770
B={(b['sources'][0].get('record_id') or '').split('@')[0]:b for b in json.load(open('/tmp/ov/b.json')) if b['sources']}
# id, 층수(게임 값), 근거
PICK=[('w344645395',20,'OSM 20층·76m, 건축물대장 20층·76.2m'),('r10658336',20,'OSM 20층·87m, 건축물대장 20층·87.2m'),('r10658335',25,'OSM 25층·105m, 건축물대장(부영 태평빌딩, 세종대로 55) 25층·104.62m'),
      ('r10755129',9,'OSM 높이 30m만 있음 → 3.3m로 나눠 9층(환산)'),('w502810171',16,'OSM 16층·61m, 건축물대장(부영빌딩, 세종대로9길 42) 16층·61.4m')]
out=[];meta=[]
for rid,lv,why in PICK:
    b=B[rid];g=affine_transform(shapely.wkb.loads(bytes.fromhex(b['geometry'])),[kx,0,0,kz,-LON0*kx,-LAT0*kz])
    if g.geom_type=='MultiPolygon': g=max(g.geoms,key=lambda q:q.area)
    a0=g.area;s=shapely.Polygon(g.exterior).simplify(.45,preserve_topology=True)
    pts=[(round(x,1),round(z,1)) for x,z in s.exterior.coords][:-1]
    nm=(b['names'] or {}).get('primary') or ''
    nm={'부영빌딩':'부영태평빌딩','부영그룹':'부영빌딩'}.get(nm,nm)  # 건축물대장 이름에 맞춤(지도 자료의 이름과 다름)
    out.append('%d|%s|%s'%(lv,nm,';'.join('%g,%g'%p for p in pts)))
    meta.append(dict(osm=rid,name=nm,floors_game=lv,osm_height=b['height'],osm_floors=b['num_floors'],area=round(a0),area_simplified=round(shapely.Polygon(pts).area),points=len(pts),basis=why,cx=round(g.centroid.x,1),cz=round(g.centroid.y,1)))
open('nw_blds.txt','w',encoding='utf8').write('\n'.join(out));json.dump(meta,open('nw_blds_meta.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
for m in meta: print(m)
print(len('\n'.join(out)))
