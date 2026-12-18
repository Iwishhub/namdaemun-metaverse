// ---------- v10.97 반실사 2단계(1회차): 하늘 반사맵(유리 빌딩·젖은 바닥), 건물 밑 접지 그림자, 비 온 뒤 젖은 광택 ----------
// 끄기: #env=old 또는 localStorage ndm-env="old" (ST1과 같은 스위치)
const R2={on:ST1.on,key:'',t:0,env:null,pm:null,cv:null,metal:[],ground:[],ao:null};window.R2=R2;
(function(){if(!R2.on)return;
 // 하늘 그림(작은 파노라마 한 장): 위는 하늘 꼭대기색, 가운데 지평선색, 아래는 땅색. 시간대가 바뀔 때만 다시 그림
 const c=document.createElement('canvas');c.width=128;c.height=64;R2.cv=c;const tx=new THREE.CanvasTexture(c);tx.mapping=THREE.EquirectangularReflectionMapping;R2.tx=tx;
 try{R2.pm=new THREE.PMREMGenerator(renderer)}catch(e){R2.pm=null}
 // 반사를 받을 재질: 금속성이 있는 유리·금속(빌딩 유리면 등), 그리고 넓고 평평한 바닥(포장·도로)
 const box=new THREE.Box3(),sz=new THREE.Vector3(),seen=new Set();
 scene.traverse(o=>{if(!o.isMesh||!o.material)return;const ms=Array.isArray(o.material)?o.material:[o.material];
  for(const m of ms){if(!m.isMeshStandardMaterial||seen.has(m))continue;
   if(m.metalness>.1){seen.add(m);R2.metal.push(m);continue}
   if(!o.isInstancedMesh&&!o.isSkinnedMesh){box.setFromObject(o);box.getSize(sz);if(sz.y<.15&&sz.x*sz.z>60&&box.max.y<.2){seen.add(m);R2.ground.push({m,r:m.roughness,c:m.color.clone(),ei:0})}}}});
 // 건물 밑 접지 그림자: 건물 둘레를 따라 바깥으로 1.4m, 벽에서 멀어질수록 옅어지는 띠 하나로 합침(그리기 호출 1회)
 const P=[],A=[],I=[];let n=0;
 for(const b of (typeof blds!=='undefined'?blds:[])){const p=b.p;if(!p||p.length<3)continue;let ar=0;for(let k=0;k<p.length;k++){const a=p[k],q=p[(k+1)%p.length];ar+=a[0]*q[1]-q[0]*a[1]}const s=ar>0?1:-1;
  for(let k=0;k<p.length;k++){const a=p[k],q=p[(k+1)%p.length],dx=q[0]-a[0],dz=q[1]-a[1],L=Math.hypot(dx,dz);if(L<.6)continue;
   const nx=dz/L*s,nz=-dx/L*s,w=1.7,i0=P.length/3;// 바깥 방향(다각형 감김에 맞춤)
   P.push(a[0],.045,a[1], q[0],.045,q[1], q[0]+nx*w,.045,q[1]+nz*w, a[0]+nx*w,.045,a[1]+nz*w);A.push(1,1,0,0);I.push(i0,i0+1,i0+2,i0,i0+2,i0+3);n++}}
 if(n){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aA',new THREE.Float32BufferAttribute(A,1));g.setIndex(I);
  const m=new THREE.ShaderMaterial({uniforms:{uK:{value:.46}},transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
   vertexShader:'attribute float aA;varying float vA;void main(){vA=aA;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
   fragmentShader:'uniform float uK;varying float vA;void main(){float a=vA*vA*(3.0-2.0*vA);gl_FragColor=vec4(0.0,0.0,0.0,a*uK);}'});
  const mesh=new THREE.Mesh(g,m);mesh.renderOrder=1;mesh.frustumCulled=false;scene.add(mesh);R2.ao=mesh}
})();
function r2Sky(){const E=window.ENV9||{},c=R2.cv,g=c.getContext('2d'),bg=scene.background,top=(window.ENV9S&&ENV9S.k>0)?ENV9S.top:bg;
 const hex=x=>'#'+x.getHexString(),zen=bg.clone().lerp(top,.7),gr=g.createLinearGradient(0,0,0,64);
 const grd=new THREE.Color('#5a554d').lerp(bg,.25).multiplyScalar(1-.6*(E.nightK||0));
 gr.addColorStop(0,hex(zen));gr.addColorStop(.47,hex(bg));gr.addColorStop(.53,hex(grd));gr.addColorStop(1,hex(grd.clone().multiplyScalar(.7)));g.fillStyle=gr;g.fillRect(0,0,128,64);
 // 노을 해: 서쪽 지평선에 밝은 점
 const d=(E.dusk||0)*(1-(E.nightK||0))*(1-(E.cloud||0));if(d>.05){const sx=96,rg=g.createRadialGradient(sx,30,0,sx,30,18);rg.addColorStop(0,`rgba(255,190,120,${.9*d})`);rg.addColorStop(1,'rgba(255,150,90,0)');g.fillStyle=rg;g.fillRect(0,0,128,64)}
 // 밤: 도시 불빛이 지평선을 따뜻하게
 const nk=E.nightK||0;if(nk>.05){g.fillStyle=`rgba(255,180,110,${.35*nk})`;g.fillRect(0,28,128,4)}
 R2.tx.needsUpdate=true;
 let env=R2.tx;if(R2.pm){try{const rt=R2.pm.fromEquirectangular(R2.tx);if(R2.env&&R2.env!==R2.tx)R2.env.dispose();env=rt.texture;R2.rt&&R2.rt.dispose&&R2.rt.dispose();R2.rt=rt}catch(e){}}
 const first=!R2.env;R2.env=env;
 for(const m of R2.metal){m.envMap=env;m.envMapIntensity=1.4;if(first)m.needsUpdate=true}
 for(const G of R2.ground){G.m.envMap=env;if(first){G.m.envMapIntensity=0;G.m.needsUpdate=true;R2.w=-1}}}
function r2Tick(dt){if(!R2.on)return;const E=window.ENV9||{};
 // 시간대 키가 바뀌면(최소 1.5초 간격) 하늘 반사를 다시 그림
 if((R2.t+=dt)>1.5){R2.t=0;const k=[scene.background.getHexString(),((E.dusk||0)*10|0),((E.nightK||0)*10|0),((E.cloud||0)*10|0)].join();if(k!==R2.key){R2.key=k;r2Sky()}}
 // 젖은 바닥: 거칠기를 낮추고 조금 어둡게, 하늘 반사를 비 세기만큼
 const w=Math.min(1,(E.wet||0)*1.1+(E.rain||0)*.4);if(Math.abs(w-(R2.w||0))>.01){R2.w=w;for(const G of R2.ground){G.m.roughness=G.r-(G.r-.32)*w;G.m.envMapIntensity=w*.5;G.m.color.copy(G.c).multiplyScalar(1-.38*w)}}
 // 접지 그림자는 현대 건물이 보일 때만
 if(R2.ao){const v=era==='now'&&!window.__in;R2.ao.visible=v;R2.ao.material.uniforms.uK.value=.46*(1-.35*(E.nightK||0))}}
