// colours of the four on stage: hair root is DSM.hair, tip = what the ends fade to; and small things worn on head and neck
const DSTIP=[['#ffc9c4',1.62,1.30],['#d9f3a6',1.66,1.53],['#ffd9a0',1.62,1.42],['#6f5bd6',1.60,1.16]];
function ds14Tint(i){const a=new THREE.Color(DSM[i].hair),b=new THREE.Color(DSTIP[i][0]),r=[b.r/a.r,b.g/a.g,b.b/a.b],[,hi,lo]=DSTIP[i];return(q,tag)=>{const k=.85*DSH.ss(hi,lo,q.y);return r.map(v=>1+(v-1)*k)}}
const DSGEM=(()=>{const V=THREE.Vector3;
 function add(M,g,m,col){g=g.index?g:g;const p=g.attributes.position,n=g.attributes.normal,b=M.p.length/3,v=new V(),N=new THREE.Matrix3().getNormalMatrix(m),c=new THREE.Color(col);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);M.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N).normalize();M.n.push(v.x,v.y,v.z);M.c.push(c.r,c.g,c.b);M.g.push(M.tag||0)}const I=g.index?g.index.array:[...Array(p.count).keys()];for(const i of I)M.i.push(i+b);}
 const at=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(new V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new V(sx||1,sy||sx||1,sz||sx||1));
 const ball=(w,h)=>new THREE.SphereGeometry(1,w||8,h||6);
 // a flat drop from the origin along +y: petals, leaves, wings
 const drop=(L,W,T,k)=>{const g=ball(8,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=(y+1)/2,w=Math.sin(Math.PI*Math.pow(t,k||1));p.setXYZ(i,p.getX(i)*0+Math.sign(p.getX(i))*Math.abs(p.getX(i))*W*(.35+.65*w),t*L,p.getZ(i)*T)}g.computeVertexNormals();return g};
 return{add,at,ball,drop}})();
