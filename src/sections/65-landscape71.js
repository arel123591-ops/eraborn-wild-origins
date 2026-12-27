// Atmosphere controls use plain vectors so Three keeps shared uniform references.
const AIR170={sky45:{value:{x:0,y:0,z:0}},blast250:{value:{x:0,y:0,z:0,w:0}},front220:{value:{x:0,y:0,z:0,w:0}},street:{value:{x:0,y:0,z:0}},layer:{x:0,y:0,z:0},last:null};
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
 layer.x=air*(.27+.49*mist+.55*wet+.26*dusk)*(1-.52*night);
 layer.y=air*(1-night)*(storm?.025:.22+.64*dusk);
 layer.z=reduced?0:char541Finite(g.t)*.041;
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
  state.era=era
 }
 if(!budget||reduced||inside)state.shift=0;
 if(state.shift>0){
  const pulse=Math.sin(Math.PI*state.shift)*budget;
  const c=sun.color;
  if(c){c.r*=1+pulse*(era===0?.12:-.06);c.g*=1+.035*pulse;c.b*=1+pulse*(era===0?-.04:.16)}
  layer.x+=pulse*.18;
  state.shift=Math.max(0,state.shift-Math.min(.1,Math.max(0,char541Finite(dt)))/.9)
 }
 const target=1+budget*(inside?.065:.055*night-.047*dusk);
 const blend=1-Math.exp(-Math.min(.1,Math.max(0,char541Finite(dt)))*3.4);
 state.exposure=!budget||reduced?target:state.exposure+(target-state.exposure)*blend;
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
     spot=.63;
    }
    gl_FragColor=vec4(vec3(1.,.62,.275)*spot,gain);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
   }`
 });
 return mat
}
// Non-playable scenery outside the map. Two closed strips share a single indexed draw.
function ridge71(T,L,biome,seed,compact){
 const n=compact?144:320,steps=compact?5:9;
 const pos=[],idx=[],rgb=[],cx=L.w/2,cz=L.h/2;
 const sand=biome==='dunes',mesa=biome==='canyon',ice=['arctic','alpine','aurora'].includes(biome);
 const palette=sand?['#995636','#edc47e','#ffe4ac']:mesa?['#542c27','#bc6137','#efad74']:ice?['#263748','#778392','#f0f6ff']:['#203b34','#527359','#96a077'];
 const [base,face,peak]=palette.map(h=>new T.Color(h).convertSRGBToLinear());
 const haze=new T.Color(ice?'#b4c9dc':sand||mesa?'#edbc92':'#94a7ad').convertSRGBToLinear();
 const sat=x=>Math.min(1,Math.max(0,x)),tau=Math.PI*2;
 const phase=(seed||1)*.347;
 for(let layer=0;layer<2;layer++){
  const start=pos.length/3;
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
    const d=r+layer*1710+t*1380+fold*(sand?125:230);
    const slope=mesa?Math.pow(t,2.5):sand?Math.sin(t*1.57):t;
    const y=-95+(H+95)*slope;
    pos.push(cx+x*d,y,cz+z*d);
    const cap=ice?sat((y/H-.58+crag+fold*.08)*6)*sat((H-490)/370):sat((t-.78)*4);
    const col=base.clone().lerp(face,sat(.14+t*.84+fold*.23)).lerp(peak,cap);
    if(mesa)col.multiplyScalar(.93+.07*Math.cos(y*.046));
    col.lerp(haze,(layer?.26:.06)+.16*(1-t));rgb.push(col.r,col.g,col.b);
    if(j<steps){
     const k=start+i*(steps+1)+j,l=start+((i+1)%n)*(steps+1)+j;
     idx.push(k,l,k+1,l,l+1,k+1)
    }
   }
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
 const m=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 m.name='Horizon71';m.userData.ridge71=true;return m
}
function glass71(m){
 m.onBeforeCompile=sh=>{
  sh.uniforms.uGlass71=VIS64.strength;
  sh.uniforms.street170=AIR170.street;sh.uniforms.sky45=AIR170.sky45;
  sh.vertexShader='attribute float room170;varying float roomId170;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomId170=room170;');
  sh.fragmentShader='uniform vec3 sky45;uniform vec3 street170;varying float roomId170;uniform float uGlass71;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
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
   totalEmissiveRadiance+=temp*lit*border*shade*street170.x*.76;
  }
  diffuseColor.rgb+=vec3(.095,.15,.21)*sky71*(.19+rim71*rim71)*uGlass71;
  roughnessFactor=mix(roughnessFactor,.14,uGlass71*rim71);
 }
 #endif
`)
 };
 m.customProgramCacheKey=()=> 'recess640';return m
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
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g
}
if(window.__QA&&typeof v3Colosseum==="function")window.__LAND71={v3Colosseum,v3Batch,ridge71}
