/* ================= 68.0 urban graphics =================
   Runs only where urban700(g) is true; in every protected level each switch below stays at its neutral value and the image is unchanged.
   Extends the existing pipeline (one composer, one graphics manager): planar puddle reflections, sun shafts that respect the shadow
   map, bloom limited to real light sources, and one colour profile per district. */
const MIR7={on:{value:0},rip:{value:0},tex:{value:null},mat:{value:null},rt:null,cam:null,n:0,w:0,h:0};
/* graphics level -> mirror [resolution, every n frames], shaft samples. Phones keep the cheaper painted reflection and the light beams */
function budget700(level,phone){if(phone||level<=0)return{mir:0,every:0,steps:0};return[null,{mir:.25,every:3,steps:0},{mir:.5,every:3,steps:14},{mir:.5,every:2,steps:20},{mir:.6,every:1,steps:26},{mir:.75,every:1,steps:34}][Math.min(level,5)]}
/* colour grading: lift, gamma, gain, contrast, saturation, with a soft highlight shoulder. After tone mapping, before dithering, never on the HUD */
function grade700(src){const cut='gl_FragColor=vec4(clamp(o+(dn-.5)/255.';if(!src.includes(cut)||!src.includes('uniform sampler2D tDiffuse;'))return src;
 return src.replace('uniform sampler2D tDiffuse;','uniform sampler2D tDiffuse;uniform vec4 uGA7,uGC7;uniform vec3 uGB7;uniform float uGS7;uniform vec3 uGT7;').replace(cut,`if(uGA7.w>0.){vec3 L7=vec3(.2126,.7152,.0722),q7=max(o*uGC7.rgb+uGA7.rgb*(1.-o),0.);q7=pow(q7,1./uGB7);
  /* contrast mostly on brightness, so colours do not shift; the toe keeps detail in the dark */
  float y7=max(dot(q7,L7),1e-4),k7=(y7-.42)*uGC7.w+.42;k7=mix(max(k7,0.),y7*.96+.006,1.-smoothstep(.02,.24,y7));q7=mix((q7-y7)+k7,q7*(k7/y7),.65);y7=dot(q7,L7);
  /* vibrance: dull colours gain, strong ones hold */
  float s7=clamp(max(q7.r,max(q7.g,q7.b))-min(q7.r,min(q7.g,q7.b)),0.,1.);q7=mix(vec3(y7),q7,uGS7+.16*(1.-smoothstep(.05,.55,s7)));
  /* shoulder on the brightest channel: highlights roll off without turning grey or changing hue */
  /* split tone: shadows lean one way and lights the other; the sum of each tint is zero, so exposure holds */y7=dot(q7,L7);q7=max(q7+uGT7*((1.-smoothstep(.0,.42,y7))*smoothstep(.0,.07,y7)-smoothstep(.45,.95,y7)),0.);
  float m7=max(q7.r,max(q7.g,q7.b)),h7=max(m7-.80,0.),t7=min(m7,.80)+h7/(1.+h7*2.4);q7*=t7/max(m7,1e-4);q7=max(q7,o*.4);o=mix(o,q7,uGA7.w);}`+cut)}
