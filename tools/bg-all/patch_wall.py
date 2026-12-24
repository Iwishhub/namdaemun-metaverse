#!/usr/bin/env python3
# patch_wall.py <in index.html> <out index.html> [new version label]
# EV24: 저장된 옛 시대(1970·1950·1897)로 게임을 열면, 시대를 적용한 뒤에 만들어지는 현재 시대 물체
# (숭례문 성가퀴, 성벽 끝·생울타리·화단 묶음, 시장 입구 장식)가 숨겨지지 않던 것을 고친다.
# 만든 자리에서 바로 지금 시대에 맞춰 보이기를 정한다. 세 곳 글자 바꾸기.
import sys,re
src,dst=sys.argv[1],sys.argv[2];ver=sys.argv[3] if len(sys.argv)>3 else None
s=open(src,encoding='utf8').read()
R=[("const parM=inst(unit,wallVC,parN,parFn,true);EO.walls.push(parM);",
    "const parM=inst(unit,wallVC,parN,parFn,true);EO.walls.push(parM);parM.visible=WALLE(era);/*EV24*/"),
   ("const nowG=new THREE.Group();scene.add(nowG);EO.mgates.push(nowG);",
    "const nowG=new THREE.Group();scene.add(nowG);EO.mgates.push(nowG);nowG.visible=era==='now';/*EV24*/"),
   ("scene.add(grp);EO.mgates.push(grp);MG16.grp=grp;",
    "scene.add(grp);EO.mgates.push(grp);MG16.grp=grp;grp.visible=era==='now';/*EV24*/")]
for a,b in R:
    if b in s: continue
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
if ver:
    m=re.search(r'(id="ver">)(v[\d.]+)(</div>)',s);assert m;s=s[:m.start(2)]+ver+s[m.end(2):]
open(dst,'w',encoding='utf8').write(s);print('ok',len(s))
