/* ================= 70.0 the twelve graphics effects =================
   One switch per effect in Settings. Six of them existed and are only listed here (ambient occlusion, planar reflection, volumetric
   light, colour grade, surface normals, surface roughness); this section adds the rest on top of the same composer and the same
   graphics manager: procedural noise, HDR sky light, contact-hardening shadows, air particles, subsurface scattering, motion blur.
   Environment effects run where fxCity690(g) allows them (districts and real cities). Subsurface scattering on characters and motion
   blur belong to the character and the camera, so they work in every mission. A strength of 0 leaves the image as it was. */
const FX70={nt:{value:null},nk:{value:0},noise:{value:0},nrm:{value:1},rgh:{value:1},sss:{value:0},leaf:{value:0},fill:{value:{x:0,y:0,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z}}},bounce:{value:{x:0,y:0,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z}}},par:{value:0},cloud:1,probe:null,sky:{value:0},blur:null,motes:null,pm:null,cp:null,hd:null};
const FX70_LIST=[['noise70','Procedural noise','Natural variation in colour and wear on streets, walls and kits'],['mir700','Planar reflection','Real reflections in street puddles'],
 ['nrm70','Normal maps','Fine relief on ground, stone and walls'],['motes70','Particles','Dust, pollen, leaves, ash or drizzle in the air'],
 ['rgh70','Roughness','Worn, dry and polished areas shine differently'],['sss70','Subsurface scattering','Light passes softly through skin, fins and leaves'],
 ['ao','Ambient occlusion','Soft shade where surfaces meet'],['vol700','Volumetric light','Sun shafts between buildings'],
 ['hdri70','HDRI sky','The sky lights the scene with bright sun and clouds'],['mblur70','Motion blur','A short camera blur on fast turns'],
 ['soft70','Soft shadows','Sharp at the contact, softer with distance'],['grade700','Color grade','A film colour profile for each city']];
const on70=k=>S.set[k]!==false;
function fxPanel70(){const st=S.set,lv=gfxLevel(),L73=(typeof FX73_LIST==='undefined'?FX70_LIST:FX70_LIST.concat(FX73_LIST)).concat(typeof PT152_LIST==='undefined'?[]:PT152_LIST).concat(typeof FX154_LIST==='undefined'?[]:FX154_LIST).concat(typeof FX155_LIST==='undefined'?[]:FX155_LIST),n=L73.filter(q=>!!st[q[0]]).length;return`<div class="card fx70"><h4>Graphics effects <span class="mono">${n}/${L73.length}</span></h4><div class="fx70g">${L73.map(([k,t,d])=>`<button class="toggle" role="switch" aria-checked="${!!st[k]}" data-set="${k}" title="${esc(d)}"><span class="sw"></span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div><p>${MOB||I.touch?'On phones and tablets, reflection, ambient occlusion, volumetric light, soft shadows and motion blur stay off to keep play smooth.':lv<2?'Some effects need the High graphics level or above.':'City effects run in the urban districts and the real cities. Historic sites and nature keep their own look.'}</p></div>`}
/* graphics level -> [noise, sss, leaves, soft shadows, particles, blur samples] */
function budget70(level,phone){if(level<=0)return{noise:0,sss:0,soft:0,motes:0,blur:0};if(phone)return{noise:0,sss:level>=2?.8:0,soft:0,motes:level===1?160:320,blur:0};
 return[null,{noise:.7,sss:.8,soft:0,motes:320,blur:0},{noise:1,sss:1,soft:1,motes:800,blur:8},{noise:1,sss:1,soft:1,motes:1300,blur:11},{noise:1,sss:1,soft:1,motes:1800,blur:14},{noise:1,sss:1,soft:1,motes:2600,blur:16}][Math.min(level,5)]}

/* ---------- soft shadows: PCSS inside three's own shadow lookup. A light radius of 40 or more selects it, everything else keeps the old filter ---------- */
function installSoft70(T){const C=T.ShaderChunk,k='shadowmap_pars_fragment',a='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',b='#elif defined( SHADOWMAP_TYPE_VSM )',f='float getShadow( sampler2D shadowMap';let s=C[k];if(!s||s.includes('pcss70')||!s.includes(a)||!s.includes(b)||!s.includes(f))return false;
 const i=s.indexOf(a),j=s.indexOf(b,i);if(j<0)return false;s=s.slice(0,i+a.length)+'\n if(shadowRadius>=40.){shadow=pcss70(shadowMap,shadowMapSize,shadowCoord.xyz,shadowRadius-40.);}else{'+s.slice(i+a.length,j)+'}\n'+s.slice(j);
 s=s.replace(f,`float pcss70(sampler2D m,vec2 sz,vec3 c,float k){
 float an=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float w=k*6./1640.,sum=0.,n=0.;
 for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.),t=float(i)*2.39996+an;float d=unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(t),sin(t))*r*w));if(d<c.z-.0004){sum+=d;n+=1.;}}
 if(n<.5)return 1.;
 float pen=clamp((c.z-sum/n)*4590.*.0092*k/1640.,1.35/sz.x,w),s=0.;
 for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.),t=float(i)*2.39996+an;s+=texture2DCompare(m,c.xy+vec2(cos(t),sin(t))*r*pen,c.z-pen*.25);}
 s/=24.;return s*s*(3.-2.*s);}
 `+f);C[k]=s;return true}

/* ---------- procedural noise, and the live switches for relief and shine on city materials ---------- */
const NOISE70=`uniform float uNoise70,uNrm70,uRgh70;uniform vec3 uBnc70,uFil71;varying vec3 vW70;
vec3 g70(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
/* gradient noise with a quintic fade: no grid pattern, unlike the value noise it replaces */
/* 72.0: on WebGL2 one read of the baked FastNoise Lite volume replaces eight hashes; the formula stays as the fallback */
#if __VERSION__ >= 300
uniform highp sampler3D uNt72;uniform float uNk72;
#endif
float n70(vec3 p){
#if __VERSION__ >= 300
 if(uNk72>.5)return textureLod(uNt72,p*.0625,0.).r;
#endif
 vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);vec2 e=vec2(0.,1.);
 return clamp(.5+.62*mix(mix(mix(dot(g70(i),f),dot(g70(i+e.yxx),f-e.yxx),u.x),mix(dot(g70(i+e.xyx),f-e.xyx),dot(g70(i+e.yyx),f-e.yyx),u.x),u.y),mix(mix(dot(g70(i+e.xxy),f-e.xxy),dot(g70(i+e.yxy),f-e.yxy),u.x),mix(dot(g70(i+e.xyy),f-e.xyy),dot(g70(i+e.yyy),f-e.yyy),u.x),u.y),u.z),0.,1.);}