function gradeU700(){const T=THREE;/* ShaderPass clones these: always change them through V3.sharp.uniforms */return{uGA7:{value:new T.Vector4(0,0,0,0)},uGB7:{value:new T.Vector3(1,1,1)},uGC7:{value:new T.Vector4(1,1,1,1)},uGS7:{value:1},uGT7:{value:new T.Vector3()}}}
/* ---------- sun shafts: a half-resolution march through the sun's own shadow map, depth limited, then a depth-aware blur ---------- */
let v7n=0;
const V7_VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const V71_N=`float vh71(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn71(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(vh71(i),vh71(i+vec3(1,0,0)),f.x),mix(vh71(i+vec3(0,1,0)),vh71(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh71(i+vec3(0,0,1)),vh71(i+vec3(1,0,1)),f.x),mix(vh71(i+vec3(0,1,1)),vh71(i+vec3(1,1,1)),f.x),f.y),f.z);}
float hg71(float c,float g){return (1.-g*g)/(12.566*pow(1.+g*g-2.*g*c,1.5));}`;
function vol700Pass(q){const T=THREE,A=V3.ao;V3.vol7=null;if(!A)return null;
 const rt=new T.WebGLRenderTarget(A.w,A.h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,type:T.HalfFloatType,depthBuffer:false});
 const mk=n=>new T.ShaderMaterial({defines:{STEPS:n},uniforms:{tD:{value:null},tSh:{value:null},pmi:{value:new T.Matrix4()},cw:{value:new T.Matrix4()},sm:{value:new T.Matrix4()},sun:{value:new T.Vector3()},col:{value:new T.Color()},str:{value:0},tm:{value:0},uCl73:H73.cloud,uTm73:H73.tm},depthTest:false,depthWrite:false,vertexShader:V7_VS,
  fragmentShader:`#include <packing>
uniform sampler2D tD,tSh;uniform mat4 pmi,cw,sm;uniform vec3 sun,col;uniform float str,tm;varying vec2 vUv;
${V71_N}
${CLOUD73}
void main(){float d=texture2D(tD,vUv).x;vec4 v=pmi*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 P=v.xyz/v.w;float L=length(P);vec3 rd=normalize((cw*vec4(P/L,0.)).xyz),ro=cw[3].xyz;L=min(L,1500.);
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),st=L/float(STEPS),a=0.;
 for(int i=0;i<STEPS;i++){vec3 p=ro+rd*st*(float(i)+j);vec4 s=sm*vec4(p,1.);vec3 q=s.xyz/s.w;vec2 e=abs(q.xy-.5);float in7=1.-smoothstep(.44,.5,max(e.x,e.y));
  float lit=in7>0.?step(q.z-.0012,unpackRGBAToDepth(texture2D(tSh,q.xy))):0.;
  /* drifting dust with height falloff; light is lost on the way to the eye, so far haze does not pile up into a wall */
  float s7=st*(float(i)+j),dust=.35+1.3*vn71(vec3(p.x*.0085-tm*.055,p.y*.014+tm*.02,p.z*.0085-tm*.03));/* 73.0: clouds let the sun through in patches, so the light falls in separate beams */if(uCl73>.01)dust*=mix(1.,1.75*gap73(p,sun,.0021),uCl73);a+=lit*in7*exp(-max(p.y,0.)/300.)*dust*exp(-s7*.0013);}
 /* forward lobe toward the sun, a faint back lobe, almost nothing from the side: shafts instead of an even veil */
 float c=dot(rd,sun),ph=.80*hg71(c,.74)+.20*hg71(c,-.18);vec3 o=col*a*st*.0042*ph*str;gl_FragColor=vec4(o/(1.+max(o.r,max(o.g,o.b))*1.5),1.);}`});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),null),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
 const comp=new T.ShaderPass({uniforms:{tDiffuse:{value:null},tV:{value:null},tD:{value:null},px:{value:new T.Vector2()},pmi:{value:new T.Matrix4()}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D tDiffuse,tV,tD;uniform vec2 px;uniform mat4 pmi;varying vec2 vUv;float vz(vec2 u){vec4 v=pmi*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return v.z/v.w;}
void main(){vec4 c=texture2D(tDiffuse,vUv);float z=vz(vUv),ws=0.;vec3 s=vec3(0.);for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 u=vUv+vec2(float(x),float(y))*px*1.4;float w=exp(-abs(vz(u)-z)/(.06*abs(z)+4.));s+=texture2D(tV,u).rgb*w;ws+=w;}
 s/=max(ws,1e-4);c.rgb=c.rgb+s*(1.-min(c.rgb,vec3(1.))*.72);gl_FragColor=c;}`});comp.enabled=false;
 V3.vol7={rt,mats:{},mk,quad,qs,qc,comp,w:A.w,h:A.h};return comp}
function volFree700(){const v=V3.vol7;if(!v)return;V3.vol7=null;for(const o of[v.rt,v.quad.geometry,...Object.values(v.mats)])try{o.dispose()}catch(_){}}
/* characters are not in the AO depth: add them here, or light would be drawn in front of them */
function volDepth700(sc,cam){const A=V3.ao,r=V3.r,tag=o=>{if(!o||o.userData.l7)return;o.userData.l7=1;o.traverse(q=>{if(q.isMesh&&!(q.material&&(q.material.transparent||q.material.blending===THREE.AdditiveBlending)))q.layers.enable(5)})};
 if(V3.hero){tag(V3.hero);V3.hero.traverse(q=>{if(q.isSkinnedMesh)q.layers.enable(5)})}for(const o of V3.dyn.values())if(o.userData.hum||o.userData.tankG||o.userData.bot){tag(o);const hu=o.userData.hum;if(hu&&hu.userData&&hu.userData.sold&&!o.userData.l7s){o.userData.l7s=1;o.userData.l7=0;tag(o)}}
 /* the first-person weapon too: motion blur and sun shafts must not be drawn over it */
 if(V3.vm&&V3.vm.visible)V3.vm.traverse(q=>{if(q.isMesh&&!(q.material&&(q.material.blending===THREE.AdditiveBlending||q.material.transparent)))q.layers.enable(5)});
 /* the photo weapon is a cut-out without depth: a hidden copy on layer 5 stamps its shape over whatever is behind it */
 if(PVM&&PVM.meshes)for(const k in PVM.meshes){const w=PVM.meshes[k].m;if(w.userData.l7m)continue;const c=new THREE.Mesh(w.geometry,new THREE.MeshBasicMaterial({map:w.material.map,alphaTest:.45,colorWrite:false,depthWrite:true,depthFunc:THREE.AlwaysDepth,fog:false}));c.layers.set(5);c.renderOrder=1000;c.frustumCulled=false;w.add(c);w.userData.l7m=c}
 if(!(v7n++%45))sc.traverse(q=>{if(q.isInstancedMesh&&q.instanceColor&&q.material&&!q.material.transparent)q.layers.enable(5)});
 const m=cam.layers.mask,ov=sc.overrideMaterial,bg=sc.background,ac=r.autoClear,au=r.shadowMap.autoUpdate,nu=r.shadowMap.needsUpdate,prev=r.getRenderTarget();
 try{cam.layers.set(5);sc.overrideMaterial=null;/* own materials: a shared skinning override drops skinned meshes in r128 */sc.background=null;r.autoClear=false;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;r.setRenderTarget(A.drt);r.render(sc,cam)}finally{cam.layers.mask=m;sc.overrideMaterial=ov;sc.background=bg;r.autoClear=ac;r.shadowMap.autoUpdate=au;r.shadowMap.needsUpdate=nu;r.setRenderTarget(prev)}}
function vol700(g,sc,cam,str,steps){const v=V3.vol7,A=V3.ao;if(!v)return;const map=V3.sun&&V3.sun.shadow.map;v.comp.enabled=!!(str>.01&&steps&&map&&A&&A.live);if(!v.comp.enabled)return;
 if(v.w!==A.w||v.h!==A.h){v.w=A.w;v.h=A.h;v.rt.setSize(A.w,A.h)}if(!A.ch70){volDepth700(sc,cam);A.ch70=1}const m=v.mats[steps]||(v.mats[steps]=v.mk(steps)),U=m.uniforms,r=V3.r,s=V3.sun,prev=r.getRenderTarget();v.quad.material=m;
 U.tD.value=A.drt.depthTexture;U.tSh.value=map.texture;U.pmi.value.copy(cam.projectionMatrixInverse);U.cw.value.copy(cam.matrixWorld);U.sm.value.copy(s.shadow.matrix);U.sun.value.copy(s.position).sub(s.target.position).normalize();U.col.value.copy(s.color).multiplyScalar(Math.min(1.4,s.intensity*.6));U.str.value=str;U.tm.value=reduceMotion?0:g.t%600;
 try{r.setRenderTarget(v.rt);r.render(v.qs,v.qc)}finally{r.setRenderTarget(prev)}
 const C=v.comp.uniforms;C.tV.value=v.rt.texture;C.tD.value=A.drt.depthTexture;C.px.value.set(1/A.w,1/A.h);C.pmi.value.copy(cam.projectionMatrixInverse)}
/* ---------- planar reflection of the street: one mirrored camera for every puddle (they are coplanar), clipped at road height ---------- */
const MH7=.5;
function mirror700(g,sc,cam,q,b,wet){const T=THREE,r=V3.r,M=MIR7;const off=!b.mir||wet<.05||S.set.mir700===false||cam.position.y<MH7+1||cam.position.y>620||!r.capabilities.isWebGL2;if(off){M.on.value=0;return}
 const w=Math.max(64,Math.round(W*q.pr*b.mir)),h=Math.max(64,Math.round(H*q.pr*b.mir));if(!M.rt){M.rt=new T.WebGLRenderTarget(w,h,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,format:T.RGBAFormat,type:T.HalfFloatType});M.cam=new T.PerspectiveCamera();M.mat.value=new T.Matrix4();M.n=0}else if(M.w!==w||M.h!==h){M.rt.setSize(w,h);M.n=0}M.w=w;M.h=h;M.tex.value=M.rt.texture;
 M.on.value=lerp(M.on.value,1,.2);M.rip.value=reduceMotion?0:g.t%628;if(M.scene!==sc){M.scene=sc;M.n=0}if(M.n++%b.every)return;
 const c=M.cam,p=new T.Vector3().setFromMatrixPosition(cam.matrixWorld),f=new T.Vector3(0,0,-1).transformDirection(cam.matrixWorld),u=new T.Vector3(0,1,0).transformDirection(cam.matrixWorld);
 c.position.set(p.x,2*MH7-p.y,p.z);c.up.set(-u.x,u.y,-u.z).multiplyScalar(1);c.up.set(u.x,-u.y,u.z).negate();c.lookAt(p.x+f.x,2*MH7-(p.y+f.y),p.z+f.z);c.near=cam.near;c.far=cam.far;c.updateMatrixWorld();c.projectionMatrix.copy(cam.projectionMatrix);
 M.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
 /* oblique near plane (Lengyel): nothing below the road gets into the reflection */
 const pl=new T.Plane(new T.Vector3(0,1,0),-MH7).applyMatrix4(c.matrixWorldInverse),cp=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=c.projectionMatrix.elements,k=new T.Vector4((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(k));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
 const hid=[],hide=o=>{if(o&&o.visible){o.visible=false;hid.push(o)}};hide(V3.vm);if(PVM&&PVM.g)hide(PVM.g);if(typeof DISP154!=='undefined')hide(DISP154.mesh);const P7=sc.userData.d700;if(P7)for(const q of P7.kits)if(SMALL700[q.k]||q.k==='acunit')hide(q.im);hide(sc.userData.lamps170);if(V3.pD)hide(V3.pD);if(V3.wx)hide(V3.wx);const hv=V3.hero&&V3.hero.visible;if(V3.hero&&g.P.hp>0&&!hv)V3.hero.visible=true;
 const au=r.shadowMap.autoUpdate,nu=r.shadowMap.needsUpdate,prev=r.getRenderTarget(),on=M.on.value,tx=M.tex.value;M.on.value=0;pbr69Slot('surf_grass');M.tex.value=PBR69.flat;/* the road never samples the picture it is being drawn into */
 if(typeof mir152==='function')mir152(1);try{r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;r.setRenderTarget(M.rt);r.clear();r.render(sc,c)}finally{if(typeof mir152==='function')mir152(0);M.on.value=on;M.tex.value=tx;r.shadowMap.autoUpdate=au;r.shadowMap.needsUpdate=nu;r.setRenderTarget(prev);for(const o of hid)o.visible=true;if(V3.hero)V3.hero.visible=hv}}
/* road shader, inside the puddle branch: real reflection when there is one, otherwise the painted street reflection that was there before */
const MIR7_GLSL=`if(uMir7>.01){vec4 c7=mMir7*vec4(p,1.);vec3 up7=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));vec2 rp7=vec2(sin(p.x*.21+uRip7*1.7)+sin(p.z*.27-uRip7*1.3+p.x*.09),sin(p.z*.19+uRip7*1.5)+sin(p.x*.31+uRip7*1.1-p.z*.07))*.0011*(1.-smoothstep(140.,520.,length(vViewPosition)));
  vec2 u7=c7.xy/c7.w+(normal-up7).xy*.055+rp7;
  /* deep water is a mirror, the shallow rim is a rough film: blur comes from the picture's own mip levels, stretched downwards like on wet asphalt */
  float lod7=clamp((1.-pool)*4.2,0.,4.),st7=.0015+.0035*lod7;vec3 r7=vec3(0.);for(int i=0;i<5;i++){float q7=float(i)-2.;r7+=texture2D(tMir7,clamp(u7+vec2(q7*st7*.3*(mod(float(i),2.)*2.-1.),q7*st7),.002,.998),lod7).rgb;}r7*=.2;
  float f7=(.045+.955*pow(glance,4.))*smoothstep(0.,.55,pool)*uMir7*(1.-smoothstep(900.,1500.,length(vViewPosition)));f7=min(1.,f7*1.25);diffuseColor.rgb*=1.-.6*f7;totalEmissiveRadiance+=min(r7,vec3(4.))*f7;}`;
function mirU700(sh){sh.uniforms.uMir7=MIR7.on;sh.uniforms.uRip7=MIR7.rip;sh.uniforms.tMir7=MIR7.tex;sh.uniforms.mMir7=MIR7.mat;if(!MIR7.mat.value)MIR7.mat.value=new THREE.Matrix4();sh.fragmentShader='uniform float uMir7,uRip7;uniform sampler2D tMir7;uniform mat4 mMir7;\n'+sh.fragmentShader}
/* ---------- per frame ---------- */
function fx700Frame(g,sc,cam,q){const D=fxCity690(g),on=!!D,b=V3.bloom,phone=MOB||I.touch;let k=V3.k7||0;
 if(typeof soft181==='function')soft181(on);if(!on){if(V3.vol7)V3.vol7.comp.enabled=false;MIR7.on.value=0;if(V3.sharp&&V3.sharp.uniforms.uGA7)V3.sharp.uniforms.uGA7.value.w=0;if(V3.b7&&b){b.strength=.30;b.radius=.40;b.threshold=.99;V3.b7=0}V3.k7=0;return}
 const lv=gfxLevel(),B=budget700(lv,phone),inside=!g.snipe&&lw60Inside(g),dt=V3.dts||.016;V3.k7=k=Math.min(1,k+dt*1.2);V3.in7=lerp(V3.in7||0,inside?1:0,1-Math.exp(-dt*3));
 VIS64.wet.value=Math.max(VIS64.wet.value,D.wet*VIS64.strength.value);
 if(V3.sharp&&V3.sharp.uniforms.uGA7){const U=V3.sharp.uniforms,s=S.set.grade700===false?0:k*(1-.35*V3.in7);U.uGA7.value.set(D.lift[0],D.lift[1],D.lift[2],s);U.uGB7.value.set(...D.gamma);U.uGC7.value.set(D.gain[0],D.gain[1],D.gain[2],D.con);U.uGS7.value=D.sat;const t7=D.split||(ACTS[g.m.act].dark?[-.006,.000,.012]:[-.014,.002,.012]);U.uGT7.value.set(...t7)}
 if(b){b.strength=D.bloom*flashK();b.radius=.52;b.threshold=1.02;V3.b7=1}
 cam.updateMatrixWorld();mirror700(g,sc,cam,q,B,inside?0:VIS64.wet.value);
 vol700(g,sc,cam,S.set.vol700===false?0:D.shaft*(1-.55*V3.in7),B.steps)}
if(window.__QA)window.__FX7={MIR7,budget:budget700,env:env700,urban:urban700,ID:ENV700_ID,D:D700};
