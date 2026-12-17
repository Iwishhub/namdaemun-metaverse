import {MeshoptSimplifier as MS} from 'meshoptimizer';import fs from 'fs';
await MS.ready;
const [,,inp,outp,targetArg]=process.argv;const VARS=JSON.parse(fs.readFileSync(inp,'utf8'));
const ERR=+(process.env.ERR||0.006);const RATIO=+(targetArg||0.06);
const b64=(ta)=>Buffer.from(ta.buffer,ta.byteOffset,ta.byteLength).toString('base64');
const res=[];let report=[];const SEGI={b:0,lR:1,kR:2,lL:3,kL:4,aR:5,eR:6,aL:7,eL:8,sF:9,sB:10};
for(const V of VARS){const J=V.J,hipY=(J.hipL[1]+J.hipR[1])/2,kid=/child|toddler|infant/.test(V.age),S=kid?1.74/(V.headO[1]+V.h):.9/hipY;
 const hyE=V.headO[1]+.5*V.h,hzE=V.headO[2];
 const ORG={b:[0,0,0],lL:J.hipL,lR:J.hipR,kL:J.knL,kR:J.knR,aL:J.shL,aR:J.shR,eL:J.elL,eR:J.elR,h:[0,hyE,hzE]};
 const sub=(a,b)=>[(a[0]-b[0])*S,(a[1]-b[1])*S,(a[2]-b[2])*S];
 const G={lL:sub(J.hipL,[0,0,0]),lR:sub(J.hipR,[0,0,0]),kL:sub(J.knL,J.hipL),kR:sub(J.knR,J.hipR),aL:sub(J.shL,[0,0,0]),aR:sub(J.shR,[0,0,0]),eL:sub(J.elL,J.shL),eR:sub(J.elR,J.shR),h:[0,hyE*S,hzE*S]};
 // main-item colours: a sub-piece keeps the slot only if it has the item's colour
 const mainCol={};for(const c of V.chunks)if(c.name&&!c.name.includes('_'))mainCol[c.name]=c.color;
 const out=[];let tris=0;const per={};const BK=new Map();const bucket=(s,m,c)=>{const k=s+'|'+m+'|'+(m==='fix'?c:'');let B=BK.get(k);if(!B){B={s,m:m==='head'?'skin':m,c,vp:[],vn:[],vu:[],vf:[],ix:[]};BK.set(k,B)}return B};
 // where the top overlaps the bottom, pull the bottom in a little so the low-poly hem line stays clean
 let topMin=1e9;for(const C of V.chunks)if((C.mat==='top'||C.mat==='outer')&&!C.name.includes('_')){for(let k=0;k<C.pos.length/3;k++)if(C.seg[k]==='b')topMin=Math.min(topMin,C.pos[k*3+1])}
 // flatten the torso hem of the top: the low-poly cap otherwise shows a saw-tooth edge
 for(const C of V.chunks)if((C.mat==='top'||C.mat==='outer')&&!C.name.includes('_')&&topMin<1e8){const hy=topMin+.022;for(let k=0;k<C.pos.length/3;k++)if(C.seg[k]==='b'&&C.pos[k*3+1]<hy)C.pos[k*3+1]=hy}
 // v10.9 shoulders: thick tops and jackets puff up over the shoulder line and read as round, raised shoulders;
 // over the shoulders the cloth may stand at most 1.4 cm above the body's own surface
 {const cs=.025,SK=new Map();for(const C of V.chunks)if(C.mat==='skin'&&!/^hand/.test(C.name))for(let k=0;k<C.pos.length/3;k++){const y=C.pos[k*3+1];if(y<1.05)continue;const kk=Math.floor(C.pos[k*3]/cs)+','+Math.floor(C.pos[k*3+2]/cs);SK.set(kk,Math.max(SK.get(kk)||-1,y))}
  const sk=(x,z)=>{const gx=Math.floor(x/cs),gz=Math.floor(z/cs);let m=-1;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const v=SK.get((gx+i)+','+(gz+j));if(v!=null&&v>m)m=v}return m};let n=0;
  for(const C of V.chunks)if(false&&(C.mat==='top'||C.mat==='outer')){for(let k=0;k<C.pos.length/3;k++){const y=C.pos[k*3+1];if(y<1.2||Math.abs(C.pos[k*3])<.085)continue;const m=sk(C.pos[k*3],C.pos[k*3+2]);if(m>0&&y>m+.014){C.pos[k*3+1]=m+.014+(y-m-.014)*.25;n++}}}
  report.push(`  ${V.id} shoulder cloth lowered: ${n}`)}
 for(const C of V.chunks)if(C.mat==='bottom'&&topMin<1e8){for(let k=0;k<C.pos.length/3;k++){const y=C.pos[k*3+1];if(y>topMin+.004){const w=Math.min(1,(y-topMin-.004)/.02),r=Math.hypot(C.pos[k*3],C.pos[k*3+2]),f=Math.max(.75,1-.03*w/(r||1));C.pos[k*3]*=f;C.pos[k*3+2]*=f}}}
 // scalp under the hair: head triangles that sit under hair are pushed in a little and drawn in the hair colour,
 // so a gap in the low-poly hair shows hair, not skin, and the skull never pokes through the hair
 {const HV=[];for(const C of V.chunks)if(C.mat==='hair'&&C.name==='hair')for(let k=0;k<C.pos.length/3;k++)HV.push(C.pos[k*3],C.pos[k*3+1],C.pos[k*3+2]);
  const hc=V.chunks.find(c=>c.mat==='head');if(hc&&HV.length){const cs=.012,key=(x,y,z)=>Math.floor(x/cs)+','+Math.floor(y/cs)+','+Math.floor(z/cs),grid=new Map();
   for(let k=0;k<HV.length/3;k++){const kk=key(HV[k*3],HV[k*3+1],HV[k*3+2]);let a=grid.get(kk);if(!a){a=[];grid.set(kk,a)}a.push(k)}
   const n=hc.pos.length/3,cov=new Uint8Array(n);
   for(let v=0;v<n;v++){const x=hc.pos[v*3],y=hc.pos[v*3+1],z=hc.pos[v*3+2];let nx=hc.nor[v*3],ny=hc.nor[v*3+1],nz=hc.nor[v*3+2];const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);
    out:for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let q=-2;q<=2;q++){const a=grid.get((gx+i)+','+(gy+j)+','+(gz+q));if(!a)continue;for(const k of a){const dx=HV[k*3]-x,dy=HV[k*3+1]-y,dz=HV[k*3+2]-z;const al=dx*nx+dy*ny+dz*nz;if(al<-.006||al>.035)continue;const px=dx-al*nx,py=dy-al*ny,pz=dz-al*nz;if(px*px+py*py+pz*pz<.009*.009){cov[v]=1;break out}}}}
   // the back of the skull below a high hair hem (ponytail, updo, short cuts) is hair in life, down to the nape:
   // colour it as hair so the bare occiput never shows as a bulge under the hem
   if(!/bald/.test(V.hairStyle)){let z0=1e9,z1=-1e9;for(let v=0;v<n;v++){z0=Math.min(z0,hc.pos[v*3+2]);z1=Math.max(z1,hc.pos[v*3+2])}const zm=(z0+z1)/2-.04*(z1-z0);
    for(let v=0;v<n;v++){const yr=hc.pos[v*3+1]-V.headO[1];if(hc.pos[v*3+2]<zm&&yr>.22*V.h)cov[v]=1}}
   // keep the face clear: never colour what carries painted features
   for(let v=0;v<n;v++)if(hc.fm[v]>.25&&hc.pos[v*3+1]-V.headO[1]<V.ey+.05*V.h)cov[v]=0;
   const hi=[],si=[];for(let t=0;t<hc.idx.length;t+=3){const a=hc.idx[t],b=hc.idx[t+1],c=hc.idx[t+2];(cov[a]&&cov[b]&&cov[c]?si:hi).push(a,b,c)}
   for(let v=0;v<n;v++)if(cov[v]){hc.pos[v*3]-=hc.nor[v*3]*.005;hc.pos[v*3+1]-=hc.nor[v*3+1]*.005;hc.pos[v*3+2]-=hc.nor[v*3+2]*.005}
   const hair0=V.chunks.find(c=>c.mat==='hair'&&c.name==='hair');
   if(si.length){V.chunks.push({name:'scalp',mat:'hair',color:hair0.color,pos:hc.pos,nor:hc.nor,idx:si,seg:hc.seg,lock:1});hc.idx=hi;hc.lock=1}
   report.push(`  ${V.id} scalp: ${si.length/3} of ${(si.length+hi.length)/3} head triangles under hair`)}}
 // torso cloth beside the arm must not follow the arm: the engine's proximity weights give the armpit sides and coat flares to the shoulder,
 // which tears them out as spikes when the arm lifts. Cloth that sits inside the arm (toward the body) or far from it goes back to the body.
 {const seg=(p,a,b)=>{const ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],ap=[p[0]-a[0],p[1]-a[1],p[2]-a[2]];const L=ab[0]**2+ab[1]**2+ab[2]**2;let t=(ap[0]*ab[0]+ap[1]*ab[1]+ap[2]*ab[2])/L;t=Math.max(0,Math.min(1,t));const q=[a[0]+t*ab[0],a[1]+t*ab[1],a[2]+t*ab[2]];return [Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),q]};
  const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};const arm=x=>/^[ae]/.test(x);let moved=0;
  for(const C of V.chunks){if(!C.skw||/^hand/.test(C.name))continue;for(let v=0;v<C.pos.length/3;v++){const A=C.skw[v*3],B=C.skw[v*3+1],w=C.skw[v*3+2];const ia=arm(A),ib=arm(B)&&B!==A;if(!ia&&!ib)continue;
   const sd=(ia?A:B).slice(1),p=[C.pos[v*3],C.pos[v*3+1],C.pos[v*3+2]];const [r1,q1]=seg(p,J['sh'+sd],J['el'+sd]),[r2,q2]=seg(p,J['el'+sd],J['wr'+sd]);const r=Math.min(r1,r2),q=r1<r2?q1:q2;
   const med=Math.abs(p[0])<Math.abs(q[0])-.01;const k=Math.max(med?sm(.066,.084,r):0,p[1]<J['sh'+sd][1]-.1?sm(.09,.115,r):0);if(k<=0)continue;moved++;
   if(ia){const o=arm(B)?'b':B;C.skw[v*3+1]=o;C.skw[v*3+2]=w*(1-k);if(A===B)C.skw[v*3+2]=1-k}else{C.skw[v*3+2]=1-(1-w)*(1-k)}}}
  report.push(`  ${V.id} cloth verts returned to the body: ${moved}`)}
 // v10.22 wide robe sleeves (durumagi): the hanging sleeve belongs to the arm only, so lifting or swinging the arm carries the whole sleeve
 // instead of stretching a sheet of cloth from the forearm down to the hip
 {const seg=(p,a,b)=>{const ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],ap=[p[0]-a[0],p[1]-a[1],p[2]-a[2]];const L=ab[0]**2+ab[1]**2+ab[2]**2;let t=(ap[0]*ab[0]+ap[1]*ab[1]+ap[2]*ab[2])/L;return [t,[a[0]+Math.max(0,Math.min(1,t))*ab[0],a[1]+Math.max(0,Math.min(1,t))*ab[1],a[2]+Math.max(0,Math.min(1,t))*ab[2]]]};let sl=0;
  for(const C of V.chunks){if(!C.skw||!/durumagi|dopo|^po/.test(C.name))continue;for(let v=0;v<C.pos.length/3;v++){const p=[C.pos[v*3],C.pos[v*3+1],C.pos[v*3+2]];const sd=p[0]<0?'R':'L';const sh=J['sh'+sd],wr=J['wr'+sd],el=J['el'+sd];
   const [t,q]=seg(p,sh,wr);if(t<.08||t>1.12)continue;if(p[1]<wr[1]-.16)continue;if(Math.abs(p[0])<Math.abs(q[0])-.03)continue;
   const k=Math.min(1,(t-.08)/.14);const bone=t<.48?'a'+sd:'e'+sd;C.skw[v*3]=bone;C.skw[v*3+1]=k<1?'b':bone;C.skw[v*3+2]=k<1?k:1;sl++}}
  report.push(`  ${V.id} robe sleeve verts on the arm: ${sl}`)}
 // the two legs never share a vertex: proximity weights tie inner shins and thighs to the other leg, which stretches the
 // trousers into a tent between the feet at every stride. A shin keeps its own knee; a thigh falls back to the hips.
 {const leg=x=>/^[lk][LR]$/.test(x)?x[1]:'';let cut=0;for(const C of V.chunks){if(!C.skw)continue;for(let v=0;v<C.pos.length/3;v++){const A=C.skw[v*3],B=C.skw[v*3+1];const a=leg(A),b=leg(B);if(a&&b&&a!==b){cut++;if(A[0]==='k'){C.skw[v*3+1]=A;C.skw[v*3+2]=1}else C.skw[v*3+1]='b'}}}
  report.push(`  ${V.id} cross-leg weights cut: ${cut}`)}
 // v10.25 skirts: a skirt half glued to its leg splits open at every stride and the other leg slips out of it. Each vertex now
 // follows its own thigh only partly (more toward the hem) and the hips for the rest, so the skirt sways with the steps but stays closed
 {let n=0;for(const C of V.chunks){if(!C.skw||!/^(skirt|pleated|longskirt)$/.test(C.name))continue;let y0=1e9,y1=-1e9;for(let k=0;k<C.pos.length/3;k++){const y=C.pos[k*3+1];if(y<y0)y0=y;if(y>y1)y1=y}
   const long=C.name==='longskirt',wm=long?.62:.8,cz=(ORG.lR[2]+ORG.lL[2])/2;
   // v10.28: the front panel follows whichever thigh is forward (bone sF) and the back panel whichever is back (sB), fading to the hips at the sides: no seam, no leg poking out
   for(let v=0;v<C.pos.length/3;v++){const x=C.pos[v*3],z=C.pos[v*3+2]-cz,r=Math.hypot(x,z)||1,zr=z/r,u=Math.pow(Math.max(0,Math.min(1,(y1-C.pos[v*3+1])/((y1-y0)||1))),.85);
    C.skw[v*3]=zr>=0?'sF':'sB';C.skw[v*3+1]='b';C.skw[v*3+2]=Math.min(wm,wm*u*1.1)*Math.pow(Math.abs(zr),.7);n++}}
  report.push(`  ${V.id} skirt verts blended thigh/hips: ${n}`)}
 // body skin left under trousers (the crotch) shows as a skin-coloured wedge once the legs part: drop skin triangles that a bottom garment covers
 {const BV=[];for(const C of V.chunks)if(C.mat==='bottom')for(let k=0;k<C.pos.length/3;k++)BV.push(C.pos[k*3],C.pos[k*3+1],C.pos[k*3+2]);
  if(BV.length){const cs=.03,key=(x,y,z)=>Math.floor(x/cs)+','+Math.floor(y/cs)+','+Math.floor(z/cs),gr=new Map();for(let k=0;k<BV.length/3;k++){const kk=key(BV[k*3],BV[k*3+1],BV[k*3+2]);(gr.get(kk)||gr.set(kk,[]).get(kk)).push(k)}
   const near=(x,y,z)=>{const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++){const a=gr.get((gx+i)+','+(gy+j)+','+(gz+q));if(a)for(const k of a){if((BV[k*3]-x)**2+(BV[k*3+1]-y)**2+(BV[k*3+2]-z)**2<.03*.03)return true}}return false};
   let cut=0;for(const C of V.chunks){if(C.mat!=='skin'||/^hand/.test(C.name)||!C.skw)continue;const n=C.pos.length/3,cov=new Uint8Array(n);for(let v=0;v<n;v++)cov[v]=!/^[ae]/.test(C.skw[v*3])&&near(C.pos[v*3],C.pos[v*3+1],C.pos[v*3+2])?1:0;
    const I=[];for(let t=0;t<C.idx.length;t+=3){const a=C.idx[t],b=C.idx[t+1],c=C.idx[t+2];if(cov[a]&&cov[b]&&cov[c]){cut++;continue}I.push(a,b,c)}C.idx=I}
   report.push(`  ${V.id} skin triangles under the bottom removed: ${cut}`)}}
 // a shirt under a jacket shows only where the jacket is open: shirt triangles that the jacket covers are dropped,
 // or the shirt, weighted a little differently, pokes through the jacket in white patches at the armpits when the arms lift
 {const OV=[];for(const C of V.chunks)if(C.mat==='outer')for(let k=0;k<C.pos.length/3;k++)OV.push(C.pos[k*3],C.pos[k*3+1],C.pos[k*3+2]);
  if(OV.length){const cs=.03,key=(x,y,z)=>Math.floor(x/cs)+','+Math.floor(y/cs)+','+Math.floor(z/cs),gr=new Map();for(let k=0;k<OV.length/3;k++){const kk=key(OV[k*3],OV[k*3+1],OV[k*3+2]);(gr.get(kk)||gr.set(kk,[]).get(kk)).push(k)}
   const near=(x,y,z)=>{const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++){const a=gr.get((gx+i)+','+(gy+j)+','+(gz+q));if(a)for(const k of a){if((OV[k*3]-x)**2+(OV[k*3+1]-y)**2+(OV[k*3+2]-z)**2<.028*.028)return true}}return false};
   let cut=0;for(const C of V.chunks){if(C.mat!=='top'||!C.skw)continue;const n=C.pos.length/3,cov=new Uint8Array(n);for(let v=0;v<n;v++)cov[v]=near(C.pos[v*3],C.pos[v*3+1],C.pos[v*3+2])?1:0;
    const I=[];for(let t=0;t<C.idx.length;t+=3){const a=C.idx[t],b=C.idx[t+1],c=C.idx[t+2];if(cov[a]&&cov[b]&&cov[c]){cut++;continue}I.push(a,b,c)}C.idx=I}
   report.push(`  ${V.id} shirt triangles under the jacket removed: ${cut}`)}}
 const hasOuter=V.chunks.some(c=>c.mat==='outer');
 for(const C of V.chunks){let mat=C.mat;if(mat==='socks')mat='fix';if(mat==='top'&&hasOuter)mat='fix';if(mat==='outer')mat='top';
  if(C.name.includes('_')&&['top','bottom'].includes(mat)){const it=C.name.split('_')[0];if(mainCol[it]&&mainCol[it]!==C.color)mat='fix'}
  const n=C.pos.length/3,P=C.pos,I=C.idx;
  // smooth normals from the full mesh
  const N=new Float32Array(n*3);if(C.nor)N.set(C.nor);else for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const k of[a,b,c]){N[k]+=nx;N[k+1]+=ny;N[k+2]+=nz}}
  {// smooth the normals over the full mesh so the low-poly result shades softly
   const it=mat==='head'?10:mat==='hair'?14:5;const adj=Array.from({length:n},()=>[]);for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const a=I[t+e],b=I[t+(e+1)%3];adj[a].push(b);adj[b].push(a)}
   let A=N;for(let k=0;k<it;k++){const B=new Float32Array(n*3);for(let v=0;v<n;v++){let x=A[v*3],y=A[v*3+1],z=A[v*3+2];const l0=Math.hypot(x,y,z)||1;x/=l0;y/=l0;z/=l0;for(const u of adj[v]){const l=Math.hypot(A[u*3],A[u*3+1],A[u*3+2])||1;x+=A[u*3]/l;y+=A[u*3+1]/l;z+=A[u*3+2]/l}B[v*3]=x;B[v*3+1]=y;B[v*3+2]=z}A=B}N.set(A)}
  // decimate the whole piece first (keeps joints consistent), then split by segment
  const pos32=new Float32Array(P);const idx32=new Uint32Array(I);
  let r=RATIO;if(mat==='head')r=RATIO*4.5;if(mat==='hair')r=RATIO*.9;if(mat==='top'||mat==='bottom')r=RATIO*2;if(/^hand/.test(C.name))r=RATIO*2.2;
  const target=Math.max(36,Math.floor(I.length*r/3)*3);
  const skinned=(C.skin&&mat!=='shoes')||/^hand/.test(C.name);
  if(skinned){const pi=new Uint32Array(I);const tg=Math.min(pi.length,Math.max(36,Math.floor(pi.length*r/3)*3));const e0=ERR*(mat==='top'||mat==='bottom'?.5:1);
   // simplify each limb on its own with its border locked: one pass over the whole garment let the simplifier
   // stretch triangles from one leg to the other (a web between the feet at every stride) and from sleeve to torso
   const grp=v=>{const x=C.skw?C.skw[v*3]:'b';return /^[lk]R$/.test(x)?1:/^[lk]L$/.test(x)?2:/^[ae]R$/.test(x)?3:/^[ae]L$/.test(x)?4:0};const GT=[[],[],[],[],[]];
   for(let t=0;t<pi.length;t+=3){const g=[grp(pi[t]),grp(pi[t+1]),grp(pi[t+2])];const k=g[0]===g[1]||g[0]===g[2]?g[0]:g[1]===g[2]?g[1]:0;GT[k].push(pi[t],pi[t+1],pi[t+2])}
   let si=[];for(const G of GT){if(!G.length)continue;const gi=new Uint32Array(G);const gt=Math.min(gi.length,Math.max(12,Math.floor(gi.length*r/3)*3));let [o]=MS.simplify(gi,pos32,3,gt,e0,['LockBorder']);if(o.length>gt*1.8)[o]=MS.simplify(gi,pos32,3,gt,e0*2,['LockBorder']);si.push(...o)}
   const map=new Map(),vp=[],vn=[],vw=[],ix=[];const hs=/^hand/.test(C.name)?(C.seg[0]):null;
   for(const v of si){let k=map.get(v);if(k===undefined){k=map.size;map.set(v,k);vp.push(P[v*3]*S,P[v*3+1]*S,P[v*3+2]*S);const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;vn.push(N[v*3]/l,N[v*3+1]/l,N[v*3+2]/l);
     let A,B,w;if(hs){A=B=hs;w=1}else{A=C.skw[v*3];B=C.skw[v*3+1];w=C.skw[v*3+2]}const f=x=>SEGI[x==='h'?'b':x]??0;vw.push(f(A),f(B),Math.round(w*255))}ix.push(k)}
   const Bk=bucket('sk',mat,C.color);const base=Bk.vp.length/3;Bk.vp.push(...vp);Bk.vn.push(...vn);(Bk.vw=Bk.vw||[]).push(...vw);Bk.ix.push(...ix.map(k=>k+base));per[mat]=(per[mat]||0)+ix.length/3;continue}
  // split the full-resolution piece at the joints first (one ring of overlap), then simplify each part on its own:
  // a simplified triangle never spans a joint, so bending an arm or knee does not drag long shards across the body
  const SEGS=C.seg;const parts={};const lockF=C.lock?['LockBorder']:[];for(let t=0;t<I.length;t+=3){const vs=[I[t],I[t+1],I[t+2]];for(const s of new Set(vs.map(v=>SEGS[v])))(parts[s]=parts[s]||[]).push(...vs)}
  const groups={};const e0=ERR*(mat==='head'?.5:mat==='top'||mat==='bottom'?.5:1);
  for(const s in parts){const pi=new Uint32Array(parts[s]);const tg=Math.min(pi.length,Math.max(24,Math.floor(pi.length*r/3)*3));
   let [si]=MS.simplify(pi,pos32,3,tg,e0,lockF);if(si.length>tg*1.6)[si]=MS.simplify(pi,pos32,3,tg,e0*2,lockF);if(si.length>tg*2.2&&mat==='hair')[si]=MS.simplify(pi,pos32,3,tg,e0*4,[]);groups[s]=Array.from(si)}
  for(const s in groups){const tri=groups[s];const map=new Map();const vp=[],vn=[],vu=[],vf=[];const ix=[];
   for(const v of tri){let k=map.get(v);if(k===undefined){k=map.size;map.set(v,k);const o=ORG[s];vp.push((P[v*3]-o[0])*S,(P[v*3+1]-o[1])*S,(P[v*3+2]-o[2])*S);const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;vn.push(N[v*3]/l,N[v*3+1]/l,N[v*3+2]/l);if(C.uv){vu.push(C.uv[v*2],C.uv[v*2+1]);vf.push(C.fm[v])}}ix.push(k)}
   const B=bucket(s,mat,C.color);const base=B.vp.length/3;B.vp.push(...vp);B.vn.push(...vn);if(mat==='head'){B.vu.push(...vu);B.vf.push(...vf);B.head=1}B.ix.push(...ix.map(k=>k+base));per[mat]=(per[mat]||0)+ix.length/3}}
 for(const B of BK.values()){const nv=B.vp.length/3;if(nv>65535)throw new Error('too many verts');
  const ch={s:B.s,m:B.m,c:B.c,p:b64(Int16Array.from(B.vp,x=>Math.round(x*16000))),n:b64(Int8Array.from(B.vn,x=>Math.round(x*127))),i:b64(Uint16Array.from(B.ix)),nv};if(B.vw)ch.w=b64(Uint8Array.from(B.vw));out.push(ch);tris+=B.ix.length/3;
  if(B.head){// face overlay: front triangles that carry painted features (head bucket holds only the head piece)
   const fi=[];for(let t=0;t<B.ix.length;t+=3){const a=B.ix[t],b=B.ix[t+1],c=B.ix[t+2];if(Math.max(B.vf[a],B.vf[b],B.vf[c])>.02)fi.push(a,b,c)}
   out.push({s:B.s,m:'face',p:ch.p,n:ch.n,i:b64(Uint16Array.from(fi)),uv:b64(Uint16Array.from(B.vu,x=>Math.round(Math.max(0,Math.min(1,x))*65535))),nv});tris+=fi.length/3}}
 // mouth: frontmost head vertex near the mouth line
 let mz=0;{const hc=V.chunks.find(c=>c.mat==='head');for(let k=0;k<hc.pos.length/3;k++){const x=hc.pos[k*3],y=hc.pos[k*3+1]-V.headO[1],z=hc.pos[k*3+2]-hzE;if(Math.abs(x)<.01&&Math.abs(y-V.mY)<.01&&z>mz)mz=z}}
 const hl=s=>Math.hypot(J['wr'+s][0]-J['el'+s][0],J['wr'+s][1]-J['el'+s][1],J['wr'+s][2]-J['el'+s][2])*S+.045*S;
 // head metrics for worn items (glasses, hats): eye line, face front at the eyes, crown top, half width, all in head-pivot space
 let hm={};{const hc=V.chunks.find(c=>c.mat==='head');const ey=V.headO[1]+V.ey;let fz=-1e9,ty=-1e9,hx=0,bz=1e9;for(let k=0;k<hc.pos.length/3;k++){const x=hc.pos[k*3],y=hc.pos[k*3+1],z=hc.pos[k*3+2];if(Math.abs(y-ey)<.012&&Math.abs(x)<.045)fz=Math.max(fz,z);ty=Math.max(ty,y);hx=Math.max(hx,Math.abs(x));bz=Math.min(bz,z)}
  const hair=V.chunks.filter(c=>c.mat==='hair');let hy2=ty;for(const c of hair)for(let k=0;k<c.pos.length/3;k++)if(Math.abs(c.pos[k*3])<.03&&Math.abs(c.pos[k*3+2]-hzE)<.03)hy2=Math.max(hy2,c.pos[k*3+1]);
  hm={eye:[(ey-hyE)*S,(fz-hzE)*S],top:(ty-hyE)*S,htop:(hy2-hyE)*S,hw:hx*S,back:(bz-hzE)*S}}
 res.push({hm,hand:[hl('R'),hl('L')],id:V.id,sex:V.sex,age:V.age,hc:V.hairColor,hs:V.hairStyle,S,hy:hyE*S,G,mouth:[0,(V.headO[1]+V.mY-hyE)*S,mz*S],h:V.h*S,face:V.face,faceX:V.faceX||undefined,ch:out});
 report.push(`${V.id} ${V.sex} ${V.age} tris ${Math.round(tris)} `+Object.entries(per).map(([k,v])=>k+':'+Math.round(v)).join(' '))}
fs.writeFileSync(outp,'window.NCV='+JSON.stringify(res)+';\n');console.log(report.join('\n'));console.log('bytes',fs.statSync(outp).size);
