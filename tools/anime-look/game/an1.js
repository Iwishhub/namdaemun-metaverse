// ---------- v10.110 애니풍 반실사 룩(AN1) + 성능 준비(PF1) ----------
// 룩: 두 단계 음영(위 an1chunk), 색 있는 그림자, 뭉게구름 하늘, 둥근 나무, 은은한 빛 번짐. 윤곽선은 기기 등급 hi 에서만. 끄기: #env=old / ndm-env=old / ndm-look=old
// 성능: 그림자 지도는 두 프레임에 한 번, 화면에서 3픽셀도 안 되는 먼 소품은 그리지 않음(layers 5로 숨김; visible 은 건드리지 않음)
const AN1={on:ST1.on&&!!window.AN1_ON,line:true,sky:null,trees:0,mt:0,fr:0};window.AN1=AN1;
const PF1={on:ST1.on,list:[],i:0,scanT:0,K:.0026,hid:0,v:new THREE.Vector3()};window.PF1=PF1;
(function(){if(!AN1.on)return;
 // 색 보정 기준값: 채도를 올리고 그늘에 푸른 보랏빛
 Object.assign(GR1P,{day:[.97,.28,1.22,[.014,.018,.055],[1.03,1.0,.97],.08],dusk:[1.03,.28,1.24,[.05,.01,.075],[1.08,.96,.86],.12],
  night:[.9,.36,1.14,[.006,.018,.075],[1.02,.97,.96],.2],rain:[1.0,.2,.96,[.012,.02,.045],[.96,.99,1.04],.14]});
 // 하늘: 깊은 파랑 + 덩어리진 뭉게구름(비가 오면 하늘을 덮음)
 scene.traverse(o=>{const u=o.material&&o.material.uniforms;if(u&&u.hor&&u.top&&!AN1.sky){AN1.sky=o;u.uT={value:0};u.uC={value:0};
  o.material.fragmentShader=`uniform vec3 top,hor;uniform float uT,uC;varying vec3 vP;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
  float cl(vec2 p){return fb(p)+.22*fb(p*3.1+4.);}
  void main(){float lum=dot(hor,vec3(.3,.6,.1));float day=smoothstep(.4,.75,lum)*(1.-smoothstep(.02,.2,abs(hor.r-hor.b)-.12))*(1.-uC);
   vec3 T=mix(top,vec3(.12,.40,.90),.7*day),H=mix(hor,vec3(.80,.91,1.),.4*day);
   float k=smoothstep(-.02,.62,vP.y);vec3 c=mix(H,T,pow(k,.75));
   float y=max(vP.y,0.);vec2 uv=vP.xz/(y+.2)*1.25+vec2(uT*.003,3.);
   float d=cl(uv),th=mix(.70,.40,uC),cov=smoothstep(th,th+.06,d)*smoothstep(.015,.12,vP.y);
   float sh=smoothstep(-.01,.05,cl(uv+vec2(.09,-.07))-d);
   vec3 lit=mix(hor*1.3+.05,vec3(1.,.99,.96),day),shc=mix(mix(T,hor,.45),vec3(.64,.73,.95),day);
   c=mix(c,mix(lit,shc,sh*.85),cov*.96);gl_FragColor=vec4(c,1.);}`;o.material.needsUpdate=true}});
 // 나무: 원뿔을 둥근 잎 덩어리로
 {const blobs=[[0,.1,0,1.75],[1.05,-.95,.2,1.2],[-.9,-1.0,.55,1.25],[.1,-1.05,-1.05,1.2],[-.55,.9,-.35,1.2],[.5,1.25,.3,1.05],[0,2.0,0,.85]];
  const P=[],N=[];for(const[x,y,z,r]of blobs){const g=new THREE.IcosahedronGeometry(r,1);const p=g.attributes.position.array;
   for(let i=0;i<p.length;i+=3){const l=Math.hypot(p[i],p[i+1],p[i+2])||1;N.push(p[i]/l,p[i+1]/l,p[i+2]/l);P.push(p[i]+x,p[i+1]*.92+y,p[i+2]+z)}g.dispose()}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  G.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));
  scene.traverse(o=>{const p=o.isMesh&&o.geometry&&o.geometry.parameters;if(p&&o.geometry.type==='ConeGeometry'&&p.radius===2&&p.height===4.5){o.geometry=G;AN1.trees++;if(!AN1.pine){AN1.pine=o.material;o.material.color.set('#4f9a4a')}}})}
 // 화면 후처리: 색 보정 + 빛 번짐 (+ 등급 hi 에서 윤곽선)
 const base=renderer.__base,gl2=renderer.capabilities.isWebGL2,sz=new THREE.Vector2();let rt=null,rtLine=null;
 // 깊이를 highp로 읽지 못하는 기기에선 윤곽선을 끔(낮은 정밀도로 읽으면 옷·바닥에 등고선 같은 잔선이 생김)
 const hp=(()=>{try{const g=renderer.getContext(),f=g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT);return !!f&&f.precision>=23}catch(e){return false}})();
 const aa=renderer.getContext().getContextAttributes().antialias;
 const U=AN1.U=Object.assign({tZ:{value:null},uPx:{value:new THREE.Vector2()},uNF:{value:new THREE.Vector2(.08,1200)},uLine:{value:0},uGlow:{value:.38},uDiff:{value:.08},
  uCam:{value:new THREE.Vector3()},uCY:{value:new THREE.Vector3()}},GR1.U);
 function mkRT(line){renderer.getDrawingBufferSize(sz);const ms=gl2&&(aa||line)&&!!THREE.WebGLMultisampleRenderTarget,ss=line&&!ms&&renderer.getPixelRatio()<1.5?1.5:1,w=Math.round(sz.x*ss),h=Math.round(sz.y*ss);
  if(rt&&rt.width===w&&rt.height===h&&rtLine===line)return;if(rt){if(rt.depthTexture)rt.depthTexture.dispose();rt.dispose()}rtLine=line;
  const o={minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false,generateMipmaps:true};
  if(ms){rt=new THREE.WebGLMultisampleRenderTarget(w,h,o);rt.samples=4}
  else rt=new THREE.WebGLRenderTarget(w,h,o);
  if(gl2||renderer.extensions.get('WEBGL_depth_texture'))rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);// 깊이 24비트(없으면 16비트라 먼 현판·기둥이 겹쳐 보임)
  U.uPx.value.set(1/w,1/h)}
 const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
  fragmentShader:`uniform sampler2D tD;uniform highp sampler2D tZ;uniform float uCon,uSat,uVig,uExp,uLine,uGlow,uDiff;uniform vec3 uLift,uGain,uCam,uCY;uniform vec2 uPx,uNF;varying vec2 vU;
  float Q(vec2 u){return mix(1./uNF.x,1./uNF.y,texture2D(tZ,u).x);}
  float WY(vec2 u,float q){vec2 n=u*2.-1.;return uCam.x+(uCY.z+n.x*uCam.y*uCY.x+n.y*uCam.z*uCY.y)/q;}
  void main(){vec3 c=texture2D(tD,vU).rgb;
   if(uLine>0.){// 윤곽선은 바깥 실루엣만: 앞 물체가 가리는 자리의 '뒤쪽' 화소에, 거리의 4%·14cm 넘는 깊이 차에서만 긋는다(주름·굴곡·무늬엔 선 없음)
    float qc=Q(vU),T=max(.04,.14*qc);vec2 p=uPx;
    float a=Q(vU+vec2(p.x,0.)),b=Q(vU-vec2(p.x,0.)),e=Q(vU+vec2(0.,p.y)),f=Q(vU-vec2(0.,p.y));
    float a2=Q(vU+vec2(2.*p.x,0.)),b2=Q(vU-vec2(2.*p.x,0.)),e2=Q(vU+vec2(0.,2.*p.y)),f2=Q(vU-vec2(0.,2.*p.y));
    float L1=max(max(a+b-2.*qc,e+f-2.*qc),0.)/max(max(a,b),max(e,f));
    float L2=max(max(a2+b2-2.*qc,e2+f2-2.*qc),0.)/max(max(a2,b2),max(e2,f2));
    float ym=max(max(max(WY(vU+vec2(p.x,0.),a),WY(vU-vec2(p.x,0.),b)),max(WY(vU+vec2(0.,p.y),e),WY(vU-vec2(0.,p.y),f))),WY(vU,qc));
    float ed=max(smoothstep(T,T*1.7,L1),.42*smoothstep(T,T*1.7,L2))*(1.-smoothstep(45.,110.,1./max(max(a,b),max(e,f))))*smoothstep(.22,.45,ym);
    c=mix(c,c*vec3(.34,.31,.42),ed*uLine);}
   vec3 bl=(texture2D(tD,vU,3.6).rgb+texture2D(tD,vU,5.4).rgb)*.5;
   c=mix(c,1.-(1.-c)*(1.-bl),uDiff);c+=max(bl-.7,0.)*uGlow;
   c=clamp(c*uExp,0.,1.);vec3 s=c*c*(3.-2.*c);c=mix(c,s,uCon);c=c*(1.-.10*c*c);c/=.90;
   float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=c*uGain+uLift*(1.-c);
   vec2 d=vU-.5;c*=1.-uVig*dot(d,d)*2.2;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`}));
 q.frustumCulled=false;qs.add(q);
 const CH=new THREE.Color(.84,.90,1.14),CG=new THREE.Color(.92,.90,1.38),CS=new THREE.Color(1.04,.99,.86);
 const inner=renderer.render.bind(renderer);
 renderer.render=function(s,c){if(s!==scene||!AN1.on)return inner(s,c);
  // 조명은 그리기 직전에만 바꾸고 바로 되돌림(다른 코드가 매 프레임 값을 다시 쓰지 않아도 누적되지 않게)
  const nk=(window.ENV9&&ENV9.nightK)||0,S=[hemi.color.getHex(),hemi.groundColor.getHex(),hemi.intensity,sun.color.getHex(),sun.intensity];
  hemi.color.multiply(CH);hemi.groundColor.multiply(CG);hemi.intensity*=.92;sun.color.multiply(CS);sun.intensity*=.96-.36*nk;
  let multi=false;try{multi=AT9.on}catch(e){}
  try{if(!ST1.grade||multi||renderer.getScissorTest()||renderer.getRenderTarget()!==null)inner(s,c);
   else{const line=AN1.line&&hp&&ST1.tier==='hi';mkRT(line);U.uLine.value=line?.72:0;U.uGlow.value=.3*(1-.7*nk);U.uDiff.value=.05*(1-.6*nk);
    if(line){const e=c.matrixWorld.elements,t=Math.tan(c.fov*Math.PI/360);U.uNF.value.set(c.near,c.far);U.uCam.value.set(e[13],t*c.aspect,t);U.uCY.value.set(e[1],e[5],-e[9])}
    renderer.setRenderTarget(rt);inner(s,c);const I=renderer.info.render;ST1.ic=I.calls;ST1.it=I.triangles;renderer.setRenderTarget(null);U.tD.value=rt.texture;U.tZ.value=rt.depthTexture||null;base(qs,qc)}}
  finally{hemi.color.setHex(S[0]);hemi.groundColor.setHex(S[1]);hemi.intensity=S[2];sun.color.setHex(S[3]);sun.intensity=S[4]}};
 AN1.rtInfo=()=>rt&&{w:rt.width,h:rt.height,line:rtLine,msaa:!!rt.isWebGLMultisampleRenderTarget}})();
