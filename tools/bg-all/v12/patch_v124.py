import sys,re,os
# patch_v124.py <index.html> <out> [ver] : v12.4 준비 두 가지(배경팀)
#  1) 벽 간판(signLayer, 1950·1970년대): 뒷면은 그리지 않는다. 카메라가 건물 안쪽으로 들어가면 간판 뒷면이 좌우 뒤집힌 글자로 보였다(종합 점검 1950-17 '군복 수선').
#     네모의 꼭짓점 순서를 벽 바깥쪽이 앞면이 되게 맞추고 재질을 앞면만 그리게 함. 되돌리기 #sign=old
#  2) PS28 구간(ps28.js)을 tick 바로 앞에: 밤 연못 물의 흰 반사 줄이기. 끄기 #ps=old
src,out=sys.argv[1],sys.argv[2];ver=sys.argv[3] if len(sys.argv)>3 else None;d=os.path.dirname(os.path.abspath(__file__))
s=open(src,encoding='utf8').read();n0=len(s)
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
if 'sign=old' in s: print('1 already patched')
else:
    rep("B.quad(off(s0,n,opt.o,opt.y0+tilt),off(s1,n,opt.o,opt.y0-tilt),off(s1,n,opt.o,opt.y1-tilt),off(s0,n,opt.o,opt.y1+tilt),[u0,r[1]],[u1,r[1]],[u1,r[3]],[u0,r[3]])});",
        "/* v12.4: the face that looks away from the wall is the front (the back is not drawn; from inside a building the words were mirrored). Old way: #sign=old */const qa=off(s0,n,opt.o,opt.y0+tilt),qb=off(s1,n,opt.o,opt.y0-tilt),qc=off(s1,n,opt.o,opt.y1-tilt),qd=off(s0,n,opt.o,opt.y1+tilt);if(fl)B.quad(qa,qb,qc,qd,[u0,r[1]],[u1,r[1]],[u1,r[3]],[u0,r[3]]);else B.quad(qb,qa,qd,qc,[u1,r[1]],[u0,r[1]],[u0,r[3]],[u1,r[3]])});")
    rep("const m=B.mesh(new THREE.MeshLambertMaterial({map:at.texture(),side:THREE.DoubleSide}));scene.remove(m);grp.add(m)}\nfunction awnLayer(",
        "const m=B.mesh(new THREE.MeshLambertMaterial({map:at.texture(),side:/[#&]sign=old/.test(location.hash)?THREE.DoubleSide:THREE.FrontSide}));scene.remove(m);grp.add(m)}\nfunction awnLayer(")
js=open(d+'/ps28.js',encoding='utf8').read();a='// ========== PS28: ';b='// ========== PS28 end ==========\n';assert js.startswith(a) and js.count(b)==1
k='\nfunction tick(){requestAnimationFrame(tick);';assert s.count(k)==1
if a in s:
    i=s.index(a);j=s.index(b)+len(b);s=s[:i]+js+s[j:]
else: s=s.replace(k,'\n'+js+k)
assert s.index('// ========== PK25 end')<s.index(a)<s.index(k)
if ver:
    m=re.search(r'(id="ver">)(v[\d.]+)(</div>)',s);assert m;s=s[:m.start(2)]+ver+s[m.end(2):]
open(out,'w',encoding='utf8').write(s);print('ok',len(s)-n0)
