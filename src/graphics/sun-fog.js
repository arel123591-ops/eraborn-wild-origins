/* Graphics: sun-scattered fog. Plain exponential fog paints distant terrain one flat colour, which leaves a visible
   seam where the ground meets the sky's sun glow. This extends three's shared fog chunks with a cheap single-scatter
   term: fog brightens toward the sun colour when the view ray points into the sun. Runs once, before any shader
   compiles. The uniform values are shared plain {x,y,z} objects on purpose: UniformsUtils.clone copies Vector3s per
   material but passes plain objects through by reference, so updating SUNFOG updates every material at once. */
const SUNFOG={dir:{x:0,y:1,z:0},col:{x:0,y:0,z:0}};
function v3InstallSunFog(T){try{const C=T.ShaderChunk,mixLine='gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );';
 if(!C||C.fog_vertex.includes('vFogDir')||!C.fog_fragment.includes(mixLine))return;
 C.fog_pars_vertex+='\n#ifdef USE_FOG\nvarying vec3 vFogDir;\n#endif\n';
 C.fog_vertex+='\n#ifdef USE_FOG\nvFogDir=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif\n';
 C.fog_pars_fragment+='\n#ifdef USE_FOG\nvarying vec3 vFogDir;uniform vec3 fogSunDir;uniform vec3 fogSunCol;\n#endif\n';
 C.fog_fragment=C.fog_fragment.replace(mixLine,'vec3 ray70=normalize(vFogDir);float fogSun=pow(max(dot(ray70,fogSunDir),0.),6.);float haze70=(1.-smoothstep(.0,.35,abs(ray70.y)))*fogFactor;gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+fogSunCol*(fogSun+.18*haze70),fogFactor);');
 for(const k in T.ShaderLib){const u=T.ShaderLib[k].uniforms;if(u&&u.fogColor){u.fogSunDir={value:SUNFOG.dir};u.fogSunCol={value:SUNFOG.col}}}}catch(e){console.warn('sun fog disabled',e)}}
/* per scene: point the scatter at the sun and tint it; night and storm skies get little or none */
function v3SetSunFog(dir,sunHex,gain){const c=v3c(sunHex);SUNFOG.dir.x=dir.x;SUNFOG.dir.y=dir.y;SUNFOG.dir.z=dir.z;SUNFOG.col.x=c.r*gain;SUNFOG.col.y=c.g*gain;SUNFOG.col.z=c.b*gain}
