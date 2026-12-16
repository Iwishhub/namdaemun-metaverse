// CHAR11 core: seeded random, signed distance functions, smooth blends and a Surface Nets polygonizer.
// Everything a character is made of (body, head, hands, hair, clothes) is described as one continuous signed
// distance field, then turned into a mesh, so no part is a bare cylinder or sphere with visible seams.
(function(G){
const C={};
// ---- seeded random (mulberry32): the same seed always rebuilds the same person ----
C.rng=seed=>{let a=(typeof seed==='string'?[...seed].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7):seed|0)>>>0;
 const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.r=(a,b)=>a+(b-a)*f();f.pick=A=>A[Math.floor(f()*A.length)];f.n=()=>{let u=0;for(let i=0;i<4;i++)u+=f();return(u-2)/.58};return f};
C.clamp=(x,a,b)=>x<a?a:x>b?b:x;C.lerp=(a,b,t)=>a+(b-a)*t;C.sstep=(a,b,x)=>{const t=C.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
// ---- vectors as plain arrays ----
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
Object.assign(C,{sub,add,mul,dot,len,nrm,cross});
// ---- blends ----
C.smin=(a,b,k)=>{if(k<=0)return Math.min(a,b);const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
C.smax=(a,b,k)=>-C.smin(-a,-b,k);
// ---- primitives (p is [x,y,z]) ----
// round cone between a (radius ra) and b (radius rb): the basic "limb" shape, but always blended into neighbours
C.rcone=(p,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2];const l2=bx*bx+by*by+bz*bz;let t=(px*bx+py*by+pz*bz)/l2;t=t<0?0:t>1?1:t;
 const dx=px-bx*t,dy=py-by*t,dz=pz-bz*t;return Math.sqrt(dx*dx+dy*dy+dz*dz)-(ra+(rb-ra)*t)};
// t along a segment and the distance to it (used for skin weights and garment regions)
C.segT=(p,a,b)=>{const ba=sub(b,a);return C.clamp(dot(sub(p,a),ba)/dot(ba,ba),0,1)};
C.segD=(p,a,b)=>{const t=C.segT(p,a,b);return len(sub(p,add(a,mul(sub(b,a),t))))};
// ellipsoid (approximate but well behaved), centre c, radii r, optional rotation about y then x
C.ell=(p,c,r)=>{const q=[(p[0]-c[0])/r[0],(p[1]-c[1])/r[1],(p[2]-c[2])/r[2]];const k0=len(q),k1=Math.hypot(q[0]/r[0],q[1]/r[1],q[2]/r[2]);return k1===0?-Math.min(...r):k0*(k0-1)/k1};
C.box=(p,c,b,r=0)=>{const q=[Math.abs(p[0]-c[0])-b[0]+r,Math.abs(p[1]-c[1])-b[1]+r,Math.abs(p[2]-c[2])-b[2]+r];return len(q.map(v=>Math.max(v,0)))+Math.min(Math.max(q[0],q[1],q[2]),0)-r};
// ---- uniform bins: each sample only looks at the primitives near it ----
C.bins=(prims,bb,cell)=>{const n=[0,1,2].map(i=>Math.max(1,Math.ceil((bb[1][i]-bb[0][i])/cell)));const B=new Array(n[0]*n[1]*n[2]);
 for(let k=0;k<prims.length;k++){const q=prims[k],lo=q.lo,hi=q.hi;const i0=[0,1,2].map(i=>C.clamp(Math.floor((lo[i]-bb[0][i])/cell),0,n[i]-1)),i1=[0,1,2].map(i=>C.clamp(Math.floor((hi[i]-bb[0][i])/cell),0,n[i]-1));
  for(let x=i0[0];x<=i1[0];x++)for(let y=i0[1];y<=i1[1];y++)for(let z=i0[2];z<=i1[2];z++){const j=(z*n[1]+y)*n[0]+x;(B[j]||(B[j]=[])).push(q)}}
 return p=>{const i=[0,1,2].map(i=>C.clamp(Math.floor((p[i]-bb[0][i])/cell),0,n[i]-1));return B[(i[2]*n[1]+i[1])*n[0]+i[0]]||[]}};
// ---- Surface Nets: one vertex per sign-changing cell, quads across sign-changing edges ----
// f(p) -> distance; bb = [[x0,y0,z0],[x1,y1,z1]]; h = cell size. Returns {pos:Float32Array, nor, idx}
C.mesh=(f,bb,h,opt={})=>{const n=[0,1,2].map(i=>Math.ceil((bb[1][i]-bb[0][i])/h)+1);const nx=n[0],ny=n[1],nz=n[2];
 const V=new Float32Array(nx*ny*nz);const P=[0,0,0];const BS=4,rad=(BS*h*.87*1.6+h)*(opt.lip||1);
 // sparse sampling: a 4x4x4 block whose centre is far from the surface is filled with that value (no sign change inside)
 for(let bz=0;bz<nz;bz+=BS)for(let by=0;by<ny;by+=BS)for(let bx=0;bx<nx;bx+=BS){
  P[0]=bb[0][0]+(bx+BS/2)*h;P[1]=bb[0][1]+(by+BS/2)*h;P[2]=bb[0][2]+(bz+BS/2)*h;const dc=f(P);const far=Math.abs(dc)>rad;
  for(let z=bz;z<Math.min(nz,bz+BS);z++){P[2]=bb[0][2]+z*h;for(let y=by;y<Math.min(ny,by+BS);y++){P[1]=bb[0][1]+y*h;for(let x=bx;x<Math.min(nx,bx+BS);x++){
   if(far){V[(z*ny+y)*nx+x]=dc;continue}P[0]=bb[0][0]+x*h;V[(z*ny+y)*nx+x]=f(P)}}}}
 const vid=new Int32Array(nx*ny*nz).fill(-1);const pos=[];
 const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];const O=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
 const g=new Float32Array(8);
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){let m=0;for(let c=0;c<8;c++){const o=O[c];const v=V[((z+o[2])*ny+y+o[1])*nx+x+o[0]];g[c]=v;if(v<0)m|=1<<c}
  if(m===0||m===255)continue;let sx=0,sy=0,sz=0,cn=0;
  for(const[a,b]of E){const ga=g[a],gb=g[b];if((ga<0)===(gb<0))continue;const t=ga/(ga-gb);const A=O[a],Bv=O[b];sx+=A[0]+(Bv[0]-A[0])*t;sy+=A[1]+(Bv[1]-A[1])*t;sz+=A[2]+(Bv[2]-A[2])*t;cn++}
  vid[(z*ny+y)*nx+x]=pos.length/3;pos.push(bb[0][0]+(x+sx/cn)*h,bb[0][1]+(y+sy/cn)*h,bb[0][2]+(z+sz/cn)*h)}
 const idx=[];const q=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;if(flip)idx.push(a,c,b,a,d,c);else idx.push(a,b,c,a,c,d)};
 const I=(x,y,z)=>(x<0||y<0||z<0||x>=nx-1||y>=ny-1||z>=nz-1)?-1:vid[(z*ny+y)*nx+x];
 for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const v0=V[(z*ny+y)*nx+x]<0;
  if(x<nx-1&&(V[(z*ny+y)*nx+x+1]<0)!==v0)q(I(x,y-1,z-1),I(x,y,z-1),I(x,y,z),I(x,y-1,z),!v0);
  if(y<ny-1&&(V[(z*ny+y+1)*nx+x]<0)!==v0)q(I(x-1,y,z-1),I(x-1,y,z),I(x,y,z),I(x,y,z-1),!v0);
  if(z<nz-1&&(V[((z+1)*ny+y)*nx+x]<0)!==v0)q(I(x-1,y-1,z),I(x,y-1,z),I(x,y,z),I(x-1,y,z),!v0)}
 const P3=new Float32Array(pos);
 // relax the vertices a little toward the surface and toward their neighbours, then take normals from the field
 const N=new Float32Array(P3.length),e=h*.5,p=[0,0,0];
 const grad=(p)=>{const a=[p[0]+e,p[1],p[2]],b=[p[0]-e,p[1],p[2]],c=[p[0],p[1]+e,p[2]],d=[p[0],p[1]-e,p[2]],u=[p[0],p[1],p[2]+e],w=[p[0],p[1],p[2]-e];return nrm([f(a)-f(b),f(c)-f(d),f(u)-f(w)])};
 if(opt.project!==false)for(let i=0;i<P3.length;i+=3){p[0]=P3[i];p[1]=P3[i+1];p[2]=P3[i+2];for(let it=0;it<2;it++){let d=f(p);d=d>h*.7?h*.7:d<-h*.7?-h*.7:d;const gn=grad(p);p[0]-=gn[0]*d;p[1]-=gn[1]*d;p[2]-=gn[2]*d}P3[i]=p[0];P3[i+1]=p[1];P3[i+2]=p[2]}
 for(let i=0;i<P3.length;i+=3){const gn=grad([P3[i],P3[i+1],P3[i+2]]);N[i]=gn[0];N[i+1]=gn[1];N[i+2]=gn[2]}
 return{pos:P3,nor:N,idx:new Uint32Array(idx)}};
// ambient occlusion from the field itself: how much room there is along the normal
C.ao=(f,m,s=[.012,.03,.06])=>{const A=new Float32Array(m.pos.length/3);for(let i=0;i<A.length;i++){const p=[m.pos[i*3],m.pos[i*3+1],m.pos[i*3+2]],n=[m.nor[i*3],m.nor[i*3+1],m.nor[i*3+2]];let o=0,w=1,ws=0;for(const d of s){const q=add(p,mul(n,d));o+=w*C.clamp(f(q)/d,0,1);ws+=w;w*=.7}A[i]=o/ws}return A};
C.geo=(m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(m.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(m.nor,3));g.setIndex(new THREE.BufferAttribute(m.idx,1));return g};
G.C=C})(typeof window!=='undefined'?window:globalThis);
