// 9.3 First-person weapon pose. Aim and projectile simulation stay independent.
function weaponRoll93(s,t,enabled){
 if(!s||!enabled)return 0;
 const age=t-s.shot,impulse=s.shot>=0&&age>=0&&age<.32?Math.sin(31*age)*Math.exp(-12*age)*s.kick:0;
 return .036*impulse*(s.seq%2?1:-1)-.23*s.reloadPose+.07*s.equipPose
}
// 9.4 A stall uses the same cover footprint, revision, draw call and lifetime.
// Decorative fabric and goods are outside collision tests. 5 base + 12 detail boxes.
function market94(place,mesh,n,d,k,angle,shade,act){
 const box=(x,y,z,w,h,l,col)=>place(mesh,n++,d.x+x*d.c-z*d.s,y,d.y+x*d.s+z*d.c,w,h,l,0,-angle,0,col,shade);
 const fabric=['#28746d','#aa5038','#465e82','#934354'][act%4]||'#9f5834';
 for(const side of [-1,1])box(side*19,k.h+22,-14,2.6,45,3,'#62462c');
 for(let i=-2;i<=2;i++){
  box(10*i,k.h+45,0,10,3,41,i%2?'#e8ce94':fabric);
  box(10*i,k.h+4,3,8,7,14,['#a75430','#c68642','#6c773c'][(i+2)%3])
 }
 return n
}
// 9.5 Four-minute light cycle sampled by the existing atmosphere clock.
function lightTime170(g){
 if(typeof lab78!=='undefined'&&lab78?.world===g&&lab78.clock170&&lab78.choice===1)
  return (lab78.clock170-1)*60;
 return g.t
}
function sky95(g,v,s,act){
 const u=v.sky?.material?.uniforms;
 if(v.sky?.material?.userData?.phase142&&v.solar142?.scene===v.scene){const s=v.solar142;v.sun.intensity*=1-.64*s.n-.18*s.dusk;v.scene.fog.density*=1+.13*s.dusk+.09*s.n;return}
 if(!u?.night||!u.top||!u.hz||!u.sun||!v.scene.fog.color)return;
 const b=s.original95||(s.original95={top:u.top.value.clone(),hz:u.hz.value.clone(),sun:u.sun.value.clone(),
  fog:v.scene.fog.color.clone(),blue:new THREE.Color(.018,.037,.095),dusk:new THREE.Color(.89,.32,.115)});
 const strength=g.demo||g.snipe||act.base===3||lw60Inside(g)?0:VIS64.strength.value;
 const h=Math.cos(lightTime170(g)*Math.PI/120),night=unit77(.5-h)*strength,dusk=Math.max(0,1-Math.abs(h)*3)*strength;
 u.top.value.copy(b.top).lerp(b.blue,night);
 u.hz.value.copy(b.hz).lerp(b.dusk,dusk*.65).lerp(b.blue,night);
 u.sun.value.copy(b.sun).lerp(b.dusk,dusk*.7).multiplyScalar(1-.87*night);
 u.night.value=night;
 v.scene.fog.color.copy(b.fog).lerp(b.dusk,dusk*.35).lerp(b.blue,night*.81);
 const haze=weather125(g)*strength;
 v.scene.fog.density*=1+.18*dusk+.08*night+.32*haze;
 if(act.base===1)v.scene.fog.color.lerp(b.dusk,.29*haze);
 if(act.base===2)v.scene.fog.color.lerp(b.hz,.34*haze);
 if(v.sun.shadow){
  if(b.radius===undefined)b.radius=v.sun.shadow.radius||1;
  v.sun.shadow.radius=b.radius*(1+.65*dusk+.22*night)
 }
 v.sun.intensity*=1-.56*night-.12*dusk
}
// 9.6 Optional route after relay completion. Both pads share the original safe
// placement tests. The past wall stays intact. Only the archive flag persists.
function echo96Era(q){return q.step96===2?0:1}
function echo96Target(g,q){
 if(g.tf.t>=0||q.sealed96||g.tf.era!==echo96Era(q))return null;
 return q.step96?q.A:q.B
}
function echo96Text(g,q){
 if(q.sealed96)return q.pending96?'Echo sealed · save pending':'Echo sealed · archived';
 const move=echo96Era(q)!==g.tf.era?'Shift to '+tfEra531(g,echo96Era(q)).yr:q.hold96?'Hold '+Math.floor(100*q.hold96)+'%':'Reach violet marker';
 return 'Echo '+((q.step96||0)+1)+'/3 · '+move+(q.step96?' · '+Math.max(0,Math.ceil(q.until96-g.t))+'s':'')
}
function echo96Tick(g,q,dt){
 if(q.sealed96)return;
 if(q.step96&&g.t>=q.until96){
  q.step96=q.hold96=0;tfMsg(g,'ECHO FADED · RETRY IN THE FUTURE',2);return
 }
 const a=echo96Target(g,q),p=g.P;
 if(!a||Math.hypot(a.x-p.x,a.y-p.y)>TF61_R||Math.abs(p.z||0)>=15||p.dash>0||p.fireHeld59||p.climb||Math.hypot(p.vx||0,p.vy||0)>=34){
  q.hold96=0;return
 }
 q.hold96=(q.hold96||0)+Math.min(dt,.1);
 if(q.hold96<.999999)return;
 q.hold96=0;if(!tfCommonFree61(g,a.x,a.y,TF61_R))return;
 if(!q.step96)q.until96=g.t+45;
 q.step96=(q.step96||0)+1;
 if(q.step96<3){tfMsg(g,q.step96===1?'ECHO CAPTURED · CROSS THE OPEN GATE':'RETURN TO THE PAST · SEAL THE ECHO',2);return}
 q.sealed96=true;const key='echo96:'+g.m.id;
 if(!S.seen[key]){S.seen[key]=1;q.pending96=!persist()}
 if(typeof open134==="function")open134(g,q);
 tfMsg(g,echo96Text(g,q),3)
}
// 9.7 Read only fresh, visible samples. Losing sight forgets the movement trend.
function observe97(g,e,v){
 if(!v.seen||v.changed){e.habit97=null;return}
 let h=e.habit97;if(h&&h.t===v.last)return;
 if(!h)h=e.habit97={t:v.last,x:v.x,y:v.y,still:0,rush:0};
 const dt=v.last-h.t;
 if(dt>0&&dt<=.5){
  const dx=v.x-h.x,dy=v.y-h.y,d=Math.hypot(e.x-h.x,e.y-h.y)||1;
  h.still=Math.hypot(dx,dy)<21*dt?Math.min(3,h.still+dt):0;
  h.rush=(dx*(e.x-h.x)+dy*(e.y-h.y))/d>95*dt?Math.min(2,h.rush+dt):0
 }else h.still=h.rush=0;
 h.x=v.x;h.y=v.y;h.t=v.last
}
function dolly98(g){
 if(CINE62.world!==g||!CINE62.active||!cine62Enabled())return 0;
 const kind=CINE62.active.kind;
 if(kind!=='deploy'&&kind!=='echo'&&kind!=='relay'&&kind!=='complete')return 0;
 const t=unit77(CINE62.age/CINE62_LEN[kind]);
 return (kind==='deploy'?2.6:-2.2)*Math.sin(Math.PI*t)**2
}
if(window.__QA)window.__TEST100={weaponRoll93,market94,sky95,observe97,echo96Target,echo96Tick,echo96Text,tf61MapPoint,tf61ArchiveHTML,tf61JournalHTML,worldTick52,VIS64,dolly98,CINE62,phys65Frame3D};

