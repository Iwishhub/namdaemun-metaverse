import {MeshoptSimplifier as MS} from 'meshoptimizer';import fs from 'fs';
await MS.ready;
const [,,inp,outp,targetArg]=process.argv;const VARS=JSON.parse(fs.readFileSync(inp,'utf8'));
const ERR=+(process.env.ERR||0.006);const RATIO=+(targetArg||0.06);
const b64=(ta)=>Buffer.from(ta.buffer,ta.byteOffset,ta.byteLength).toString('base64');
const res=[];let report=[];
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
 for(const C of V.chunks)if(C.mat==='bottom'&&topMin<1e8){for(let k=0;k<C.pos.length/3;k++){const y=C.pos[k*3+1];if(y>topMin+.004){const w=Math.min(1,(y-topMin-.004)/.02),r=Math.hypot(C.pos[k*3],C.pos[k*3+2]),f=Math.max(.8,1-.014*w/(r||1));C.pos[k*3]*=f;C.pos[k*3+2]*=f}}}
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
  let r=RATIO;if(mat==='head')r=RATIO*3;if(mat==='hair')r=RATIO*.9;if(mat==='top'||mat==='bottom')r=RATIO*2;if(/^hand/.test(C.name))r=RATIO*.7;
  const target=Math.max(36,Math.floor(I.length*r/3)*3);
  // split the full-resolution piece at the joints first (one ring of overlap), then simplify each part on its own:
  // a simplified triangle never spans a joint, so bending an arm or knee does not drag long shards across the body
  const SEGS=C.seg;const parts={};for(let t=0;t<I.length;t+=3){const vs=[I[t],I[t+1],I[t+2]];for(const s of new Set(vs.map(v=>SEGS[v])))(parts[s]=parts[s]||[]).push(...vs)}
  const groups={};const e0=ERR*(mat==='head'?.5:mat==='top'||mat==='bottom'?.5:1);
  for(const s in parts){const pi=new Uint32Array(parts[s]);const tg=Math.min(pi.length,Math.max(24,Math.floor(pi.length*r/3)*3));
   let [si]=MS.simplify(pi,pos32,3,tg,e0,[]);if(si.length>tg*1.6)[si]=MS.simplify(pi,pos32,3,tg,e0*2,[]);if(si.length>tg*2.2&&mat==='hair')[si]=MS.simplify(pi,pos32,3,tg,e0*4,[]);groups[s]=Array.from(si)}
  for(const s in groups){const tri=groups[s];const map=new Map();const vp=[],vn=[],vu=[],vf=[];const ix=[];
   for(const v of tri){let k=map.get(v);if(k===undefined){k=map.size;map.set(v,k);const o=ORG[s];vp.push((P[v*3]-o[0])*S,(P[v*3+1]-o[1])*S,(P[v*3+2]-o[2])*S);const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;vn.push(N[v*3]/l,N[v*3+1]/l,N[v*3+2]/l);if(C.uv){vu.push(C.uv[v*2],C.uv[v*2+1]);vf.push(C.fm[v])}}ix.push(k)}
   const B=bucket(s,mat,C.color);const base=B.vp.length/3;B.vp.push(...vp);B.vn.push(...vn);if(mat==='head'){B.vu.push(...vu);B.vf.push(...vf);B.head=1}B.ix.push(...ix.map(k=>k+base));per[mat]=(per[mat]||0)+ix.length/3}}
 for(const B of BK.values()){const nv=B.vp.length/3;if(nv>65535)throw new Error('too many verts');
  const ch={s:B.s,m:B.m,c:B.c,p:b64(Int16Array.from(B.vp,x=>Math.round(x*16000))),n:b64(Int8Array.from(B.vn,x=>Math.round(x*127))),i:b64(Uint16Array.from(B.ix)),nv};out.push(ch);tris+=B.ix.length/3;
  if(B.head){// face overlay: front triangles that carry painted features (head bucket holds only the head piece)
   const fi=[];for(let t=0;t<B.ix.length;t+=3){const a=B.ix[t],b=B.ix[t+1],c=B.ix[t+2];if(Math.max(B.vf[a],B.vf[b],B.vf[c])>.02)fi.push(a,b,c)}
   out.push({s:B.s,m:'face',p:ch.p,n:ch.n,i:b64(Uint16Array.from(fi)),uv:b64(Uint16Array.from(B.vu,x=>Math.round(Math.max(0,Math.min(1,x))*65535))),nv});tris+=fi.length/3}}
 // mouth: frontmost head vertex near the mouth line
 let mz=0;{const hc=V.chunks.find(c=>c.mat==='head');for(let k=0;k<hc.pos.length/3;k++){const x=hc.pos[k*3],y=hc.pos[k*3+1]-V.headO[1],z=hc.pos[k*3+2]-hzE;if(Math.abs(x)<.01&&Math.abs(y-V.mY)<.01&&z>mz)mz=z}}
 res.push({id:V.id,sex:V.sex,age:V.age,hc:V.hairColor,hs:V.hairStyle,S,hy:hyE*S,G,mouth:[0,(V.headO[1]+V.mY-hyE)*S,mz*S],h:V.h*S,face:V.face,ch:out});
 report.push(`${V.id} ${V.sex} ${V.age} tris ${Math.round(tris)} `+Object.entries(per).map(([k,v])=>k+':'+Math.round(v)).join(' '))}
fs.writeFileSync(outp,'window.NCV='+JSON.stringify(res)+';\n');console.log(report.join('\n'));console.log('bytes',fs.statSync(outp).size);