function ds14Gems(i,M){const{add,at,ball,drop}=DSGEM,mul=(a,b)=>a.clone().multiply(b),W=(x,y,z,yaw,roll)=>at(x,y,z,0,yaw,roll||0);
 // where things sit on the hair: her left, over the ear, looking half forward
 const side=(d,y,o,roll)=>{const q=DSH.at(d,y,o);return at(q.x,q.y,q.z,-.12,d*Math.PI/180,roll||0)};
 const flower=(B,s,c,c2)=>{for(let k=0;k<5;k++)add(M,drop(.026*s,.0135*s,.0045*s,.8),mul(B,mul(at(0,0,.004*s,0,0,k/5*Math.PI*2),at(0,0,0,.38,0,0))),c);add(M,ball(7,5),mul(B,at(0,0,.007*s,0,0,0,.0065*s,.0065*s,.0045*s)),c2)};
 const ear=(f)=>{for(const s of[1,-1])f(s,s*.1235,1.600,-.010)};
 if(i===0){flower(side(66,1.722,.024,.2),1.25,'#ffb3cb','#ffe28a');flower(side(77,1.690,.022,-.3),.95,'#fff1f4','#ffd05e');flower(side(60,1.694,.022,.6),.7,'#ff86ad','#ffe28a');
  ear((s,x,y,z)=>{add(M,ball(7,5),at(x,y-.004,z,0,0,0,.0062),'#fff6ee');add(M,ball(7,5),at(x*1.01,y-.026,z,0,0,0,.0085,.0095,.0085),'#ffb3cb')})}
 if(i===1){const B=side(62,1.712,.022,-.5);add(M,drop(.050,.0145,.005),mul(B,at(0,0,0,.25,0,-.75)),'#8fd23c');add(M,drop(.050,.0145,.005),mul(B,at(0,0,0,.25,0,.75)),'#c4ec5a');add(M,ball(7,5),mul(B,at(0,0,.004,0,0,0,.0075)),'#ffffff');
  ear((s,x,y,z)=>{add(M,ball(7,5),at(x,y-.004,z,0,0,0,.005),'#f4cf63');add(M,drop(.024,.0075,.003),at(x*1.01,y-.012,z,Math.PI,.2*s,.35*s),'#8fd23c');add(M,drop(.024,.0075,.003),at(x*1.01,y-.012,z,Math.PI,.2*s,-.35*s),'#c4ec5a')})}
 if(i===2){M.tag=2;const g=new THREE.TorusGeometry(.030,.0145,7,14),p=g.attributes.position;for(let k=0;k<p.count;k++){const a=Math.atan2(p.getY(k),p.getX(k));p.setZ(k,p.getZ(k)*(1+.35*Math.sin(a*9)))}g.computeVertexNormals();add(M,g,at(0,1.766,-.158,-.85,0,0),'#ff8a3c');M.tag=0;
  {const B=side(58,1.716,.020,0);for(let k=0;k<8;k++)add(M,drop(.013,.0042,.003),mul(B,mul(at(0,0,.002,0,0,k/8*Math.PI*2),at(0,.013,0))),'#ffc23a');add(M,ball(9,6),mul(B,at(0,0,.003,0,0,0,.0125,.0125,.005)),'#ff9d2e')}
  ear((s,x,y,z)=>{const g=new THREE.TorusGeometry(.0135,.0022,5,14);add(M,g,at(x*1.015,y-.020,z,0,1.2*s,0),'#f7c948')})}
 if(i===3){const B=side(60,1.716,.024,.25);for(const s of[1,-1]){add(M,drop(.046,.018,.0035,.75),mul(B,at(0,.002,0,.45,.35*s,-.95*s)),'#8f7bf2');add(M,drop(.032,.013,.0035,.75),mul(B,at(0,-.002,0,.45,.35*s,-2.05*s)),'#cdbcff')}add(M,ball(6,6),mul(B,at(0,0,.004,0,0,0,.0035,.016,.0035)),'#f4cf63');
  ear((s,x,y,z)=>{add(M,ball(6,5),at(x,y-.004,z,0,0,0,.0048),'#f4cf63');add(M,ball(5,6),at(x*1.01,y-.026,z,0,0,0,.0016,.018,.0016),'#f4cf63');add(M,ball(7,6),at(x*1.01,y-.047,z,0,0,0,.0062,.0085,.0062),'#8f7bf2')})}
}
// the place on those skirts at an angle (0 = front) and height, o = off the cloth
function ds14SkAt(a,y,o){const t=Math.max(0,Math.min(1.1,(1.066-y)/.461)),e=DSH.ss(0,.35,t),wx=.144+.044*e+.066*t*t+.010*t+(o||0),wz=.118+.026*e+.066*t*t+.010*t+(o||0);return new THREE.Vector3(wx*Math.sin(a),y,.024*(1-DSH.ss(0,.5,t))-.004+wz*Math.cos(a))}
// each one's own outline from the side and the back: a lace hem and a bow, leaf petals over the skirt, coat tails, a butterfly bow with long ribbons
function ds14Kit(i,M,lod){const V=THREE.Vector3,lo=lod!=='near',C=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
 // a sheet of cloth f(u,v) with an edge of another colour and a lining
 const sheet=(f,nu,nv,c,edge,lin,eu,ev,tag)=>{const U=[],W=[];const st=(n,e,both)=>{const L=e?both?[0,e,e+.0001]:[]:[0];const a=e&&both?e:0,b=1-(e||0),k=[];if(e&&both)k.push([0,1],[e,1],[e,0]);else k.push([0,0]);for(let j=1;j<n;j++)k.push([a+(b-a)*j/n,0]);if(e)k.push([b,0],[b,1],[1,1]);else k.push([1,0]);return k};
  const Us=st(nu,eu,1),Vs=st(nv,ev,0),A=Us.length,B=Vs.length,P=[],K=[];for(const[u,p]of Us)for(const[v,q]of Vs){P.push(f(u,v));K.push(p||q?edge:c)}
  const N=P.map(()=>new V()),I=[],x=new V(),z=new V();for(let a=0;a<A-1;a++)for(let b=0;b<B-1;b++){const s=a*B+b;I.push(s,s+1,s+B,s+B,s+1,s+B+1)}
  // smooth light from the sheet as a whole, not from its narrow edge strips
  const h=.02;let n=0;for(const[u]of Us)for(const[v]of Vs){const u0=Math.max(0,u-h),u1=Math.min(1,u+h),v0=Math.max(0,Math.min(.94,v-h)),v1=Math.min(1,v0+2*h);x.copy(f(u,v1)).sub(f(u,v0));z.copy(f(u1,v0)).sub(f(u0,v0));N[n].crossVectors(x,z).normalize();const p=P[n];if(N[n].x*p.x+N[n].z*(p.z+.0)<0)N[n].negate();n++}
  // front faces must look the way the light does
  x.subVectors(P[1],P[0]);z.subVectors(P[B],P[0]);x.cross(z);if(x.dot(N[B+1])<0)for(let t=0;t<I.length;t+=3){const q=I[t+1];I[t+1]=I[t+2];I[t+2]=q}
  const put=(d,sg,col)=>{const b=M.p.length/3;P.forEach((p,j)=>{M.p.push(p.x-N[j].x*d,p.y-N[j].y*d,p.z-N[j].z*d);M.n.push(N[j].x*sg,N[j].y*sg,N[j].z*sg);const k=col||K[j];M.c.push(...k);M.g.push(sg<0?9:tag)});for(let t=0;t<I.length;t+=3)sg>0?M.i.push(I[t]+b,I[t+1]+b,I[t+2]+b):M.i.push(I[t]+b,I[t+2]+b,I[t+1]+b)};
  put(0,1);put(.0035,-1,lin)};
 const{add,at,ball,drop}=DSGEM,mul=(a,b)=>a.clone().multiply(b),R=Math.PI/180;
 // a bow behind the waist: loops and long tails
 const bow=(y,z,s,c,c2,len)=>{M.tag=31;for(const k of[1,-1]){const g=ball(lo?6:10,lo?5:8),p=g.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),w=.35+.65*(x+1)/2;p.setXYZ(j,(x+1)*.052*s,p.getY(j)*.044*s*w,p.getZ(j)*.018*s*(1.2-.3*x))}g.computeVertexNormals();add(M,g,at(0,y,z-.012,0,.35*k+(k<0?Math.PI:0),k*.22),c)}add(M,ball(8,6),at(0,y,z-.018,0,0,0,.017*s,.021*s,.014*s),c2);
  for(const k of[1,-1])sheet((u,v)=>new V(k*(.010+(.016+.030*v)*u*s+.050*v*s),y-.010-(len+(k>0?.02:0))*v+.018*Math.abs(u-.5)*2*v-.018*v,z-.006-.055*Math.sin(v*1.7)-.006*Math.sin(v*9)),lo?1:2,lo?4:7,C(c),C(c2),C(c2),0,0,31);M.tag=0};
 if(i===0){const n=lo?40:72;sheet((u,v)=>{const a=(u-.5)*Math.PI*2,q=ds14SkAt(a,.622-.046*v,-.006+.006*v);const w=(.004+.005*v)*Math.sin(a*36);q.x+=Math.sin(a)*w;q.z+=Math.cos(a)*w;return q},n,2,C('#f3e9e6'),C('#f7bfd0'),C('#d8c9c8'),0,.3,30);bow(1.028,-.122,1.12,'#f29ab8','#d9587f',.30)}
 if(i===1){const L=[[74,.80,0],[-74,.80,0],[126,.755,1],[-126,.755,1],[180,.735,0]];for(const[d,tip,k]of L)sheet((u,v)=>{const w=31*(v<.45?.72+.28*Math.sin(v/.45*Math.PI/2):Math.pow(Math.max(0,1-Math.pow((v-.45)/.55,2)),.62));return ds14SkAt((d+(u-.5)*2*w)*R,1.032-(1.032-tip)*v,.007+.026*v*v+(k?0:.004)-.004*Math.cos((u-.5)*Math.PI*2))},lo?4:8,lo?4:8,C(k?'#6fce84':'#a3dc5e'),C(k?'#3f9f5a':'#63b03c'),C('#4f9f6d'),.10,0,30)}
 if(i===2){for(const s of[1,-1])sheet((u,v)=>{const a=(180-s*(3+63*u))*R,h=.600+.33*Math.pow(u,1.7)+.03*(1-u)*(1-u),y=1.040-(1.040-h)*v,t=(1.04-y)/.44,wx=.148+.030*DSH.ss(0,.45,t)+.022*t,wz=.112+.034*DSH.ss(0,.4,t)+.036*t;return new V(wx*Math.sin(a)+s*.004*v,y,-.004+wz*Math.cos(a))},lo?4:9,lo?4:8,[.165,.190,.330],[.93,.72,.32],[.90,.50,.16],.055,.05,31);
  // two gold cords from the shoulder to the chest are left to the shader; two buttons at the back of the waist
  M.tag=31;for(const s of[1,-1])add(M,ball(7,5),at(s*.045,1.035,-.122,0,0,0,.0085,.0085,.005),'#f2c14e');M.tag=0}
 if(i===3){const B=at(0,1.040,-.128);M.tag=31;for(const s of[1,-1]){add(M,drop(.185,.062,.010,.72),mul(B,at(0,0,-.012,.28,0,-s*1.02)),'#b7a2f7');add(M,drop(.105,.033,.012,.75),mul(B,at(s*.012,.004,-.020,.28,0,-s*1.02)),'#efe7ff');add(M,drop(.135,.050,.010,.72),mul(B,at(0,-.004,-.012,.18,0,-s*2.02)),'#8d78e6')}add(M,ball(8,8),mul(B,at(0,-.004,-.022,0,0,0,.011,.034,.011)),'#f2c865');M.tag=0;
  for(const k of[1,-1])sheet((u,v)=>new V(k*(.004+(.014+.026*v)*u+.052*v),1.025-(k>0?.42:.37)*v+.022*Math.abs(u-.5)*2*v,-.134-.050*Math.sin(v*1.6)-.007*Math.sin(v*8)),lo?1:2,lo?4:8,C('#a690f2'),C('#6e56cf'),C('#6e56cf'),0,.12,31)}
}
// a short pleated skirt for 벚 and 새싹 (the pack's narrow one is taken out)
function ds14Skirt(M,lod,i){const V=THREE.Vector3,A=lod==='near'?96:60,B=lod==='near'?9:6,P=[],I=[],np=lod==='near'?24:15;for(let i=0;i<=A;i++){const a=i/A*Math.PI*2,sa=Math.sin(a),ca=Math.cos(a),pl=((i/A*np)%1),f=pl<.5?pl*2:2-pl*2;for(let j=0;j<=B;j++){const t=j/B,y=1.066-(1.066-.605)*t,e=DSH.ss(0,.35,t),wx=.144+.044*e+.066*t*t+.010*t,wz=.118+.026*e+.066*t*t+.010*t,zc=.024*(1-DSH.ss(0,.5,t))-.004,r=1+(f-.5)*(i?0:.085)*Math.min(1,t*1.6)+(i?.030*Math.cos(a*8)*t*t:0);P.push(new V(wx*sa*r,y+(ca<-.2?.006*t:0),zc+wz*ca*r))}}
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}const b=M.p.length/3,n=new Float32Array(P.length*3),x=new V(),z=new V();for(let t=0;t<I.length;t+=3){x.subVectors(P[I[t+1]],P[I[t]]);z.subVectors(P[I[t+2]],P[I[t]]);x.cross(z);for(let k=0;k<3;k++)for(let j=0;j<3;j++)n[I[t+k]*3+j]+=x.getComponent(j)}
 for(let j=0;j<=B;j++)for(let q=0;q<3;q++){const u=j*3+q,w=(A*(B+1)+j)*3+q,s=n[u]+n[w];n[u]=n[w]=s}
 P.forEach((q,i)=>{x.set(n[i*3],n[i*3+1],n[i*3+2]).normalize();z.set(q.x,.03,q.z).normalize();x.lerp(z,.45).normalize();M.p.push(q.x,q.y,q.z);M.n.push(x.x,x.y,x.z);M.c.push(1,1,1);M.g.push(20)});for(const i of I)M.i.push(i+b);
 if(lod!=='near'){const c=M.p.length/3;P.forEach(q=>{const l=Math.hypot(q.x,q.z)||1;M.p.push(q.x*.985,q.y+.002,q.z*.985);M.n.push(-q.x/l,-.2,-q.z/l);M.c.push(.55,.55,.55);M.g.push(9)});for(let t=0;t<I.length;t+=3)M.i.push(I[t]+c,I[t+2]+c,I[t+1]+c)}}
