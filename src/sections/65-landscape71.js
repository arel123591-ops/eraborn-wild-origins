// Atmosphere controls use plain vectors so Three keeps shared uniform references.
const AIR170={wave113:{value:{x:0,y:0,z:0,w:0}},surface106:{value:{x:0,y:0,z:0,w:0}},sky45:{value:{x:0,y:0,z:0}},blast250:{value:{x:0,y:0,z:0,w:0}},front220:{value:{x:0,y:0,z:0,w:0}},street:{value:{x:0,y:0,z:0}},layer:{x:0,y:0,z:0},last:null};
function env140(field,env){
 if(field.env140===env&&field.count140===field.materials.length)return;
 for(const item of field.materials)item[0].envMapIntensity=item[1]*env;
 field.env140=env;field.count140=field.materials.length
}
function atmosphere170(g,v,act,dt,enabled,inside,reduced){
 const s=v.solar142?.scene===v.scene?v.solar142:null;
 const q=unit77(enabled),night=act.dark?1:unit77(s?.n),dusk=unit77(s?.dusk);
 const street=AIR170.street.value,layer=AIR170.layer;
 const storm=act.base===3,scope=g.demo||g.snipe||g.L?.carve;
 const budget=scope?0:q;
 const solar=v.sky?.material?.userData?.grade170;
 if(solar)solar.value=budget;
 const level=unit77(night+.42*dusk*(1-night)+(storm?.47:0));
 const amount=budget*level,air=inside||act.dark?0:budget;
 const mist=unit77(VIS64.moist156?.value),wet=unit77(VIS64.wet?.value);
 // Keep the ground and the interior independent. Entering a house should not
 // turn off the lights on the street beyond the door.
 if(v.scene?.userData?.lamps170)v.scene.userData.lamps170.visible=amount>.005;
 // Shared sunset and sky visibility, driven by the same clock as the panorama.
 const sky45=AIR170.sky45.value;
 sky45.x=budget*dusk*(1-night)*(1-.7*wet);
 sky45.y=budget*(1-night);sky45.z=budget*night;
 street.x=amount;street.y=Math.max(mist,wet);street.z=budget;
 // 151.0.1: districts and real cities keep their own colour and bloom profile (fx700Frame)
 const own700=typeof fxCity690==='function'&&!!fxCity690(g);
 const urban89=v.scene?.userData?.mirror88&&!own700?amount:0;
 if(!own700&&v.b7&&v.bloom){v.bloom.strength=.30;v.bloom.radius=.40;v.bloom.threshold=.99;v.b7=0}
 const grade90=v.sharp?.uniforms?.city90;
 if(grade90)grade90.value=urban89*(inside?.42:1);
 if(v.bloom&&(urban89||v.cityBloom89)){
  if(!v.cityBloom89)v.cityBloom89={threshold:v.bloom.threshold,strength:v.bloom.strength};
  const base=v.cityBloom89;
  v.bloom.threshold=base.threshold-(.23+.046*street.y)*urban89;
  v.bloom.strength=base.strength+(.105+.045*street.y)*urban89;
  if(!urban89)v.cityBloom89=null
 }
 layer.x=air*(.27+.49*mist+.55*wet+.26*dusk)*(1-.52*night);
 layer.y=air*(1-night)*(storm?.025:.22+.64*dusk);
 layer.z=reduced?0:char541Finite(g.t)*.041;
 const wave=AIR170.wave113.value;
 wave.w=0;
 const sun=v.sun;if(!sun)return;
 let state=v.air170;
 if(!state||state.sun!==sun||state.game!==g){
  state=v.air170={sun,game:g,era:g.tf?.era,shift:0,exposure:1,radius:sun.shadow?.radius??2.5};
 }
 // PCF radius is respected by the mobile PCF path. On PCFSoft the softer
 // look comes from the increased hemispherical fill and reduced contrast.
 if(sun.shadow&&s&&v.sky?.material?.userData?.phase142)
  sun.shadow.radius=state.radius*(1+budget*(.48*dusk+.17*night+.12*mist));
 if(budget&&s&&v.hemi&&s.hemi&&!inside){
  const fill=budget*(.19*dusk+.09*night+.06*mist);
  v.hemi.color.r+=s.hemi.r*fill;v.hemi.color.g+=s.hemi.g*fill;v.hemi.color.b+=s.hemi.b*fill
 }
 // Use simulation delta, not a wall-clock timer. No queued flashes on resume.
 const era=g.tf?.era;
 if(era!==state.era){
  state.shift=Number.isInteger(era)&&Number.isInteger(state.era)?1:0;
  state.era=era;
  state.origin113=Number.isFinite(g.P?.x)&&Number.isFinite(g.P?.y)?[g.P.x,g.P.y]:null
 }
 if(!budget||reduced||inside)state.shift=0;
 state.adapt125=0;
 if(state.shift>0){
  const pulse=Math.sin(Math.PI*state.shift)*budget;
  const c=sun.color;
  if(c){c.r*=1+pulse*(era===0?.12:-.06);c.g*=1+.035*pulse;c.b*=1+pulse*(era===0?-.04:.16)}
  // Deepen shadow colour on arrival, then return to the original sky clock.
  const after125=pulse*state.shift;
  layer.x+=pulse*.18;
  layer.y+=after125*.29*(1-night);
  state.adapt125=.087*after125;
  if(c){c.g*=1+.026*pulse;c.b*=1+.034*after125}
  if(state.origin113&&budget>.25&&!(typeof PERF70!=="undefined"&&PERF70.pressure)){
   wave.x=state.origin113[0];wave.y=state.origin113[1];
   wave.z=25+1480*(1-state.shift);
   wave.w=(era===0?-1:1)*budget*Math.min(1,(1-state.shift)*12,state.shift*3)
  }
  state.shift=Math.max(0,state.shift-Math.min(.1,Math.max(0,char541Finite(dt)))/.9)
 }
 const field=v.scene?.userData?.light102;
 if(field){
  const scale=typeof PERF70!=='undefined'&&PERF70.pressure?0:budget;
  field.sun.value.copy(v.sunDir);
  const flow=g.street103;
  if(field.beams){
   if(flow&&g.L.h-g.P.y<(PERF70.pressure||MOB||I.touch||gfxLevel()<2?810:1310))field.beams.value.set(flow.cars[0].x,flow.cars[1].x,g.L.h,1);
   else field.beams.value.w=0
  }
  field.light.value.set(level,air*(1-night)*(storm?0:(.26+.74*dusk)*(1-.68*wet)),Math.max(mist,wet),scale);
  // Follow the sky clock without regenerating the HDR convolution each frame.
  const env=1+scale*(.16*dusk-.58*night-.14*wet);
  env140(field,env);
 }
 const target=1-state.adapt125+budget*(inside?(field ? .16 : .065):.055*night-.047*dusk);
 const blend=1-Math.exp(-Math.min(.1,Math.max(0,char541Finite(dt)))*3.4);
 const adapt102=field&&target>state.exposure?1-Math.exp(-Math.min(.1,Math.max(0,char541Finite(dt)))*2.1):blend;
 state.exposure=!budget||reduced?target:state.exposure+(target-state.exposure)*adapt102;
 AIR170.last=state.metrics||(state.metrics={});AIR170.last.shift=state.shift;AIR170.last.exposure=state.exposure;
 if(v.r&&Number.isFinite(v.r.toneMappingExposure))v.r.toneMappingExposure*=state.exposure
}
function report170(){
 const s=AIR170.last;
 return {light:AIR170.street.value.x,haze:AIR170.layer.x,rays:AIR170.layer.y,adapt:s?.exposure??1,shift:s?.shift??0}
}
function lamp170(T){
 const mat=new T.ShaderMaterial({
  uniforms:{street170:AIR170.street},transparent:true,depthWrite:false,
  blending:T.AdditiveBlending,side:T.FrontSide,
  vertexShader:`uniform vec3 street170;varying vec2 lampUV;varying float lampDist;varying vec2 axis64;
   void main(){vec4 v=modelViewMatrix*vec4(position,1.);lampUV=uv;lampDist=length(v.xyz);
    axis64=vec2(0.);
    if(uv.x>3.5){
     vec3 offset90=cameraPosition-position;
     axis64=vec2(length(offset90.xz),offset90.y);
    }
    if(uv.x<1.5){
     vec2 origin64=position.xz-vec2(uv.x-.5,.5-uv.y)*164.;
     vec2 sight64=cameraPosition.xz-origin64;
     axis64=sight64/max(1.,length(sight64));
    }
    if(uv.x>3.5){
     if(street170.x<.035){
      gl_Position=vec4(2.,2.,2.,1.);return;
     }
     v.x+=(uv.x-4.5)*mix(146.,22.,uv.y);
    }
    gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform vec3 street170;varying vec2 lampUV;varying float lampDist;varying vec2 axis64;
   void main(){
    bool beam47=lampUV.x>3.5;
    bool bulb=lampUV.x>1.5&&!beam47;
    vec2 q=(lampUV-vec2(bulb?2.5:.5,.5))*2.;
    float d=dot(q,q);
    float edge=1.-smoothstep(.04,1.,d);
    float gain=street170.x*(1.-smoothstep(470.,1450.,lampDist));
    float spot=bulb?1.35:edge*edge*(.22+.11*street170.y);
    // Stretch reflected light along the viewer axis on the existing floor quad.
    if(!beam47&&!bulb&&street170.y>.02){
     vec2 ground64=q*vec2(1.,-1.);
     float along64=dot(ground64,axis64);
     float cross64=dot(ground64,vec2(axis64.y,-axis64.x));
     float groove64=sin(along64*58.+cross64*14.)*sin(along64*101.-cross64*24.);
     float ribbon64=1.-smoothstep(.012,.12+.11*abs(along64),abs(cross64+.034*groove64));
     float shine64=ribbon64*smoothstep(-.33,.17,along64)*edge;
     gain*=1.-.39*street170.y;
     spot+=street170.y*shine64*(.82+.54*groove64);
    }
    if(beam47){
     float h47=lampUV.y;
     float x47=abs(lampUV.x-4.5)*2.;
     float shaft47=1.-smoothstep(.04,1.,x47);
     float fall47=smoothstep(0.,.27,h47)*(.25+.75*h47*h47);
     float bloom47=smoothstep(.76,1.,h47)*(1.-smoothstep(.03,.85,x47));
     gain*=smoothstep(44.,152.,lampDist)*(1.-smoothstep(640.,930.,lampDist));
     gain*=shaft47*fall47*(.075+.12*street170.y)+.27*bloom47;
     // Soft bloom stays attached to the lamp head rather than a full-frame glow.
     float halo64=1.-smoothstep(.03,1.,x47*x47+48.*(1.-h47)*(1.-h47));
     gain+=.34*street170.x*halo64*(1.-smoothstep(280.,840.,lampDist));
     // Integrate the chord of a circular cone on the existing shaft quad.
     float depth84=sqrt(max(0.,1.-x47*x47));
     float dust84=street170.y*smoothstep(.08,.53,h47)*(1.-smoothstep(.81,1.,h47));
     gain+=street170.x*depth84*depth84*depth84*dust84*.112
           *smoothstep(62.,159.,lampDist)*(1.-smoothstep(420.,820.,lampDist));
     // Four midpoint samples along the view ray through the local cone.
     // Integrate the path length in world units with exponential extinction.
     if(street170.y>.04&&lampDist<730.&&axis64.x>36.){
      float radius90=mix(73.,11.,h47);
      float reach90=min(68.,radius90*depth84);
      float slope90=clamp(axis64.y/max(1.,axis64.x),-2.,2.);
      float sum90=0.;
      for(int j90=0;j90<4;j90++){
       float z90=reach90*(float(j90)*.5-.75);
       float y90=h47+z90*slope90/160.;
       float r90=mix(73.,11.,clamp(y90,0.,1.));
       float radial90=length(vec2(radius90*x47,z90))/r90;
       // Humid air has a denser layer below the lamp, integrated along each ray.
       float density104=1.+.48*street170.y*(1.-smoothstep(.16,.79,y90));
       sum90+=density104*(1.-smoothstep(.13,1.,radial90))*smoothstep(0.,.27,y90)*(1.-smoothstep(.94,1.,y90));
      }
      float tau90=sum90*reach90*.5*sqrt(1.+slope90*slope90)*.007*street170.y;
      gain+=(1.-exp(-tau90))*.38*street170.x*smoothstep(45.,125.,lampDist)*(1.-smoothstep(540.,730.,lampDist));
     }
     // Warm, narrow forward scatter in the rain, tapered to zero at quad edges.
     float core151=1.-smoothstep(.02,.64,x47);
     float veil151=core151*core151*smoothstep(.02,.48,h47)*(1.-smoothstep(.86,1.,h47));
     gain+=.34*veil151*street170.x*street170.y*smoothstep(65.,155.,lampDist)*(1.-smoothstep(420.,790.,lampDist));
     spot=.63;
    }
    vec3 lamp84=mix(vec3(1.,.55,.21),vec3(1.,.86,.61),bulb?1.:beam47?.16:.08);
    lamp84*=mix(vec3(1.),vec3(1.,.75,.49),street170.y*(bulb?0.:1.));
    // Bright core feeds the existing HDR high-pass, with a bounded LDR fallback.
    float core89=bulb?1.-smoothstep(.08,1.7,d):0.;
    gl_FragColor=vec4(lamp84*(spot+core89*2.15),gain);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
   }`
 });
 return mat
}
// Non-playable scenery outside the map. Two closed strips share a single indexed draw.
// Conservative runoff on a wrapped ridge grid. Water and suspended sediment
// travel downhill together. The last row is a fixed silhouette, the toe a sink.
function runoff110(p,start,n,steps,rounds){
 const stride=steps+1,N=n*stride,W=new Float32Array(N),S=new Float32Array(N);
 const y=i=>3*(start+i)+1;
 let moved=0;
 for(let pass=0;pass<rounds;pass++){
  for(let i=0;i<n;i++)W[i*stride+steps]+=.7+.3*Math.sin(i*5+pass);
  for(let j=steps;j>0;j--)for(let i=0;i<n;i++){
   const k=i*stride+j,w=W[k]+.19;
   let b=k-1;
   for(let a=-1;a<=1;a+=2){
    const t=((i+a+n)%n)*stride+j-1;
    if(p[y(t)]<p[y(b)])b=t
   }
   const drop=Math.max(0,p[y(k)]-p[y(b)]);
   const capacity=Math.min(11,drop*.028*Math.sqrt(w));
   const cut=j===steps?0:Math.min(drop*.07,(capacity-S[k])*.46);
   p[y(k)]-=cut;moved+=Math.abs(cut);
   W[b]+=w*.84;S[b]+=S[k]+cut;W[k]=S[k]=0;
   if(j===1){p[y(b)]+=S[b];S[b]=W[b]=0}
  }
 }
 return moved
}
function ridge71(T,L,biome,seed,compact){
 const n=compact?144:320,steps=compact?5:9;
 // Allocate the final buffers once per scene. Keep runoff scratch local to this build.
 const total115=n*(steps+1)*2,pos=new Float32Array(total115*3),rgb=new Float32Array(total115*3);
 const idx=new Uint16Array(n*steps*12),cx=L.w/2,cz=L.h/2,col115=new T.Color();
 let vertex115=0,index115=0;
 const sand=biome==='dunes',mesa=biome==='canyon',ice=['arctic','alpine','aurora'].includes(biome);
 const palette=sand?['#995636','#edc47e','#ffe4ac']:mesa?['#542c27','#bc6137','#efad74']:ice?['#263748','#778392','#f0f6ff']:['#203b34','#527359','#96a077'];
 const [base,face,peak]=palette.map(h=>new T.Color(h).convertSRGBToLinear());
 const haze=new T.Color(ice?'#b4c9dc':sand||mesa?'#edbc92':'#94a7ad').convertSRGBToLinear();
 const sat=x=>Math.min(1,Math.max(0,x)),tau=Math.PI*2;
 const phase=(seed||1)*.347;
 for(let layer=0;layer<2;layer++){
  const start=vertex115/3;
  for(let i=0;i<n;i++){
   const a=i*tau/n,x=Math.cos(a),z=Math.sin(a),p=phase+layer*3.83;
   // A rounded rectangle follows long maps without crossing their corners.
   const r=Math.pow((x/(cx+630))**6+(z/(cz+630))**6,-1/6)*1.125;
   const roll=.50+.23*Math.sin(7*a+p)+.17*Math.cos(13*a-p)+.1*Math.sin(23*a+p);
   const crag=.085*Math.sin(39*a+p)+.055*Math.cos(71*a-p);
   const silhouette=mesa?Math.round(roll*4)*.25+crag*.22:sand?roll:roll+crag;
   const H=(sand?530:mesa?1250:ice?1850:960)*(.36+silhouette)*(layer?1.38:.66);
   for(let j=0;j<=steps;j++){
    const t=j/steps,fold=Math.sin(31*a+1.7*t+p)*.65+Math.cos(19*a-2*t-p)*.35;
    const d=r+layer*1440+t*(layer?2600:1580)+fold*(sand?125:230);
    const slope=mesa?Math.pow(t,2.5):sand?Math.sin(t*1.57):t;
    const y=-95+(H+95)*slope+(sand||mesa?0:Math.sin(t*Math.PI)*(fold*86+crag*180));
    pos[vertex115]=cx+x*d;pos[vertex115+1]=y;pos[vertex115+2]=cz+z*d;
    const cap=ice?sat((y/H-.58+crag+fold*.08)*6)*sat((H-490)/370):sat((t-.78)*4);
    const col=col115.copy(base).lerp(face,sat(.14+t*.84+fold*.23)).lerp(peak,cap);
    if(mesa)col.multiplyScalar(.93+.07*Math.cos(y*.046));
    col.lerp(haze,(layer?.26:.06)+.16*(1-t));col.toArray(rgb,vertex115);vertex115+=3;
    if(j<steps){
     const k=start+i*(steps+1)+j,l=start+((i+1)%n)*(steps+1)+j;
     idx[index115++]=k;idx[index115++]=l;idx[index115++]=k+1;
     idx[index115++]=l;idx[index115++]=l+1;idx[index115++]=k+1
    }
   }
  }
  if(!sand)runoff110(pos,start,n,steps,compact?2:5);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(new T.BufferAttribute(idx,1));geo.computeVertexNormals();geo.computeBoundingSphere();
 // Blend alpine snow, exposed stone and grass from local slope and altitude.
 if(!sand&&!mesa){
  const rock=new T.Color(ice?0x697483:0x706962).convertSRGBToLinear(),tmp=new T.Color();
  for(let i=0;i<pos.length;i+=3){
   const flat=sat((Math.abs(geo.attributes.normal.getY(i/3))-.48)*2.6);
   const snow=ice?sat((pos[i+1]-470)/405)*flat:0;
   tmp.fromArray(rgb,i).lerp(rock,.69*(1-flat)).lerp(ice?base:face,flat*.19).lerp(peak,snow*.88).toArray(rgb,i)
  }
 }
 geo.setAttribute('color',new T.BufferAttribute(rgb,3));
 const m=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 // Project strata in world space. This is independent of angular tessellation and has no UV seam.
 if(!compact&&!sand&&!mesa){
  m.material.customProgramCacheKey=()=>ice?'ridge110ice':'ridge110green';
  m.material.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 hill110;\n'+sh.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nhill110=position;');
   sh.fragmentShader=`
   varying vec3 hill110;
   float hashHill110(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
   }
   float strata110(vec2 p){
    vec2 f=fract(p),b=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(hashHill110(b),hashHill110(b+vec2(1.,0.)),f.x),
     mix(hashHill110(b+vec2(0.,1.)),hashHill110(b+1.),f.x),f.y);
   }
   `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uv110=hill110.xz*.008+vec2(.0018,-.0027)*hill110.y;
    float fault110=strata110(uv110*.57);
    float ledge110=strata110(uv110*2.7+fault110*1.55);
    float gravel110=strata110(uv110*9.1+ledge110*2.);
    float rock110=.42*fault110+.36*ledge110+.22*gravel110;
    float cap110=smoothstep(545.,760.,hill110.y+(rock110-.52)*1030.);
    vec3 cliff110=diffuseColor.rgb*(.56+rock110*.91);
    vec3 top110=${ice?'vec3(.76,.855,.98)':'vec3(.23,.31,.146)'};
    diffuseColor.rgb=mix(cliff110,top110*(.68+.48*rock110),cap110*.84);
    diffuseColor.rgb+=vec3(.082,.092,.115)*smoothstep(50.,620.,hill110.y);
   `)
  }
 }
 m.name='Horizon71';m.userData.ridge71=true;return m
}
function glass71(m){
 m.onBeforeCompile=sh=>{
  sh.uniforms.surface106=AIR170.surface106;
  sh.uniforms.uGlass71=VIS64.strength;
  sh.uniforms.street170=AIR170.street;sh.uniforms.sky45=AIR170.sky45;
  sh.vertexShader='attribute float room170;varying float roomId170;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomId170=room170;');
  sh.fragmentShader='uniform vec4 surface106;uniform vec3 sky45;uniform vec3 street170;varying float roomId170;uniform float uGlass71;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 #ifdef USE_UV
 if(uGlass71>0.){
  float rim71=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  vec2 pane71=fract(vUv*2.);
  float sky71=smoothstep(.12,.94,pane71.y);
  float recess71=smoothstep(.0,.105,min(pane71.x,1.-pane71.x))*smoothstep(.0,.14,1.-pane71.y);
  diffuseColor.rgb*=mix(1.,.62+.38*recess71,uGlass71);
  // Depth behind glass shifts with angle. Fade fine slats beyond the facade.
  float close144=uGlass71*(1.-smoothstep(310.,1060.,length(vViewPosition)));
  if(close144>.0){
   vec3 eye144=normalize(vViewPosition);
   vec2 behind144=pane71+eye144.xy*vec2(.09,.055);
   // Intersect the eye ray with the first wall of a virtual 60 x 84 x 92 room.
   if(roomId170<1.&&rim71<.92&&uGlass71>.56){
    vec3 out110=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 look110=(vec4(-eye144,0.)*viewMatrix).xyz;
    vec3 dir110=vec3(dot(look110,vec3(out110.z,0.,-out110.x))*1.53,look110.y*1.095,max(.001,-dot(look110,out110)));
    vec3 origin110=vec3(pane71,0.);
    vec3 times110=(step(vec3(0.),dir110)-origin110)/(mix(vec3(-1.),vec3(1.),step(vec3(0.),dir110))*max(abs(dir110),vec3(.0001)));
    float dist110=min(times110.x,min(times110.y,times110.z));
    vec3 hit110=origin110+dir110*dist110;
    float wall110=step(.999,hit110.z);
    float trim110=smoothstep(.04,.09,hit110.y)*(1.-smoothstep(.91,.97,hit110.y));
    float shelf110=step(.1,hit110.x)*step(hit110.x,.39)*step(hit110.y,.56)*wall110;
    vec3 paint110=mix(vec3(.065,.09,.122),vec3(.36,.21,.104),step(roomId170,.34));
    vec3 room110=paint110*(.36+.64*trim110)*(.6+.4*wall110)*(1.-.75*shelf110);
    // A desk and pendant on a second plane, occluded by the existing room walls.
    float plane127=mix(.32,.68,roomId170)/dir110.z;
    if(plane127<dist110&&uGlass71>.72){
     vec2 p127=origin110.xy+dir110.xy*plane127;
     float dx127=abs(p127.x-mix(.29,.71,roomId170));
     float desk127=(1.-smoothstep(.24,.26,dx127))*(1.-smoothstep(.025,.041,abs(p127.y-.32)));
     float leg127=(1.-smoothstep(.012,.026,abs(dx127-.2)))*step(p127.y,.32);
     float cord127=(1.-smoothstep(.004,.014,dx127))*step(.72,p127.y);
     float shade127=(1.-smoothstep(.046,.061,abs(p127.y-.72)))*(1.-smoothstep(.078,.096,dx127+.55*(p127.y-.72)));
     room110*=1.-.86*max(max(desk127,leg127),cord127);
     room110+=vec3(1.,.59,.25)*(.12+.88*street170.x)*(shade127+.26*max(0.,1.-length(vec2(dx127,p127.y-.68))*3.));
    }
    float aperture110=close144*recess71*(1.-rim71)*smoothstep(.03,.06,abs(pane71.x-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,room110,.64*aperture110);
    totalEmissiveRadiance+=room110*aperture110*street170.x*(1.-roomId170)*.35;
    behind144=mix(behind144,hit110.xy,.32*aperture110);
   }
   // Warm and cool window bays share the same atlas. View-dependent reveal and crossbar.
   vec3 refl210=(vec4(reflect(-eye144,normal),0.)*viewMatrix).xyz;
   float relief210=smoothstep(.015,.16,min(behind144.x,1.-behind144.x));
   float bar210=1.-smoothstep(.009,.026,abs(pane71.y-.69));
   float sky210=smoothstep(-.11,.24,refl210.y);
   diffuseColor.rgb*=1.-close144*(.31*bar210+.28*(1.-relief210));
   totalEmissiveRadiance+=vec3(.05,.106,.17)*sky210*recess71*close144*(1.-street170.x*.85)*(1.-bar210);
   float horizon45=1.-smoothstep(.015,.38,abs(refl210.y));
   float clear45=close144*recess71*(1.-bar210)*relief210;
   totalEmissiveRadiance+=clear45*(vec3(.44,.134,.038)*sky45.x*horizon45+vec3(.028,.073,.142)*sky45.z*sky210);
   float frame144=1.-smoothstep(.009,.03,abs(pane71.x-.5));
   float blind144=1.-smoothstep(.06,.155,abs(fract(behind144.y*7.)-.5));
   diffuseColor.rgb*=1.-close144*(.35*frame144+.14*blind144*recess71*(1.-rim71));
   roughnessFactor=mix(roughnessFactor,.53,frame144*close144);
  }
  if(street170.x>.001){
   float border=smoothstep(.045,.18,min(pane71.y,1.-pane71.y))*recess71;
   float frame=1.-smoothstep(.015,.037,abs(pane71.x-.5));
   float lit=smoothstep(.12,.44,street170.x-roomId170*.57);
   float curtain=smoothstep(.05,.18,abs(pane71.x-.5)+.09*roomId170);
   float shade=mix(.58,1.,curtain)*(1.-.85*frame)*(.67+.33*pane71.y);
   // Back wall seen through a shallow box, with a different curtain per room.
   if(lit>.001&&close144>.01){
    vec2 room64=pane71+normalize(vViewPosition).xy*.145;
    float drop64=.31+.51*fract(roomId170*43.);
    float fabric64=smoothstep(drop64-.02,drop64+.02,room64.y);
    float pleat64=.52+.48*sin(room64.x*41.+roomId170*13.);
    float lamp64=1.-smoothstep(.01,.27,distance(room64,vec2(.27+.45*roomId170,.62)));
    shade*=mix(1.,(.48+lamp64*1.38)*(1.-fabric64*(.34+.28*pleat64)),close144);
   }
   vec3 temp=mix(vec3(.94,.45,.17),vec3(.46,.62,.81),smoothstep(.56,.64,fract(roomId170*7.)));
   // Offset a recessed inner door and sill with the view direction.
   vec2 room107=pane71+normalize(vViewPosition).xy*.21;
   float jamb107=1.-smoothstep(.018,.047,abs(room107.x-(.26+.4*fract(roomId170*9.))));
   float sill107=1.-smoothstep(.04,.12,abs(room107.y-.23));
   shade*=1.-surface106.y*close144*(.46*jamb107+.31*sill107);
   float lamp106=surface106.y*close144*(.14+.48*fract(roomId170*31.));
   float blinds106=.78+.22*smoothstep(.1,.3,fract(pane71.y*8.+roomId170));
   shade*=1.+lamp106*blinds106;
   // Recessed light behind the trim. Skip abandoned bays and preserve daylight.
   float lamp151=close144*surface106.y*street170.x*step(roomId170,.999);
   float aperture151=border*(1.-frame)*(1.-smoothstep(.45,.48,abs(pane71.x-.5)));
   float trans151=aperture151*lamp151;
   float warmth151=1.-smoothstep(.30,.68,roomId170);
   vec3 bulb151=mix(vec3(.18,.46,.84),vec3(1.,.41,.105),warmth151);
   float fall151=1.-smoothstep(.04,.62,length((room107-vec2(.48,.76))*vec2(.8,1.15)));
   diffuseColor.rgb*=1.-.51*trans151;
   totalEmissiveRadiance+=bulb151*trans151*lit*shade*(.24+1.52*fall151);
   totalEmissiveRadiance+=temp*lit*border*shade*street170.x*(.76+.92*smoothstep(.69,1.13,shade));
  }
  diffuseColor.rgb+=vec3(.095,.15,.21)*sky71*(.19+rim71*rim71)*uGlass71;
  roughnessFactor=mix(roughnessFactor,.14,uGlass71*rim71);
 }
 #endif
`)
 };
 m.customProgramCacheKey=()=> 'recess151a';return m
}
// A single instanced band for all outer Roman arcades.
function archBand71(T,r){
 const p=[],c=[],color=new T.Color();
 for(let j=0;j<13;j++){
  const a=j*Math.PI/13+.005,b=(j+1)*Math.PI/13-.005,keystone=j===6;
  const inner=r+1,outer=r+(keystone?29:19),z=keystone?15:8;
  const points=[];
  for(const depth of [-2,z])for(const [th,d] of [[a,inner],[a,outer],[b,outer],[b,inner]])points.push([Math.cos(th)*d,Math.sin(th)*d,depth]);
  color.set(keystone?0xf1d7a2:0xd9c49f).convertSRGBToLinear().multiplyScalar(.85+.15*Math.cos(j*4));
  // A recessed intrados and a slanted stone lip share the existing instanced draw.
  for(const th of [a,b])points.push([Math.cos(th)*(inner+3),Math.sin(th)*(inner+3),z]);
  points[4][2]-=3;points[7][2]-=3;
  for(const [i,k,l,m,gain] of [[8,5,6,9,1],[0,1,5,4,.77],[1,2,6,5,.92],[2,3,7,6,.81],[3,0,4,7,.63],[4,8,9,7,1.13]])
   for(const v of [i,k,l,i,l,m]){p.push(...points[v]);c.push(color.r*gain,color.g*gain,color.b*gain)}
  // Seal the two small end triangles beside the bevel.
  for(const v of [4,5,8,6,7,9]){p.push(...points[v]);c.push(color.r*.8,color.g*.8,color.b*.8)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();g.computeBoundingSphere();return g
}
// Folded exterior standards. Vertex colours avoid a separate texture request.
function standard71(T){
 const p=[],c=[],red=new T.Color(0x981523).convertSRGBToLinear(),gold=new T.Color(0xe8b954).convertSRGBToLinear();
 function point(u,v,lift){
  return [(u-.5)*123,-v*(380+54*(1-Math.abs(2*u-1))),44+lift+Math.sin(14*u+v)*6+Math.sin(5*v+u)*v*9]
 }
 function triangle(a,b,d,col){for(const x of [a,b,d]){p.push(...x);c.push(col.r,col.g,col.b)}}
 const us=[0,.045,.08,.16,.25,.33,.41,.5,.59,.67,.75,.84,.92,.955,1];
 for(let j=0;j<16;j++)for(let i=0;i<us.length-1;i++){
  const x=us[i],y=us[i+1],a=j/16,b=(j+1)/16;
  const col=j===0||j===15||i===0||i===us.length-2?gold:red;
  const A=point(x,a,0),B=point(x,b,0),C=point(y,b,0),D=point(y,a,0);
  triangle(A,B,C,col);triangle(C,D,A,col)
 }
 for(let k=0;k<24;k++){
  const ray=i=>{const a=i*Math.PI/12,r=i%2?17:40;return [r*Math.cos(a),-139+r*Math.sin(a),57]};
  triangle([0,-139,57],ray(k),ray(k+1),gold)
 }
 // Paired wheat ears below the solar crest on each Roman standard.
 for(const side of [-1,1])for(let j=0;j<8;j++){
  const x=side*(12+j*3.6),y=-298+j*11,z=58;
  triangle([x,y,z],[x+side*11,y+5,z],[x+side*8,y+14,z],gold);
  triangle([x,y,z],[x-side*7,y+12,z],[x+side*2,y+9,z],gold)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g
}
if(window.__QA&&typeof v3Colosseum==="function")window.__LAND71={v3Colosseum,v3Batch,ridge71}
