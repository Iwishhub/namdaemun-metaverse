import sys
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read();blk=open('/home/user/s1/st1.js',encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep("let PR=Math.min(devicePixelRatio,COARSE?1.5:2);renderer.setPixelRatio(PR);","let PR=Math.min(devicePixelRatio,COARSE?1.5:2);renderer.setPixelRatio(PR);renderer.__base=renderer.render.bind(renderer);")
rep("\nfunction tick(){requestAnimationFrame(tick);","\n"+blk+"\nfunction tick(){requestAnimationFrame(tick);")
rep("SAFE(()=>env9Tick(dt,t));","SAFE(()=>env9Tick(dt,t));SAFE(()=>st1Tick(dt));")
rep("pl.material.map=tex(c,1,1);pl.material.color.set('#ffffff');pl.material.needsUpdate=true}}","pl.material.map=tex(c,1,1);pl.material.color.set('#ffffff');if(!/[#&]env=old/.test(location.hash)&&localStorage.getItem('ndm-env')!=='old'){pl.material.polygonOffset=true;pl.material.polygonOffsetFactor=2;pl.material.polygonOffsetUnits=4}pl.material.needsUpdate=true}}")
v=sys.argv[3] if len(sys.argv)>3 else None
if v:
    a,b=v.split(':');rep('<div id="ver">%s</div>'%a,'<div id="ver">%s</div>'%b)
open(out,'w',encoding='utf8').write(s)