float big70=.5,fine70=.5;`;
const N70=new WeakSet(),S70=new WeakSet();/* not userData: clone() copies that but not the shader hook */
function noise70(m,kit){if(!m||!m.isMeshStandardMaterial||N70.has(m))return m;N70.add(m);const old=m.onBeforeCompile,prior=m.customProgramCacheKey();
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uNoise70=FX70.noise;sh.uniforms.uNt72=FX70.nt;sh.uniforms.uNk72=FX70.nk;sh.uniforms.uNrm70=FX70.nrm;sh.uniforms.uRgh70=FX70.rgh;
  sh.vertexShader='varying vec3 vW70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w70=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw70=instanceMatrix*w70;\n#endif\nvW70=(modelMatrix*w70).xyz;}');
  /* appended after every other block that edits the same place, so it sees their result */
  const end=(s,mark,code)=>{const i=s.indexOf(mark);return i<0?s:s.slice(0,i)+code+'\n'+s.slice(i)};const pt=typeof PTGLSL152==='string'&&!sh.fragmentShader.includes('uPt152');if(pt)ptUni152(sh);let f=NOISE70+'\n'+(pt?PTGLSL152:'')+sh.fragmentShader;sh.uniforms.uBnc70=FX70.bounce;sh.uniforms.uFil71=FX70.fill;
  f=end(f,'#include <alphamap_fragment>',`if(uNoise70>.01){float dv70=length(vViewPosition),far70=1.-smoothstep(500.,1900.,dv70);vec3 fn70=normalize(cross(dFdx(vW70),dFdy(vW70)));float wall70=1.-smoothstep(.35,.75,abs(fn70.y));
   vec3 wq70=vW70*.0061;wq70+=.55*vec3(n70(wq70*1.7+3.),n70(wq70*1.7+11.),n70(wq70*1.7+19.));big70=n70(wq70)*.62+n70(vW70*.021+7.)*.38;fine70=n70(vW70*vec3(.11,.045,.11))*.6+n70(vW70*.31+5.)*.4;
   diffuseColor.rgb*=1.+uNoise70*((big70-.5)*${kit?'.36':'.62'}+(fine70-.5)*${kit?'.26':'.22'}*far70);
   ${kit===2?`float wr70=smoothstep(.54,.74,n70(vW70*.075+2.)*.6+n70(vW70*.36)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.053,.050),uNoise70*wr70*.62);`
   :kit?`diffuseColor.rgb*=1.-uNoise70*.34*wall70*(1.-smoothstep(1.,26.,vW70.y))*(.4+fine70);`
   :`/* rain runs down walls, dirt gathers where they meet the street */
   float run70=n70(vec3(vW70.x*.085,vW70.y*.0055,vW70.z*.085)+13.)*n70(vec3(vW70.x*.021,vW70.y*.009,vW70.z*.021)+4.);diffuseColor.rgb*=1.-uNoise70*wall70*(.44*smoothstep(.28,.48,run70)+.42*(1.-smoothstep(4.,54.,vW70.y+26.*(big70-.5)))*(.35+fine70));
   diffuseColor.rgb*=1.-uNoise70*(1.-wall70)*.22*smoothstep(.54,.68,n70(vW70*vec3(.013,.006,.013)+31.));`}}`);
  f=end(f,'#include <clearcoat_normal_fragment_begin>',`{float gz70=length(vViewPosition),/* photo relief looks like scales when seen almost edge on, so it eases off there */graze70=smoothstep(.03,.42,abs(dot(geometryNormal,normalize(vViewPosition)))),k70=uNrm70*(1.-uNoise70*(1.-(1.-.5*smoothstep(380.,1500.,gz70))*mix(.42,1.,graze70)));if(k70<.995)normal=normalize(mix(geometryNormal,normal,k70));}
   ${kit?`if(uNrm70*uNoise70>.01){float dn70=length(vViewPosition);if(dn70<620.){vec3 q70=vW70*vec3(.62,.24,.62);float a70=n70(q70)+.5*n70(q70*2.3);vec2 e70=vec2(.45,0.);vec3 gr70=vec3(n70(q70+e70.xyy)+.5*n70((q70+e70.xyy)*2.3),n70(q70+e70.yxy)+.5*n70((q70+e70.yxy)*2.3),n70(q70+e70.yyx)+.5*n70((q70+e70.yyx)*2.3))-a70;normal=normalize(normal-(viewMatrix*vec4(gr70,0.)).xyz*.42*(1.-smoothstep(240.,620.,dn70)));}}`:''}
   roughnessFactor=mix(max(roughness,.55),clamp(roughnessFactor+uNoise70*((big70-.5)*.40+(fine70-.5)*.20),.08,1.),uRgh70);
   /* relief smaller than a pixel becomes roughness: no more sparkling asphalt */
   if(uNoise70>.01){vec3 dx70=dFdx(normal),dy70=dFdy(normal);roughnessFactor=sqrt(clamp(roughnessFactor*roughnessFactor+min((dot(dx70,dx70)+dot(dy70,dy70))*.55,.35),0.,1.));}`);
  f=end(f,'#include <aomap_fragment>',`/* sunlight that the street throws back up, strongest on surfaces that face down or sideways near the ground */
   if(uBnc70.g>.001){vec3 up70=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));float ny71=dot(normal,up70);reflectedLight.indirectDiffuse+=diffuseColor.rgb*(uBnc70*(.55-.45*ny71)*(.4+.6*exp(-max(vW70.y,0.)/300.))+uFil71*(.5+.5*ny71));}`);
  if(pt){f=f.replace('uBnc70*(.55-.45*ny71)','uBnc70*(1.-.85*uPk152)*(.55-.45*ny71)');f=end(f,'#include <aomap_fragment>',PTUSE152('vW70','inverseTransformDirection(normal,viewMatrix)'))}
  sh.fragmentShader=f};
 m.customProgramCacheKey=()=>prior+(kit===2?'|n71z':kit?'|n71k':'|n71');m.needsUpdate=true;return m}

/* ---------- subsurface scattering: light that enters near the lit edge comes out, warmer, on the shaded side. The shadow map gives
   the thickness of what stands between the point and the sun, so nobody glows behind a wall ---------- */
function sss70(m,kind){if(!m||!m.isMeshStandardMaterial||S70.has(m))return m;S70.add(m);const old=m.onBeforeCompile,prior=m.customProgramCacheKey(),leaf=kind==='leaf';
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uSss70=leaf?FX70.leaf:FX70.sss;if(!leaf&&typeof person154==='function'){person154(sh);sh.uniforms.uSk154=SKU154}
  sh.fragmentShader='uniform float uSss70,uSk154;\n'+sh.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
 if(uSss70>.01){vec3 L70=directionalLights[0].direction;float nl70=dot(normal,L70),th70=0.;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vec4 c70=vDirectionalShadowCoord[0];vec3 q70=c70.xyz/c70.w;if(q70.x>0.&&q70.x<1.&&q70.y>0.&&q70.y<1.&&q70.z<1.)th70=max(0.,(q70.z-unpackRGBAToDepth(texture2D(directionalShadowMap[0],q70.xy)))*4590.-${leaf?'4.':'2.'});
#endif
  float tr70=exp(-th70/${leaf?'52.':'9.'}),back70=pow(clamp(dot(geometry.viewDir,-normalize(L70+normal*.35)),0.,1.),${leaf?'2.5':'4.'});
  ${leaf?`vec3 t70=diffuseColor.rgb*vec3(1.15,1.25,.42);reflectedLight.directDiffuse+=directionalLights[0].color*t70*tr70*uSss70*(.10*max(0.,.6-nl70)+.55*back70);`
  :`vec3 a70=diffuseColor.rgb;float skin70=smoothstep(.015,.13,a70.r-a70.b)*smoothstep(.02,.10,a70.r)*(1.-smoothstep(.10,.30,a70.g-a70.b));
  float flesh70=${kind==='shark'?'max(skin70,.62*smoothstep(.05,.17,dot(a70,vec3(.333))))':'skin70'};
  /* red travels furthest under skin, blue the least */
  ${typeof SKIN154==='string'?SKIN154:'vec3 wd70=vec3(.62,.26,.16),wrap70=max(vec3(0.),(nl70+wd70)/(1.+wd70))-max(nl70,0.);'}
  reflectedLight.directDiffuse+=directionalLights[0].color*(a70*.75+.06)*flesh70*tr70*uSss70*(wrap70*vec3(1.35,.95,.85)+back70*vec3(1.05,.36,.20));`}}
#endif`)};
 m.customProgramCacheKey=()=>prior+'|sss70'+kind;m.needsUpdate=true;return m}

