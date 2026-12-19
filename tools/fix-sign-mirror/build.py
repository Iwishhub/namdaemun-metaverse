import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
# 세로 간판(현대): 앞·뒤 면을 따로 만들어 놓고 재질을 양면으로 그려, 한쪽에서는 반대 면의 뒤(거울상)가 보였음 → 앞면만 그림
rep("vs.mesh(new THREE.MeshBasicMaterial({map:vAtlas.texture(),side:THREE.DoubleSide}));","vs.mesh(new THREE.MeshBasicMaterial({map:vAtlas.texture()}));")
# 한 장짜리 글자판: 뒤에서 볼 때 무늬를 좌우로 뒤집어 읽어, 어느 쪽에서 봐도 글자가 바로 읽히게
rep("function sign(text,bg,fg,w,h,parent,x,y,z,ry=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,512,Math.round(512*h/w))}));",
    "function readBack(mat){mat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\\n vec4 texelColor = texture2D( map, gl_FrontFacing ? vUv : vec2( 1.0 - vUv.x, vUv.y ) );\\n texelColor = mapTexelToLinear( texelColor );\\n diffuseColor *= texelColor;\\n#endif')};mat.customProgramCacheKey=()=>'readBack';return mat}\n"
    "function sign(text,bg,fg,w,h,parent,x,y,z,ry=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),readBack(new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,512,Math.round(512*h/w))})));")
rep("const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.5),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));m.position.set(0,1.05,.0);","const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.5),readBack(new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide})));m.position.set(0,1.05,.0);")
rep("const pl=new THREE.Mesh(new THREE.PlaneGeometry(.75,.75),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide}));hb.add(pl);","const pl=new THREE.Mesh(new THREE.PlaneGeometry(.75,.75),readBack(new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide})));hb.add(pl);")
# 1970 세로 간판: 두 장을 같은 방향으로 겹쳐 놓고 무늬만 뒤집어, 길 방향에 따라 한쪽이 거울상이었음 → 앞·뒤 면을 따로 만들고 앞면만 그림
rep("for(const sg of[-1,1]){const o=[q[0]+e.d[0]*sg*.02,q[1]+e.d[1]*sg*.02],A=[o[0]+e.n[0]*.15,o[1]+e.n[1]*.15],Bq=[o[0]+e.n[0]*1.0,o[1]+e.n[1]*1.0];const[ua,ub]=sg<0?[u[0],u[2]]:[u[2],u[0]];VB.quad([A[0],y0,A[1]],[Bq[0],y0,Bq[1]],[Bq[0],y1,Bq[1]],[A[0],y1,A[1]],[ua,u[1]],[ub,u[1]],[ub,u[3]],[ua,u[3]])}",
    "{const A=[q[0]+e.n[0]*.15,q[1]+e.n[1]*.15],Bq=[q[0]+e.n[0]*1.0,q[1]+e.n[1]*1.0];for(const[L,R]of[[A,Bq],[Bq,A]])VB.quad([L[0],y0,L[1]],[R[0],y0,R[1]],[R[0],y1,R[1]],[L[0],y1,L[1]],[u[0],u[1]],[u[2],u[1]],[u[2],u[3]],[u[0],u[3]])}")
rep("const vm=VB.mesh(new THREE.MeshLambertMaterial({map:at.texture(),side:THREE.DoubleSide}));","const vm=VB.mesh(new THREE.MeshLambertMaterial({map:at.texture()}));")
for x in sys.argv[4:]:exec(open(x,encoding='utf8').read())
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
