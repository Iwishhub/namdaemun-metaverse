# filmr.py TAG FROMbar TObar STEPbeats [side] [cols]: contact sheet from the open page, real easing
import sys,json,urllib.request,base64,io
from PIL import Image,ImageDraw
def ev(js):return urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8901/',json.dumps(dict(eval=js)).encode()),timeout=110).read().decode()
tag,a,b,st=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]);sd=float(sys.argv[5]) if len(sys.argv)>5 else 0;cols=int(sys.argv[6]) if len(sys.argv)>6 else 4
U=60/136
ev('''(()=>{const G=ds14Geo();__line({m:-1,set:1});DS14.props.children.forEach(o=>{const s=o.userData.s;const[x,z]=s>7?ds14At(G,0,0):Math.abs(s)===2?ds14At(G,-1.5,s*1.95):ds14At(G,-.5,s*3.35);o.position.set(x,0,z);o.rotation.y=G.ry});DS14.fx.lb=null;DS14.fx.on=0;window.__fu=%f;const f=ds14Spot;DS14.M.forEach((P,i)=>{const[x,z]=ds14Spot(i,Math.max(0,__fu),G);P.g.position.set(x,0,z);P.g.rotation.y=G.ry;P.dsq=null;P.dsu=null});
window.__fto=u=>{while(__fu<u){__fu+=1/60;DS14.M.forEach((P,i)=>{ds14Move(P,i,__fu,G,1/60);ds14Dance(P,i,__fu,G,G.ry);ds14Sway(P,1/60)});ds14Fx(1/60,__fu,G)}};
window.__fp=()=>{const w=window.__fw||640,h=window.__fh||430,C=new THREE.PerspectiveCamera(27,w/h,.1,800),r=G.ry+%f;C.position.set(G.x+Math.sin(r)*10.5,1.7,G.z+Math.cos(r)*10.5);C.lookAt(G.x,1.02,G.z);C.updateMatrixWorld();renderer.setPixelRatio(1);renderer.setSize(w,h,false);const oc=camera.position.clone();camera.position.copy(C.position);camera.updateMatrixWorld();renderer.render(scene,C);const u=renderer.domElement.toDataURL('image/jpeg',.9);camera.position.copy(oc);return u};return 1})()'''%(max(0,(a*4-3)*U),sd))
T=[];k=a*4
while k<b*4-1e-6:T.append(k);k+=st
rows=-(-len(T)//cols);W=Image.new('RGB',(cols*480,rows*322))
for i,k in enumerate(T):
    r=ev(f'(__fto({(k+.22)*U}),__fp())')
    if not r.startswith('data:'):print(r[:300]);break
    m=Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).resize((480,322)) if len(sys.argv)<8 else Image.open(io.BytesIO(base64.b64decode(r.split(',')[1])));ImageDraw.Draw(m).text((6,4),'%d.%.2g'%(k//4,k%4),fill=(255,255,0));(m.save(f'/tmp/w/t/r7/G_{tag}_{i}.jpg') if len(sys.argv)>7 else 0);W.paste(m.resize((480,322)),(i%cols*480,i//cols*322))
W.save(f'/tmp/w/t/r7/F_{tag}.jpg',quality=86)
