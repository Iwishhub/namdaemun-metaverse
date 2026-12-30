// puts the new look on a pack (one mesh of NB3 for one of the four)
function ds14Extra(i,lod){const c=ds14Extra.c||(ds14Extra.c={}),k=i+lod;if(c[k])return c[k];const M=DSH.Mesh();M.lo=lod!=='near';M.tint=ds14Tint(i);DSHAIR[i](M,lod);M.hn=M.p.length/3;ds14Gems(i,M);M.gn=M.p.length/3;if(i<2)ds14Skirt(M,lod,i);M.kn=M.p.length/3;ds14Kit(i,M,lod);return c[k]=M}
function ds14Style(L,i,lod){const G=L.G,a=G.attributes,B=DS14.bn,N=a.position.count,ix=G.index.array,K=[];
 for(let t=0;t<ix.length;t+=3){const r=a.aReg.getX(ix[t]);if(r!==3&&!(i<2&&r===2))K.push(ix[t],ix[t+1],ix[t+2])}
 const M=ds14Extra(i,lod),m=M.p.length/3,gr=(n,k)=>{const o=a[n].array,v=new o.constructor((N+m)*k);v.set(o);G.setAttribute(n,new THREE.BufferAttribute(v,k));return v},P=gr('position',3),Q=gr('normal',3),C=gr('color',3),R=gr('aReg',1),SI=gr('skinIndex',4),SW=gr('skinWeight',4),ss=DSH.ss;
 // the body: round light on trunk and sleeves, the shirt tucked in under the waistband, the sleeves of 벚 a little puffed
 for(let k=0;k<N;k++){if(R[k]>1)continue;const x=P[k*3],y=P[k*3+1],z=P[k*3+2],sg=x<0?-1:1,ax=x*sg;if(y<.72)continue;
  // softer, narrower shoulders and slimmer sleeves
  const t=(ax-.190)*.6157-(y-1.384)*.7880,h=(ax-.190)*.7880+(y-1.384)*.6157,a=ss(.03,.10,t)*ss(.150,.205,ax+Math.max(0,y-1.2)*.3);if(y>1.28&&t<.15){const r=ss(-.085,-.01,t)*(1-ss(.06,.15,t))*ss(-.005,.055,h),d=.036*r;P[k*3]-=sg*.7880*d;P[k*3+1]-=.6157*d}
  if(a>0){const f=1-a*(.135-.05*ss(.36,.42,t)),qh=(P[k*3]*sg-.190)*.7880+(P[k*3+1]-1.384)*.6157,d=qh*(1-f);P[k*3]-=sg*.7880*d;P[k*3+1]-=.6157*d;P[k*3+2]=-.005+(z+.005)*f}}
 for(let k=0;k<N;k++){if(R[k]!==1)continue;let x=P[k*3],y=P[k*3+1],z=P[k*3+2];const sg=x<0?-1:1,ax=Math.abs(x),dx=ax-.190,dy=y-1.384,t=dx*.6157-dy*.7880,qx=dx-t*.6157,qy=dy+t*.7880,arm=y<.86?0:ss(.02,.09,t)*ss(.150,.205,ax+Math.max(0,y-1.2)*.3);
  let nx,ny,nz;if(arm>.5){const l=Math.hypot(qx,qy,z+.005)||1;nx=qx*sg/l;ny=qy/l;nz=(z+.005)/l;if(i===0){const e=1+.16*ss(.02,.12,t)*(1-ss(.17,.30,t))+.10*ss(.30,.36,t)*(1-ss(.36,.40,t));P[k*3]=x+qx*(e-1)*sg;P[k*3+1]=y+qy*(e-1);P[k*3+2]=z*e}}
  else{const l=Math.hypot(x/.15,.10,(z-.01)/.12)||1;nx=x/.15/l;ny=.10/l+ss(1.33,1.45,y)*.7;nz=(z-.01)/.12/l;if(y<1.075&&ax<.2){const f=1-.09*ss(1.075,1.045,y);P[k*3]=x*f;P[k*3+2]=.02+(z-.02)*f}}
  const w=.82;let a0=Q[k*3]*(1-w)+nx*w,a1=Q[k*3+1]*(1-w)+ny*w,a2=Q[k*3+2]*(1-w)+nz*w,l=Math.hypot(a0,a1,a2)||1;Q[k*3]=a0/l;Q[k*3+1]=a1/l;Q[k*3+2]=a2/l}
 for(let k=0;k<m;k++){const o=N+k,y=M.p[k*3+1],x=M.p[k*3],g=M.g[k];for(let j=0;j<3;j++){P[o*3+j]=M.p[k*3+j];Q[o*3+j]=M.n[k*3+j];C[o*3+j]=M.c[k*3+j]}
  if(k<M.gn){R[o]=k<M.hn?3:0;const h=g===2||k>=M.hn?1:ss(1.40,1.53,y);SI[o*4]=B.head;SI[o*4+1]=B.chest;SW[o*4]=h;SW[o*4+1]=1-h}
  else{R[o]=k<M.kn?2:0;const u=Math.max(0,Math.min(1,(.97-y)/.2))*(g===31||k>=M.kn&&i>1?.25:.72),s=ss(-.10,.10,x);SI[o*4]=B.hips;SI[o*4+1]=B.thighL;SI[o*4+2]=B.thighR;SW[o*4]=1-u;SW[o*4+1]=u*s;SW[o*4+2]=u*(1-s)}}
 for(const v of M.i)K.push(v+N);G.setIndex(K);
 const H=new Float32Array(N+m);for(let k=0;k<m;k++){const y=M.p[k*3+1],g=M.g[k];H[N+k]=k>=M.gn?-ss(1.0,.60,y):k>=M.hn?0:g===2?ss(1.74,1.40,y):ss(1.60,1.20,y)}G.setAttribute('aSw',new THREE.BufferAttribute(H,1));
 // the drawn outline: the same points, every triangle turned to agree with its normals
 const I=G.index.array.slice(),n=(a,b,c)=>{const u=[0,1,2].map(j=>P[b*3+j]-P[a*3+j]),v=[0,1,2].map(j=>P[c*3+j]-P[a*3+j]);return(u[1]*v[2]-u[2]*v[1])*(Q[a*3]+Q[b*3]+Q[c*3])+(u[2]*v[0]-u[0]*v[2])*(Q[a*3+1]+Q[b*3+1]+Q[c*3+1])+(u[0]*v[1]-u[1]*v[0])*(Q[a*3+2]+Q[b*3+2]+Q[c*3+2])},J=[];for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2];if(a>=N&&M.g[a-N]===9)continue;if(n(a,b,c)<0)J.push(a,c,b);else J.push(a,b,c)}
 const o=new THREE.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight','aSw'])o.setAttribute(k,G.attributes[k]);o.setIndex(J);o.userData.reg=G.attributes.aReg;if(G.userData.ink)G.userData.ink.dispose();G.userData.ink=o}