/* ---------- HDR sky light: the sky photo is 8 bit, so its sun and bright clouds are clipped. They are expanded into a half-float
   panorama, turned the same way as the visible sky, and that lights the scene ---------- */
function envHdr70(t,hz,yaw,sun,gain,gnd){const T=THREE,r=V3.r,w=1024,h=512;if(!r.capabilities.isWebGL2)return null;const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false});
 const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:t},hz:{value:hz},yaw:{value:yaw},sun:{value:sun},gain:{value:gain},gnd:{value:gnd}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D t;uniform float hz,yaw,gain;uniform vec3 sun,gnd;varying vec2 vUv;void main(){float a=(vUv.x-.5)*6.2831853,e=(vUv.y-.5)*3.1415927;vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e));
   float c=cos(yaw),s=sin(yaw);vec3 q=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c);vec2 u=vec2(fract(atan(q.z,q.x)/6.2831853),clamp(vUv.y+hz-.5,.002,.998));
   vec3 k=texture2D(t,u).rgb;k=mix(k/12.92,pow((k+.055)/1.055,vec3(2.4)),step(.04045,k));float l=dot(k,vec3(.2126,.7152,.0722)),x=smoothstep(.50,1.,l);
   k*=.90+gain*x*x*3.4;/* 181: white balance. A camera set for the sun sees a pale blue sky; the full colour dyed every shadow and the black coat blue */l=dot(k,vec3(.2126,.7152,.0722));k=mix(vec3(l)*vec3(1.01,1.,.985),k,.46);float f=max(dot(d,sun),0.);k+=gain*vec3(1.,.86,.66)*(pow(f,700.)*26.+pow(f,40.)*.5);/* under the horizon there is a street, not the landscape of the photo */k=mix(k,gnd,smoothstep(.0,.16,-d.y));gl_FragColor=vec4(k,1.);}`});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),m),sc=new T.Scene();q.frustumCulled=false;sc.add(q);const prev=r.getRenderTarget(),enc=t.encoding;let out=null;
 try{t.encoding=T.LinearEncoding;r.setRenderTarget(rt);r.render(sc,new T.Camera());r.setRenderTarget(prev);const pm=new T.PMREMGenerator(r);out=pm.fromEquirectangular(rt.texture);pm.dispose()}finally{t.encoding=enc;r.setRenderTarget(prev);rt.dispose();m.dispose();q.geometry.dispose()}return out}
/* called by the photo-sky loader; remembers what it needs so the switch can rebuild either version live */
function hdri70(g,sc,t,hz,yaw,act){FX70.hd={g,sc,t,hz,yaw,dark:!!act.dark,storm:act.base===3,on:false}}
/* how much light the ground returns: snow a lot, sand some, wet asphalt little */
const ALB71={snow:[.78,.82,.88],redsand:[.44,.28,.18],sand:[.46,.37,.25],ash:[.10,.10,.11]};
/* Hong Kong is a night city under a storm photo taken by day: cool dark air and faint skylight, so the lamps and neon carry the picture */
function dusk71(g,c,hemi){const k=g.L&&g.L.urb&&city690(g.L.urb.st);if(!k||!k.night)return c;if(hemi){c.setRGB(.30,.42,.68);if(V3.sun){V3.sun.intensity=.34;V3.sun.color.setRGB(.62,.76,1)}}else c.setRGB(.016,.025,.050);return c}
function albedo71(g){const m=g.m,k=city690(g.L.urb.st);return ALB71[ACT_GTX[m.act]]&&!(k&&g.L.urb.st.paved)?ALB71[ACT_GTX[m.act]]:g.L.urb.st.snow?ALB71.snow:k===CITY690.kolman||k===CITY690.humber||k===CITY690.snCairo?ALB71.sand:[.20,.19,.175]}
function ground71(h){const a=albedo71(h.g),e=h.dark||h.storm?.22:1.05;return new THREE.Vector3(a[0]*e,a[1]*e,a[2]*e)}
function hdriFrame70(D){const h=FX70.hd;if(!h||h.sc!==V3.scene)return;const want=!!D&&on70('hdri70')&&gfxLevel()>=1&&S.set.hq!==false;if(want===h.on)return;h.on=want;
 try{let rt=null;if(want)rt=envHdr70(h.t,h.hz,h.yaw,V3.sunDir,h.dark||h.storm?.22:1,ground71(h));if(!rt){const pm=new THREE.PMREMGenerator(V3.r);rt=pm.fromEquirectangular(h.t);pm.dispose()}v3SetEnv(h.sc,rt)}catch(e){reportErr('hdri70',e)}}

/* ---------- particles in the air: one draw call, moved in the vertex shader, wrapped around the camera ---------- */
const AIR70={dust:['#f0d9ac',3,1.4,.40,0],pollen:['#fff2c8',2.6,2.6,.46,.05],leaf:['#c8a24a',3,5,.5,.16],ash:['#c9ccc6',3,7,.46,.03],sand:['#e6bd7c',3,1,.42,0],drizzle:['#b9d4e8',2.4,210,.30,0]};
function airKind70(g){const c=city690(g.L.urb.st),act=ACTS[g.m.act];if(c===CITY690.snKowloon)return'drizzle';if(c===CITY690.kolman||c===CITY690.humber||c===CITY690.snCairo)return'sand';if(c===CITY690.pripyat||c===CITY690.hashima||act.dark)return'ash';if(c&&c.tree==='plane')return'leaf';return c?'pollen':act.base===3?'ash':'dust'}
function motes70(g,sc,n,cam,t){let M=FX70.motes;if(M&&(M.sc!==sc||M.n!==n)){if(M.p.parent)M.p.parent.remove(M.p);M.p.geometry.dispose();M.p.material.dispose();M=FX70.motes=null}if(!n)return;
 if(!M){const T=THREE,k=airKind70(g),A=AIR70[k],r=mulberry(70),P=new Float32Array(n*3),R=new Float32Array(n*3);for(let i=0;i<n*3;i++){P[i]=r();R[i]=r()}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setAttribute('rnd',new T.BufferAttribute(R,3));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Vector3()},t:{value:0},w:{value:1},px:{value:1},col:{value:v3c(A[0])},sun:{value:V3.sunDir},k:{value:new T.Vector4(A[1],A[2],A[3],A[4])},rain:{value:k==='drizzle'?1:0},tSh:{value:null},sm:{value:new T.Matrix4()},sh:{value:0}},
   vertexShader:`#include <packing>
