import json,sys
F1='(window.F1=window.F1||npcs.find(n=>n.eb8&&n.eb8.id==="hf1"),F1.g.visible=true,F1)'
z='P.b.position.set(0,0,0);P.b.rotation.set(0,0,0);P.arms.forEach(a=>a.rotation.set(0,0,0));'
sets={'a':['walk1','clap','cheer','sit'],'b':['clap','cheer','selfie','behind']}
def code(k):
  if k.startswith('walk'): return z+"P.head.rotation.set(0,0,0);P.ph=%s;animate(P,1,0)"%(1.5 if k=='walk1' else 0.4)
  if k=='run': return z+"P.ph=1.5;animate(P,2,0)"
  if k=='sit': return "pose(P,'none',1);P.b.position.y=-.42;P.legs.forEach(l=>{l.rotation.x=-1.5;l.kn.rotation.x=1.5});P.arms.forEach(a=>{a.rotation.x=-.5;a.el.rotation.x=-.85})"
  ph={'bow':1.3,'wave':.3,'clap':.12}.get(k,.8)
  return "pose(P,'%s',%s)"%(k,ph)
who,s=sys.argv[1:3]
sh=[]
for k in sets[s]:
  c=code(k)
  for on,y in ((0,.5),(1,.5),(1,2.6)): sh.append([f"NB3.on={'true' if on else 'false'};"+c,y,2.5,.98])
print(json.dumps({"subj":'player' if who=='m' else F1,"out":f"/tmp/game/p_{who}{s}.jpg","shots":sh}))