// what is painted on the clothes, in the shader: p = the place on the resting figure
const DSART=`uniform vec3 uSkin;
 float dsB(float a,float b,float e){return 1.-smoothstep(e,e+.0014,max(a,b));}
 void dsPaint(inout vec3 c,vec3 k,float d){c=mix(c,k,1.-smoothstep(-.0010,.0010,d));}
 void dsStage(inout vec3 c){vec3 p=vOver.xyz;float ax=abs(p.x),y=p.y;bool fr=p.z>-.02;
  float t=(ax-.190)*.6157-(y-1.384)*.7880;bool arm=ax>.158&&y>.86;
  vec3 iv=vec3(.905,.880,.855),nv=vec3(.150,.172,.290),gd=vec3(.93,.76,.40),ln=vec3(.30,.22,.27);float q=vOver.w;
  if(vReg<.5)return;
  if(vReg>2.5&&vReg<3.5){c*=1.10;return;}
  if(vReg<1.5){vec3 sh=c;c=iv;
   if(!arm&&fr){c*=1.-.10*(1.-smoothstep(.0006,.0022,abs(ax-.012)));}
   if(uStar<1.5){vec3 pk=vec3(.965,.600,.715);float o=.040+.030*smoothstep(1.40,1.14,y)-.02*smoothstep(1.17,1.12,y);float d=max(1.112+.030*smoothstep(.10,.0,ax)-y,fr?o-ax:-1.);if(arm)d=max(t-.365,-1.);
     vec2 g=floor(p.xy/.0062+.5*sin(p.z*90.));vec3 k=pk*(1.+.05*sin(g.x*2.1+g.y*4.7)*sin(g.y*1.7));dsPaint(c,ln*1.5,d-.0016);dsPaint(c,iv,d);dsPaint(c,k,d+.0085);
     if(arm)dsPaint(c,gd,abs(t-.352)-.0016);else{dsPaint(c,gd,max(abs(d+.0105)-.0013,-1.));}
     if(fr&&!arm){float b=abs(fract((y-1.150)/.046)-.5)*.046;vec2 e=vec2(ax-o-.020,b);if(y>1.14&&y<1.34)dsPaint(c,gd,length(e)-.0058);}}
   else if(uStar<2.5){vec3 mt=vec3(.400,.720,.605),dg=vec3(.110,.400,.310);float d=max(ax-(.124+.036*smoothstep(1.30,1.16,y)),y-1.395-ax*.10);if(fr)d=max(d,.062*sqrt(clamp((y-1.150)/.16,0.,1.))-ax);
     dsPaint(c,ln,d-.0016);dsPaint(c,mt,d);dsPaint(c,iv,abs(d+.0072)-.0016);if(fr&&d<-.003&&y<1.150){c*=1.-.35*(1.-smoothstep(.0006,.0020,abs(p.x-.030)));vec2 e=vec2(abs(p.x)-.024,abs(fract((y-1.075)/.040)-.5)*.040);dsPaint(c,gd,length(e)-.0066);dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.0015,.0015))-.0022);}
     if(arm){dsPaint(c,mt,abs(t-.385)-.0100);dsPaint(c,gd,abs(abs(t-.385)-.0085)-.0011);}}
   else if(uStar<3.5){float d=max(ax-(.120+.045*smoothstep(1.30,1.16,y)),y-1.395-ax*.10);if(fr)d=max(d,(y-1.165)*.27-ax);dsPaint(c,nv*.55,d-.0016);dsPaint(c,nv*1.25,d);dsPaint(c,gd,abs(d+.0060)-.0014);
     if(fr&&d<-.003){vec2 e=vec2(ax-.026,abs(fract((y-1.075)/.034)-.5)*.034);if(y<1.172){c*=1.-.45*(1.-smoothstep(.0006,.0020,abs(p.x)));dsPaint(c,gd,length(e)-.0060);dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.0015,.0015))-.0020);}
       dsPaint(c,gd,max(abs(y-1.235-.12*(ax-.07))-.0016,abs(ax-.082)-.022));}
     if(arm){vec3 am=vec3(.985,.700,.240);dsPaint(c,am,max(abs(t-.150)-.0085,-1.));dsPaint(c,gd*.8,abs(abs(t-.150)-.0098)-.0012);}}
   else{vec3 lv=vec3(.735,.675,.905);c=lv*(1.+.05*sin(p.x*26.+y*19.));if(fr&&!arm)c*=1.-.12*(1.-smoothstep(.0006,.0022,abs(ax-.012)));
     float w=1.205-.020*cos(ax*24.)+(fr?.018*smoothstep(.05,.0,ax):0.);float d=arm?1.:y-w;dsPaint(c,nv*.5,d-.0016);dsPaint(c,nv*.92,d);dsPaint(c,vec3(.62,.52,.94),abs(d+.0070)-.0018);
     if(d<-.010){float a=abs(ax-.062);c*=1.-.35*(1.-smoothstep(.0006,.0022,a));if(fr){float r=fract((y-1.07)/.028);float cr=min(abs(ax-.022*r),abs(ax-.022*(1.-r)));dsPaint(c,vec3(.80,.72,.98),max(cr-.0015,ax-.023));vec2 e=vec2(ax-.023,abs(r-.5)*.028-.014);dsPaint(c,gd,length(e)-.0036);}}
     if(arm){dsPaint(c,nv*.92,.375-t);dsPaint(c,vec3(.62,.52,.94),abs(t-.379)-.0018);}}
  }
  else if(vReg<2.5){float fs=mix(1.,clamp(c.b/max(uBot.b,.02),.35,1.),.8);c=nv;
   if(uStar<1.5&&y<1.03){float u=fract(atan(p.x,p.z)*24./6.28319),k=smoothstep(1.03,.90,y);c*=1.+.22*k*(smoothstep(.08,.45,u)-.5);dsPaint(c,vec3(.930,.500,.640),max(abs(u-.03)*.05-.0085*smoothstep(.90,.60,y),y-.90));c*=1.-.45*k*(1.-smoothstep(.02,.05,abs(u-.18)));}
   if(uStar<1.5){dsPaint(c,nv*1.55,1.036-y);dsPaint(c,gd,abs(y-1.034)-.0016);dsPaint(c,vec3(.965,.600,.715),abs(y-.640)-.0068);dsPaint(c,gd,abs(y-.658)-.0016);if(y<.614)c=iv;}
   else if(uStar<2.5){vec3 mt=vec3(.400,.720,.605);c=mt;if(fr){float o=abs(p.x-.030);c*=1.-.38*(1.-smoothstep(.0008,.0026,o))*step(y,1.03);vec2 e=vec2(abs(p.x)-.026,abs(fract((y-.655)/.082)-.5)*.082);if(y>.655&&y<1.02)dsPaint(c,gd,length(e)-.0085);if(y>.655&&y<1.02)dsPaint(c,vec3(1.,.93,.70),length(e-vec2(-.002,.002))-.0030);}
     else c*=1.-.30*(1.-smoothstep(.0008,.0026,ax))*step(y,1.03);
     dsPaint(c,vec3(.075,.300,.235),1.028-y);dsPaint(c,gd,abs(y-1.028)-.0014);if(fr){vec2 b=abs(vec2(p.x,y-1.046))-vec2(.017,.012);dsPaint(c,gd,max(b.x,b.y));dsPaint(c,vec3(.075,.300,.235),max(b.x,b.y)+.0045);}
     dsPaint(c,iv,abs(y-.640)-.0030);dsPaint(c,vec3(.110,.400,.310),abs(y-.618)-.0075);}
   else if(uStar<3.5){c=nv*1.06;if(y>1.031)c*=1.4;dsPaint(c,nv*.55,abs(y-1.030)-.0010);if(y<1.0){float s=abs(p.z+.012);if(ax>.10)dsPaint(c,gd,s-.0040);if(fr)c*=1.+.40*(1.-smoothstep(.0010,.0030,abs(ax-.088)));}
     if(fr){vec2 b=abs(vec2(p.x,y-1.046))-vec2(.016,.010);dsPaint(c,gd,max(b.x,b.y));dsPaint(c,nv,max(b.x,b.y)+.0045);}}
   else{c=nv*.92;if(y>1.031)c*=1.35;dsPaint(c,vec3(.62,.52,.94),abs(y-.578)-.0050);dsPaint(c,gd,abs(y-.590)-.0014);if(fr)c*=1.-.45*(1.-smoothstep(.0008,.0024,abs(p.x-.070)))*step(y,.76);
     if(fr||true){float ch=1.012-.030*cos(clamp(ax/.16,0.,1.)*3.1416)*.5;float r=fract(atan(p.x,p.z)*22.);dsPaint(c,gd,max(abs(y-ch+.018)-.0032,.0040-r*.02));}}
  
   c*=fs;}
  else if(vReg>3.5&&vReg<4.5&&y<.90&&ax<.30){vec3 sk=uSkin;
   if(uStar<1.5){c=mix(sk,vec3(.93,.86,.84),.55);if(y<.205){c=vec3(.93,.90,.88);if(p.z>0.)c*=1.-.25*(1.-smoothstep(.0008,.0025,abs(fract(y/.022)-.5)*.022))*step(abs(ax-.092),.018);}dsPaint(c,vec3(.965,.600,.715),abs(y-.202)-.0050);}
   else if(uStar<2.5){c=mix(sk*.62,vec3(.130,.150,.215),.84);if(y<.170)c=vec3(.110,.330,.265);dsPaint(c,gd,abs(y-.168)-.0030);}
   else if(uStar>3.5)c=mix(sk*.62,vec3(.150,.120,.215),.80);
   if(y>.66)c=nv*.7;}
  else if(vReg>4.5&&vReg<5.5){if(uStar<1.5){c=vec3(.97,.94,.92);if(y<.012)c=vec3(.93,.62,.70);}else if(uStar<2.5){c=vec3(.110,.330,.265);if(y<.012)c=gd*.8;}else if(uStar<3.5){c=vec3(.97,.95,.92);if(y<.014)c=gd;}else{c=vec3(.155,.125,.235);if(y<.012)c=vec3(.62,.52,.94);}}
  else if(vReg>5.5&&uStar>1.5&&y<1.375){float a=fract((y+p.x*.8)*24.);c=mix(c,mix(uAcc,vec3(1.),.72),smoothstep(.60,.64,a)*(1.-smoothstep(.96,1.,a)));}
 }
`;
// hair and skirt lag behind the body: uSwy = how far the loose ends are carried off (x, y, z), hair in .xyz of the first, skirt in the second
const DSSW='attribute float aSw; uniform vec3 uSwy; uniform vec3 uSwk;\n',DSSX='vec3 transformed = gSh; if ( aSw > 0.0 ) transformed += uSwy * aSw * aSw; else if ( aSw < 0.0 ) transformed += uSwk * ( - aSw ) * vec3( 1.0, 1.0, 1.0 );';
function ds14Dress(P,X){if(!X||X.dsD)return;X.dsD=1;const U=P.dsU||(P.dsU={uSwy:{value:new THREE.Vector3()},uSwk:{value:new THREE.Vector3()},uGlw:{value:0}});
 const patch=(m,key,fn)=>{const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=sh=>{f.call(m,sh);Object.assign(sh.uniforms,U);sh.vertexShader=DSSW+sh.vertexShader.replace('vec3 transformed = gSh;',DSSX);if(fn)fn(sh)};m.customProgramCacheKey=()=>k.call(m)+key;m.needsUpdate=true};
 patch(X.body,'ds14art',sh=>{sh.vertexShader=sh.vertexShader.replace(/vSkinK = aReg > 3\.5[^;]*;/,'$& if ( aReg > 2.5 && aReg < 3.5 ) vSkinK = 0.85; else if ( aReg > 0.5 && aReg < 1.5 ) vSkinK = 0.50; else if ( aReg > 1.5 && aReg < 2.5 ) vSkinK = 0.35; else if ( aReg < 0.5 ) vSkinK = 0.4;');
  sh.fragmentShader=sh.fragmentShader.replace('void nbStage(',DSART+'uniform float uGlw;\nvoid nbStage(').replace('nbStage( diffuseColor.rgb )','dsStage( diffuseColor.rgb )').replace(/dsStage\( diffuseColor\.rgb \);/,'$& totalEmissiveRadiance += diffuseColor.rgb * uGlw;').replace('vec3 hn = normalize( normal ); float b =','vec3 hn = normalize( normal ); hn.y += 0.022 * sin( vOver.x * 210.0 ) + 0.016 * sin( vOver.x * 97.0 + vOver.z * 60.0 ); float b = 0.36 *')});
 if(X.fm&&!X.fm.dsG){const m=X.fm,f=m.onBeforeCompile,k=m.customProgramCacheKey;m.dsG=1;m.onBeforeCompile=sh=>{f.call(m,sh);sh.uniforms.uGlw=U.uGlw;sh.fragmentShader='uniform float uGlw;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uGlw;')};m.customProgramCacheKey=()=>k.call(m)+'ds14glow';m.needsUpdate=true}// the face takes the stage light too
 patch(X.ink0,'ds14ink');X.ink0.polygonOffsetFactor=1;X.ink0.polygonOffsetUnits=14/* thin locks lie close together: the line must not cut through them where the depth is coarse */}