// 마스코트는 원래 음영 그대로 둠(두 단계 음영 제외)
function an1Keep(g){if(!g||g.userData.an1k)return;g.userData.an1k=1;g.traverse(o=>{o.userData.pfKeep=1;const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
 for(const m of ms){if(m.defines&&m.defines.ANI_OFF)continue;m.defines=Object.assign({},m.defines,{ANI_OFF:1});m.needsUpdate=true}})}
// 먼 소품 생략: 캐릭터(스킨 메시가 있는 묶음)와 마스코트는 제외하고, 작은 메시만 거리로 판단
function pf1Scan(){const roots=new Set();scene.traverse(o=>{if(!o.isSkinnedMesh||!o.skeleton||!o.skeleton.bones[0])return;const A=new Set();let p=o;while(p){A.add(p);p=p.parent}
  let b=o.skeleton.bones[0];while(b&&!A.has(b))b=b.parent;if(b&&b!==scene)roots.add(b)});
 const L=[];(function walk(o){if(roots.has(o)||o.userData.pfKeep||o.userData.an1k)return;
  if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry&&(o.layers.mask===1||o.layers.mask===32)){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();
   const e=o.matrixWorld.elements,sc=Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10])),r=g.boundingSphere.radius*sc;
   if(r>0&&r<1){const d=r/PF1.K;L.push(o,d*d)}}
  const ch=o.children;for(let i=0;i<ch.length;i++)walk(ch[i])})(scene);
 const old=PF1.list;PF1.list=L;PF1.i=0;const keep=new Set();for(let i=0;i<L.length;i+=2)keep.add(L[i]);for(let i=0;i<old.length;i+=2)if(!keep.has(old[i])&&old[i].layers.mask===32)old[i].layers.mask=1}
