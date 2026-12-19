window.ANI_LV=+((location.search.match(/ani=(\d)/)||[])[1]||0);
if(ANI_LV){const C=THREE.ShaderChunk,w=ANI_LV>1?'0.14':'0.34';
 const band=x=>'( smoothstep( 0.0, '+w+', '+x+' ) * 0.84 + 0.16 * saturate( '+x+' ) )';
 C.lights_physical_pars_fragment=C.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometry.normal, directLight.direction ) );','float wNL = dot( geometry.normal, directLight.direction ); float dotNL = '+band('wNL')+';');
 C.lights_lambert_vertex=C.lights_lambert_vertex.split('vLightFront += saturate( dotNL ) * directLightColor_Diffuse;').join('vLightFront += '+band('dotNL')+' * directLightColor_Diffuse;');}
