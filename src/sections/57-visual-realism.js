/* 6.4 visual realism: shared scalar uniforms, no additional textures, render targets,
   draw calls or texture reads. Existing renderer and material hooks remain authoritative. */
const VIS64={moist156:{value:0},strength:{value:0},wet:{value:0},wrapped:new WeakMap()};
function visual64Clamp(v,a,b){return Number.isFinite(v)?Math.min(b,Math.max(a,v)):a}
function visual64Budget(level,mobile,weak,battery,enabled,hq,drs){
 if(!enabled||!hq||weak||battery||level<=0)return 0;
 const cap=mobile?[0,.46,.64,.72,.76]:[0,.52,.80,.95,1];
 const resolution=visual64Clamp(drs,.35,1);
 return (cap[visual64Clamp(Math.floor(level),0,4)]||0)*visual64Clamp((resolution-.48)/.32,0,1);
}
function visual64Look(act,weather,inside){
 act=act||{};let warm=0,sat=0,exp=1.10,wet=0;
 if(act.dark){warm=-.45;sat=-.08;exp=1.10}
 else if(act.base===1){warm=.55;sat=.045;exp=1.055}
 else if(act.base===2){warm=-.42;sat=-.07;exp=1.045}
 else if(act.base===3){warm=-.24;sat=-.10;exp=1.12;wet=.42+.58*visual64Clamp((weather&&weather.fog-1)/.23,0,1)}
 else{warm=.12;sat=.065;exp=1.075}
 const shelter=visual64Clamp(inside,0,1);
 const haze=visual64Clamp((weather&&weather.fog-1)/.28,0,1);
 return {warm:warm*(1-shelter)+.13*shelter,sat:sat-.055*haze,exposure:exp+(1.10-exp)*shelter,wet, haze};
}
function visual64GradeShader(source){
 return source.replace('vec3 wt=a*(-1./mix(10.,7.,amt));','float contrast79=max(mx.r-mn.r,max(mx.g-mn.g,mx.b-mn.b));vec3 wt=a*(-1./mix(10.,7.,amt))*(1.-motion79*(.24+.54*smoothstep(.09,.55,contrast79)));')
 .replace('varying vec2 vUv;vec3 gr(', 'uniform vec2 blur98;uniform float city90;uniform float motion79;uniform vec3 uLook64;varying vec2 vUv;vec3 gr(')
 .replace('float dn=fract(', `if(dot(blur98,blur98)>.05){
   vec2 span98=blur98*px*smoothstep(.06,.54,length(vUv-.5));
   o=.60*o+.20*(gr(clamp(vUv+span98,0.,1.))+gr(clamp(vUv-span98,0.,1.)));
  }
  if(uLook64.z>0.){float l64=dot(o,vec3(.299,.587,.114));vec3 oc64=mix(vec3(l64),o,1.+uLook64.y*uLook64.z);float mid64=4.*l64*(1.-l64);oc64+=vec3(.035,.004,-.036)*uLook64.x*mid64*uLook64.z;oc64+=vec3(-.012,.001,.016)*(1.-smoothstep(0.,.45,l64))*uLook64.z;oc64+=(oc64-.5)*.14*max(mid64,0.)*uLook64.z;oc64-=vec3(.015,.025,.045)*smoothstep(.67,1.,l64)*uLook64.z;o=clamp(oc64,0.,1.);}
 if(city90>.001){
  float lum90=dot(o,vec3(.2126,.7152,.0722));
  float zone90=smoothstep(.18,.81,lum90);
  vec3 split90=mix(vec3(-.032,.008,.036),vec3(.049,.016,-.041),zone90);
  split90-=vec3(dot(split90,vec3(.2126,.7152,.0722)));
  float mask104=smoothstep(.045,.28,lum90)*(1.-smoothstep(.68,.97,lum90));
  float chroma104=max(o.r,max(o.g,o.b))-min(o.r,min(o.g,o.b));
  o+=city90*mask104*((o-vec3(lum90))*(.095-.17*chroma104)+vec3(.038*(lum90-.43)));
  // Keep fine detail in low mids without raising absolute black. Roll off
  // the highest channel uniformly so saturated shop lights preserve hue.
  float low120=smoothstep(.025,.17,lum90)*(1.-smoothstep(.20,.45,lum90));
  o+=city90*(split90*(4.*lum90*(1.-lum90))+.017*low120*vec3(.82,.97,1.));
  float peak120=max(o.r,max(o.g,o.b));
  float excess120=max(peak120-.82,0.);
  float knee120=.82+excess120/(1.+2.2*excess120);
  o=clamp(o*mix(1.,min(1.,knee120/max(.001,peak120)),city90),0.,1.);
 }
 float dn=fract(`);
}
/* PBR variation from colour already sampled by each existing material. The
   subtle range avoids inventing metalness or replacing authored normal/PBR maps.
   Wetness is restricted to explicitly outdoor surfaces; no global scene mutation. */