function pf1Show(){const L=PF1.list;for(let i=0;i<L.length;i+=2)if(L[i].layers.mask===32)L[i].layers.mask=1;PF1.hid=0}
function an1Tick(dt){AN1.fr++;
 if(AN1.on){if(AN1.sky){const u=AN1.sky.material.uniforms;u.uT.value+=dt;u.uC.value=Math.min(1,(window.ENV9&&ENV9.cloud)||0)}
  if((AN1.mt-=dt)<=0){AN1.mt=2;try{for(const m of MASC)an1Keep(m.g)}catch(e){}try{an1Keep(FEST.hae)}catch(e){}}}
 if(!PF1.on)return;
 // 그림자 지도: 두 프레임에 한 번만 다시 그림
 renderer.shadowMap.autoUpdate=false;if(AN1.fr&1)renderer.shadowMap.needsUpdate=true;
 let multi=false;try{multi=AT9.on}catch(e){}if(multi||window.__in){if(PF1.hid)pf1Show();return}
 if((PF1.scanT-=dt)<=0){PF1.scanT=5;pf1Scan()}
 const L=PF1.list,n=Math.min(L.length,1400),v=PF1.v,cp=camera.position;let i=PF1.i;
 for(let k=0;k<n;k+=2){if(i>=L.length)i=0;const o=L[i],bs=o.geometry.boundingSphere;if(bs){v.copy(bs.center).applyMatrix4(o.matrixWorld);const far=v.distanceToSquared(cp)>L[i+1];
   if(far){if(o.layers.mask===1){o.layers.mask=32;PF1.hid++}}else if(o.layers.mask===32){o.layers.mask=1;PF1.hid--}}i+=2}
 PF1.i=i}
