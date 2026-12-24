# python3 build.py live.html out.html [test-folder]: puts the FD20 block (fd20.js + fd20b.js) after EAT12, replacing an older FD20 block
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__));h=open(sys.argv[1],encoding='utf8').read()
h=re.sub(r"// ==== FD20 begin.*?// ==== FD20 end[^\n]*\n","",h,flags=re.S)
m="// ---- v10.160 BUY13 (user:";assert h.count(m)==1
blk="// ==== FD20 begin (foods and eating; made from tools/food-fd20 in the repository) ====\n"+open(here+'/fd20.js',encoding='utf8').read()+open(here+'/fd20b.js',encoding='utf8').read()+"// ==== FD20 end ====\n"
h=h.replace(m,blk+m)
# the balls and rings that stood for food on the street stalls are not built any more: FD20.stall lays out the real ones
def cut(a,b2=''):
    global h
    if h.count(a)==0:print('already',a[:50]);return
    assert h.count(a)==1,a[:60];h=h.replace(a,b2)
cut("G=new THREE.Group();G.position.set(p[0],0,p[1]);G.rotation.y=ry;scene.add(G);\n  // hide the generic cart","G=new THREE.Group();G.position.set(p[0],0,p[1]);G.rotation.y=ry;scene.add(G);(window.FDST||(window.FDST=[])).push([G,T.ck]);\n  // hide the generic cart")
cut("for(let q=0;q<6;q++){const s=cyl(.008,.5,stick,-.45+q*.08,Y+.32,-.35,G,4);s.rotation.x=.35;box(.05,.12,.02,fish,-.45+q*.08,Y+.22,-.42,G,false)}")
cut("for(let q=0;q<3;q++){const m=cyl(.05,.5,sundae,.35,Y+.06+q*.0,-.2-q*.13,G,8);m.rotation.z=Math.PI/2}")
cut("for(let q=0;q<6;q++)box(.12,.06,.06,fry,.18+(q%3)*.12,Y+.08,-.95+Math.floor(q/3)*.15,G,false)}","}")
cut("for(let q=0;q<3;q++)cyl(.13,.03,jeon,-.2+q*.2,Y+.07,.45+(q%2?.15:-.12),G,12);")
cut("cyl(.14,.02,jeon,-.25,Y+.03+q*.04,-.45,G,12)}","}")
cut("for(let q=0;q<5;q++)cyl(.05,.04,jeon,.15+(q%3)*.11,Y+.02,-.75-Math.floor(q/3)*.12,G,8)}","}")
cut("for(let q=0;q<3;q++){box(.18,.03,.18,bread,-.32+q*.32,Y+.07,.42,G,false);box(.16,.03,.14,egg,-.32+q*.32,Y+.07,.66,G,false)}")
cut("for(let q=0;q<6;q++)box(.16,.08,.1,wrap,-.3+(q%3)*.2,Y+.04+Math.floor(q/3)*.08,-.35,G,false);")
cut("for(let q=0;q<4;q++)box(.1,.03,.1,egg,.1+q*.1,Y+.11,-.8,G,false)}","}")
cut("for(let q=0;q<10;q++){const t=new THREE.Mesh(new THREE.TorusGeometry(.06,.025,5,10),kkwa);t.position.set(-.3+(q%5)*.15,Y+.05+Math.floor(q/5)*.06,.35+(q%2)*.2);t.rotation.set(Math.PI/2,0,q);G.add(t)}")
cut("for(let q=0;q<6;q++){const f=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),bung);f.scale.set(1.6,.4,1);f.position.set(-.25+(q%3)*.25,Y+.2,-.55+Math.floor(q/3)*.2);G.add(f)}")
cut("for(let q=0;q<6;q++)cyl(.1,.025,hot,-.3+(q%3)*.3,Y+.07,.3+Math.floor(q/3)*.3,G,12);")
cut("for(let q=0;q<5;q++)cyl(.09,.02,hot,.2,Y+.11+q*.022,-.5,G,12)}","}")
open(sys.argv[2],'w',encoding='utf8').write(h)
if len(sys.argv)>3:
    k='// ---------- loop ----------';assert h.count(k)==1
    t=h.replace(k,'window.__E=s=>eval(s);\n'+k).replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
    open(sys.argv[3]+'/index.html','w',encoding='utf8').write(t)
