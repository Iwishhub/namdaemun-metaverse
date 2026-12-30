// hair and skirts trail a moment behind the dance: one damped spring per member, only worked out while she is on screen
function ds14Sway(P,dt){const U=P.dsU;if(!U||!P.g.visible||dt<=0)return;const g=P.g,b=P.b.position,c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y),x=g.position.x+b.x*c,z=g.position.z-b.x*s,y=g.position.y+b.y,r=g.rotation.y+P.head.rotation.y*.7+P.b.rotation.y,l=P.b.rotation.z,W=P.dsW||(P.dsW={x,y,z,r,l,o:[0,0,0],v:[0,0,0]});dt=Math.min(dt,.05);
 const e=1/dt,vx=(x-W.x)*e,vy=(y-W.y)*e,vz=(z-W.z)*e,vr=wrapA(r-W.r)*e,vl=(l-W.l)*e;W.x=x;W.y=y;W.z=z;W.r=r;W.l=l;if(Math.hypot(vx,vz)>9)return;
 const k=(v,m)=>Math.max(-m,Math.min(m,v)),T=[k(-(vx*c-vz*s)*.055+vr*.022+vl*.04,.11),k(-vy*.045,.07),k(-(vx*s+vz*c)*.045,.09)];
 for(let i=0;i<3;i++){W.v[i]+=((T[i]-W.o[i])*120-W.v[i]*11)*dt;W.o[i]+=W.v[i]*dt}
 U.uSwy.value.set(W.o[0],Math.max(-.02,W.o[1]*.8)+Math.abs(W.o[0])*.25,W.o[2]);U.uSwk.value.set(W.o[0]*.55,k(W.o[1]*.7,.04),W.o[2]*.45)}
// hooks into the new bodies: each time one of the four is put together or dressed, the look goes on; nothing of NB3 itself is changed
function ds14LookOn(){if(DS14.lk||typeof NB3==='undefined'||typeof NB3FACE==='undefined')return;DS14.lk=1;ds14Faces();const put=(k,v)=>{const m=/^star([0-3])_(near|far)$/.exec(k);if(m&&v&&v.G&&!v.ds14)try{if(!DS14.bn){DS14.bn={};v.ref.skeleton.bones.forEach((b,i)=>DS14.bn[b.name.replace('_1','')]=i)}ds14Style(v,+m[1],m[2]);v.ds14=1}catch(e){console.warn('ds14look',e)}return v};
 for(const k in NB3.packs)put(k,NB3.packs[k]);NB3.packs=new Proxy(NB3.packs,{set(t,k,v){t[k]=put(k,v);return true}})}
function ds14Look1(P,i){if(!DS14.lk)return;P.star=1;P.nb3g=ds14Gene(i);P.head.position.y-=.010;let v=null;Object.defineProperty(P,'nb3',{configurable:true,enumerable:true,get:()=>v,set:x=>{v=x;if(x)try{ds14Dress(P,x)}catch(e){console.warn('ds14dress',e)}}})}