function visual64SurfaceShader(sh,variation,wet){
 sh.uniforms.uV64=VIS64.strength;sh.uniforms.uWet64=VIS64.wet;
 const v=Number(variation).toFixed(3),w=Number(wet).toFixed(3);
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uV64,uWet64;')
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 if(uV64>0.){float l64=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float close64=1.-smoothstep(350.,1850.,length(vViewPosition));
 float damp64=uWet64*uV64*${w}*(.42+.58*(1.-l64));
 roughnessFactor=clamp(roughnessFactor+((.45-l64)*${v}*close64)*uV64-damp64*.30,.12,1.);
 diffuseColor.rgb*=1.-damp64*.21;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l64)*(1.-damp64*.21),.12*damp64);
 // Local texture contrast with a soft highlight shoulder. No extra samples.
 #if defined(USE_MAP) && defined(USE_UV)
  vec2 cell111=fract(vUv*vec2(97.,151.));
  float weave111=(cell111.x-.5)*(cell111.y-.5);
  diffuseColor.rgb*=1.+weave111*.13*close64*uV64;
  roughnessFactor+=weave111*.055*close64*uV64;
 #endif
 float relief91=(l64-.42)*close64*uV64;
 diffuseColor.rgb*=1.+relief91*(.19-.10*smoothstep(.56,1.,l64));
 roughnessFactor=clamp(roughnessFactor-.08*relief91*(1.-damp64),.14,1.);}`);
}
function visual64WrapMaterial(m,variation,wet){
 if(!m||!m.isMeshStandardMaterial||m.transparent||m.roughnessMap)return m;
 const old=m.onBeforeCompile,known=VIS64.wrapped.get(m);
 if(known===old)return m;
 const prior=m.customProgramCacheKey();
 const hook=function(sh,r){old.call(this,sh,r);visual64SurfaceShader(sh,variation,wet)};
 m.onBeforeCompile=hook;m.customProgramCacheKey=()=>prior+'|visual64:'+variation+':'+wet;
 VIS64.wrapped.set(m,hook);m.needsUpdate=true;return m;
}
function visual64Strength(){
 if(typeof lab78!=='undefined'&&lab78&&lab78.choice===0)return 0;
 return visual64Budget(gfxLevel(),MOB||I.touch,FXLOW,!!S.set.batt,S.set.visual64!==false,S.set.hq!==false,V3.drs||1);
}
// Reduce the receiver's world-space normal offset only when a higher-resolution
// shadow map has enough precision. The existing shadow projection/schedule is unchanged.
function visual64ShadowBias(mapSize,strength){
 const precision=visual64Clamp((mapSize-1536)/2560,0,1);
 return .65-.14*precision*visual64Clamp(strength,0,1);
}
function visual64Frame(g,dt){
 const a=ACTS[g.m.act]||{},s=typeof lw60Active==='function'&&lw60Active(g);
 const look=visual64Look(a,s&&s.weather,Math.max(V3.inDark||0,s&&s.inside?1:0));
 const target=visual64Strength(),k=1-Math.exp(-visual64Clamp(dt,0,.1)*3);
 let st=V3.visual64;
 if(!st||st.game!==g)st=V3.visual64={game:g,warm:look.warm,sat:look.sat,exposure:look.exposure,wet:look.wet};
 st.warm+=(look.warm-st.warm)*k;st.sat+=(look.sat-st.sat)*k;st.exposure+=(look.exposure-st.exposure)*k;st.wet+=(look.wet-st.wet)*k;
 const city=g.L?.urb?.style;
 const damp=(city==='hashima'||city==='pripyat') ? .26+.55*look.haze:(g.m?.urban?.moist98||0);
 st.moist156=st.moist156===undefined?damp:st.moist156+(damp-st.moist156)*k;
 VIS64.moist156.value=target?st.moist156:0;
 VIS64.strength.value=target;VIS64.wet.value=st.wet;
 V3.r.toneMappingExposure=1.10+(st.exposure-1.10)*target;
 if(V3.sun&&V3.sun.shadow)V3.sun.shadow.normalBias=visual64ShadowBias(V3.sun.shadow.mapSize.x,target);
 if(V3.sharp&&V3.sharp.uniforms.uLook64)V3.sharp.uniforms.uLook64.value.set(st.warm,st.sat,target);
}
/* Canvas fallback: no post buffer or per-frame gradient allocation. Preserve
   the original fog alpha; only adapt its colour to the existing biome. */
function visual64FogTint(g,alpha){
 const a=ACTS[g.m.act]||{};
 if(S.set.visual64===false||S.set.hq===false||FXLOW||S.set.batt||gfxLevel()===0)return 'rgba(150,170,170,'+alpha+')';
 const rgb=a.base===1?'181,166,141':a.base===2?'168,190,210':a.base===3?'147,165,184':'154,174,164';
 return 'rgba('+rgb+','+alpha+')';
}
if(window.__QA)window.__VIS64={budget:visual64Budget,look:visual64Look,grade:visual64GradeShader};