uniform sampler2D tSh;uniform mat4 sm;uniform float sh;attribute vec3 rnd;uniform vec3 c,sun;uniform float t,w,px,rain;uniform vec4 k;varying float vA,vL,vR;varying vec3 vC;const vec3 B=vec3(1000.,300.,1000.);
    void main(){vL=step(rnd.y,k.w);vec3 v=vec3(16.+22.*w,-k.y*(.5+rnd.z),7.*(rnd.x-.5));vec3 p=position*B+v*t*(.55+.9*rnd.x);p+=(1.-rain)*vec3(sin(t*.7+rnd.x*40.),sin(t*.9+rnd.y*31.)*.7,cos(t*.6+rnd.z*37.))*(7.+16.*vL);
    vec3 o=c-vec3(B.x*.5,B.y*.42,B.z*.5);p=mod(p-o,B)+o;vec4 mv=viewMatrix*vec4(p,1.);float d=-mv.z;vec3 e=normalize(p-cameraPosition);float f=pow(max(dot(e,sun),0.),7.);
    float s=k.x*(.45+rnd.z*.8)*(1.+vL*2.2);vR=rnd.x*6.28+t*(1.+rnd.y*2.)*vL;vC=mix(vec3(1.),vec3(.62+.7*rnd.x,.75+.35*rnd.z,.6),vL);gl_Position=projectionMatrix*mv;gl_PointSize=min(max(s*px/max(d,1.),1.1),rain>.5?22.:11.);
    vA=k.z*smoothstep(50.,150.,d)*(1.-smoothstep(330.,520.,d))*(.42+1.7*f*(1.-rain)+vL*.9)*step(1.5,p.y)*min(1.,s*px/max(d,1.)/1.1);
    /* a speck shines in the sun and nearly disappears in the shade */if(sh>.5){vec4 q=sm*vec4(p,1.);vec3 u=q.xyz/q.w;float l=1.;if(u.x>.01&&u.x<.99&&u.y>.01&&u.y<.99)l=step(u.z-.0015,unpackRGBAToDepth(texture2D(tSh,u.xy)));vA*=mix(.16,1.55,l);}}`,
   fragmentShader:`uniform vec3 col;uniform float rain;varying float vA,vL,vR;varying vec3 vC;void main(){vec2 q=gl_PointCoord-.5;float a;if(rain>.5)a=smoothstep(.07,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y));else if(vL>.5){float s=sin(vR),c=cos(vR);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);q.y*=1.6+1.4*abs(sin(vR*.7));a=smoothstep(.46,.36,length(q));}else a=smoothstep(.5,.05,length(q));a*=vA;if(a<.004)discard;gl_FragColor=vec4(col*vC,a);}`});
  const p=new T.Points(ge,m);p.frustumCulled=false;p.name='air70';p.renderOrder=3;sc.add(p);M=FX70.motes={sc,n,p,k}}
 const U=M.p.material.uniforms,sm71=V3.sun&&V3.sun.shadow&&V3.sun.shadow.map;U.sh.value=sm71&&!ACTS[g.m.act].dark&&ACTS[g.m.act].base!==3?1:0;if(sm71){U.tSh.value=sm71.texture;U.sm.value.copy(V3.sun.shadow.matrix)}cam.getWorldPosition(U.c.value);U.c.value.y=Math.max(118,U.c.value.y);U.t.value=reduceMotion?0:t%3600;U.w.value=SHOW77.wind.value;U.px.value=H*V3.r.getPixelRatio()*.5/Math.tan(cam.fov*Math.PI/360)}

/* ---------- motion blur from the camera's own movement, in linear light before bloom. The hero, the weapon and anything close stay sharp ---------- */
function blur70Pass(){const T=THREE;FX70.blur=null;if(!V3.ao)return null;const p=new T.ShaderPass({defines:{},uniforms:{tDiffuse:{value:null},tD:{value:null},inv:{value:new T.Matrix4()},prev:{value:new T.Matrix4()},hero:{value:new T.Vector4()},eye:{value:new T.Vector3()},k:{value:.5},n:{value:8},near:{value:60},foc:{value:0},asp:{value:1.78},ob:{value:[0,1,2,3].map(()=>new T.Vector4())},ov:{value:[0,1,2,3].map(()=>new T.Vector2())},on:{value:0}},vertexShader:V7_VS,
  fragmentShader:`uniform sampler2D tDiffuse,tD;uniform mat4 inv,prev;uniform vec4 hero;uniform vec3 eye;uniform float k,near,foc,asp;uniform int n,on;uniform vec4 ob[4];uniform vec2 ov[4];varying vec2 vUv;
