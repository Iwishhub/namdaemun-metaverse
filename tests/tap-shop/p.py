import sys
src,dst,ver,old=sys.argv[1:5]
s=open(src).read()
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70];s=s.replace(a,b)
a="else{let best=null,bd=10;for(const s of shops){if((s.era8||'now')!==era)continue;const d=Math.hypot(s.px-p.x,s.pz-p.z);if(d<bd){bd=d;best=s}}for(const f of FEAT){if(!inEra(f)||f.px==null)continue;const d=Math.hypot(f.px-p.x,f.pz-p.z);if(f.person&&d>1.2)continue;if(d<bd){bd=d;best={f}}}"
b="else{/* v10.148 (user: tapping the middle of an empty street opened a shop's card): a shop, stall or place opens only when what you tapped is it on screen */let best=pick11(e.clientX,e.clientY,hit);"
rep(a,b)
fn=r"""// v10.148 PK11: what a tap on the 3D view opens. Before, the nearest shop or place within 10 m of where the tap met the ground opened,
// so tapping an empty street opened some shop. Now each shop, stall and place has a spot you can see (the shop front on its wall,
// the stall, the floating pin of a place), and it opens only if the tap lands on that spot on screen (a margin that grows as it gets closer,
// never less than a fingertip), it is not hidden behind a building, and the ground or wall you hit is right by it.
function pick11(cx,cy,hit){const v=_pk10,cam=camera.position,f=2*Math.tan((camera.fov||60)*Math.PI/360),H=innerHeight,W=innerWidth,fing=COARSE?26:16,hp=hit&&hit.point,hd=hit?hit.distance:1e9,onWall=hit&&hit.object!==ground;let best=null,bs=1e9;
 const tryIt=(o,x,y,z,rw,near)=>{const dc=Math.hypot(x-cam.x,y-cam.y,z-cam.z);if(dc>70)return;if(onWall&&hd<dc-2.5)return;v.set(x,y,z).project(camera);if(v.z>1)return;const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H,rp=Math.max(fing,rw*H/(f*dc)),dp=Math.hypot(cx-sx,cy-sy);
  const ok=dp<=rp||(hp&&Math.hypot(hp.x-x,hp.z-z)<=near);if(!ok)return;const sc=dp/rp;if(sc<bs){bs=sc;best=o}};
 for(const s of shops){if((s.era8||'now')!==era)continue;let x=s.px,z=s.pz;if(s.edge&&!s.stall&&!s.eraStall){x-=s.edge.n[0]*1.7;z-=s.edge.n[1]*1.7}tryIt(s,x,s.stall||s.eraStall?1:1.6,z,s.stall||s.eraStall?.9:1.3,s.stall||s.eraStall?1.2:(onWall?1.8:0))}
 for(const mk of markers){const F=mk.userData.f;if(!F||!mk.visible||!inEra(F)||F.person)continue;tryIt({f:F},mk.position.x,mk.position.y,mk.position.z,.9,0)}
 for(const F of FEAT){if(!inEra(F)||F.px==null||F.person)continue;if(hp&&Math.hypot(hp.x-F.px,hp.z-F.pz)<1.6)tryIt({f:F},F.px,.5,F.pz,1.2,1.6)}
 return best}
"""
k="const ray=new THREE.Raycaster(),mv=new THREE.Vector2();"
rep(k,fn+k)
rep('<div id="ver">'+old+'</div>','<div id="ver">'+ver+'</div>')
open(dst,'w').write(s);print('ok')
