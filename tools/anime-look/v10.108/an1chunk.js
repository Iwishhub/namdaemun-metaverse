/* 애니풍 반실사 룩(AN1): 햇빛(방향광) 음영을 밝은 면·그늘 면 두 단계로. 끄기: #env=old 또는 localStorage ndm-env/ndm-look = old. 재질에 defines.ANI_OFF 를 주면 그 재질은 제외(마스코트). */
(function(){var off=/[#&](env|look)=old/.test(location.hash);try{off=off||localStorage.getItem('ndm-env')==='old'||localStorage.getItem('ndm-look')==='old'}catch(e){}
 window.AN1_ON=false;if(off||!window.THREE)return;var C=THREE.ShaderChunk,B='smoothstep( 0.0, 0.34, XX ) * 0.80 + 0.14 * saturate( XX )';
 var a='float dotNL = saturate( dot( geometry.normal, directLight.direction ) );',P=C.lights_physical_pars_fragment;
 var s='vLightFront += saturate( dotNL ) * directLightColor_Diffuse;',L=C.lights_lambert_vertex.split(s);
 var d='#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )',F=C.lights_fragment_begin;
 if(P.split(a).length!==2||L.length!==4||F.split(d).length!==2)return;
 C.lights_pars_begin='float aniK = 0.0;\n'+C.lights_pars_begin;
 C.lights_fragment_begin=F.replace(d,'aniK = 1.0;\n'+d);
 C.lights_physical_pars_fragment=P.replace(a,'float wNL = dot( geometry.normal, directLight.direction );\n#ifdef ANI_OFF\n\tfloat dotNL = saturate( wNL );\n#else\n\tfloat dotNL = aniK > 0.5 ? '+B.replace(/XX/g,'wNL')+' : saturate( wNL );\n#endif');
 C.lights_lambert_vertex=L[0]+s+L[1]+s+L[2]+'\n#ifdef ANI_OFF\n\t\t'+s+'\n#else\n\t\tvLightFront += ( '+B.replace(/XX/g,'dotNL')+' ) * directLightColor_Diffuse;\n#endif\n'+L[3];
 window.AN1_ON=true})();