vec4 wp(vec2 u){vec4 p=inv*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return p/p.w;}
/* 1 = moves with the world, 0 = held by the camera */
float free70(vec3 p){return smoothstep(near,near*1.5,distance(p,eye))*(hero.w<.5?1.:smoothstep(58.,74.,length((p-hero.xyz)*vec3(1.,.8,1.))));}
/* 74.0: rockets and other fast things leave their own smear, also when the camera stands still */
vec4 movers74(vec4 c,vec3 P){for(int j=0;j<4;j++){if(j>=on)break;vec2 v=ov[j]*k*1.6;float hit=0.;vec3 s=vec3(0.),b=vec3(0.);float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  for(int i=0;i<8;i++){vec2 u=clamp(vUv+v*((float(i)+a)/8.-.5),.001,.999);vec3 q=min(texture2D(tDiffuse,u).rgb,vec3(12.));if(distance(wp(u).xyz,ob[j].xyz)<ob[j].w){s+=q;hit+=1.;}else b+=q;}
  if(hit>0.){vec3 back=distance(P,ob[j].xyz)<ob[j].w?(hit<8.?b/(8.-hit):c.rgb):c.rgb;c.rgb=mix(back,s/hit,hit/8.);}}return c;}
void main(){vec4 c=texture2D(tDiffuse,vUv);vec4 P=wp(vUv);if(on>0)c=movers74(c,P.xyz);float f0=free70(P.xyz);vec4 q=prev*P;vec2 v=(vUv-(q.xy/q.w*.5+.5))*k*mix(1.,smoothstep(.02,.34,length((vUv-.5)*vec2(asp,1.))),foc);if(q.w<=0.||f0<.02||dot(v,v)<4e-7){gl_FragColor=c;return;}
 float l=length(v);v*=min(l,.034)/l*f0;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;vec3 s=c.rgb;float w=1.;
 for(int i=0;i<16;i++){if(i>=n)break;vec2 u=clamp(vUv+v*((float(i)+.5+j)/float(n)-.5),.001,.999);float g=free70(wp(u).xyz);s+=min(texture2D(tDiffuse,u).rgb,vec3(12.))*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}`});p.enabled=false;FX70.blur=p;return p}
const M70={vp:null,pos:null,t:0,sc:null};
function blur70Frame(g,sc,cam,steps){const p=FX70.blur,A=V3.ao;if(!p||!A)return;if(!M70.vp){M70.vp=new THREE.Matrix4();M70.now=new THREE.Matrix4();M70.pos=new THREE.Vector3();M70.cp=new THREE.Vector3();M70.q=new THREE.Quaternion();M70.cq=new THREE.Quaternion()}
 cam.updateMatrixWorld();cam.matrixWorld.decompose(M70.cp,M70.cq,M70.s||(M70.s=new THREE.Vector3()));M70.now.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const mv=M70.cp.distanceTo(M70.pos),an=2*Math.acos(Math.min(1,Math.abs(M70.cq.dot(M70.q)))),cut=M70.sc!==sc||mv>140||an>.7||M70.fov!==cam.fov,fast=steps&&!cut&&typeof fast74==='function'?fast74(g,cam):[],go=steps&&!cut&&!reduceMotion&&!g.snipe&&!g.paused&&!KC.on&&!DV.on&&(an>.004||mv>1.2||fast.length>0);
 p.enabled=!!go;if(go){const U=p.uniforms,P=g.P,tp=viewMode()==='tp';if(!A.ch70){volDepth700(sc,cam);A.ch70=1}U.tD.value=A.drt.depthTexture;U.inv.value.copy(M70.now).invert();U.prev.value.copy(M70.vp);U.eye.value.copy(M70.cp);U.hero.value.set(P.x,42,P.y,tp?1:0);U.k.value=.5*(1-.55*(V3.ads||0))*Math.min(1,(V3.dts||.016)>.034?.034/V3.dts:1);U.n.value=steps;U.foc.value=tp?.55:.85;U.asp.value=W/H;U.near.value=tp?14:64;U.on.value=fast.length;fast.forEach((f,i)=>{U.ob.value[i].set(f[0],f[1],f[2],f[3]);U.ov.value[i].set(f[4],f[5])});V3.b70n=(V3.b70n||0)+1}
 M70.vp.copy(M70.now);M70.pos.copy(M70.cp);M70.q.copy(M70.cq);M70.sc=sc;M70.fov=cam.fov}

/* ---------- per frame ---------- */
/* does anything besides the occlusion itself need the depth picture this frame? */
function depth70(){return gfxLevel()>=2&&(on70('vol700')||on70('mblur70')&&!reduceMotion)}
function fx70Frame(g,sc,cam,t){const D=fxCity690(g),B=budget70(gfxLevel(),MOB||I.touch),hq=S.set.hq!==false,s=V3.sun;
 FX70.noise.value=D&&hq&&on70('noise70')?B.noise:0;FX70.nrm.value=on70('nrm70')?1:0;FX70.rgh.value=on70('rgh70')?1:0;FX70.sss.value=hq&&on70('sss70')?B.sss:0;FX70.leaf.value=D&&hq&&on70('sss70')?B.sss:0;FX70.sky.value=D&&on70('hdri70')?1:0;
 if(s&&s.shadow){const want=!!(D&&hq&&B.soft&&on70('soft70')&&V3.soft70);if(want){if(s.shadow.radius<40)s.userData.r70=s.shadow.radius;s.shadow.radius=40+(FX70.cloud||1)}else if(s.shadow.radius>=40)s.shadow.radius=s.userData.r70||2.5}
 hdriFrame70(D);city71(g,sc,D);motes70(g,sc,D&&hq&&on70('motes70')?B.motes:0,cam,t);if(V3.comp)blur70Frame(g,sc,cam,on70('mblur70')?B.blur:0)}
if(window.__QA)window.__FX70={S:FX70,list:FX70_LIST,budget:budget70,M:M70,envHdr70};

/* ================= 71.0 quality pass =================
   Same twelve switches, better maths. Everything here runs in cities only (fxCity690). */
/* ground-truth style occlusion: for each pixel the true horizon is searched in a few directions; radius about one metre */
function ao71Mat(A,sl,gs){const T=THREE;return new T.ShaderMaterial({defines:{SL:sl,GS:gs||0},uniforms:{tC:{value:null},tD:{value:A.drt.depthTexture},pmi:{value:new T.Matrix4()},p11:{value:1},asp:{value:1},rad:{value:52},px:{value:new T.Vector2()}},depthTest:false,depthWrite:false,vertexShader:V7_VS,
 fragmentShader:`uniform sampler2D tD,tC;uniform mat4 pmi;uniform float p11,asp,rad;uniform vec2 px;varying vec2 vUv;
vec3 vp(vec2 u){vec4 v=pmi*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return v.xyz/v.w;}
void main(){if(texture2D(tD,vUv).x>.99995){gl_FragColor=vec4(0.,0.,0.,1.);return;}vec3 P=vp(vUv),V=normalize(-P);
 /* normal from the nearer neighbour on each side: no dark lines along silhouettes */
 vec3 r=vp(vUv+vec2(px.x,0.))-P,l=P-vp(vUv-vec2(px.x,0.)),u=vp(vUv+vec2(0.,px.y))-P,d=P-vp(vUv-vec2(0.,px.y));vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d));if(dot(N,V)<0.)N=-N;P+=N*max(.12,-P.z*.0012);
 float nz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),n2=fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403))),rs=min(rad*p11*.5/max(-P.z,1.),.16),vis=0.;
 for(int s=0;s<SL;s++){float ph=(float(s)+nz)*3.14159265/float(SL);vec2 w=vec2(cos(ph),sin(ph));vec3 D=vec3(w,0.),O=D-dot(D,V)*V,ax=normalize(cross(D,V)),pn=N-ax*dot(N,ax);float ln=length(pn),sg=sign(dot(O,pn)),cn=clamp(dot(pn,V)/max(ln,1e-4),0.,1.),n=sg*acos(cn);
  for(int side=0;side<2;side++){float q=float(side)*2.-1.,hc=cos(n+q*1.5707963),lo=hc;for(int i=0;i<5;i++){float t=(float(i)+.15+n2*.85)/5.;t*=t;vec3 S=vp(vUv+q*vec2(w.x/asp,w.y)*max(rs*t,px.y*1.5*float(i+1)))-P;float L=length(S);hc=max(hc,mix(lo,dot(S/max(L,1e-3),V),clamp(1.35-L/rad*1.35,0.,1.)));}
   float h=n+clamp(q*acos(clamp(hc,-1.,1.))-n,-1.5707963,1.5707963);vis+=ln*(cn+2.*h*sin(n)-cos(2.*h-n))*.25;}}
 float a=clamp(vis/float(SL),0.,1.);a=pow(a,1.35);vec3 gi70=vec3(0.);${typeof GI154==='string'?GI154+'\n #if GS > 0\n gi70=gi;\n #endif\n':''}gl_FragColor=vec4(sqrt(clamp(gi70*.25,0.,1.)),mix(a,1.,smoothstep(1100.,2600.,-P.z)));}`})}
const AO71_BLUR=`vec3 ao71(vec3 c){float z0=vz(vUv),s=0.,ws=0.;vec3 g154=vec3(0.);for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 o=vec2(float(x),float(y)),u=vUv+o*px;float w=exp(-dot(o,o)*.16-abs(vz(u)-z0)/(.012*abs(z0)+.6));vec4 t154=texture2D(tAO,u);s+=t154.a*w;g154+=t154.rgb*t154.rgb*4.*w;ws+=w;}g154/=max(ws,1e-4);
 float a=s/max(ws,1e-4),l=dot(c,vec3(.2126,.7152,.0722));a=mix(a,1.,smoothstep(.45,1.6,l)*.6);/* sunlit surfaces and lamps are not in the shade */
 vec3 b=clamp(c/(l+.35),0.,.75),m=max(vec3(a),((a*(2.0404*b-.3324)+(-4.7951*b+.6417))*a+(2.7552*b+.6903))*a);return c*mix(vec3(1.),m,str)+g154*(b*.95+.03)*.9*(1.-.45*smoothstep(.5,1.6,l));}/* light between coloured surfaces */
