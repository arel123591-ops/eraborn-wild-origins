/* ================= 70.0 the twelve graphics effects =================
   One switch per effect in Settings. Six of them existed and are only listed here (ambient occlusion, planar reflection, volumetric
   light, colour grade, surface normals, surface roughness); this section adds the rest on top of the same composer and the same
   graphics manager: procedural noise, HDR sky light, contact-hardening shadows, air particles, subsurface scattering, motion blur.
   Environment effects run where fxCity690(g) allows them (districts and real cities). Subsurface scattering on characters and motion
   blur belong to the character and the camera, so they work in every mission. A strength of 0 leaves the image as it was. */
const FX70={noise:{value:0},nrm:{value:1},rgh:{value:1},sss:{value:0},leaf:{value:0},sky:{value:0},blur:null,motes:null,pm:null,cp:null,hd:null};
const FX70_LIST=[['noise70','Procedural noise','Natural variation in colour and wear on streets, walls and kits'],['mir700','Planar reflection','Real reflections in street puddles'],
 ['nrm70','Normal maps','Fine relief on ground, stone and walls'],['motes70','Particles','Dust, pollen, leaves, ash or drizzle in the air'],
 ['rgh70','Roughness','Worn, dry and polished areas shine differently'],['sss70','Subsurface scattering','Light passes softly through skin, fins and leaves'],
 ['ao','Ambient occlusion','Soft shade where surfaces meet'],['vol700','Volumetric light','Sun shafts between buildings'],
 ['hdri70','HDRI sky','The sky lights the scene with bright sun and clouds'],['mblur70','Motion blur','A short camera blur on fast turns'],
 ['soft70','Soft shadows','Sharp at the contact, softer with distance'],['grade700','Color grade','A film colour profile for each city']];
