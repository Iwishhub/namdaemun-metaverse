import sys
src,out,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
fl=open('/home/user/fx5/fl11.js',encoding='utf8').read()
rep("function buildInteriors(){const IM=c=>new THREE.MeshLambertMaterial({color:c});",fl+"function buildInteriors(){const IM=c=>new THREE.MeshLambertMaterial({color:c});")
# 꽃상가 진열창: 맑은 유리, 낮은 창턱(바닥 가까이 놓인 꽃이 골목에서 보이게). 다른 가게는 그대로.
rep("const wx0=doorX+dw/2,wx1=L/2;put(wx1-wx0,.85,.18,wallM,(wx0+wx1)/2,.43,.1);",
    "const wx0=doorX+dw/2,wx1=L/2,fl=b.glass==='flower'&&FL11.on,kh=fl?.3:.85,gH=2.65-kh;put(wx1-wx0,kh,.18,wallM,(wx0+wx1)/2,kh/2,.1);")
rep("put(bw-.08,1.8,.05,frost,cx,1.75,.1);put(.08,1.85,.1,frameM,wx0+bw*k,1.75,.1)}",
    "put(bw-.08,gH,.05,fl?(FL11.glass||(FL11.glass=new THREE.MeshLambertMaterial({color:'#dff0f5',transparent:true,opacity:.14,depthWrite:false}))):frost,cx,kh+gH/2,.1);put(.08,gH+.05,.1,frameM,wx0+bw*k,kh+gH/2,.1)}")
rep("put(.08,1.85,.1,frameM,wx1,1.75,.1);put(wx1-wx0,.08,.1,frameM,(wx0+wx1)/2,.86,.1);","put(.08,gH+.05,.1,frameM,wx1,kh+gH/2,.1);put(wx1-wx0,.08,.1,frameM,(wx0+wx1)/2,kh+.01,.1);")
rep("else if(b.glass==='flower'){\n   const cols=","else if(b.glass==='flower'&&FL11.on){fl11Flower({G,L,hall,inZ,put,ppl,IM,toFront,toBack,wx0})}\n  else if(b.glass==='flower'){\n   const cols=")
a,b=ver.split(':');x='<div id="ver">%s</div>';rep(x%a,x%b)
open(out,'w',encoding='utf8').write(s)
