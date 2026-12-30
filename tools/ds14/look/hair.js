// ---- drawn hair of the four: a smooth cap, a curtain at the back and a few broad locks, made here from numbers (no file to load)
const DSH=(()=>{const V=(x,y,z)=>new THREE.Vector3(x,y,z),R=Math.PI/180,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const Y0=1.655,TOP=.156,ZC=-.018;
// a point on the shell of hair: azimuth (0 = forehead, 90 = her left), height, distance from the shell
function at(d,y,o){const t=d*R,u=(y-Y0)/TOP,k=u>0?Math.sqrt(Math.max(0,1-Math.min(1,u)**2)):1,e=Math.pow(k,.92),cz=Math.cos(t),a=.1315*e+o*(.3+.7*e),c=(cz>0?.1475:.164)*e+o*(.3+.7*e);return V(a*Math.sin(t),y+o*(1-e)*.9,ZC+c*cz)}
function Mesh(){return{p:[],n:[],c:[],i:[],g:[]}}
const mid=V(0,1.64,-.02);
// k: how much the light follows the big round shape of the head instead of the single lock
function put(M,P,I,col,k,tag,E){const b=M.p.length/3,n=new Float32Array(P.length*3),A=V(0,0,0),B=V(0,0,0);for(let t=0;t<I.length;t+=3){const x=P[I[t]],y=P[I[t+1]],z=P[I[t+2]];A.subVectors(y,x);B.subVectors(z,x);A.cross(B);for(const j of[I[t],I[t+1],I[t+2]]){n[j*3]+=A.x;n[j*3+1]+=A.y;n[j*3+2]+=A.z}}
 P.forEach((q,i)=>{A.set(n[i*3],n[i*3+1],n[i*3+2]).normalize();B.copy(q).sub(mid);B.y=Math.max(B.y,-.02+(q.y-1.64)*.12);B.x/=1;B.normalize();const e=E?E[i]:0;if(e)A.copy(B);else if(A.dot(B)>-.2)A.lerp(B,k).normalize();M.p.push(q.x,q.y,q.z);M.n.push(A.x,A.y,A.z);const c=typeof col==='function'?col(q,i):col,u=M.tint?M.tint(q,tag):[1,1,1],h=E?1-.20*e:1;M.c.push(c*u[0]*h,c*u[1]*h,c*u[2]*h);M.g.push(tag||0)});for(const i of I)M.i.push(i+b)}
// one lock: through the points [azimuth, height, distance], w = half width along it, th = thickness
function lock(M,L,w,th,o){o=o||{};const C=new THREE.CatmullRomCurve3(L.map(q=>q.isVector3?q:at(...q)),false,'centripetal'),n=M.lo?Math.max(5,Math.ceil((o.n||9)*.62)):o.n||9,N=M.lo?5:8,P=[],I=[],E=[],T=V(0,0,0),O=V(0,0,0),S=V(0,0,0),c=V(0,0,0);
 for(let j=0;j<=n;j++){const t=j/n;C.getPointAt(t,c);C.getTangentAt(t,T);if(o.mid)O.copy(c).sub(o.mid);else{const f=1-ss(1.42,1.56,c.y);O.set(c.x*(1-.75*f),c.y-Math.min(c.y,1.70),c.z+.02+.42*f)};O.addScaledVector(T,-O.dot(T)).normalize();S.crossVectors(T,O).normalize();if(o.tw){const a=o.tw*t;const s=S.clone().multiplyScalar(Math.cos(a)).addScaledVector(O,Math.sin(a));O.crossVectors(S,T).normalize();S.copy(s);O.crossVectors(S,T)}
  const f=o.prof?o.prof(t):t<.4?.62+.38*Math.sin(t/.4*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((t-.4)/.6,2.1)),.75),W=Math.max(.0006,w*f),H=Math.max(.0005,th*Math.min(1,f*1.15));
  for(let k=0;k<N;k++){const a=k/N*2*Math.PI,x=Math.cos(a),y=Math.sin(a);P.push(c.clone().addScaledVector(S,W*x).addScaledVector(O,H*(y>0?y:y*.25)-.18*W*x*x*(o.curl==null?1:o.curl)));E.push(y>.3?0:y>-.1?.55:1)}}
 for(let j=0;j<n;j++)for(let k=0;k<N;k++){const a=j*N+k,b=j*N+(k+1)%N,q=a+N,e=b+N;I.push(a,b,q,b,e,q)}
 put(M,P,I,o.col||1,o.k==null?.72:o.k,o.tag,E)}
// cap and curtain. hem(d): height at which the hair ends at this azimuth (+-180 = back)
function shell(M,o){const A=M.lo?Math.round((o.A||56)*.62):o.A||56,B=M.lo?Math.round((o.B||14)*.6):o.B||14,P=[],I=[],Ps=[];for(let i=0;i<=A;i++){const d=-180+360*i/A,h=o.hem(d),s=o.strand?o.strand(d):0;for(let j=0;j<=B;j++){const t=j/B;let q;const top=Y0+TOP-.0008,e0=Math.min(1,Math.max(0,(h-Y0)/TOP));if(h>=Y0){const a0=Math.asin(e0),a=Math.PI/2-(Math.PI/2-a0)*t;q=at(d,Y0+TOP*Math.sin(a)*.9999,s*.4*t)}else{const m=o.m||.45;if(t<=m){const a=Math.PI/2*(1-t/m);q=at(d,Y0+TOP*Math.sin(a)*.9999,s*.5*(t/m)**2)}else{const v=(t-m)/(1-m),y=Y0-(Y0-h)*v,g=o.fall(y,d,v);q=at(d,Y0,0);q.y=y;q.x=q.x*g[0]+g[2]*Math.sign(q.x);q.z=(q.z-ZC)*g[1]+ZC+g[3];const l=Math.hypot(q.x,q.z-ZC)||1,r=s*(.5+.9*v);q.x+=q.x/l*r;q.z+=(q.z-ZC)/l*r}}P.push(q)}}
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}put(M,P,I,o.col||1,o.k==null?.6:o.k,o.tag);
 // the inner side, a little darker, so a gap never shows the sky
 const Q=P.map((q,x)=>{const l=Math.hypot(q.x,q.z-ZC)||1,f=.010*(1-(x%(B+1))/B*.6);return V(q.x-q.x/l*f,q.y-.004,q.z-(q.z-ZC)/l*f)}),J=[];for(let t=0;t<I.length;t+=3)J.push(I[t],I[t+2],I[t+1]);put(M,Q,J,.62,.3,9)}
return{at,lock,shell,Mesh,put,V,cl,ss,R}})();