const on70=k=>S.set[k]!==false;
function fxPanel70(){const st=S.set,lv=gfxLevel(),n=FX70_LIST.filter(q=>!!st[q[0]]).length;return`<div class="card fx70"><h4>Graphics effects <span class="mono">${n}/12</span></h4><div class="fx70g">${FX70_LIST.map(([k,t,d])=>`<button class="toggle" role="switch" aria-checked="${!!st[k]}" data-set="${k}" title="${esc(d)}"><span class="sw"></span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div><p>${MOB||I.touch?'On phones and tablets, reflection, ambient occlusion, volumetric light, soft shadows and motion blur stay off to keep play smooth.':lv<2?'Some effects need the High graphics level or above.':'City effects run in the urban districts and the real cities. Historic sites and nature keep their own look.'}</p></div>`}
/* graphics level -> [noise, sss, leaves, soft shadows, particles, blur samples] */
function budget70(level,phone){if(level<=0)return{noise:0,sss:0,soft:0,motes:0,blur:0};if(phone)return{noise:0,sss:level>=2?.8:0,soft:0,motes:level===1?160:320,blur:0};
 return[null,{noise:.7,sss:.8,soft:0,motes:320,blur:0},{noise:1,sss:1,soft:1,motes:800,blur:8},{noise:1,sss:1,soft:1,motes:1300,blur:11},{noise:1,sss:1,soft:1,motes:1800,blur:14},{noise:1,sss:1,soft:1,motes:2600,blur:16}][Math.min(level,5)]}

/* ---------- soft shadows: PCSS inside three's own shadow lookup. A light radius of 40 or more selects it, everything else keeps the old filter ---------- */
function installSoft70(T){const C=T.ShaderChunk,k='shadowmap_pars_fragment',a='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',b='#elif defined( SHADOWMAP_TYPE_VSM )',f='float getShadow( sampler2D shadowMap';let s=C[k];if(!s||s.includes('pcss70')||!s.includes(a)||!s.includes(b)||!s.includes(f))return false;
 const i=s.indexOf(a),j=s.indexOf(b,i);if(j<0)return false;s=s.slice(0,i+a.length)+'\n if(shadowRadius>=40.){shadow=pcss70(shadowMap,shadowMapSize,shadowCoord.xyz,shadowRadius-40.);}else{'+s.slice(i+a.length,j)+'}\n'+s.slice(j);
 s=s.replace(f,`float pcss70(sampler2D m,vec2 sz,vec3 c,float k){
 float an=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float w=k*5.5/1640.,sum=0.,n=0.;
 for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.),t=float(i)*2.39996+an;float d=unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(t),sin(t))*r*w));if(d<c.z-.0004){sum+=d;n+=1.;}}
 if(n<.5)return 1.;
 float pen=clamp((c.z-sum/n)*4590.*.015*k/1640.,1.35/sz.x,w),s=0.;
 for(int i=0;i<18;i++){float r=sqrt((float(i)+.5)/18.),t=float(i)*2.39996+an;s+=texture2DCompare(m,c.xy+vec2(cos(t),sin(t))*r*pen,c.z-pen*.25);}
 return s/18.;}
 `+f);C[k]=s;return true}

/* ---------- procedural noise, and the live switches for relief and shine on city materials ---------- */
const NOISE70=`uniform float uNoise70,uNrm70,uRgh70;varying vec3 vW70;
float h70(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n70(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h70(i),h70(i+vec3(1,0,0)),f.x),mix(h70(i+vec3(0,1,0)),h70(i+vec3(1,1,0)),f.x),f.y),mix(mix(h70(i+vec3(0,0,1)),h70(i+vec3(1,0,1)),f.x),mix(h70(i+vec3(0,1,1)),h70(i+vec3(1,1,1)),f.x),f.y),f.z);}
float big70=.5,fine70=.5;`;
const N70=new WeakSet(),S70=new WeakSet();/* not userData: clone() copies that but not the shader hook */
function noise70(m,kit){if(!m||!m.isMeshStandardMaterial||N70.has(m))return m;N70.add(m);const old=m.onBeforeCompile,prior=m.customProgramCacheKey();
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uNoise70=FX70.noise;sh.uniforms.uNrm70=FX70.nrm;sh.uniforms.uRgh70=FX70.rgh;
  sh.vertexShader='varying vec3 vW70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w70=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw70=instanceMatrix*w70;\n#endif\nvW70=(modelMatrix*w70).xyz;}');
  /* appended after every other block that edits the same place, so it sees their result */
  const end=(s,mark,code)=>{const i=s.indexOf(mark);return i<0?s:s.slice(0,i)+code+'\n'+s.slice(i)};let f=NOISE70+'\n'+sh.fragmentShader;
  f=end(f,'#include <alphamap_fragment>',`if(uNoise70>.01){big70=n70(vW70*.0061)*.6+n70(vW70*.019+7.)*.4;fine70=n70(vW70*vec3(.11,.045,.11));
   float far70=1.-smoothstep(500.,1900.,length(vViewPosition));diffuseColor.rgb*=1.+uNoise70*((big70-.5)*${kit?'.26':'.50'}+(fine70-.5)*${kit?'.20':'.16'}*far70);
   ${kit?'':'float st70=smoothstep(.60,.76,n70(vW70*vec3(.013,.006,.013)+31.));diffuseColor.rgb*=1.-uNoise70*.24*st70;'}}`);
  f=end(f,'#include <clearcoat_normal_fragment_begin>',`if(uNrm70<.99)normal=normalize(mix(geometryNormal,normal,uNrm70));
   ${kit?`if(uNrm70*uNoise70>.01){float dn70=length(vViewPosition);if(dn70<620.){vec3 q70=vW70*vec3(.62,.2,.62);float a70=n70(q70);vec3 g70=vec3(n70(q70+vec3(.5,0.,0.))-a70,n70(q70+vec3(0.,.5,0.))-a70,n70(q70+vec3(0.,0.,.5))-a70);normal=normalize(normal-(viewMatrix*vec4(g70,0.)).xyz*.34*(1.-smoothstep(260.,620.,dn70)));}}`:''}
   roughnessFactor=mix(max(roughness,.55),clamp(roughnessFactor+uNoise70*((big70-.5)*.34+(fine70-.5)*.16),.08,1.),uRgh70);`);
  sh.fragmentShader=f};
 m.customProgramCacheKey=()=>prior+(kit?'|n70k':'|n70');m.needsUpdate=true;return m}

/* ---------- subsurface scattering: light that enters near the lit edge comes out, warmer, on the shaded side. The shadow map gives
   the thickness of what stands between the point and the sun, so nobody glows behind a wall ---------- */
function sss70(m,kind){if(!m||!m.isMeshStandardMaterial||S70.has(m))return m;S70.add(m);const old=m.onBeforeCompile,prior=m.customProgramCacheKey(),leaf=kind==='leaf';
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uSss70=leaf?FX70.leaf:FX70.sss;
  sh.fragmentShader='uniform float uSss70;\n'+sh.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
 if(uSss70>.01){vec3 L70=directionalLights[0].direction;float nl70=dot(normal,L70),th70=0.;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vec4 c70=vDirectionalShadowCoord[0];vec3 q70=c70.xyz/c70.w;if(q70.x>0.&&q70.x<1.&&q70.y>0.&&q70.y<1.&&q70.z<1.)th70=max(0.,(q70.z-unpackRGBAToDepth(texture2D(directionalShadowMap[0],q70.xy)))*4590.-${leaf?'4.':'2.'});
#endif
  float tr70=exp(-th70/${leaf?'52.':'9.'}),back70=pow(clamp(dot(geometry.viewDir,-normalize(L70+normal*.35)),0.,1.),${leaf?'2.5':'4.'});
  ${leaf?`vec3 t70=diffuseColor.rgb*vec3(1.15,1.25,.42);reflectedLight.directDiffuse+=directionalLights[0].color*t70*tr70*uSss70*(.10*max(0.,.6-nl70)+.55*back70);`
  :`vec3 a70=diffuseColor.rgb;float skin70=smoothstep(.015,.13,a70.r-a70.b)*smoothstep(.02,.10,a70.r)*(1.-smoothstep(.10,.30,a70.g-a70.b));
  float flesh70=${kind==='shark'?'max(skin70,.62*smoothstep(.015,.10,dot(a70,vec3(.333))))':'skin70'};
  float wrap70=max(0.,(nl70+.55)/1.55)-max(nl70,0.);
  reflectedLight.directDiffuse+=directionalLights[0].color*(a70*.75+.06)*flesh70*tr70*uSss70*(wrap70*vec3(1.25,.46,.30)+back70*vec3(1.05,.36,.20));`}}
#endif`)};
 m.customProgramCacheKey=()=>prior+'|sss70'+kind;m.needsUpdate=true;return m}

