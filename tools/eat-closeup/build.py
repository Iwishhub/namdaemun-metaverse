# v10.125: insert the EAT11 block (eating close-up, hand food at the lips) and subdivide the ground plane.
# usage: python3 -I build.py <in.html> <out.html> <version label, e.g. v10.125 or v10.125-pub>
import sys,os,re
src,dst,ver=sys.argv[1],sys.argv[2],sys.argv[3]
s=open(src,encoding='utf-8').read()
add=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'eat11.v125.js'),encoding='utf-8').read()
k="// the button's labels follow the era"
g0="const ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),M('#686c6c'));"
assert s.count(k)==1 and s.count(g0)==1 and 'EAT11' not in s
s=s.replace(g0,"// v10.125: the ground is cut into 40 m tiles: as two 2400 m triangles its depth was too coarse near a low camera and it showed through the lawn (eating close-up)\nconst ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400,60,60),M('#686c6c'));")
s=s.replace(k,add+k)
s=re.sub(r'<div id="ver">[^<]*</div>','<div id="ver">'+ver+'</div>',s,count=1)
open(dst,'w',encoding='utf-8').write(s)