`;
function ao71(A,sc,cam){const r=V3.r,sl=gfxLevel()>=4?3:2;if(!A.ch70){volDepth700(sc,cam);A.ch70=1}const gs=typeof giSteps154==='function'?giSteps154():0,k154=sl+'_'+gs,M=(A.m71||(A.m71={}))[k154]||(A.m71[k154]=ao71Mat(A,sl,gs)),U=M.uniforms,q=A.qs.children[0],prev=r.getRenderTarget();
 U.tD.value=A.drt.depthTexture;U.pmi.value.copy(cam.projectionMatrixInverse);U.p11.value=cam.projectionMatrix.elements[5];U.asp.value=A.w/A.h;U.px.value.set(1/A.w,1/A.h);const C=A.comp.uniforms;C.pmi.value.copy(cam.projectionMatrixInverse);C.tD.value=A.drt.depthTexture;C.pro.value=1;
 if(gs){giWrap154(A);A.job154={M,U};return}A.job154=null;
 try{q.material=M;r.setRenderTarget(A.art);r.render(A.qs,A.qc)}finally{q.material=A.aoM;r.setRenderTarget(prev)}}
/* what the windows and cars of this street really see: one picture of the street around the player's start, taken once */
function probe71(g,sc,on){let p=FX70.probe;if(p&&p.sc!==sc){try{p.rt&&p.rt.dispose()}catch(_){}p=FX70.probe=null}if(!on){if(p&&p.on){p.on=false;for(const m of p.mats)m.envMap=null}return}
 if(p){if(!p.on&&p.rt){p.on=true;for(const m of p.mats)m.envMap=p.rt.texture}return}
 const T=THREE,r=V3.r,U=g.L.urb,mats=new Set();sc.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material))if(m&&m.isMeshStandardMaterial&&!m.envMap&&(/^c69_(glass|car)$|^car152/.test(o.name)||/^d700_.*(car|van)/.test(o.name)||m.map&&m.map===urbTex('windows')))mats.add(m)});p=FX70.probe={sc,mats:[...mats],rt:null,on:false};if(!p.mats.length)return;
 const crt=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:false}),cc=new T.CubeCamera(6,9000,crt),x=U.M0+U.BW+U.ST/2,y=U.M0+U.BH+U.ST/2;cc.position.set(x,86,y);
 const hid=[],hide=o=>{if(o&&o.visible){o.visible=false;hid.push(o)}};hide(V3.hero);hide(V3.vm);if(PVM&&PVM.g)hide(PVM.g);if(FX70.motes)hide(FX70.motes.p);const au=r.shadowMap.autoUpdate,nu=r.shadowMap.needsUpdate,prev=r.getRenderTarget(),mi=MIR7.on.value,tx=MIR7.tex.value;MIR7.on.value=0;MIR7.tex.value=PBR69.flat||tx;
 try{r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;cc.updateMatrixWorld(true);cc.update(r,sc);r.setRenderTarget(null);const pm=new T.PMREMGenerator(r);p.rt=pm.fromCubemap(crt.texture);pm.dispose();p.on=true;for(const m of p.mats)m.envMap=p.rt.texture}catch(e){reportErr('probe71',e)}
 finally{MIR7.on.value=mi;MIR7.tex.value=tx;r.shadowMap.autoUpdate=au;r.shadowMap.needsUpdate=nu;r.setRenderTarget(prev);for(const o of hid)o.visible=true;crt.dispose()}}
/* imported props (sandbags, stalls, wrecks) join the same noise, relief and roughness as the rest of the street */
const DRESS71=new WeakMap();
function dress71(sc){const n=DRESS71.get(sc)||0;if(n>240)return;DRESS71.set(sc,n+1);if(n%60!==20)return;sc.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.material&&o.material.isMeshStandardMaterial&&!o.material.transparent&&o.material.map&&!o.material.normalMap&&!o.material.userData.tri&&!o.material.userData.car152&&!o.material.userData.wreck152&&o.parent&&!V3.dyn.has(o))noise70(o.material,1)})}
function city71(g,sc,D){const lv=gfxLevel(),hq=S.set.hq!==false,s=V3.sun,A=V3.ao,act=ACTS[g.m.act];if(A)A.pro=!!D;
 const B=FX70.bounce.value;if(D&&hq&&s&&on70('hdri70')&&lv>=1){const a=albedo71(g),e=s.intensity*Math.max(.25,V3.sunDir.y)*1.15,hc=V3.hemi?V3.hemi.color:{r:.6,g:.7,b:.9},fk=(act.dark||act.base===3)?.10:.30;FX70.fill.value.set(hc.r*fk,hc.g*fk,hc.b*fk);B.set(s.color.r*a[0]*e,s.color.g*a[1]*e,s.color.b*a[2]*e)}else{B.set(0,0,0);FX70.fill.value.set(0,0,0)}
 FX70.cloud=act.dark||act.base===3?1.8:1;FX70.par.value=D&&hq&&lv>=3&&on70('nrm70')&&!(MOB||I.touch)?1:0;if(D&&hq&&!(MOB||I.touch))dress71(sc);
 probe71(g,sc,!!(D&&hq&&lv>=3&&!(MOB||I.touch)&&on70('hdri70')&&V3.ready&&FX70.hd&&FX70.hd.on&&g.t>.4))}