/* ---------- HDR sky light: the sky photo is 8 bit, so its sun and bright clouds are clipped. They are expanded into a half-float
   panorama, turned the same way as the visible sky, and that lights the scene ---------- */
function envHdr70(t,hz,yaw,sun,gain){const T=THREE,r=V3.r,w=1024,h=512;if(!r.capabilities.isWebGL2)return null;const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false});
 const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:t},hz:{value:hz},yaw:{value:yaw},sun:{value:sun},gain:{value:gain}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D t;uniform float hz,yaw,gain;uniform vec3 sun;varying vec2 vUv;void main(){float a=(vUv.x-.5)*6.2831853,e=(vUv.y-.5)*3.1415927;vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e));
   float c=cos(yaw),s=sin(yaw);vec3 q=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c);vec2 u=vec2(fract(atan(q.z,q.x)/6.2831853),clamp(vUv.y+hz-.5,.002,.998));
   vec3 k=texture2D(t,u).rgb;k=mix(k/12.92,pow((k+.055)/1.055,vec3(2.4)),step(.04045,k));float l=dot(k,vec3(.2126,.7152,.0722)),x=smoothstep(.50,1.,l);
   k*=.90+gain*x*x*3.4;float f=max(dot(d,sun),0.);k+=gain*vec3(1.,.86,.66)*(pow(f,700.)*26.+pow(f,40.)*.5);gl_FragColor=vec4(k,1.);}`});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),m),sc=new T.Scene();q.frustumCulled=false;sc.add(q);const prev=r.getRenderTarget(),enc=t.encoding;let out=null;
 try{t.encoding=T.LinearEncoding;r.setRenderTarget(rt);r.render(sc,new T.Camera());r.setRenderTarget(prev);const pm=new T.PMREMGenerator(r);out=pm.fromEquirectangular(rt.texture);pm.dispose()}finally{t.encoding=enc;r.setRenderTarget(prev);rt.dispose();m.dispose();q.geometry.dispose()}return out}
/* called by the photo-sky loader; remembers what it needs so the switch can rebuild either version live */
function hdri70(g,sc,t,hz,yaw,act){FX70.hd={g,sc,t,hz,yaw,dark:!!act.dark,storm:act.base===3,on:false}}
function hdriFrame70(D){const h=FX70.hd;if(!h||h.sc!==V3.scene)return;const want=!!D&&on70('hdri70')&&gfxLevel()>=1&&S.set.hq!==false;if(want===h.on)return;h.on=want;
 try{let rt=null;if(want)rt=envHdr70(h.t,h.hz,h.yaw,V3.sunDir,h.dark||h.storm?.22:1);if(!rt){const pm=new THREE.PMREMGenerator(V3.r);rt=pm.fromEquirectangular(h.t);pm.dispose()}v3SetEnv(h.sc,rt)}catch(e){reportErr('hdri70',e)}}

/* ---------- particles in the air: one draw call, moved in the vertex shader, wrapped around the camera ---------- */
const AIR70={dust:['#f0d9ac',3,1.4,.40,0],pollen:['#fff2c8',2.6,2.6,.46,.05],leaf:['#c8a24a',3,5,.5,.16],ash:['#c9ccc6',3,7,.46,.03],sand:['#e6bd7c',3,1,.42,0],drizzle:['#b9d4e8',2.4,210,.30,0]};
function airKind70(g){const c=city690(g.L.urb.st),act=ACTS[g.m.act];if(c===CITY690.snKowloon)return'drizzle';if(c===CITY690.kolman||c===CITY690.humber||c===CITY690.snCairo)return'sand';if(c===CITY690.pripyat||c===CITY690.hashima||act.dark)return'ash';if(c&&c.tree==='plane')return'leaf';return c?'pollen':act.base===3?'ash':'dust'}
function motes70(g,sc,n,cam,t){let M=FX70.motes;if(M&&(M.sc!==sc||M.n!==n)){if(M.p.parent)M.p.parent.remove(M.p);M.p.geometry.dispose();M.p.material.dispose();M=FX70.motes=null}if(!n)return;
 if(!M){const T=THREE,k=airKind70(g),A=AIR70[k],r=mulberry(70),P=new Float32Array(n*3),R=new Float32Array(n*3);for(let i=0;i<n*3;i++){P[i]=r();R[i]=r()}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setAttribute('rnd',new T.BufferAttribute(R,3));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Vector3()},t:{value:0},w:{value:1},px:{value:1},col:{value:v3c(A[0])},sun:{value:V3.sunDir},k:{value:new T.Vector4(A[1],A[2],A[3],A[4])},rain:{value:k==='drizzle'?1:0}},
   vertexShader:`attribute vec3 rnd;uniform vec3 c,sun;uniform float t,w,px,rain;uniform vec4 k;varying float vA,vL,vR;varying vec3 vC;const vec3 B=vec3(1000.,300.,1000.);
    void main(){vL=step(rnd.y,k.w);vec3 v=vec3(16.+22.*w,-k.y*(.5+rnd.z),7.*(rnd.x-.5));vec3 p=position*B+v*t*(.55+.9*rnd.x);p+=(1.-rain)*vec3(sin(t*.7+rnd.x*40.),sin(t*.9+rnd.y*31.)*.7,cos(t*.6+rnd.z*37.))*(7.+16.*vL);
    vec3 o=c-vec3(B.x*.5,B.y*.42,B.z*.5);p=mod(p-o,B)+o;vec4 mv=viewMatrix*vec4(p,1.);float d=-mv.z;vec3 e=normalize(p-cameraPosition);float f=pow(max(dot(e,sun),0.),7.);
    float s=k.x*(.45+rnd.z*.8)*(1.+vL*2.2);vR=rnd.x*6.28+t*(1.+rnd.y*2.)*vL;vC=mix(vec3(1.),vec3(.62+.7*rnd.x,.75+.35*rnd.z,.6),vL);gl_Position=projectionMatrix*mv;gl_PointSize=min(max(s*px/max(d,1.),1.1),rain>.5?22.:11.);
    vA=k.z*smoothstep(50.,150.,d)*(1.-smoothstep(330.,520.,d))*(.42+1.7*f*(1.-rain)+vL*.9)*step(1.5,p.y)*min(1.,s*px/max(d,1.)/1.1);}`,
   fragmentShader:`uniform vec3 col;uniform float rain;varying float vA,vL,vR;varying vec3 vC;void main(){vec2 q=gl_PointCoord-.5;float a;if(rain>.5)a=smoothstep(.07,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y));else if(vL>.5){float s=sin(vR),c=cos(vR);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);q.y*=1.6+1.4*abs(sin(vR*.7));a=smoothstep(.46,.36,length(q));}else a=smoothstep(.5,.05,length(q));a*=vA;if(a<.004)discard;gl_FragColor=vec4(col*vC,a);}`});
  const p=new T.Points(ge,m);p.frustumCulled=false;p.name='air70';p.renderOrder=3;sc.add(p);M=FX70.motes={sc,n,p,k}}
 const U=M.p.material.uniforms;cam.getWorldPosition(U.c.value);U.c.value.y=Math.max(118,U.c.value.y);U.t.value=reduceMotion?0:t%3600;U.w.value=SHOW77.wind.value;U.px.value=H*V3.r.getPixelRatio()*.5/Math.tan(cam.fov*Math.PI/360)}

/* ---------- motion blur from the camera's own movement, in linear light before bloom. The hero, the weapon and anything close stay sharp ---------- */
function blur70Pass(){const T=THREE;FX70.blur=null;if(!V3.ao)return null;const p=new T.ShaderPass({defines:{},uniforms:{tDiffuse:{value:null},tD:{value:null},inv:{value:new T.Matrix4()},prev:{value:new T.Matrix4()},hero:{value:new T.Vector4()},eye:{value:new T.Vector3()},k:{value:.5},n:{value:8},near:{value:60}},vertexShader:V7_VS,
  fragmentShader:`uniform sampler2D tDiffuse,tD;uniform mat4 inv,prev;uniform vec4 hero;uniform vec3 eye;uniform float k,near;uniform int n;varying vec2 vUv;
