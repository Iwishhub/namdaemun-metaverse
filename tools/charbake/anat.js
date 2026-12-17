// ANAT: proportions by age/sex/build, humanoid skeleton, and a body made of profile-lofted parts
// (torso, neck, limbs, feet, hands) joined by smooth blends. Each part is a signed distance field.
(function(G){const C=G.C;const A={};
const {sub,add,mul,dot,len,nrm,cross}=C;
// ---------- interpolation helpers ----------
// keys: [[t, a, b, c ...], ...] sorted by t -> Catmull-Rom interpolated row at t
A.prof=(keys,t)=>{const n=keys.length;if(t<=keys[0][0])return keys[0].slice(1);if(t>=keys[n-1][0])return keys[n-1].slice(1);
 let i=0;while(i<n-2&&keys[i+1][0]<t)i++;const k0=keys[Math.max(0,i-1)],k1=keys[i],k2=keys[i+1],k3=keys[Math.min(n-1,i+2)];
 const u=(t-k1[0])/(k2[0]-k1[0]);const u2=u*u,u3=u2*u;const out=[];
 for(let j=1;j<k1.length;j++){const p0=k0[j],p1=k1[j],p2=k2[j],p3=k3[j];
  const m1=(p2-p0)/((k2[0]-k0[0])||1)*(k2[0]-k1[0]),m2=(p3-p1)/((k3[0]-k1[0])||1)*(k2[0]-k1[0]);
  out.push((2*u3-3*u2+1)*p1+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2+(u3-u2)*m2)}return out};
A.mixKeys=(a,b,w)=>a.map((r,i)=>r.map((v,j)=>v+(b[i][j]-v)*w));
// 2D ellipse distance (approximate, well behaved)
A.e2=(x,z,rx,rz)=>{const k0=Math.hypot(x/rx,z/rz),k1=Math.hypot(x/(rx*rx),z/(rz*rz));return k1<1e-9?-Math.min(rx,rz):k0*(k0-1)/k1};
// distance from p to an axis-aligned box (lower bound for anything inside it)
A.boxOut=(p,lo,hi)=>{const dx=Math.max(lo[0]-p[0],0,p[0]-hi[0]),dy=Math.max(lo[1]-p[1],0,p[1]-hi[1]),dz=Math.max(lo[2]-p[2],0,p[2]-hi[2]);return Math.sqrt(dx*dx+dy*dy+dz*dz)};
// ---------- age stages ----------
// heads: body height in head heights (before style); leg: crotch height / H; neck: neck length in heads
A.AGES=['infant','toddler','child','teen','young','adult','middle','senior'];
A.AGE={
 infant:{H:[.74,.76],heads:3.2,leg:.30,neck:.06,kid:1,belly:.9,label:'영아'},
 toddler:{H:[.93,.95],heads:4.1,leg:.35,neck:.12,kid:1,belly:.6,label:'유아'},
 child:{H:[1.25,1.27],heads:4.7,leg:.43,neck:.18,kid:.8,belly:.25,label:'어린이'},
 teen:{H:[1.57,1.66],heads:5.7,leg:.475,neck:.22,kid:.25,belly:0,label:'청소년'},
 young:{H:[1.62,1.74],heads:6.2,leg:.485,neck:.22,kid:0,belly:0,label:'청년'},
 adult:{H:[1.62,1.73],heads:6.3,leg:.48,neck:.22,kid:0,belly:.05,label:'장년'},
 middle:{H:[1.59,1.71],heads:6.2,leg:.47,neck:.21,kid:0,belly:.25,label:'중년'},
 senior:{H:[1.53,1.65],heads:6.0,leg:.46,neck:.2,kid:0,belly:.25,label:'노년',stoop:1}};
// art styles: one body language, three proportion dials
A.STYLE={
 A:{key:'A',name:'소프트 셀 (기본)',heads:1,leg:1.0,waist:.95,eye:1,face:'A'},
 B:{key:'B',name:'코지 데포르메',heads:.62,leg:.9,waist:1.05,eye:1.25,face:'B'},
 C:{key:'C',name:'스타일라이즈드 반실사',heads:1.06,leg:1.0,waist:1.0,eye:.78,face:'C'}};
// tone: how flat the belly and how clear the waist are (v10.2 body-type rule: slim and standard bodies are the norm)
A.BUILD={thin:{fat:-.4,mus:-.2,tone:.8},slim:{fat:-.2,tone:1},std:{tone:.65},sturdy:{fat:.2,mus:.45,sh:.05,tone:.3},muscle:{fat:-.1,mus:1,sh:.08,tone:.9},chubby:{fat:.6},heavy:{fat:1.1,mus:.1},
 short:{hk:-.07},tall:{hk:.07},broad:{sh:.06},narrow:{sh:-.08}};
A.BUILD_LABEL={thin:'마른',slim:'슬림',std:'표준',sturdy:'건장한',muscle:'근육형',chubby:'통통한',heavy:'풍채 큰',short:'작은 키',tall:'큰 키',broad:'넓은 어깨',narrow:'좁은 어깨'};
// ---------- proportions ----------
A.proportions=function(P){const ag=A.AGE[P.age]||A.AGE.young,st=A.STYLE[P.style||'A'];
 const fem=P.fem!=null?P.fem:(P.sex==='f'?1:0);// 0 = male frame, 1 = female frame, between = androgynous
 const b=Object.assign({fat:0,mus:0,sh:0,hk:0,tone:0},...(P.build||['std']).map(k=>A.BUILD[k]||{}));if(P.body)for(const k in P.body)b[k]=(b[k]||0)+P.body[k];
 const H=C.lerp(ag.H[1],ag.H[0],fem)*(1+b.hk)*(st.key==='B'?.9:1);
 const kid=ag.kid;const heads=ag.heads*(kid>.5?(st.key==='B'?.8:1):st.heads)*(P.headsK||1);const hh=H/heads;
 const leg=ag.leg*(kid>.5?1:st.leg)*(P.legK||1);
 const fat=C.clamp((P.age==='infant'||P.age==='toddler'?.3:0)+b.fat,-.45,1.5),mus=b.mus*(1-kid);
 const s=H/1.65;const crotch=H*leg;const chinY=H-hh;const neckL=hh*ag.neck;const neckBase=chinY-neckL+hh*.06;
 return{P,H,heads,hh,s,fem,fat,mus,sh:b.sh,kid,age:P.age,ag,st,crotch,chinY,neckL,neckBase,stoop:ag.stoop?(P.stoop!=null?P.stoop:1):0,belly:ag.belly*(1-.85*C.clamp(b.tone,0,1)),tone:C.clamp(b.tone,0,1)*(1-kid),asym:P.asym!=null?P.asym:.015}};
// ---------- torso sections: t (0 crotch .. 1 neck base), half width, half depth, z offset (all / torso length) ----------
// adult female and male frames, child and infant frames; ages blend between them
const TF=[[-.07,.1,.08,0],[0,.27,.21,0],[.08,.44,.31,-.01],[.17,.47,.32,-.025],[.31,.415,.28,0],[.40,.345,.25,.012],[.52,.36,.255,.02],[.62,.375,.255,.015],[.70,.385,.255,.01],[.80,.405,.245,-.01],[.87,.385,.215,-.03],[.935,.25,.165,-.045],[1,.13,.13,-.035]];
const TM=[[-.07,.1,.08,0],[0,.26,.21,0],[.08,.415,.29,-.01],[.17,.43,.29,-.02],[.31,.405,.275,0],[.40,.385,.262,.012],[.52,.405,.27,.018],[.62,.43,.285,.018],[.70,.455,.295,.014],[.80,.48,.285,-.004],[.87,.45,.24,-.03],[.935,.29,.175,-.045],[1,.15,.145,-.04]];
const TC=[[-.07,.12,.1,0],[0,.28,.22,0],[.08,.43,.31,-.005],[.17,.44,.31,-.01],[.31,.42,.30,.01],[.40,.41,.30,.025],[.52,.41,.30,.025],[.62,.42,.295,.02],[.70,.425,.29,.012],[.80,.43,.28,0],[.88,.41,.25,-.02],[.95,.3,.19,-.03],[1,.16,.15,-.03]];
const TI=[[-.07,.14,.12,0],[0,.32,.26,0],[.08,.5,.38,0],[.17,.53,.40,.02],[.31,.55,.43,.06],[.40,.56,.44,.08],[.52,.55,.43,.07],[.62,.53,.40,.05],[.70,.51,.37,.03],[.80,.49,.34,.01],[.88,.45,.29,-.01],[.95,.33,.21,-.02],[1,.18,.16,-.02]];
A.torsoKeys=function(Q){let base=A.mixKeys(TM,TF,Q.fem);
 if(Q.kid>0){const kidK=Q.kid>=.9?A.mixKeys(TC,TI,C.clamp((Q.kid-.9)/.1,0,1)*(Q.age==='infant'?1:.55)):TC;base=A.mixKeys(base,kidK,Math.min(1,Q.kid))}
 const fat=Q.fat,mus=Q.mus,sh=Q.sh;const wst=Q.st.waist;
 return base.map(([t,rx,rz,z])=>{const belly=Math.exp(-Math.pow((t-.42)/.16,2));const chest=Math.exp(-Math.pow((t-.75)/.12,2));const hip=Math.exp(-Math.pow((t-.15)/.12,2));const shz=Math.exp(-Math.pow((t-.86)/.08,2));
  const waistZ=Math.exp(-Math.pow((t-.4)/.1,2));
  rx*=(1+fat*(.22*belly+.18*hip+.1))*(1+mus*.12*chest+mus*.2*shz)*(1+sh*shz*1.3)*(1-(1-wst)*waistZ*(1-Q.kid));
  rz*=(1+fat*(.42*belly+.12*hip+.08))*(1+mus*.12*chest)*(1+Q.belly*.25*belly);
  const tn=Q.tone||0;rz*=1-.1*tn*belly;rx*=(1-.05*tn*waistZ)*(1+.04*tn*(1-Q.fem)*chest);
  z+=fat*.06*belly+Q.belly*.05*belly-mus*.01-.012*tn*belly;
  return[t,rx*.62,rz*.62,z]})};
// ---------- skeleton (rest pose: A-pose, arms 42 degrees from vertical) ----------
A.ARM_REST=42*Math.PI/180;
A.skeleton=function(Q){const H=Q.H,hh=Q.hh,s=Q.s,f=Q.fem,k=Q.kid;const J={};const T=Q.neckBase-Q.crotch;
 const stoop=Q.stoop;
 J.root=[0,0,0];J.hips=[0,Q.crotch+T*.12,0];J.spine=[0,Q.crotch+T*.42,.006*s];J.chest=[0,Q.crotch+T*.72,-.004*s+stoop*.02*s];
 J.neck=[0,Q.neckBase-T*.02,-.022*s+stoop*.045*s];J.head=[0,Q.chinY+hh*.02,-.004*s+stoop*.075*s];J.headTop=[0,H,J.head[2]];
 const torsoW=A.prof(A.torsoKeys(Q),.84)[0]*T;
 const shX=torsoW*(.98-f*.1)*(1+Q.sh*.4),shY=Q.crotch+T*(.88-(1-f)*(1-k)*.008);// v10.9 adult men's shoulders sit a touch lower
 const ua=H*(.186-k*.012),fa=H*(.146-k*.01);const ang=A.ARM_REST;
 const thighL=Q.crotch-H*(.285-k*.01)+hh*.02,kneeY=Q.crotch-thighL*.99;const hipX=torsoW*(.5+f*.08)*(1+Q.fat*.05);
 for(const sgn of[1,-1]){const L=sgn>0?'L':'R';const sh=[sgn*shX,shY,-.014*s+stoop*.02*s];J['sh'+L]=sh;J['cl'+L]=[sgn*shX*.25,shY+.005*s,.01*s+stoop*.02*s];
  const el=[sh[0]+sgn*Math.sin(ang)*ua,sh[1]-Math.cos(ang)*ua,sh[2]-.012*s];J['el'+L]=el;
  const wr=[el[0]+sgn*Math.sin(ang)*fa,el[1]-Math.cos(ang)*fa,el[2]+.01*s];J['wr'+L]=wr;
  const hp=[sgn*hipX,Q.crotch+hh*.08,0];J['hp'+L]=hp;
  J['kn'+L]=[sgn*hipX*(.86-f*.06),kneeY,.012*s];J['an'+L]=[sgn*hipX*(.82-f*.04),H*.046,-.012*s];J['to'+L]=[sgn*hipX*.86,.0,H*.075]}
 return J};
// bones: name, parent, joint where it starts
A.BONES=[['root',null,'root'],['hips','root','hips'],['spine','hips','spine'],['chest','spine','chest'],['neck','chest','neck'],['head','neck','head'],
 ['clL','chest','clL'],['uaL','clL','shL'],['faL','uaL','elL'],['hdL','faL','wrL'],['clR','chest','clR'],['uaR','clR','shR'],['faR','uaR','elR'],['hdR','faR','wrR'],
 ['thL','hips','hpL'],['shnL','thL','knL'],['ftL','shnL','anL'],['thR','hips','hpR'],['shnR','thR','knR'],['ftR','shnR','anR']];
// flesh segments for skin weights: [jointA, jointB, bone]
A.SEGS=[['hips','spine','hips'],['spine','chest','spine'],['chest','neck','chest'],['neck','head','neck'],['head','headTop','head'],
 ['clL','shL','clL'],['shL','elL','uaL'],['elL','wrL','faL'],['clR','shR','clR'],['shR','elR','uaR'],['elR','wrR','faR'],
 ['hpL','knL','thL'],['knL','anL','shnL'],['anL','toL','ftL'],['hpR','knR','thR'],['knR','anR','shnR'],['anR','toR','ftR']];
// ---------- limb lofts ----------
// a limb: from a to b, with keys [t, rx, rz, zoff] in metres; 'up' gives the limb's forward direction
A.limb=(a,b,keys,fwd)=>{const ax=sub(b,a),L=len(ax),u=mul(ax,1/L);let f=sub(fwd,mul(u,dot(fwd,u)));f=nrm(f);const r=cross(u,f);
 const mr=Math.max(...keys.map(k=>Math.max(k[1],k[2])+Math.abs(k[3]||0)));const lo=[0,1,2].map(i=>Math.min(a[i],b[i])-mr),hi=[0,1,2].map(i=>Math.max(a[i],b[i])+mr);
 return p=>{const ob=A.boxOut(p,lo,hi);if(ob>.1)return ob;const q=sub(p,a);const tt=dot(q,u)/L;const t=C.clamp(tt,0,1);const pr=A.prof(keys,t);
  const x=dot(q,r),z=dot(q,f)-(pr[2]||0);
  if(tt<0||tt>1){const ax2=(tt<0?-tt:tt-1)*L;const rc=Math.min(pr[0],pr[1]);return C.ell([x,z,ax2],[0,0,0],[pr[0],pr[1],rc])}
  return A.e2(x,z,pr[0],pr[1])}};
// leg, arm and foot section tables (metres for a 1.65 m adult; scaled per person)
const THF=[[0,.088,.092,-.004],[.25,.079,.083,0],[.6,.063,.066,.004],[.88,.05,.053,.006],[1,.047,.05,.004]];
const THM=[[0,.086,.09,-.004],[.25,.078,.082,0],[.6,.064,.067,.004],[.88,.052,.054,.006],[1,.048,.051,.004]];
const SHF=[[0,.046,.049,0],[.12,.045,.05,-.006],[.3,.05,.055,-.012],[.55,.04,.043,-.006],[.85,.029,.031,0],[1,.026,.029,0]];
const SHM=[[0,.048,.05,0],[.12,.048,.052,-.006],[.3,.054,.058,-.013],[.55,.043,.045,-.006],[.85,.031,.033,0],[1,.028,.031,0]];
const UAF=[[0,.045,.047,0],[.15,.043,.045,0],[.45,.036,.038,.003],[.85,.03,.031,0],[1,.029,.03,0]];
const UAM=[[0,.052,.054,0],[.15,.05,.052,0],[.45,.043,.046,.005],[.85,.035,.036,0],[1,.033,.034,0]];
const FAF=[[0,.03,.03,0],[.22,.034,.031,0],[.6,.027,.023,0],[.92,.022,.017,0],[1,.021,.016,0]];
const FAM=[[0,.035,.034,0],[.22,.04,.036,0],[.6,.031,.027,0],[.92,.026,.019,0],[1,.025,.018,0]];
A.limbKeys=function(Q,which){const f=Q.fem;const tab={th:[THM,THF],shn:[SHM,SHF],ua:[UAM,UAF],fa:[FAM,FAF]}[which];let K=A.mixKeys(tab[0],tab[1],f);
 const fat=Q.fat,mus=Q.mus,kid=Q.kid;const s=Q.s*(1+kid*.12);
 const fk={th:.32,shn:.18,ua:.25,fa:.12}[which],mk={th:.12,shn:.12,ua:.28,fa:.16}[which];
 return K.map(([t,rx,rz,z])=>{const g=(1+fat*fk*(which==='th'||which==='ua'?(1.2-t*.6):1))*(1+mus*mk*Math.sin(Math.PI*Math.min(1,t*1.3)));
  const softK=1+kid*.12*(which==='shn'||which==='fa'?1:0);return[t,rx*s*g*softK,rz*s*g*softK,z*s]})};
// ---------- the body ----------
A.bodyParts=function(Q,J){const s=Q.s,T=Q.neckBase-Q.crotch;const TK=A.torsoKeys(Q).map(([t,rx,rz,z])=>[t,rx*T,rz*T,z*T]);const parts={};
 const tLo=[-.5,Q.crotch-.05,-.4],tHi=[.5,Q.neckBase+.05,.4];const stoop=Q.stoop;
 parts.torso=p=>{const ob=A.boxOut(p,tLo,tHi);if(ob>.1)return ob;const tt=(p[1]-Q.crotch)/T;const t=C.clamp(tt,-.07,1);const pr=A.prof(TK,t);
  const zs=stoop*Math.pow(Math.max(0,t-.55)/.45,2)*.06*s;// rounded upper back
  const asym=1+Q.asym*(p[0]>0?1:-1)*Math.exp(-Math.pow((t-.85)/.1,2));// one shoulder a touch lower
  let d=A.e2(p[0],p[2]-pr[2]-zs,pr[0]*asym,pr[1]);if(tt<-.07||tt>1){const ax=(tt<-.07?-.07-tt:tt-1)*T;d=d>0?Math.hypot(d,ax):Math.max(d,ax)}
  return d};
 const fem=Q.fem*(1-Q.kid);
 parts.chestF=p=>{if(fem<.2)return 1;let d=1;for(const k of[1,-1]){const c=[k*T*.085,Q.crotch+T*.70,T*(.085+Q.fat*.02)+stoop*.01];const r=[.05*s*(1+Q.fat*.3),.045*s*(1+Q.fat*.3),.045*s*fem];d=Math.min(d,C.ell(p,c,r))}return d};
 parts.seat=p=>{let d=1;for(const k of[1,-1]){d=Math.min(d,C.ell(p,[k*T*.085,Q.crotch+T*.1,-T*.075],[T*.105,T*.11,T*(.085+fem*.012+Q.fat*.02)]))}return d};
 parts.neck=p=>C.rcone(p,[0,Q.neckBase-T*.06,J.neck[2]],[0,Q.chinY+Q.hh*.12,J.head[2]-.03*s],(.047-.006*Q.fem)*s*(1+Q.fat*.15+Q.mus*.15),(.041-.005*Q.fem)*s*(1+Q.fat*.1+Q.mus*.1));
 const up=[0,0,1],fwd=[0,0,1];
 for(const sgn of[1,-1]){const L=sgn>0?'L':'R';
  const sh=J['sh'+L],el=J['el'+L],wr=J['wr'+L],hp=J['hp'+L],kn=J['kn'+L],an=J['an'+L],to=J['to'+L];
  const shIn=add(sh,[-sgn*.03*s,.004*s,0]);
  parts['ua'+L]=A.limb(shIn,el,A.limbKeys(Q,'ua'),fwd);
  parts['fa'+L]=A.limb(el,wr,A.limbKeys(Q,'fa'),fwd);
  const dl=Q.mus*.15+Q.fat*.1;parts['dl'+L]=p=>C.ell(p,[sh[0]+sgn*.004*s,sh[1]-.014*s,sh[2]],[.04*s*(1+dl)*(1-Q.fem*.12),.046*s*(1+dl),.045*s*(1+dl)]);
  const hpTop=add(hp,[-sgn*.01*s,.07*s,0]);
  parts['th'+L]=A.limb(hpTop,kn,A.limbKeys(Q,'th'),fwd);
  parts['shn'+L]=A.limb(kn,an,A.limbKeys(Q,'shn'),fwd);
  const fs=s*(1+Q.kid*.1);
  parts['ft'+L]=A.limb([an[0],an[1]+.008*fs,an[2]-.028*fs],[to[0],.012*fs,to[2]],[[0,.03*fs,.036*fs,0],[.3,.035*fs,.03*fs,-.01*fs],[.75,.04*fs,.018*fs,-.012*fs],[1,.036*fs,.014*fs,-.012*fs]],[0,1,0]);
 }
 return parts};
// combined body field; 'skip' omits named parts (e.g. hands are separate)
A.bodySDF=function(Q,J){const P=A.bodyParts(Q,J);const s=Q.s;
 const f=p=>{let d=P.torso(p);d=C.smin(d,P.seat(p),.06*s);d=C.smin(d,P.chestF(p),.045*s);d=C.smin(d,P.neck(p),.04*s);
  for(const L of['L','R']){d=C.smin(d,P['dl'+L](p),.05*s);d=C.smin(d,P['ua'+L](p),.03*s);d=C.smin(d,P['fa'+L](p),.02*s);
   d=C.smin(d,P['th'+L](p),.045*s);d=C.smin(d,P['shn'+L](p),.025*s);d=C.smin(d,P['ft'+L](p),.03*s)}
  return C.smax(d,-p[1],.004)};f.parts=P;return f};
// ---------- hands (own frame: wrist at origin, fingers toward -y, palm facing +z for the left hand) ----------
A.HANDPOSE={relax:{c:[.35,.55,.45],t:.3,sp:.05},open:{c:[.02,.05,.03],t:-.1,sp:.18},fist:{c:[1.5,1.65,1.2],t:.95,sp:0},grip:{c:[1.0,1.25,.9],t:.7,sp:.02},
 point:{c:[1.5,1.6,1.2],t:.8,sp:0,ext:[1,0,0,0]},peace:{c:[1.5,1.6,1.2],t:.9,sp:.14,ext:[1,1,0,0]},thumb:{c:[1.5,1.6,1.2],t:-.6,sp:0},
 hold:{c:[.7,.9,.6],t:.55,sp:.03},
 soft:{c:[.34,.52,.42],t:.25,sp:.016,fk:.95,bl:.011,fat:.95,tk:.76,tx:-.4,sz:.93},// v10.15: relaxed hand with readable fingers (slight gaps, natural curl) instead of a mitten blob
 // v10.8 game rest hand: fingers together, gently curled, thumb along the index; blended so it reads as one calm shape at low poly
 wave:{c:[.1,.15,.1],t:0,sp:.12},pinch:{c:[.9,1.1,.8],t:.85,sp:.02,ext:[0,0,1,1]}};
A.handSDF=function(Q,pose='relax'){const hp=A.HANDPOSE[pose]||A.HANDPOSE.relax;const s=Q.s*(1+Q.kid*.15)*(1-Q.fem*.07)*(1+Q.fat*.08+Q.mus*.06)*(hp.sz||1);
 const pw=.074*s,pl=.078*s,pt=.024*s;const fl=[.072,.08,.075,.06].map(v=>v*s*(hp.fk||1)),fr=[.0088,.0093,.0089,.0078].map(v=>v*s*(1+Q.fat*.15)*(hp.fat||1));
 const F=[];for(let i=0;i<4;i++){const bx=(-1.5+i)*pw*.27;const base=[bx,-pl+(i===0||i===3?.006*s:0),.002*s];const dir=nrm([(i-1.5)*hp.sp,-1,0]);
  const ext=hp.ext&&hp.ext[i];let a=0,p=base;const seg=[.45,.31,.24];const pts=[p];
  for(let k=0;k<3;k++){a+=ext?.04:hp.c[k];const ca=Math.cos(a),sa=Math.sin(a);const d=[dir[0]*ca,dir[1]*ca,sa];const q=add(p,mul(d,fl[i]*seg[k]));pts.push(q);p=q}F.push({pts,r:fr[i]})}
 const tc=hp.t;const tb=[-pw*.44,-.016*s,.006*s];const tl=[.042,.034,.028].map(v=>v*s*(hp.tk||1));const tp=[tb];let td=nrm([(hp.tx!=null?hp.tx:-.65)+.5*Math.max(0,tc),-.62-.15*tc,.42+.4*Math.max(0,tc)]),q=tb;
 for(let k=0;k<3;k++){if(k)td=nrm(add(td,[.28*Math.max(0,tc),-.04,.12*Math.max(0,tc)]));q=add(q,mul(td,tl[k]));tp.push(q)}
 const f=p=>{let d=C.box(p,[0,-pl*.52,0],[pw*.46,pl*.5,pt*.42],pt*.42);
  d=C.smin(d,C.ell(p,[-pw*.3,-pl*.32,.004*s],[pw*.26,pl*.36,pt*.75]),.012*s);// thenar pad
  d=C.smin(d,C.ell(p,[0,.004*s,0],[pw*.36,.02*s,pt*.6]),.016*s);// wrist
  for(const Fi of F)for(let k=0;k<3;k++)d=C.smin(d,C.rcone(p,Fi.pts[k],Fi.pts[k+1],Fi.r*(1-.1*k),Fi.r*(.9-.12*k)),(hp.bl||.005)*s);
  for(let k=0;k<3;k++)d=C.smin(d,C.rcone(p,tp[k],tp[k+1],.0118*s*(1-.06*k),.0108*s*(1-.1*k)),.008*s);
  return d};f.bb=[[-.07*s,-.19*s,-.06*s],[.06*s,.03*s,.08*s]];f.tips=F.map(x=>x.pts[3]).concat([tp[3]]);return f};
// ---------- skin weights: nearest bone segments ----------
A.weights=function(pos,J,BI,segFilter){const n=pos.length/3,SI=new Uint16Array(n*4),SW=new Float32Array(n*4);const segs=A.SEGS.filter(x=>!segFilter||segFilter(x));
 const P=[0,0,0];for(let i=0;i<n;i++){P[0]=pos[i*3];P[1]=pos[i*3+1];P[2]=pos[i*3+2];const D=[];for(const[a,b,bone]of segs)D.push([C.segD(P,J[a],J[b]),BI[bone]]);
  D.sort((a,b)=>a[0]-b[0]);const m=new Map();const d0=D[0][0];for(const[d,bi]of D.slice(0,4)){const w=Math.exp(-(d-d0)/.018);m.set(bi,(m.get(bi)||0)+w)}
  const E=[...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4);const tot=E.reduce((s,e)=>s+e[1],0);E.forEach(([bi,w],k)=>{SI[i*4+k]=bi;SW[i*4+k]=w/tot})}
 return{SI,SW}};
G.ANAT=A})(typeof window!=='undefined'?window:globalThis);
