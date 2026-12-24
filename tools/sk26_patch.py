import sys
f=sys.argv[1];o=sys.argv[2];s=open(f).read()
a=s.index('function walkersTick(dt,vis){const wet=');b=s.index('\n // friend mode: send the deck height',a)
old=s[a:b]
assert 'p.u=nu;p.g.position.set(x,DH,z)' in old
new=r'''function walkersTick(dt,vis){const wet=((window.WX8&&WX8.rain)||0)>.15;for(const p of S8)p.g.visible=vis&&!wet;
  // SK26 (user 2026-12-24: two people standing inside each other on the 서울로 deck): walkers now keep clear of each other and of
  // the two people sitting on the planter rims; a lane change is a sidestep (1.4 m/s), not a jump; nobody stops to look out where
  // someone already stands or sits
  const occ=(q,x,z,r)=>{for(const o of W)if(o!==q&&o.g.visible&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<r)return o;for(const o of S8)if(o.g.visible&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<r)return o;return null};
  for(const p of W){p.g.visible=vis;if(!vis)continue;if(window.SKWU)SKWU(p,wet);else if(p.um&&p.um.visible!==wet)p.um.visible=wet;
   if(p.lt==null)p.lt=p.lane;
   if(p.wait>0){p.wait-=dt;animate(p,0,dt);continue}
   const nu=p.u+p.dir*p.sp*dt;if(nu<2||nu>LEN-2){p.dir*=-1;p.wait=1+((p.u*7)%3);continue}
   {const dl=p.lane-p.lt;p.lt+=Math.sign(dl)*Math.min(Math.abs(dl),dt*1.4)}
   const a=along(nu),x=a.x-a.tz*p.lt,z=a.z+a.tx*p.lt;
   // stop for a while at a planter to look out, now and then; give way to the player
   if(Math.hypot(x-pos.x,z-pos.z)<1.1&&SKW.on){p.wait=.8;animate(p,0,dt);continue}
   const blk=(x,z)=>{for(const q of POTS)if(Math.hypot(x-q[0],z-q[1])<1.2)return true;for(const b of BIG)if(Math.hypot(x-b[0],z-b[1])<b[2]+.45)return true;return Math.hypot(x-LIFT[0],z-LIFT[1])<1.9};
   const side=()=>{const a0=along(p.u),q=p.g.position;q.x=a0.x-a0.tz*p.lt;q.z=a0.z+a0.tx*p.lt;q.y=DH;animate(p,.8,dt)};
   const ahead=along(nu+p.dir*.9),freeL=l=>!blk(a.x-a.tz*l,a.z+a.tx*l)&&!blk(ahead.x-ahead.tz*l,ahead.z+ahead.tx*l)&&!occ(p,ahead.x-ahead.tz*l,ahead.z+ahead.tx*l,.8);
   if(blk(x,z)){if(Math.abs(p.lane-p.lt)>.05){side();continue}const fl=[-2.75,0,2.75].filter(l=>l!==p.lane&&freeL(l));
    if((p.u|0)%5===0&&!occ(p,x,z,1.1)&&!p.lk){p.lk=1;p.wait=4+(p.u%4);p.g.rotation.y=Math.atan2(-a.tz*Math.sign(p.lane||1),a.tx*Math.sign(p.lane||1));continue}
    p.lk=0;p.lane=fl.length?fl[Math.floor(Math.random()*fl.length)]:(p.lane===0?2.75:0);side();continue}
   p.lk=0;
   // someone in the way: step into a free lane, else wait a moment
   const o=occ(p,ahead.x-ahead.tz*p.lt,ahead.z+ahead.tx*p.lt,.8)||occ(p,x,z,.7);
   if(o){if(Math.abs(p.lane-p.lt)>.05){side();continue}const fl=[-2.75,0,2.75].filter(l=>l!==p.lane&&freeL(l));if(fl.length){p.lane=fl[Math.floor(Math.random()*fl.length)];side();continue}p.wait=.4+Math.random()*.6;animate(p,0,dt);continue}
   p.u=nu;p.g.position.set(x,DH,z);p.g.rotation.y=Math.atan2(a.tx*p.dir,a.tz*p.dir);animate(p,p.sp,dt)}}
 SKW.sk26={W,S8};'''
s=s[:a]+new+s[b:]
open(o,'w').write(s)
print('ok')