vec4 wp(vec2 u){vec4 p=inv*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return p/p.w;}
/* 1 = moves with the world, 0 = held by the camera */
float free70(vec3 p){return smoothstep(near,near*1.5,distance(p,eye))*(hero.w<.5?1.:smoothstep(58.,74.,length((p-hero.xyz)*vec3(1.,.8,1.))));}
void main(){vec4 c=texture2D(tDiffuse,vUv);vec4 P=wp(vUv);float f0=free70(P.xyz);vec4 q=prev*P;vec2 v=(vUv-(q.xy/q.w*.5+.5))*k;if(q.w<=0.||f0<.02||dot(v,v)<4e-7){gl_FragColor=c;return;}
 float l=length(v);v*=min(l,.034)/l*f0;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;vec3 s=c.rgb;float w=1.;
 for(int i=0;i<16;i++){if(i>=n)break;vec2 u=clamp(vUv+v*((float(i)+.5+j)/float(n)-.5),.001,.999);float g=free70(wp(u).xyz);s+=min(texture2D(tDiffuse,u).rgb,vec3(12.))*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}`});p.enabled=false;FX70.blur=p;return p}
const M70={vp:null,pos:null,t:0,sc:null};
function blur70Frame(g,sc,cam,steps){const p=FX70.blur,A=V3.ao;if(!p||!A)return;if(!M70.vp){M70.vp=new THREE.Matrix4();M70.now=new THREE.Matrix4();M70.pos=new THREE.Vector3();M70.cp=new THREE.Vector3();M70.q=new THREE.Quaternion();M70.cq=new THREE.Quaternion()}
 cam.updateMatrixWorld();cam.matrixWorld.decompose(M70.cp,M70.cq,M70.s||(M70.s=new THREE.Vector3()));M70.now.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const mv=M70.cp.distanceTo(M70.pos),an=2*Math.acos(Math.min(1,Math.abs(M70.cq.dot(M70.q)))),cut=M70.sc!==sc||mv>140||an>.7||M70.fov!==cam.fov,go=steps&&!cut&&!reduceMotion&&!g.snipe&&!g.paused&&!KC.on&&!DV.on&&(an>.004||mv>1.2);
 p.enabled=!!go;if(go){const U=p.uniforms,P=g.P,tp=viewMode()==='tp';if(!A.ch70){volDepth700(sc,cam);A.ch70=1}U.tD.value=A.drt.depthTexture;U.inv.value.copy(M70.now).invert();U.prev.value.copy(M70.vp);U.eye.value.copy(M70.cp);U.hero.value.set(P.x,42,P.y,tp?1:0);U.k.value=.5*(1-.55*(V3.ads||0))*Math.min(1,(V3.dts||.016)>.034?.034/V3.dts:1);U.n.value=steps;U.near.value=tp?14:64;V3.b70n=(V3.b70n||0)+1}
 M70.vp.copy(M70.now);M70.pos.copy(M70.cp);M70.q.copy(M70.cq);M70.sc=sc;M70.fov=cam.fov}

/* ---------- per frame ---------- */
/* does anything besides the occlusion itself need the depth picture this frame? */
function depth70(){return gfxLevel()>=2&&(on70('vol700')||on70('mblur70')&&!reduceMotion)}
function fx70Frame(g,sc,cam,t){const D=fxCity690(g),B=budget70(gfxLevel(),MOB||I.touch),hq=S.set.hq!==false,s=V3.sun;
 FX70.noise.value=D&&hq&&on70('noise70')?B.noise:0;FX70.nrm.value=on70('nrm70')?1:0;FX70.rgh.value=on70('rgh70')?1:0;FX70.sss.value=hq&&on70('sss70')?B.sss:0;FX70.leaf.value=D&&hq&&on70('sss70')?B.sss:0;FX70.sky.value=D&&on70('hdri70')?1:0;
 if(s&&s.shadow){const want=!!(D&&hq&&B.soft&&on70('soft70')&&V3.soft70);if(want){if(s.shadow.radius<40)s.userData.r70=s.shadow.radius;s.shadow.radius=41}else if(s.shadow.radius>=40)s.shadow.radius=s.userData.r70||2.5}
 hdriFrame70(D);motes70(g,sc,D&&hq&&on70('motes70')?B.motes:0,cam,t);if(V3.comp)blur70Frame(g,sc,cam,on70('mblur70')?B.blur:0)}
if(window.__QA)window.__FX70={S:FX70,list:FX70_LIST,budget:budget70,M:M70,envHdr70};
