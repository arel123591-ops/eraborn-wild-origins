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
 C.fog_pars_fragment+='\n#ifdef USE_FOG\nvarying vec3 vFogDir;uniform vec3 fogSunDir;uniform vec3 fogSunCol;uniform vec3 layer170;uniform vec4 air220;uniform vec4 wave113;\n#endif\n';
 C.fog_fragment=C.fog_fragment.replace(mixLine,`
 vec3 ray70=normalize(vFogDir);
 float fogSun=pow(max(dot(ray70,fogSunDir),0.),6.);
 float haze70=(1.-smoothstep(.0,.35,abs(ray70.y)))*fogFactor;
 float density170=fogFactor;
 vec3 tint170=fogColor+fogSunCol*(fogSun+.18*haze70);
 if(layer170.x>.001&&fogDepth>75.){
  // Integrate a low-lying haze at three fixed points on the visible ray.
  vec3 alt170=max(vec3(0.),cameraPosition.y+vFogDir.y*vec3(.16667,.5,.83333));
  vec3 air170=1./(1.+alt170*.006);
  float column170=dot(air170,vec3(.333333))*layer170.x;
  float distance170=smoothstep(75.,1450.,fogDepth);
  density170+=column170*distance170*(1.-density170)*.29;
  // Thin warm haze below roof height, diminishing above the horizon.
  float low45=air170.z*distance170*layer170.y*(1.-smoothstep(.02,.24,abs(ray70.y)));
  tint170+=vec3(.26,.086,.014)*low45*(.34+.66*fogSun);
  density170+=low45*(1.-density170)*.16;
  float front220=max(air220.x,air220.y);
  if(front220>.01){
   // World anchored banks, evaluated at the near and far parts of each fog ray.
   vec2 x220=cameraPosition.x+vFogDir.x*vec2(.3,.76);
   vec2 z220=cameraPosition.z+vFogDir.z*vec2(.3,.76);
   vec2 drift220=sin(.007*x220+.004*z220-air220.w*.37)+.48*sin(.013*z220-.002*x220+air220.w*.22);
   float bank220=smoothstep(-.8,1.4,dot(drift220,vec2(.42,.58)));
   float gain220=front220*bank220*distance170*dot(air170,vec3(.333));
   density170+=gain220*(1.-density170)*.43;
   tint170=mix(tint170,vec3(.71,.51,.30),air220.y*.44);
   tint170+=vec3(.19,.25,.34)*air220.z*(.52+.48*bank220);
  }
  if(layer170.y>.001&&fogSun>.008){
   vec3 axis170=cross(ray70,fogSunDir);
   float band170=sin(axis170.x*37.+layer170.z+1.7*sin(axis170.z*26.));
   float fine170=sin(axis170.x*81.+axis170.z*54.-layer170.z);
   float beam170=smoothstep(-.43,1.22,band170+.42*fine170);
   gl_FragColor.rgb+=fogSunCol*fogSun*beam170*layer170.y*distance170*.46;
  }
 }
 gl_FragColor.rgb=mix(gl_FragColor.rgb,tint170,density170);
 if(abs(wave113.w)>.001&&fogDepth>18.){
  vec3 point113=cameraPosition+vFogDir;
  vec2 offset113=point113.xz-wave113.xy;
  float delta113=length(vec3(offset113,(point113.y-36.)*.48))-wave113.z;
  float rim113=1.-smoothstep(1.,9.+wave113.z*.014,abs(delta113));
  float veil113=1.-smoothstep(4.,88.,abs(delta113+18.));
  float trail113=smoothstep(-170.,-30.,delta113)*(1.-smoothstep(-30.,0.,delta113));
  vec3 color113=wave113.w>0.?vec3(.12,.81,1.):vec3(1.,.52,.13);
  float power113=abs(wave113.w)*(1.-fogFactor)*smoothstep(18.,85.,fogDepth);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,color113,power113*(rim113*.51+veil113*.19));
  gl_FragColor.rgb+=power113*color113*(.23*rim113+.085*trail113);
 }`);
 for(const k in T.ShaderLib){const u=T.ShaderLib[k].uniforms;if(u&&u.fogColor){u.layer170={value:AIR170.layer};u.air220=AIR170.front220;u.wave113=AIR170.wave113;u.fogSunDir={value:SUNFOG.dir};u.fogSunCol={value:SUNFOG.col}}}}catch(e){console.warn('sun fog disabled',e)}}
/* per scene: point the scatter at the sun and tint it; night and storm skies get little or none */
function v3SetSunFog(dir,sunHex,gain){const c=v3c(sunHex);SUNFOG.dir.x=dir.x;SUNFOG.dir.y=dir.y;SUNFOG.dir.z=dir.z;SUNFOG.col.x=c.r*gain;SUNFOG.col.y=c.g*gain;SUNFOG.col.z=c.b*gain}
