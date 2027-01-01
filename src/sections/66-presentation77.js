// 7.2–7.7. Renderer-local presentation. No gameplay RNG or save state.
const SHOW77={key200:{value:new Float32Array([0,1,0,0])},tone200:{value:0},wind:{value:0},spark42:{value:0},heat:{value:0},rain:{value:0},hooks:new WeakMap()};
function unit77(v){return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0}
function climate75(t,w,base,inside,level){
 const cloud=unit77(w?.cloud??(base===3?.85:.65));
 const gust=(.65+.24*Math.sin(t*.83)+.11*Math.sin(t*2.11))*(.42+.58*cloud);
 const day=.5+.5*Math.sin(t*.027+.65);
 const power=inside?0:unit77(level);
 return {wind:power*gust,rain:base===3?power*cloud:0,warm:power*((base===2?-.22:base===3?-.36:.12+.57*day)-.35*cloud),cloud}
}
function lighting72(g,dt){
 const sun=V3.sun,light=SHOW77.key200.value;
 light[3]=0;SHOW77.spark42.value=0;
 if(!sun)return;
 let s=V3.show77;
 if(!s||s.sun!==sun){
  s=V3.show77={sun,base:sun.color.clone(),next:-1,wind:0,rain:0,warm:0,heat:0};
  SHOW77.heat.value=0
 }
 const t=g.t,a=ACTS[g.m.act],level=VIS64.strength.value;
 if(t>=s.next||t<s.next-.21||s.level!==level||s.era!==g.tf?.era){
  s.era=g.tf?.era;s.next=t+.20;s.level=level;
  s.inside=lw60Inside(g);s.target=climate75(t,lw60Atmosphere(g),a.base,a.dark||s.inside,level)
 }
 const k=1-Math.exp(-Math.min(.1,Math.max(0,dt))*4);
 s.wind+=(s.target.wind-s.wind)*k;s.rain+=(s.target.rain-s.rain)*k;s.warm+=(s.target.warm-s.warm)*k;
 const temporal41=g.tf&&!s.inside&&level&&!S.set.batt;
 const future41=temporal41?future260(g.tf,reduceMotion):0;
 const pulse41=temporal41&&!reduceMotion&&g.tf.wave?Math.sin(Math.PI*unit77(g.tf.wave.t/.82)):0;
 const warm=level?s.warm+ (temporal41?.15-.49*future41:0):0,b=s.base;
 // Sun vector in world space. The shadow camera can move with the player.
 const dir=V3.sunDir,len=dir&&Math.hypot(dir.x,dir.y,dir.z);
 if(level&&!S.set.batt&&len>1e-5&&Number.isFinite(len)){
  light[0]=dir.x/len;light[1]=dir.y/len;light[2]=dir.z/len;
  light[3]=s.inside?0:unit77(sun.intensity*.5)*(1-.46*s.target.cloud)
 }
 SHOW77.tone200.value=warm;
 sun.color.setRGB(b.r*(1+.13*warm),b.g*(1+.018*warm+.075*pulse41),b.b*(1-.24*warm+.13*pulse41));
 SHOW77.wind.value=reduceMotion||!level?0:s.wind;
 SHOW77.rain.value=level?s.rain:0;
 const state=g.P.handling68;
 if(s.weapon!==state||s.seq!==state?.seq){
  s.heat=state&&handling68Profile(state.key).fx&&state.shot>=0&&t-state.shot<.16?Math.min(1,(s.weapon===state?s.heat:0)+.38):0;
  s.weapon=state;s.seq=state?.seq
 }
 // Separate reflected muzzle light from the slower cooling metal.
 if(level&&!reduceMotion&&state?.shot>=0&&handling68Profile(state.key).fx){
  const age=t-state.shot;
  if(age>=0&&age<.105)SHOW77.spark42.value=.58*(1-age/.105)**2
 }
 s.heat*=Math.exp(-dt*3.8);SHOW77.heat.value=level&&!reduceMotion?s.heat:0
}
// Layer on top of the original material shader, retaining the original map and skin hooks.
function surface73(m,kind){
 if(!m||!m.isMeshStandardMaterial||SHOW77.hooks.has(m))return m;
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 const field97=kind==='field97'||kind==='officer97';
 const body=field97?`
  // The two scans share a 1.8 m bind space. Follow the surface through skinning.
  float ax97=abs(rest97.x);
  float head97=smoothstep(1.48,1.55,rest97.y)*(1.-smoothstep(.13,.19,ax97));
  float red97=smoothstep(.10,.27,diffuseColor.r-max(diffuseColor.g,diffuseColor.b));
  float carrier97=(1.-smoothstep(.131,.212,ax97))*smoothstep(.89,1.06,rest97.y)*(1.-head97);
  float cloth97=(1.-head97)*(1.-carrier97)*(1.-red97);
  float wet97=weight73*wet73;
  vec3 dye97=${kind==='field97'?'vec3(.50,.68,.60)':'vec3(.34,.50,.69)'};
  diffuseColor.rgb*=mix(vec3(1.),dye97,weight73*cloth97);
  diffuseColor.rgb*=1.-weight73*(.29*carrier97+.21*head97)-wet97*.17*cloth97;
  float value97=dot(diffuseColor.rgb,vec3(.21,.72,.07));
  float polymer97=carrier97*(1.-smoothstep(.025,.145,value97));
  float dry97=mix(.84,.57,carrier97);
  roughnessFactor=mix(roughnessFactor,dry97-.13*polymer97-.24*wet73,weight73*(1.-head97));
  roughnessFactor=mix(roughnessFactor,.61-.22*wet73,weight73*head97);
  totalEmissiveRadiance+=weight73*rim73*rim73*vec3(.014,.024,.031)*(.56+polymer97);
 `:{
  fur:`float nap73=clamp(dot(diffuseColor.rgb,vec3(.21,.72,.07)),0.,1.);
  roughnessFactor=clamp(roughnessFactor-weight73*(.10*nap73+.27*wet73),.3,1.);
  float fiber92=abs(dot(normal,vec3(.0,.8,.6)));
  float strand112=1.-abs(normal.x*normal.z);
  diffuseColor.rgb*=1.+weight73*.085*(strand112-.74)*(1.-wet73);
  float guard102=smoothstep(.25,.86,fiber92)*rim73;
  roughnessFactor=clamp(roughnessFactor+.085*weight73*(guard102-.45),.28,1.);
  totalEmissiveRadiance+=weight73*guard102*vec3(.045,.024,.012)*(1.-wet73*.6);
  diffuseColor.rgb*=1.+weight73*(.085*(fiber92-.5)-.19*wet73);
  totalEmissiveRadiance+=weight73*rim73*rim73*(.14+.11*nap73)*sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(1.,.87,.69);`,
  skin:`float skin73=smoothstep(.01,.15,diffuseColor.r-diffuseColor.b);
  roughnessFactor=max(.29,roughnessFactor-weight73*(.08*skin73+.16*wet73));
  totalEmissiveRadiance+=weight73*rim73*(.3+.7*rim73)*vec3(.105,.044,.029)*skin73;`,
  shark:`roughnessFactor=mix(roughnessFactor,.48-.18*wet73,weight73);
  float sheen112=smoothstep(.52,.98,rim73);
  /* 181: neutral leather. The old blue glow was brighter than the black coat itself and made him look like teal plastic */totalEmissiveRadiance+=weight73*sheen112*vec3(.0045,.0045,.0048);
  float leather102=1.-smoothstep(.03,.23,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
  roughnessFactor=mix(roughnessFactor,.50-.16*wet73,leather102*weight73);
  totalEmissiveRadiance+=weight73*rim73*rim73*rim73*vec3(.011,.0112,.012);`,
  gun:`float steel74=smoothstep(.03,.26,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
  float wear103=0.;
  #ifdef USE_MAP
  vec2 grain103=vUv*vec2(117.,653.);
  float ridge103=abs(fract(grain103.y+grain103.x*.17)-.5);
  wear103=(1.-smoothstep(.01,.055,ridge103))*smoothstep(.72,.91,fract(grain103.x*.17+floor(grain103.y)*.618));
  wear103*=1.-smoothstep(120.,440.,length(vViewPosition));
  #endif
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.35,.39),weight73*wear103*.28);
  roughnessFactor=max(.18,roughnessFactor-weight73*(.12*steel74+.08*wet73+.1*wear103));
  totalEmissiveRadiance+=weight73*(rim73*rim73*vec3(.07,.09,.11)+heat74*vec3(.18,.058,.013)*(.2+steel74));`
 }[kind];
 m.onBeforeCompile=function(sh,r){
  old.call(this,sh,r);sh.uniforms.weight73=VIS64.strength;sh.uniforms.wet73=SHOW77.rain;sh.uniforms.heat74=SHOW77.heat;sh.uniforms.spark42=SHOW77.spark42;
  if(field97){
   sh.vertexShader='varying vec3 rest97;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest97=position;');
   sh.fragmentShader='varying vec3 rest97;\n'+sh.fragmentShader
  }
  sh.uniforms.key200=SHOW77.key200;sh.uniforms.tone200=SHOW77.tone200;
  sh.fragmentShader='uniform vec4 key200;uniform float tone200;uniform float weight73,wet73,heat74,spark42;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  if(weight73>0.){float rim73=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  ${body}
  ${kind==='shark'||kind==='skin'?'if(spark42>.01){float flash41=max(0.,dot(normal,vec3(.42,-.5,.75)));totalEmissiveRadiance+=spark42*flash41*vec3(.135,.057,.012)*(1.-smoothstep(88.,220.,length(vViewPosition)));}':''}
  // Approximate sky and sun reflection without a cubemap or another render pass.
  if(key200.w>0.){
   vec3 world200=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
   float sky200=smoothstep(-.14,.36,world200.y);
   float sun200=max(0.,dot(world200,key200.xyz));
   float band200=pow(sun200,${kind==='fur'?'6.':kind==='skin'?'10.':kind==='gun'?'48.':'22.'});
   vec3 gold200=vec3(1.,.89,.73)+tone200*vec3(.16,-.05,-.26);
   float mix200=weight73*key200.w*(1.-smoothstep(160.,680.,length(vViewPosition)));
   ${field97||kind==='skin'||kind==='shark'?`
   // Thin surface approximation. Wrapped diffuse and forward scattering at silhouettes.
   float tissue98=${field97?'head97*red97':kind==='skin'?'skin73':'smoothstep(.08,.36,diffuseColor.b)'};
   vec3 light98=mat3(viewMatrix)*key200.xyz;
   float nl98=dot(normal,light98);
   float wrap98=max(0.,(nl98+.38)/1.38)-max(0.,nl98);
   float forward98=pow(max(0.,dot(-light98,normalize(vViewPosition))),4.);
   totalEmissiveRadiance+=mix200*tissue98*(wrap98+.65*forward98*rim73)*${kind==='shark'?'vec3(.075,.085,.088)':'vec3(.24,.07,.038)'};
   `:''}
   vec3 glint200=gold200*band200+${kind==='shark'?'vec3(.15,.155,.17)':'vec3(.13,.22,.34)'}*sky200*rim73;
   // Gentle opposing bounce and a softer grazing highlight on wet surfaces.
   float back41=max(0.,-dot(world200,key200.xyz));
   float fade41=mix200*rim73*back41;
   totalEmissiveRadiance+=fade41*${kind==='shark'?'vec3(.030,.031,.033)':'vec3(.027,.068,.109)'}*(.46+sky200+.35*wet73);
   ${kind==='fur'?'roughnessFactor+=.055*mix200*(fiber92-.5);':kind==='shark'?'roughnessFactor=mix(roughnessFactor,max(.26,roughnessFactor*.83),fade41*leather102);':''}
   ${kind==='skin'? 'totalEmissiveRadiance+=mix200*glint200*(.02+.045*skin73+.024*wet73);':
     kind==='fur'? 'totalEmissiveRadiance+=mix200*glint200*(.035+.14*guard102+.065*wet73)*vec3(1.,.83,.66);':
     field97?'totalEmissiveRadiance+=mix200*glint200*(.025+.077*polymer97+.065*wet73);':
     kind==='gun'? 'totalEmissiveRadiance+=mix200*glint200*(.05+.24*steel74+.06*wet73);':
     'totalEmissiveRadiance+=mix200*glint200*(.115-.058*leather102+.095*wet73);'}
  }
  #if defined(USE_MAP) && defined(USE_UV)
  float near143=weight73*(1.-smoothstep(95.,430.,length(vViewPosition)));
  if(near143>.001){
   ${field97?`
   vec2 weave97=vUv*vec2(616.,773.);
   float thread97=sin(weave97.x+sin(weave97.y*.29))*sin(weave97.y);
   // Crossed yarn picks up side light, with lower contrast as cloth gets wet.
   float nap117=near143*cloth97*rim73*(1.-.68*wet73);
   float fold117=sin(vUv.x*73.+sin(92.*vUv.y)*2.);
   diffuseColor.rgb*=1.+.082*fold117*near143*cloth97;
   totalEmissiveRadiance+=vec3(.062,.072,.081)*nap117*(.72+.28*thread97);
   float amount97=near143*cloth97*(1.-smoothstep(50.,178.,length(vViewPosition)));
   diffuseColor.rgb*=1.+.079*thread97*amount97;
   roughnessFactor=clamp(roughnessFactor+amount97*.062*thread97,.22,1.);
   `:kind==='fur'?`
   // Strand groups follow the UV chart, attenuated before the silhouette aliases.
   vec2 coat143=vUv*vec2(185.,58.);
   float lock143=sin(coat143.x+1.25*sin(coat143.y)+.45*sin(2.7*coat143.x+coat143.y));
   float tip155=sin(coat143.x*1.93+coat143.y*.78+lock143*1.75);
   // Coat highlights follow the UV locks and tighten into groups when wet.
   float nap117=near143*rim73*(.58+.42*nap73);
   float clump117=smoothstep(.16,.9,lock143*.73+tip155*.27);
   diffuseColor.rgb*=1.-.17*wet73*clump117*near143;
   roughnessFactor=mix(roughnessFactor,.34,wet73*clump117*near143*.58);
   totalEmissiveRadiance+=vec3(.128,.069,.032)*nap117*(.28+.72*clump117)*(1.-wet73*.48);
   float dry155=near143*(1.-wet73);
   diffuseColor.rgb*=1.+.045*tip155*dry155;
   totalEmissiveRadiance+=vec3(.025,.016,.008)*dry155*rim73*rim73*(1.+tip155);
   float tuft143=near143*(1.-wet73*.72)*lock143;
   diffuseColor.rgb*=1.+.067*tuft143;
   roughnessFactor=clamp(roughnessFactor+.043*tuft143,.26,1.);
   totalEmissiveRadiance+=vec3(.044,.027,.012)*near143*rim73*(.5+.5*lock143);`:kind==='gun'?`
   // Keep dark polymer matte and pick up light on exposed receiver metal.
   float alloy97=near143*steel74;
   metalnessFactor=mix(metalnessFactor,.64,alloy97*.58);
   roughnessFactor=mix(roughnessFactor,.58,near143*(1.-steel74)*.44);
   totalEmissiveRadiance+=vec3(.072,.078,.082)*wear103*alloy97*rim73;
   float brushed147=.5+.5*sin(520.*vUv.y+12.*sin(11.*vUv.x));
   roughnessFactor=clamp(roughnessFactor+.08*near143*steel74*(brushed147-.5),.17,1.);
   diffuseColor.rgb+=vec3(.036,.041,.046)*near143*steel74*rim73*brushed147;`:`
   float pore143=sin(vUv.x*271.+sin(vUv.y*109.))*sin(vUv.y*347.);
   float cells155=sin(152.*vUv.x+3.*pore143)*sin(125.*vUv.y-2.*pore143);
   ${kind==='skin'? `totalEmissiveRadiance+=vec3(.038,.011,.006)*near143*rim73*skin73*(.76+.24*cells155);`
    :`float derm155=(1.-leather102)*near143;
      roughnessFactor=clamp(roughnessFactor-.05*derm155*(.5+.5*cells155),.18,1.);
      totalEmissiveRadiance+=vec3(.009,.022,.028)*derm155*rim73*(1.+wet73);`}
   float hide143=${kind==='skin'?'skin73':'leather102'};
   float nap117=near143*rim73*rim73;
   ${kind==='skin'?`float flush117=nap117*skin73*(.74+.26*cells155);
   totalEmissiveRadiance+=vec3(.103,.031,.018)*flush117;`:
   `float scales117=sin(310.*vUv.y+sin(vUv.x*115.)*.9);
   float grain117=near143*(1.-leather102)*(.55+.45*scales117);
   roughnessFactor=mix(roughnessFactor,.275,grain117*(.28+.32*wet73));
   totalEmissiveRadiance+=vec3(.038,.079,.097)*nap117*(1.-leather102);
   diffuseColor.rgb*=1.+.048*near143*leather102*cells155;`}
   roughnessFactor=clamp(roughnessFactor+near143*hide143*.054*pore143,.19,1.);
   diffuseColor.rgb*=1.+near143*hide143*.039*pore143;`}
  }
  #endif
  }`)
 };
 m.customProgramCacheKey=()=>key+'|97'+kind;SHOW77.hooks.set(m,kind);return m
}
// Head-local attention. Re-evaluate from simulation time to avoid frame drift.
function bound155(x,a,b){return Math.max(a,Math.min(b,x))}
function attention155(out,b,t,phase,fox=false,still=reduceMotion){
 if(still)return out.set(0,0,0);
 const aim=unit77(b.aim),hit=unit77(b.hit),load=unit77(b.reload);
 const turn=bound155((Number.isFinite(b.turn)?b.turn:0)*.24,-1,1);
 const quiet=(1-aim*.91)*(1-hit)*(1-load),clock=t*(fox?1.49:1)+phase;
 const scan=Math.tanh(3*Math.sin(clock*1.61+.72*Math.sin(clock*.93)));
 return out.set(bound155(.72*turn+.38*quiet*scan,-1,1),
  bound155(.16*quiet*Math.sin(clock*2.4)-.9*load-.21*hit,-1,1),
  bound155(.64*aim+.42*hit-.32*load+.12*quiet*scan,-1,1))
}
// Brief refixation between scans. Keep pupil motion small and suppress it while aiming.
function refocus135(b,t,fox,still){
 if(still)return 0;
 const clock=t*(fox?1.24:.91);
 const cycle=Math.floor(clock),p=clock-cycle;
 const gate=unit77((p-.14)*18)*unit77((.52-p)*6);
 return (cycle%2?1:-1)*gate*gate*(3-2*gate)*(1-unit77(b.ads140??b.aim))*(1-unit77(b.reload))*(1-unit77(b.hit))
}
function expression73(u,B,blink,rk,t){
 const tension=reduceMotion?0:unit77(.38*unit77(B.threat300)+.18*unit77(B.land67));
 const effort=unit77(B.run),pain=unit77(B.hit),focus=tension+unit77(B.aim)*.14+unit77(rk)*.12;
 const fox=u.characterRole==='koko',quiet=reduceMotion||S.set.batt;
 const gaze=attention155(u.gaze155||(u.gaze155=new THREE.Vector3()),B,t,0,fox);
 const glance=refocus135(B,t,fox,quiet);
 gaze.x=bound155(gaze.x+.22*glance,-1,1);
 gaze.y=bound155(gaze.y+.075*Math.abs(glance),-1,1);
 for(const eye of u.eyes){
  eye.scale.y=eye.userData.openY*blink*Math.max(.12,1-focus-.32*pain-.065*Math.abs(glance));
  const pupil=eye.children[0],spot=eye.children[1],side=Math.sign(eye.position.z);
  if(pupil&&spot){
   const dx=gaze.x*side*.16,dy=gaze.y*.21;
   pupil.position.set(.27+dx,.02+dy,side*(.78-dx*.32-dy*dy*.42));
   spot.position.set(.5+dx*.7,.32+dy*.72,side*(1.06-dx*.29-dy*dy*.4))
  }
 }
 if(u.brows73)for(const brow of u.brows73){
  brow.rotation.z=-.22-focus*.69+.20*pain+(.065*gaze.x+.084*glance)*Math.sign(brow.position.z);
  brow.position.y=4.3-focus*.84+.26*effort-.16*pain+.08*effort*Math.sin(t*6)
 }
 if(u.mouth73)u.mouth73.scale.y=.7+(typeof jaw135==="function"?jaw135(u.characterRole==="koko"):0)+.74*pain+effort*(.48+.24*Math.sin(t*6))
}
// Smooth acceleration, asymmetric banking, and a damped landing. Never move the aim ray in ADS.
// Compress the field of view during watch charge, release at the swap,
// then ease back to the movement lens. No camera translation or aim offsets.
// Roll into the watch pulse and settle in the opposite direction for a forced shift.
function roll149(p,forced){
 if(!(p>0&&p<1)||reduceMotion||S.set.shake===false||S.set.batt)return 0;
 const envelope=Math.sin(Math.PI*p);
 return (forced?-.018:.013)*Math.sin(2*Math.PI*p)*envelope*envelope
}
function lens125(phase,forced){
 const charge=Math.sin(Math.PI*Math.min(1,phase/.52));
 const release=Math.sin(Math.PI*unit77((phase-.32)/.68));
 return 3.6*release*release-1.32*charge*charge+(forced?.8:0)*release*release
}
// Triggered by gameplay once at each phase boundary, independent of render rate.
function impact129(g,e,phase){
 if(!g.v3||g.winT>0||g.failT>0||e.hp<=0||!Number.isFinite(e.x+e.y+g.t))return;
 g.beat129=g.t;
 const heavy=e.type==='hammer'||phase===3;
 g.strength129=heavy?1.45:1;
 const parts=g.L?.urb?.gallery100?.parts;
 let best=null,range=heavy?245:185;
 if(parts)for(const d of parts){
  if(!d.infill108||d.broken100||!(d.hp108>0))continue;
  const distance=Math.hypot(Math.max(0,Math.abs(e.x-d.x)-d.hw),e.y-d.y);
  if(distance<range){best=d;range=distance}
 }
 if(best)fracture108(g,best,heavy?4:2);
 record240(g,5,e.x,8,e.y,0,-1,heavy?.78:.5)
}
function beat129(g){
 if(g.beat129==null||reduceMotion||S.set.batt||S.set.shake===false)return 0;
 const u=(g.t-g.beat129)/.84;
 return u>0&&u<1?g.strength129*Math.sin(2*Math.PI*u)*(1-u):0
}
function camera76(g,dt,ads,fp,enabled){
 const p=g.P,m=p.motion67;
 let c=g.cam76;
 if(!c||c.serial!==m?.serial||c.fp!==fp)c=g.cam76={serial:m?.serial,fp,air:false,roll:0,drop:0,zoom:0};
 if(!enabled||fp||!m||ads>.01||g.snipe||g.demo||g.fv&&!g.fv.done||p.hp<=0){
  c.flow79=0;c.speed43=undefined;c.brake43=0;c.air=false;c.force149=0;c.roll=c.drop=c.zoom=0;return c
 }
 const sec=Math.min(.1,Math.max(0,dt)),yaw=g.yaw||0;
 const side=((m.vz||0)*Math.cos(yaw)-(m.vx||0)*Math.sin(yaw))/300;
 if(c.air&&!m.air){
  c.elapsed149=0;c.force149=.34+.66*unit77(m.land??1)
 }
 c.air=!!m.air;
 if(c.force149){
  c.elapsed149+=sec;
  const t=c.elapsed149;
  c.drop=c.force149*Math.exp(-t*11)*Math.sin(24*t);
  if(t>.54||c.air){c.drop=0;c.force149=0}
 }
 // A quick change of direction rolls the camera briefly and then levels.
 const drift79=Math.max(-1,Math.min(1,side));
 const last79=c.flow79??drift79;
 c.flow79=last79+(drift79-last79)*(1-Math.exp(-sec*7));
 const cut79=m.air||p.climb?0:Math.max(-1,Math.min(1,drift79-c.flow79));
 const phase90=g.tf?.t>=0&&typeof TF_CFG!=='undefined'?unit77(g.tf.t/TF_CFG.dur):0;
 c.roll+=(drift79*.016+cut79*.012+roll149(phase90,g.tf?.forced)-c.roll)*(1-Math.exp(-sec*9));
 // Brief lens compression on braking, never change look direction or aim.
 const speed43=unit77((m.spd||0)/240);
 if(c.speed43===undefined||m.air||p.climb||p.dash>0){
  c.speed43=speed43;c.brake43=0
 }
 c.speed43+=(speed43-c.speed43)*(1-Math.exp(-sec*8));
 c.brake43=unit77(c.speed43-speed43);
 const pulse90=lens125(phase90,g.tf?.forced)+beat129(g);
 c.zoom+=(unit77(((m.spd||0)-115)/210)*2.4-.92*c.brake43+pulse90+(typeof dolly98==="function"?dolly98(g):0)-c.zoom)*(1-Math.exp(-sec*4));
 return c
}
function ease76(x){x=unit77(x);return x*x*x*(x*(6*x-15)+10)}
function weather75(wx,dt,t,wind){
 const a=wx.geometry.attributes.position,snow=wx.userData.snow;
 const n=Math.min(a.count,wx.geometry.drawRange.count),sec=Math.min(.1,Math.max(0,dt));
 const dx=sec*wind*(snow?54:95),dz=sec*wind*24*Math.sin(.61*t),fall=(snow?72:540)*sec;
 const flutter=snow?wind*sec*15*Math.sin(t*1.88):0,slant=wind*wind*sec*(snow?8:35);
 // The weather buffer is a packed Float32 xyz attribute. Hoist the five
 // per-lane velocities out of the particle loop.
 const xyz=a.array,end=n*3;
 for(let lane=0;lane<5;lane++){
  const vx=dx*(1+lane*.065)+slant,vy=fall*(.94+.03*lane),vz=dz+flutter*(lane-2);
  for(let j=lane*3;j<end;j+=15){
   const x=xyz[j]+vx,y=xyz[j+1]-vy,z=xyz[j+2]+vz;
   xyz[j]=x>700?x-1400:x;xyz[j+1]=y<0?y+520:y;xyz[j+2]=z>700?z-1400:z< -700?z+1400:z
  }
 }
 if(n){a.updateRange.offset=0;a.updateRange.count=n*3;a.needsUpdate=true}
}
function buffers77(sc){
 let q=sc.userData.fx77;
 if(!q){
  const cache=new Map();
  q=sc.userData.fx77={lb:[],ls:[],ll:[],ld:[],col:h=>{
   let c=cache.get(h);if(!c){if(cache.size>=96)cache.clear();c=v3c(h);cache.set(h,c)}return c
  }}
 }
 q.lb.length=q.ls.length=q.ll.length=q.ld.length=0;if(typeof PT182!=='undefined')PT182.n=0;return q
}
function fill77(pts,list){
 const pa=pts.geometry.attributes.position,ca=pts.geometry.attributes.color,n=Math.min(list.length,pa.count,ca.count);
 pts.geometry.setDrawRange(0,n);if(!n)return;
 for(let i=0;i<n;i++){const q=list[i],c=q[3],k=q[4]??1;pa.setXYZ(i,q[0],q[1],q[2]);ca.setXYZ(i,c.r*k,c.g*k,c.b*k)}
 for(const a of [pa,ca]){a.updateRange.offset=0;a.updateRange.count=n*3;a.needsUpdate=true}
}
function track74(cur,b,p){
 const v=GF.prev.get(b)||[0,0,0,0,false];
 v[0]=p.x;v[1]=p.y;v[2]=p.z;v[3]=b.life;v[4]=b.gnd;cur.set(b,v)
}
// Small particles stay in a moving volume. Wrap individual points instead of snapping the whole cloud.
function motes75(m,cam,g,t,dt){
 const p=m.geometry.attributes.position,a=p.array,origin=m.position,light=V3.show77;
 if(!m.userData.started75){origin.set(cam.position.x,0,cam.position.z);m.userData.started75=true}
 const dx=origin.x-cam.position.x,dz=origin.z-cam.position.z;
 origin.set(cam.position.x,0,cam.position.z);
 m.visible=!(light?.inside||reduceMotion||S.set.batt||FXLOW);
 if(!m.visible)return;
 const dust=ACTS[g.m.act].base===1,wind=SHOW77.wind.value;
 m.material.opacity=dust?.26+.42*wind:.38+.13*wind;m.material.size=dust?3.7:2.4;
 if(m.userData.dust75!==dust){m.userData.dust75=dust;m.material.color.setHex(dust?0xf6c88b:0xfff6c7)}
 for(let i=0;i<a.length;i+=3){
  const x=a[i]+dx+dt*(Math.sin(t*.4+i)*4+wind*(dust?65:17)),z=a[i+2]+dz+Math.cos(t*.35+i)*dt*4;
  a[i]=x-520*Math.floor((x+260)/520);a[i+2]=z-520*Math.floor((z+260)/520);
  a[i+1]=Math.max(2,Math.min(106,a[i+1]+Math.sin(t*.7+i*.3)*dt*(2.5+wind*3)))
 }
 p.needsUpdate=true
}
// One fast shoulder response and a slower recovery. Both live on the actor.
function brace200(B,rk,dt,reset){
 if(reset){B.brace200=B.settle200=0;return 0}
 const step=Math.min(.1,Math.max(0,Number.isFinite(dt)?dt:0));
 const drive=unit77(rk)*(1-unit77(B.reload))*(1-unit77(B.climb67));
 const fast=B.brace200=unit77(B.brace200)+(drive-unit77(B.brace200))*(-Math.expm1(-32*step));
 const slow=B.settle200=unit77(B.settle200)+(fast-unit77(B.settle200))*(-Math.expm1(-10*step));
 return fast-slow
}
function follow76(B,rk,dt,t,role,active){
 const weight=role==='koko'?1.22:role==='hero'?.84:1;
 const intent=active?weight*(.085*unit77(B.reload)+.06*unit77(B.land67)+.046*unit77(rk)+.048*unit77(B.hit)):0;
 B.nod76=active?(B.nod76||0)+(intent-(B.nod76||0))*(1-Math.exp(-dt*12)):0;
 return B.nod76
}
if(window.__QA&&typeof gfFrame==='function')window.__SHOW77={brace200,attention155,grip155,face73Material,drive73,surface73,camera76,climate75,lighting72,expression73,weather75,motes75,buffers77,fill77,ease76,GF,gfInit,gfFrame,prjFrame,SHOW77,visual64Frame}
// Normalized bind-space landmarks: height, lip line, lip depth, eye offset, eye height, eye depth.
// Use only the four authored meshes. No extra vertex buffers or changes to shared geometry.
const FACE73={
 m_hero:[1.90,.878,.125,.034,.920,.09],
 m_hero2:[1.85,.824,.12,.044,.869,.109],
 m_hero3:[1.90,.870,.218,.040,.905,.211],
 m_koko:[1,.842,.096,.027,.894,.056]
};
const drivers73=new WeakMap();
function face73Material(m,id){
 const cfg=FACE73[id];if(!cfg||!m.isMeshStandardMaterial)return;
 const [height,lip,depth,x,y,z]=cfg,old=m.onBeforeCompile,key=m.customProgramCacheKey();
 const control={body70:{value:new THREE.Vector2()},watch66:{value:new THREE.Vector2()},strain:{value:new THREE.Vector2()},value:new THREE.Vector2(),look:{value:new THREE.Vector3()},fox:id==="m_koko"};
 drivers73.set(m,control);
 m.onBeforeCompile=function(sh,r){
  old.call(this,sh,r);sh.uniforms.body70=control.body70;sh.uniforms.watch66=control.watch66;sh.uniforms.strain200=control.strain;sh.uniforms.face73=control;sh.uniforms.look155=control.look;
  // Compress hot highlights in linear space and separate cool fill from warm grazing light.
  sh.fragmentShader=sh.fragmentShader.replace('#include <tonemapping_fragment>',`
   if(close310>.001 && key200.w>0.){
    vec3 N320=n44;
    float side320=smoothstep(-.54,.65,dot(N320,key200.xyz));
    float edge320=edge44;
    vec3 fill320=mix(${control.fox?'vec3(.51,.65,.83)':'vec3(.72,.74,.78)'},vec3(1.08,.99,.88),side320);
    // Keep dark clothing distinct from the brighter muzzle and neck.
    float lift44=.66+.26*relief310.w+.08*side320;
    vec3 diffuse320=gl_FragColor.rgb*fill320*lift44;
    vec3 rim320=${control.fox?'vec3(.47,.19,.055)':'vec3(.060,.062,.066)'/* 181: was blue (.045,.19,.28) */};
    diffuse320+=rim320*edge320*edge320*(.28+.72*side320)*(1.-relief310.x);
    vec3 high320=max(diffuse320-vec3(.55),vec3(0.));
    vec3 roll320=min(diffuse320,vec3(.55))+high320/(1.+1.85*high320);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,roll320,clamp(close310*key200.w,0.,1.));
   }
   gl_FragColor.rgb=mix(gl_FragColor.rgb,cornea96.rgb,cornea96.a*.965);
   #include <tonemapping_fragment>`);
  sh.fragmentShader='uniform vec2 face73;uniform vec3 look155;uniform vec2 watch66;varying vec4 relief310;varying vec3 rest62;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  // Socket occlusion, wet lower lids and jaw crease in bind coordinates.
  float close310=weight73*(1.-smoothstep(115.,390.,length(vViewPosition)));
  diffuseColor.rgb*=1.-close310*(.39*relief310.x+.23*relief310.z);
  roughnessFactor=mix(roughnessFactor,.22,close310*relief310.y);
  totalEmissiveRadiance+=close310*relief310.y*vec3(.023,.031,.038);`);
  // Append AFTER the shared roughness treatment, before lighting.
  sh.fragmentShader=sh.fragmentShader.replace('#include <lights_physical_fragment>',`
  vec4 cornea96=vec4(0.);
  float footprint62=0.;
  #if defined(USE_NORMALMAP) || __VERSION__ >= 300
   footprint62=length(fwidth(rest62))*820.;
  #endif
  vec3 n44=vec3(0.);float edge44=0.;
  if(close310>.001){
   float skin44=clamp(relief310.w,0.,1.);
   float cloth44=1.-skin44;
   edge44=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   float loft44=edge44*edge44;
   float faceLight44=clamp(key200.w,0.,1.);
   n44=(vec4(normal,0.)*viewMatrix).xyz;
   float light44=dot(n44,key200.xyz);
   float sky44=smoothstep(-.36,.75,n44.y);
   float shadow44=(1.-smoothstep(-.48,.43,light44))*(1.-sky44*.65);
   float shade44=close310*faceLight44;
   float rain44=wet73*(.3+.7*sky44);
   // Soft reflected light on upward-facing planes, deeper folds underneath.
   diffuseColor.rgb*=1.-shade44*(.27*shadow44+.13*(1.-sky44)*cloth44);
   ${control.fox?`
   float warm44=smoothstep(.015,.24,diffuseColor.r-diffuseColor.b);
   float fiber44=skin44*(.32+.68*warm44);
   float scatter44=smoothstep(-.9,.08,-light44)*loft44;
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.09,.91,.81),fiber44*close310);
   roughnessFactor=mix(roughnessFactor,.82-.24*rain44,.76*cloth44*close310);
   totalEmissiveRadiance+=shade44*fiber44*scatter44*(1.-.62*rain44)*vec3(.32,.102,.026);
   totalEmissiveRadiance*=1.-.54*cloth44*close310;`:`
   float dark44=1.-smoothstep(.025,.18,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
   float leather44=cloth44*dark44;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.87,1.04),skin44*close310*(.84-.38*sky44));
   roughnessFactor=mix(roughnessFactor,.48-.22*rain44,.78*leather44*close310);
   roughnessFactor=mix(roughnessFactor,.56-.25*rain44,.56*skin44*close310);
   totalEmissiveRadiance+=shade44*loft44*vec3(.040,.041,.044)*(.38+.62*sky44)*(1.+.42*rain44);
   totalEmissiveRadiance*=1.-.34*shadow44*close310;`}
   // Stable in rest space. Suppress fine frequencies as a pixel spans a fibre.
   float range62=1.-smoothstep(72.,208.,length(vViewPosition));
   if(range62>.001&&footprint62<3.){
    vec3 body62=vec3(abs(rest62.x),rest62.yz);
    vec2 field62=vec2(body62.x+.47*body62.z,body62.y-.32*body62.z);
    float grain62=field62.x*688.-field62.y*289.+2.3*sin(field62.y*83.+field62.x*40.);
    float grainWeight62=range62*close310*(1.-smoothstep(.8,3.,footprint62));
    float fiber62=sin(grain62)*sin(grain62*.61+body62.y*106.);
    ${control.fox?`
    float tuft62=grainWeight62*skin44*(1.-relief310.x);
    // Fur clumps and narrow tips use the same filtered rest-space field.
    float comb141=sin(field62.x*126.-field62.y*56.+fiber62*.87);
    float coat141=tuft62*(.6+.4*warm44);
    roughnessFactor+=coat141*(.082*comb141-.065*loft44);
    diffuseColor.rgb*=1.+.245*tuft62*fiber62+.113*coat141*comb141;
    totalEmissiveRadiance+=tuft62*(.5+.5*fiber62)*loft44*vec3(.19,.077,.027);
    `:`
    float scale141=grainWeight62*skin44*(1.-.68*rain44);
    float ridge141=fiber62*sin(217.*field62.y+82.*field62.x);
    diffuseColor.rgb*=1.+.074*scale141*ridge141;
    roughnessFactor+=.12*scale141*ridge141;
    float leather62=grainWeight62*cloth44;
    float hide62=fiber62*sin(field62.y*613.+body62.x*233.);
    roughnessFactor+=leather62*.19*hide62;
    diffuseColor.rgb*=1.+.15*leather62*hide62;
    // Cool skylight on the crown, soft occlusion beneath the hat.
    float brim62=skin44*smoothstep(${y}-.059,${y}-.007,body62.y);
    diffuseColor.rgb*=1.-.33*brim62*shade44;
    ${id==='m_hero'?`
    // Felt absorbs frontal light. Only the ribbon and wet lapels retain sheen.
    float crown96=smoothstep(.926,.944,rest62.y);
    float ribbon96=smoothstep(.941,.948,rest62.y)*(1.-smoothstep(.957,.964,rest62.y));
    float felt96=crown96*(1.-ribbon96);
    float muzzle96=smoothstep(.076,.123,rest62.z)*smoothstep(.846,.88,rest62.y)*(1.-crown96);
    float w96=close310*range62;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.60,.60),w96*crown96);
    diffuseColor.rgb*=1.-.32*ribbon96*w96;
    roughnessFactor=mix(roughnessFactor,.85-.19*rain44,w96*felt96);
    totalEmissiveRadiance*=1.-w96*.58*felt96;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.91,.95),w96*muzzle96);
    float leather96=cloth44*(1.-smoothstep(.74,.84,rest62.y));
    roughnessFactor=mix(roughnessFactor,.49-.16*rain44+.1*hide62,w96*leather96);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.79,.78),w96*leather96);
    `:''}
    `}
    // Small corneal glint over the socket, occluded during a blink.
    vec2 orbit62=(body62.xy-vec2(${x},${y}))/vec2(.014,.009);
    float lens62=1.-smoothstep(.02,1.,dot(orbit62,orbit62));
    float eye62=lens62*relief310.y*range62*${id==='m_hero'?'0.':'1.'};
    vec2 iris62=orbit62*vec2(1.46,1.);
    float pupil62=1.-smoothstep(.27,.47,length(iris62));
    vec2 spark62=iris62-vec2(-sign(rest62.x)*.21,.17);
    float catch62=1.-smoothstep(.04,.19,length(spark62));
    diffuseColor.rgb*=1.-.94*eye62*pupil62;
    totalEmissiveRadiance*=1.-.91*pupil62*eye62;
    totalEmissiveRadiance+=${control.fox?'vec3(.26,.105,.009)':'vec3(.018,.11,.15)'}*eye62*(1.-pupil62);
    totalEmissiveRadiance+=vec3(.72,.87,1.)*eye62*shade44*catch62*1.4;
   }
   ${id==='m_hero'?`
   // Side-facing eyes. Project onto the local tangent of each cheek so the
   // narrow eye stays visible from the side, without lighting the hat.
   if(range62>.001&&rest62.y>.894&&rest62.y<.93&&rest62.z>.065){
    vec3 local96=vec3(abs(rest62.x),rest62.yz)-vec3(.036,.911,.092);
    vec2 lens96=vec2(dot(local96.xz,vec2(-.52,.854)),local96.y);
    lens96.y+=lens96.x*.21;
    float depth96=1.-smoothstep(.005,.012,abs(dot(local96.xz,vec2(.854,.52))));
    float open96=1.-smoothstep(.22,.96,face73.y);
    vec2 eye96=lens96/vec2(.012,.0012+.0043*open96);
    float edge96=length(eye96)+.31*abs(eye96.x*eye96.y);
    float border96=1.-smoothstep(.72,1.10,edge96);
    float mask96=depth96*border96*close310*range62;
    vec2 gaze96=vec2(look155.x*sign(rest62.x),look155.y);
    vec2 uv96=(lens96-vec2(.0018,0.)-gaze96*.0014)/.0046;
    float iris96=1.-smoothstep(.78,1.,length(uv96));
    float pupil96=1.-smoothstep(.38,.56,length(uv96));
    float glint96=1.-smoothstep(.06,.25,length(uv96-vec2(-.26,.35)));
    vec3 ring96=vec3(.018,.123,.152)*(1.-pupil96)*iris96*(.74-.35*uv96.y);
    float lid96=1.-smoothstep(.84,1.68,edge96);
    vec3 glass96=vec3(.006,.012,.018)+open96*(ring96+glint96*vec3(.86,.96,1.));
    float shade96=smoothstep(-.55,.68,eye96.y);
    glass96*=1.-.55*shade96;
    glass96+=vec3(.018,.033,.04)*smoothstep(.47,.86,-eye96.y)*open96;
    cornea96=vec4(glass96,mask96);
    diffuseColor.rgb*=1.-.65*depth96*lid96*close310*range62;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.006,.012,.017),mask96);
    totalEmissiveRadiance=mix(totalEmissiveRadiance,open96*(ring96+glint96*vec3(.86,.96,1.)),mask96);
    roughnessFactor=mix(roughnessFactor,.31,mask96);
   }`:''}
   // Light from the wrist falls off across the lower muzzle and lapel.
   if(watch66.x>.001){
    vec3 to66=vec3(.076,.762,.166)-rest62;
    float bounce66=watch66.x*close310*(1.-smoothstep(.033,.29,length(to66)));
    vec3 color66=mix(vec3(.049,.42,.69),vec3(.71,.27,.041),watch66.y);
    totalEmissiveRadiance+=color66*bounce66*bounce66*(.29+.71*(1.-sky44));
   }
   // Local highlight constrained to open eyelids. No new sampler.
   float catch44=max(0.,dot(normal,vec3(-.34,.46,.82)));
   catch44*=catch44;catch44*=catch44;catch44*=catch44;
   totalEmissiveRadiance+=shade44*relief310.y*catch44*vec3(.38,.49,.55)*${id==='m_hero'?'0.':'1.'};
   roughnessFactor=clamp(roughnessFactor,.16,1.);
  }
  #include <lights_physical_fragment>`);
  sh.vertexShader='uniform vec2 body70;varying vec4 relief310;varying vec3 rest62;uniform vec2 strain200;uniform vec2 face73;uniform vec3 look155;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  relief310=vec4(0.);
  vec3 bind73=position/${height.toFixed(3)};
  rest62=bind73;
  // Bind-space rib expansion, fading out at neck, belt and arm sockets.
  // Resting chest movement is less than half a percent of model height.
  if(bind73.y>.45&&bind73.y<.81){
   float rib70=smoothstep(.49,.65,bind73.y)*(1.-smoothstep(.69,.79,bind73.y));
   rib70*=1.-smoothstep(.068,.124,abs(bind73.x));
   float front70=smoothstep(-.021,.055,bind73.z);
   transformed.z+=${height.toFixed(3)}*rib70*front70*body70.x;
   transformed.x+=${height.toFixed(3)}*rib70*bind73.x*body70.x*2.8;
   // Soft shoulder rise and delayed lapel response. Fade before the arm joints.
   float collar96=smoothstep(.61,.70,bind73.y)*(1.-smoothstep(.72,.793,bind73.y));
   collar96*=1.-smoothstep(.087,.139,abs(bind73.x));
   transformed.y+=${height.toFixed(3)}*collar96*(body70.x*.46+body70.y*bind73.x*.9);
   transformed.z+=${height.toFixed(3)}*collar96*front70*body70.x*.31;
   float hem70=smoothstep(.45,.51,bind73.y)*(1.-smoothstep(.52,.63,bind73.y));
   transformed.x+=${height.toFixed(3)}*hem70*(1.-front70)*body70.y;
  }
  // Soft material boundary in rest coordinates, independent of camera and pose.
  float neck44=smoothstep(${lip}-.155,${lip}-.061,bind73.y);
  float brim44=1.-smoothstep(${y}+.012,${y}+.042,bind73.y);
  relief310.w=neck44*${control.fox?'1.':'brim44'};
  if(bind73.y>.74 && abs(bind73.x)<.12 && bind73.z>0.){
   float lip73=${lip}-bind73.y;
   float jaw73=smoothstep(-.004,.012,lip73)*(1.-smoothstep(.026,.061,lip73))*
    smoothstep(${depth}-.049,${depth},bind73.z)*(1.-smoothstep(.023,.061,abs(bind73.x)));
   vec3 eye73=(vec3(abs(bind73.x),bind73.yz)-vec3(${x},${y},${z}))/vec3(.030,.026,.042);
   float lid73=1.-smoothstep(.06,1.,dot(eye73,eye73));
   float cheek102=1.-smoothstep(.0,1.,dot(eye73+vec3(.0,.49,.0),eye73+vec3(.0,.49,.0)));
   vec3 arch155=eye73-vec3(.0,.78,.0);
   float brow155=1.-smoothstep(.04,.78,dot(arch155,arch155));
   // Draw the brows inward on impact. The near eyelid narrows as the stock rises.
   float side200=sign(bind73.x);
   float orbit310=1.-smoothstep(.22,3.4,dot(eye73,eye73));
   relief310.xyz=vec3(orbit310,lid73*(1.-face73.y),jaw73);
   // Lift the cheek under the leading eye. Ease the opposite brow on a shift.
   float lead44=max(0.,look155.x*side200);
   transformed.y+=${height.toFixed(3)}*lead44*(.0032*brow155+.0019*cheek102)*(1.-face73.y);
   // Shift the lower muzzle together with the jaw. Eyelids stay independent.
   float voice71=face73.x*face73.x;
   transformed.z-=${height.toFixed(3)}*.004*voice71*jaw73;
   transformed.x+=${height.toFixed(3)}*.0018*side200*voice71*cheek102;
   float effort310=strain200.y*(1.-face73.x);
   float corner310=jaw73*smoothstep(.008,.04,abs(bind73.x));
   transformed.y+=${height.toFixed(3)}*(.005*corner310*effort310-.002*cheek102*face73.x);
   transformed.z+=${height.toFixed(3)}*.003*cheek102*effort310;
   transformed.x+=${height.toFixed(3)}*.003*corner310*side200*face73.x;
   float brace200=strain200.x*(.72+.28*side200)*(1.-face73.y);
   transformed.y-=${height.toFixed(3)}*(.0028*lid73*brace200+.0019*brow155*strain200.y);
   transformed.x-=${height.toFixed(3)}*.0023*side200*brow155*strain200.y;
   transformed.y+=${height.toFixed(3)}*.0017*cheek102*strain200.x;
   float track155=lid73*(1.-face73.y);
   transformed.xy+=${height.toFixed(3)}*vec2(.0028,.0019)*track155*look155.xy;
   transformed.y-=${height.toFixed(3)}*.0024*brow155*(look155.z-.22*look155.x*sign(bind73.x));
   transformed.z+=${height.toFixed(3)}*.0016*cheek102*face73.y;
   transformed.y-=${height.toFixed(3)}*(jaw73*.009*face73.x+lid73*(bind73.y-${y})*.72*face73.y);
  }`)
 };
 m.customProgramCacheKey=()=>key+'|face960:'+id
}
function drive73(s,bl,t,phase,watch=0){
 if(!s.mats||!bl)return;
 // Gaze precedes the chin on a watch raise. Smooth independently of render rate.
 const dt=t-(s.gazeAt300??t);
 const target=reduceMotion?0:unit77(watch);
 const prev=s.watch300||0;
 s.watch300=reduceMotion||dt<0||dt>.2?target:prev+(target-prev)*(1-Math.exp(-dt*(target>prev?19:11)));
 s.gazeAt300=t;
 // Let facial tension release after the recoil or shift cue has passed.
 const cue44=unit77(Math.max(bl.shot42||0,bl.threat300||0));
 const prev44=s.tension44||0;
 s.tension44=reduceMotion?0:dt<0||dt>.2?cue44:Math.max(cue44,prev44*Math.exp(-dt*9));
 const squint=unit77(.24*unit77(bl.land67)+.16*unit77(bl.dash67)+.12*s.watch300+.10*unit77(bl.clip390?.weight)*Math.abs(bl.clip390?.pose[4]||0));
 const brace41=reduceMotion?0:unit77(bl.mass260?.shoulder||0);
 const speech=typeof jaw135==="function"?jaw135(false):0;
 const foxSpeech=typeof jaw135==="function"?jaw135(true):0;
 const close=1-char54Blink(t,phase),hit=unit77(bl.hit),effort=unit77(Math.max(bl.run||0,bl.mass260?.breath||0));
 for(const mat of s.mats){
  const u=drivers73.get(mat);if(!u)continue;
  const enabled70=!reduceMotion&&!S.set.batt&&(!bl.clip390||!bl.clip390.disabled);
  const cycle96=t*(u.fox?2.45:1.65)+phase;
  const chest70=enabled70?(Math.sin(cycle96)-.12*Math.sin(2*cycle96))*(.0024+.0019*effort):0;
  const swing70=enabled70?bound155(bl.mass260?.bank43||0,-1,1)*.006:0;
  u.body70.value.set(chest70,swing70);
  u.watch66.value.set(u.fox||reduceMotion||S.set.batt?0:s.watch300,typeof G!=='undefined'&&G?.tf?.era?1:0);
  attention155(u.look.value,bl,t,phase,u.fox);
  const glance140=refocus135(bl,t+phase,u.fox,!enabled70)*(1-s.watch300)*(1-s.tension44);
  u.look.value.x=bound155(u.look.value.x+.22*glance140,-1,1);
  u.look.value.y=bound155(u.look.value.y+.075*Math.abs(glance140),-1,1);
  if(!reduceMotion){
   const focus44=unit77(u.fox?bl.threat300:bl.shot42);
   const turn44=bound155(bl.mass260?.bank43||0,-1,1);
   u.look.value.x=bound155(u.look.value.x+.25*turn44*(1-unit77(bl.aim)),-1,1);
   u.look.value.y=bound155(u.look.value.y+focus44*(u.fox?.24:-.13),-1,1);
   u.look.value.z=bound155(u.look.value.z+.29*focus44,-1,1)
  }
  if(!u.fox&&s.watch300>0){
   u.look.value.y+=(-.75-u.look.value.y)*s.watch300;
   u.look.value.x+=(-.28-u.look.value.x)*s.watch300
  }
  u.strain.value.set(reduceMotion?0:unit77((bl.brace200||0)+.24*(bl.mass260?.shoulder||0)),reduceMotion?0:unit77(hit+.35*effort+.33*unit77(bl.mass260?.brake43)+.28*unit77(bl.threat300)));
  u.value.set(reduceMotion?0:unit77(.08+(u.fox?foxSpeech:speech)+.52*hit+effort*(.36+.14*Math.sin(t*6))+.16*unit77(bl.reload)),reduceMotion?0:unit77(close+squint+(u.fox?.12:.23)*s.tension44+.11*brace41+.15*unit77(bl.aim)+.36*hit))
 }
}
