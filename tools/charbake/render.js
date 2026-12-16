// RENDER: soft cel (toon) shading with warm shadow tint, AO, rim light, hair sheen band, procedural fabric patterns,
// painted-face overlay, and a thin inverted-hull outline. Works with skinned and morphing meshes (three.js r128).
(function(G){const RD={};
RD.light={dir:new THREE.Vector3(.45,.75,.55).normalize(),sky:new THREE.Color('#fff6ee'),ground:new THREE.Color('#b9a8a4'),key:1.0,amb:.42};
const VS=`
#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute float ao; attribute vec2 fuv; attribute float fmask; attribute vec3 rp;
varying vec3 vN; varying vec3 vW; varying float vAO; varying vec2 vFuv; varying float vFm; varying vec3 vRp;
void main(){
 #include <beginnormal_vertex>
 #include <morphnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 vN=normalize((modelMatrix*vec4(objectNormal,0.)).xyz);
 vec4 wp=modelMatrix*vec4(transformed,1.);vW=wp.xyz;vAO=ao;vFuv=fuv;vFm=fmask;vRp=rp;
 gl_Position=projectionMatrix*viewMatrix*wp;
}`;
const FS=`
uniform vec3 uColor;uniform vec3 uColor2;uniform vec3 uShade;uniform vec3 uL;uniform vec3 uSky;uniform vec3 uGround;uniform float uAmb;uniform float uKey;
uniform float uRim;uniform float uSheen;uniform float uSoft;uniform float uTh;uniform float uSpec;uniform float uRough;
uniform sampler2D uFace;uniform float uHasFace;uniform int uPat;uniform float uPatS;uniform float uAOk;uniform float uTint;uniform vec3 uTintC;uniform vec3 uHairAxis;
varying vec3 vN;varying vec3 vW;varying float vAO;varying vec2 vFuv;varying float vFm;varying vec3 vRp;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vW);
 vec3 base=uColor;
 // fabric patterns in rest-pose object space
 if(uPat==1){float s=step(.5,fract(vRp.y*uPatS));base=mix(uColor,uColor2,s);} // horizontal stripes
 else if(uPat==2){float a=step(.5,fract(vRp.x*uPatS)),b=step(.5,fract(vRp.y*uPatS));float c=step(.82,fract(vRp.x*uPatS*2.))+step(.82,fract(vRp.y*uPatS*2.));base=mix(uColor,uColor2,.5*(a+b)*.55);base=mix(base,uColor2*.6,min(c,1.)*.35);} // plaid
 else if(uPat==3){vec2 q=fract(vec2(vRp.x+vRp.z,vRp.y)*uPatS)-.5;base=mix(uColor,uColor2,step(length(q),.2));} // dots
 else if(uPat==4){float s=step(.5,fract((vRp.x+vRp.z)*uPatS));base=mix(uColor,uColor2,s);} // vertical stripes
 else if(uPat==5){float n=hash(floor(vRp.xy*uPatS*8.));base=uColor*(.93+.1*n);} // knit / tweed grain
 else if(uPat==6){float d=fract((vRp.y*1.3+vRp.x)*uPatS);base=mix(uColor,uColor2,smoothstep(.45,.5,d)*smoothstep(.95,.9,d));} // diagonal
 if(uHasFace>.5){vec4 f=texture2D(uFace,vFuv);base=mix(base,f.rgb,f.a*vFm);}
 float ndl=dot(N,uL);float ao=mix(1.,vAO,uAOk);
 float lit=smoothstep(uTh-uSoft,uTh+uSoft,ndl)*smoothstep(.25,.6,ao);
 vec3 shade=base*uShade;
 vec3 col=mix(shade,base,lit*uKey+(1.-uKey)*.5);
 col*=mix(uGround,uSky,N.y*.5+.5)*(1.-uAmb)+uAmb*vec3(1.);
 col*=mix(.78,1.,ao);
 // half-lambert gradient inside the lit band for a soft volume
 col*=.92+.08*clamp(ndl*.5+.5,0.,1.);
 // hair sheen: a bright band across the strands
 if(uSheen>0.){vec3 H=normalize(uL+V);vec3 T=normalize(cross(N,uHairAxis)+1e-4);float th=dot(T,H);float band=smoothstep(.55,.85,sqrt(max(0.,1.-th*th))*0.+dot(N,H));
  col+=uSheen*band*base*.55*lit;}
 if(uSpec>0.){vec3 H=normalize(uL+V);float sp=pow(max(dot(N,H),0.),mix(80.,12.,uRough));col+=uSpec*smoothstep(.3,.5,sp)*vec3(1.)*.35;}
 float rim=pow(1.-max(dot(N,V),0.),3.5);col+=uRim*rim*mix(base,vec3(1.,.96,.92),.5)*(.4+.6*lit);
 if(uTint>0.)col=mix(col,col*uTintC,uTint);
 gl_FragColor=vec4(col,1.);

}`;
RD.toon=function(o={}){const c=new THREE.Color(o.color||'#cccccc');const sh=o.shade?new THREE.Color(o.shade):RD.shadeFor(c,o.kind);
 const m=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:o.side||THREE.FrontSide,
  uniforms:{uColor:{value:c},uColor2:{value:new THREE.Color(o.color2||'#ffffff')},uShade:{value:sh},uL:{value:RD.light.dir},uSky:{value:RD.light.sky},uGround:{value:RD.light.ground},uAmb:{value:RD.light.amb},uKey:{value:RD.light.key},
   uRim:{value:o.rim!=null?o.rim:.18},uSheen:{value:o.sheen||0},uSoft:{value:o.soft!=null?o.soft:.06},uTh:{value:o.th!=null?o.th:.02},uSpec:{value:o.spec||0},uRough:{value:o.rough!=null?o.rough:.6},
   uFace:{value:o.face||RD.blank()},uHasFace:{value:o.face?1:0},uPat:{value:o.pat||0},uPatS:{value:o.patS||20},uAOk:{value:o.aok!=null?o.aok:1},uTint:{value:0},uTintC:{value:new THREE.Color(1,1,1)},uHairAxis:{value:new THREE.Vector3(0,1,0)}}});
 m.skinning=!!o.skinning;m.morphTargets=!!o.morph;m.morphNormals=!!o.morph;m.userData.kind=o.kind;return m};
