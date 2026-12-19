import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a));s=s.replace(a,b)
# 1) 후처리용 렌더 타깃의 깊이를 16비트에서 24비트로(먼 곳에서 가까운 면끼리 앞뒤가 뒤바뀌던 원인)
rep("rt=new THREE.WebGLMultisampleRenderTarget(sz.x,sz.y,o);rt.samples=4}else rt=new THREE.WebGLRenderTarget(sz.x,sz.y,o)}",
    "rt=new THREE.WebGLMultisampleRenderTarget(sz.x,sz.y,o);rt.samples=4}else rt=new THREE.WebGLRenderTarget(sz.x,sz.y,o);if(renderer.capabilities.isWebGL2||renderer.extensions.get('WEBGL_depth_texture'))rt.depthTexture=new THREE.DepthTexture(sz.x,sz.y,THREE.UnsignedIntType)}")
rep("rt=new THREE.WebGLMultisampleRenderTarget(w,h,o);rt.samples=4}\n  else{rt=new THREE.WebGLRenderTarget(w,h,o);if(line)rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType)}",
    "rt=new THREE.WebGLMultisampleRenderTarget(w,h,o);rt.samples=4}\n  else rt=new THREE.WebGLRenderTarget(w,h,o);\n  if(gl2||renderer.extensions.get('WEBGL_depth_texture'))rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);// 깊이 24비트(없으면 16비트라 먼 현판·기둥이 겹쳐 보임)")
# 2) 숭례문 현판을 가운데 기둥에서 조금 더 띄움
rep("p.position.set(s*3.75,y0+6.6,0);p.rotation.y=s*Math.PI/2;gate.add(p)}","p.position.set(s*3.84,y0+6.6,0);p.rotation.y=s*Math.PI/2;gate.add(p)}")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
