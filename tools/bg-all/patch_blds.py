import sys
# patch_blds.py <index.html> <out> : 숭례문 서북쪽에 빠져 있던 건물 5동을 건물 목록 끝에 더한다 (배경팀, 2026-12-24)
#  사용자 선택(2026-12-24, "자전거 대여소 주변에 무엇을 채울까요?"): "가로수와 빠진 건물 모두"
#  바닥 모양·층수: OpenStreetMap (© OpenStreetMap contributors, ODbL), Overture Maps 2026-12-16 판으로 받음. 만든 도구 mk_blds.py, 근거 nw_blds_meta.json
#  목록 끝에 더하므로 기존 건물 번호(0~285)는 그대로다. 끄기 #cb=old
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read()
if 'CB24 begin' in s: sys.exit('already patched')
rows=open(__file__.rsplit('/',1)[0]+'/nw_blds.txt',encoding='utf8').read().strip()
assert '`' not in rows and '\\' not in rows
a="// ---------- LV17 begin"
assert s.count(a)==1
blk="""// ---------- CB24 begin: 숭례문 서북쪽에 빠져 있던 건물 5동(대한상공회의소·신한은행빌딩·부영태평빌딩과 딸린 건물·부영빌딩; 이름과 층수는 건축물대장과 맞춰 봄, 딸린 건물 9층만 높이에서 환산한 추정). 사용자 선택 2026-12-24 "가로수와 빠진 건물 모두".
// 바닥 모양과 층수는 OpenStreetMap(© OpenStreetMap contributors, ODbL). 처음 지도 자료를 만들 때 여러 조각으로 된 건물(relation)과 지도 가장자리 건물이 빠졌던 것. 목록 끝에 더해 기존 번호는 그대로. 끄기 #cb=old ----------
{const n0=blds.length;try{if(!/[#&]cb=old/.test(location.hash))for(const l of `"""+rows+"""`.split('\\n')){const[lv,n,p]=l.split('|');const pts=pp(p);if(pts.length>2)blds.push({lv:+lv||0,n,p:pts,cb24:1})}}catch(e){}window.CB24={n0,n:blds.length-n0}}
// ---------- CB24 end ----------
"""
s=s.replace(a,blk+a)
# 새 5동은 사무용 큰 건물이라 시장식 1층 가게 앞면·차양·간판을 붙이지 않는다(없는 가게를 지어내지 않음)
e="const edges=[];\nblds.forEach(b=>{const P=b.p;for("
assert s.count(e)==1
s=s.replace(e,"const edges=[];\nblds.forEach(b=>{if(b.cb24)return;const P=b.p;for(")
open(out,'w',encoding='utf8').write(s);print('ok',len(s))