// shadow colour: darker, warmer and a little more saturated than the base (no grey shadows)
RD.shadeFor=function(c,kind){const hsl={};c.getHSL(hsl);const s=new THREE.Color();
 if(kind==='skin')s.setHSL((hsl.h-.02+1)%1,Math.min(1,hsl.s*1.05+.04),hsl.l*.84);
 else if(kind==='hair')s.setHSL((hsl.h-.02+1)%1,Math.min(1,hsl.s*1.1+.05),hsl.l*.6);
 else s.setHSL((hsl.h-.03+1)%1,Math.min(1,hsl.s*1.08+.04),hsl.l*.7);
 return new THREE.Color(s.r/Math.max(c.r,.02),s.g/Math.max(c.g,.02),s.b/Math.max(c.b,.02)).clampScalar?new THREE.Color(Math.min(1.2,s.r/Math.max(c.r,.02)),Math.min(1.2,s.g/Math.max(c.g,.02)),Math.min(1.2,s.b/Math.max(c.b,.02))):s};
let _blank=null;RD.blank=()=>_blank||(_blank=new THREE.DataTexture(new Uint8Array([0,0,0,0]),1,1,THREE.RGBAFormat));
// outline: inverted hull, constant width in pixels (scaled by distance), tinted by the surface colour
const OVS=`
#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
uniform float uW;
void main(){
 #include <beginnormal_vertex>
 #include <morphnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 vec4 wp=modelMatrix*vec4(transformed,1.);vec3 n=normalize((modelMatrix*vec4(objectNormal,0.)).xyz);
 vec4 vp=viewMatrix*wp;float k=projectionMatrix[3][3]>.5?1./projectionMatrix[1][1]*2.:-vp.z/projectionMatrix[1][1]*.9;
 wp.xyz+=n*uW*k;gl_Position=projectionMatrix*viewMatrix*wp;}`;
RD.outline=function(color,o={}){const m=new THREE.ShaderMaterial({vertexShader:OVS,fragmentShader:`uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.);}`,side:THREE.BackSide,
 uniforms:{uW:{value:o.w!=null?o.w:.0028},uC:{value:new THREE.Color(color)}}});m.skinning=!!o.skinning;m.morphTargets=!!o.morph;return m};
RD.outlineColor=function(hex){const c=new THREE.Color(hex);const hsl={};c.getHSL(hsl);return new THREE.Color().setHSL((hsl.h-.03+1)%1,Math.min(1,hsl.s*.9+.1),hsl.l*.38)};
// geometry from a mesh result + extra attributes
RD.geo=function(m,ex={}){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(m.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(m.nor,3));g.setIndex(new THREE.BufferAttribute(m.idx,1));
 const n=m.pos.length/3;g.setAttribute('ao',new THREE.BufferAttribute(m.ao||new Float32Array(n).fill(1),1));g.setAttribute('rp',new THREE.BufferAttribute(new Float32Array(m.pos),3));
 g.setAttribute('fuv',new THREE.BufferAttribute(ex.fuv||new Float32Array(n*2),2));g.setAttribute('fmask',new THREE.BufferAttribute(ex.fmask||new Float32Array(n),1));return g};
G.RD=RD})(typeof window!=='undefined'?window:globalThis);