// 14.2: keep the photographic panorama in the same lighting cycle as the world.
// Reuse the existing sky pass and linear map sample. No extra render target.
const skyCode142=`
uniform vec4 phase142;uniform float grade170;
uniform vec3 dir142;uniform vec4 weather53;
varying vec3 ray142;
float noise142(vec2 p){
 vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 vec4 a=vec4(i.x,i.x+1.,i.x,i.x+1.);
 vec4 b=vec4(i.y,i.y,i.y+1.,i.y+1.);
 a=fract(a*.1031);b=fract(b*.11369);
 vec4 k=a*(b+33.33)+b*(a+33.33);
 vec4 h=fract((a+b+2.*k)*(b+k));
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
vec3 sky142(vec3 c,vec3 d){
 if(phase142.w<=0.)return c;
 float n=phase142.x, sunset=phase142.y;
 float h=smoothstep(-.035,.12,d.y), rim=1.-smoothstep(-.12,.49,abs(d.y));
 float facing=max(0.,dot(dir142,d));
 vec2 p=d.xz/(.18+max(0.,d.y))*2.35+vec2(phase142.z,.17*phase142.z);
 float wisps=smoothstep(.39,.82,.64*noise142(p)+.36*noise142(p*3.1+11.));
 // Higher cloud deck drifts across the original wind, with a darker rain base.
 if(grade170>.1&&h>0.&&phase142.w>.54){
  float highDeck142=noise142(p*.73+vec2(-1.38,.58)*phase142.z+4.6);
  float veil142=smoothstep(.46,.85,highDeck142);
  float mass142=veil142*(1.-wisps)*h*phase142.w;
  wisps+=mass142*.49;
  c*=1.-.17*mass142*(1.-facing);
  c+=vec3(.086,.091,.104)*mass142*facing*(1.-n);
 }
 float l=dot(c,vec3(.2126,.7152,.0722));
 vec3 veil=mix(vec3(.29,.38,.56),vec3(1.,.96,.88),smoothstep(.18,.92,l));
 c=mix(c,veil,phase142.w*.26*h*wisps);
 vec3 amber=mix(vec3(.17,.14,.32),vec3(1.24,.41,.103),rim*(.52+.48*facing));
 c=mix(c,c*amber+amber*(.09+.32*l)+vec3(.4,.14,.035)*pow(facing,14.),sunset);
 c=mix(c,vec3(.005,.012,.04)+vec3(.064,.112,.205)*(l*.68+rim*.19),n);
 // World-anchored star cells and cloud silver lining stay locked to the panorama.
 if(grade170>.01&&n>.04&&d.y>.025){
  vec2 field=d.xz/(1.+d.y)*199.;
  vec2 cell=floor(field);
  float seed=noise142(cell);
  vec2 off=fract(field)-.22-.56*fract(seed*vec2(51.,137.));
  float star=(1.-smoothstep(.022,.145,length(off)))*smoothstep(.936,.996,seed);
  float clear=grade170*(1.-wisps)*smoothstep(.025,.32,d.y);
  c+=vec3(.49,.67,1.)*star*n*clear;
  c+=vec3(.013,.021,.038)*n*clear*noise142(p*.64+7.);
 }
 float side170=wisps*(1.-wisps)*4.;
 float halo170=grade170*pow(facing,9.)*side170;
 c+=mix(vec3(.115,.128,.15),vec3(.29,.12,.043),sunset)*phase142.w*(1.-n)*halo170*h;
 // Single Rayleigh scattering approximation, optical depth increases toward the horizon.
 if(grade170>.01&&n<.99&&d.y>0.){
  float sunDot110=clamp(dot(d,dir142),-1.,1.);
  float depth110=1./max(.12,d.y+.075);
  vec3 trans110=exp(-vec3(.012,.028,.067)*depth110);
  float day110=phase142.w*grade170*(1.-n)*h*(1.-.75*weather53.x);
  c+=(1.-trans110)*(.34+.34*sunDot110*sunDot110)*day110*(1.-.62*wisps);
  // Sample the cloud field along the projected path to the sun.
  if(grade170>.56&&facing>.62&&dir142.y>.03){
   vec2 light110=dir142.xz/(.18+dir142.y)*2.35+vec2(phase142.z,.17*phase142.z);
   float rays110=0.;
   for(int i=1;i<=5;i++){
    vec2 q110=mix(p,light110,float(i)*.157);
    rays110+=1.-smoothstep(.38,.66,noise142(q110*3.1+11.));
   }
   c+=vec3(1.,.82,.55)*day110*rays110*.031*smoothstep(.62,.97,facing)*(1.-.65*wisps);
  }
 }
 // Solar aureole follows sky direction. Keep it behind clouds and below the storm layer.
 float clear102=grade170*(1.-n)*h*(1.-.84*wisps);
 float disk102=smoothstep(.99968,.99996,facing);
 float haze102=pow(facing,48.)*.21+pow(facing,380.)*.24;
 c+=mix(vec3(1.,.92,.73),vec3(1.,.47,.13),sunset)*clear102*(disk102*1.55+haze102);
 // Warm air at the horizon blends to a cooler overhead sky.
 float belt45=1.-smoothstep(.015,.235,abs(d.y));
 float glow45=grade170*sunset*(1.-n)*belt45*(.28+.72*facing);
 c+=vec3(1.18,.37,.095)*glow45*(1.-.46*wisps);
 c*=mix(vec3(1.),vec3(.71,.85,1.08),grade170*h*(1.-belt45)*.65);
 // Existing cloud noise and weather clock drive the same flash as the road.
 float storm53=weather53.x*grade170;
 float high53=smoothstep(.015,.38,d.y);
 c=mix(c,c*vec3(.49,.64,.89),storm53*(.43+.57*wisps)*high53);
 c+=vec3(.115,.17,.29)*weather53.z*grade170*(.32+.68*wisps)*(.4+.6*high53);
 float amber53=weather53.y*grade170*belt45;
 c=mix(c,vec3(.51,.29,.14),amber53*.36);
 float edge=1.-.65*wisps;
 c+=vec3(1.,.72,.44)*phase142.w*h*edge*(1.-n)*(.17*pow(facing,24.));
 return c;
}`;
function photoSky142(m,sd){
 const phase=new THREE.Vector4(0,0,0,0);
 m.userData.phase142=phase;m.userData.grade170={value:0};
 m.onBeforeCompile=sh=>{
  sh.uniforms.weather53=typeof AIR170==='undefined'?{value:new THREE.Vector4()}:AIR170.front220;
  sh.uniforms.sky70=typeof FX70==='undefined'?{value:0}:FX70.sky;sh.uniforms.grade170=m.userData.grade170;sh.uniforms.phase142={value:phase};sh.uniforms.dir142={value:sd};
  sh.vertexShader='varying vec3 ray142;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nray142=mat3(modelMatrix)*transformed;');
  sh.uniforms.uSky73=typeof H73==='undefined'?{value:0}:H73.sky;sh.fragmentShader='uniform float sky70,uSky73;\n'+skyCode142+'\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+(typeof SKY73==='string'?SKY73:'')+'\ndiffuseColor.rgb=sky142(diffuseColor.rgb,normalize(ray142));if(sky70>.01){float l70=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));l70=smoothstep(.72,1.,l70);diffuseColor.rgb*=1.+sky70*.28*l70*l70;}')
 };
 m.customProgramCacheKey=()=>'panorama730'
}
function solar142(g,v,act){
 const m=v.sky?.material,sd=v.sunDir;
 if(!m||!sd||!v.hemi||act.dark||act.base===3||g.L.carve)return;
 let s=v.solar142;
 if(!s||s.scene!==v.scene){
  s=v.solar142={scene:v.scene,dir:sd.clone(),
   scatter:{...SUNFOG.col}}
 }
 if(s.m!==m){
  s.m=m;s.hemi=v.hemi.color.clone();s.fog=v.scene.fog.color.clone()
 }
 const gold=typeof gold155==='function'&&!g.demo?gold155(g,0,0):0,still=g.demo||g.snipe,f0=still?0:VIS64.strength.value,f=gold?Math.max(.9,VIS64.strength.value):f0;
 const h=Math.cos(lightTime170(g)*Math.PI/120),future=g.tf?future260(g.tf,reduceMotion||FXLOW):0;
 const n=(unit77(.5-h)*(1-.68*future)+.62*future)*f0,duskA=Math.max(0,1-Math.abs(h)*3)*f0*(1-future),dusk=gold?Math.max(duskA,gold*f*(1-n)*(1-future)):duskA;
 const phase=m.userData.phase142;
 if(phase){
  phase.set(n,dusk,reduceMotion?0:g.t*.012,f);
  const c=s.fog;
  v.scene.fog.color.setRGB(c.r*(1-.88*n)+.23*dusk,c.g*(1-.81*n)-.08*dusk*c.g,c.b*(1-.69*n)-.31*dusk*c.b);
 }
 const a=s.dir;
 sd.set(a.x,a.y*(1-.73*dusk-.23*n),a.z).normalize();
 SUNFOG.dir.x=sd.x;SUNFOG.dir.y=sd.y;SUNFOG.dir.z=sd.z;
 const k=1-.86*n;
 SUNFOG.col.x=s.scatter.x*k;SUNFOG.col.y=s.scatter.y*k*(1-.45*dusk);SUNFOG.col.z=s.scatter.z*k*(1-.72*dusk);
 const b=s.hemi;
 v.hemi.color.setRGB(b.r*(1-.64*n)+.12*dusk,b.g*(1-.50*n),b.b*(1-.27*n-.20*dusk));
 if(typeof white181==='function')white181(g,v.hemi.color);
 s.n=n;s.dusk=dusk
}
function bounce142(v){
 const s=v.solar142;if(!s||s.scene!==v.scene)return;
 const c=v.sun.color,n=s.n,d=s.dusk;
 c.r*=1+.13*d-.58*n;c.g*=1-.26*d-.36*n;c.b*=1-.54*d+.08*n
}
// Longitude of the broad light source on the mirrored equirectangular sphere.
// Leave diffuse, night and storm skies at their authored orientation.
function skyYaw142(key,dir){
 const col={med:181,arctic:199,canyon:202,dunes:128}[key];
 return col===undefined?0:col*(2*Math.PI/256)-Math.atan2(dir.z,dir.x)
}
