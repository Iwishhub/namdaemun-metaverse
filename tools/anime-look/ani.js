// ---------- 애니풍 반실사 룩 시안(시험용): 두 단계 음영, 색 있는 그림자, 뭉게구름 하늘, 윤곽선, 빛 번짐 ----------
const ANI={lv:window.ANI_LV||0,on:!!window.ANI_LV,ss:1.5};window.ANI=ANI;
(function(){if(!ANI.on)return;const L2=ANI.lv>1;
 // 색 보정 기준값: 채도를 올리고 그늘에 푸른 보랏빛
 Object.assign(GR1P,{day:[.99,.28,L2?1.3:1.22,[.014,.018,.055],[1.03,1.0,.97],.08],dusk:[1.03,.28,L2?1.32:1.24,[.05,.01,.075],[1.08,.96,.86],.12],
  night:[L2?.74:.84,.36,1.14,[.006,.018,.075],[1.02,.97,.96],.2],rain:[1.0,.2,.96,[.012,.02,.045],[.96,.99,1.04],.14]});
 // 하늘: 깊은 파랑 + 덩어리진 뭉게구름
 scene.traverse(o=>{const u=o.material&&o.material.uniforms;if(u&&u.hor&&u.top&&!ANI.sky){ANI.sky=o;u.uT={value:0};u.uC={value:0};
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
  const P=[],N=[];for(const[x,y,z,r]of blobs){const g=new THREE.IcosahedronGeometry(r,1).toNonIndexed();const p=g.attributes.position.array;
   for(let i=0;i<p.length;i+=3){const l=Math.hypot(p[i],p[i+1],p[i+2])||1;N.push(p[i]/l,p[i+1]/l,p[i+2]/l);P.push(p[i]+x,p[i+1]*.92+y,p[i+2]+z)}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  G.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));let nT=0;
  scene.traverse(o=>{const p=o.isMesh&&o.geometry&&o.geometry.parameters;if(p&&o.geometry.type==='ConeGeometry'&&p.radius===2&&p.height===4.5){o.geometry=G;nT++;if(!ANI.pine){ANI.pine=o.material;o.material.color.set('#4f9a4a')}}});ANI.trees=nT}
 // 화면 후처리: 색 보정 + 윤곽선 + 빛 번짐
 const base=renderer.__base,sz=new THREE.Vector2();let rt=null;
 function mkRT(){renderer.getDrawingBufferSize(sz);const w=Math.round(sz.x*ANI.ss),h=Math.round(sz.y*ANI.ss);if(rt&&rt.width===w&&rt.height===h)return;if(rt)rt.dispose();
  rt=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false,generateMipmaps:true});
  rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);U.uPx.value.set(1/w,1/h)}
 const U=ANI.U=Object.assign({tZ:{value:null},uPx:{value:new THREE.Vector2()},uNF:{value:new THREE.Vector2(.08,1200)},uLine:{value:L2?.8:0},uGlow:{value:L2?.5:.38},uDiff:{value:L2?.09:.08}},GR1.U);
 const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
  fragmentShader:`uniform sampler2D tD,tZ;uniform float uCon,uSat,uVig,uExp,uLine,uGlow,uDiff;uniform vec3 uLift,uGain;uniform vec2 uPx,uNF;varying vec2 vU;
  float Q(vec2 u){return mix(1./uNF.x,1./uNF.y,texture2D(tZ,u).x);}
  void main(){vec3 c=texture2D(tD,vU).rgb;
   if(uLine>0.){float qc=Q(vU),a=Q(vU+vec2(uPx.x,0.)),b=Q(vU-vec2(uPx.x,0.)),e=Q(vU+vec2(0.,uPx.y)),f=Q(vU-vec2(0.,uPx.y));
    float L=(abs(a+b-2.*qc)+abs(e+f-2.*qc))/max(max(max(a,b),max(e,f)),qc);float zn=1./max(max(a,b),max(e,f));
    float ed=smoothstep(.0009,.0022,L)*(1.-smoothstep(70.,150.,zn));c=mix(c,c*vec3(.20,.19,.30),ed*uLine);}
   vec3 bl=(texture2D(tD,vU,3.6).rgb+texture2D(tD,vU,5.4).rgb)*.5;
   c=mix(c,1.-(1.-c)*(1.-bl),uDiff);c+=max(bl-.6,0.)*uGlow;
   c=clamp(c*uExp,0.,1.);vec3 s=c*c*(3.-2.*c);c=mix(c,s,uCon);c=c*(1.-.10*c*c);c/=.90;
   float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=c*uGain+uLift*(1.-c);
   vec2 d=vU-.5;c*=1.-uVig*dot(d,d)*2.2;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`}));
 q.frustumCulled=false;qs.add(q);
 const inner=renderer.render.bind(renderer);
 renderer.render=function(s,c){let multi=false;try{multi=AT9.on}catch(e){}if(s!==scene||multi||renderer.getScissorTest()||renderer.getRenderTarget()!==null)return inner(s,c);
  mkRT();U.uNF.value.set(c.near,c.far);const nk=(window.ENV9&&ENV9.nightK)||0;U.uGlow.value=(L2?.5:.38)*(1-.7*nk);U.uDiff.value=(L2?.09:.08)*(1-.6*nk);if(ANI.sky)ANI.sky.material.uniforms.uC.value=Math.min(1,(window.ENV9&&ENV9.cloud)||0);const S=[hemi.color.getHex(),hemi.groundColor.getHex(),hemi.intensity,sun.color.getHex(),sun.intensity];
  hemi.color.multiply(ANI_C.h);hemi.groundColor.multiply(ANI_C.g);hemi.intensity*=.9;sun.color.multiply(ANI_C.s);sun.intensity*=1.1-.45*nk;
  renderer.setRenderTarget(rt);inner(s,c);hemi.color.setHex(S[0]);hemi.groundColor.setHex(S[1]);hemi.intensity=S[2];sun.color.setHex(S[3]);sun.intensity=S[4];const I=renderer.info.render;ST1.ic=I.calls;ST1.it=I.triangles;renderer.setRenderTarget(null);U.tD.value=rt.texture;U.tZ.value=rt.depthTexture;base(qs,qc)};
})();
const ANI_C={h:new THREE.Color(.84,.90,1.14),g:new THREE.Color(.92,.90,1.38),s:new THREE.Color(1.04,.99,.86)};
function aniTick(dt){if(!ANI.on)return;if(ANI.sky)ANI.sky.material.uniforms.uT.value+=dt}
