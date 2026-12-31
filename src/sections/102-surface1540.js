/* 154.0: displacement, skin that lets light through, hair curves, global illumination on everything (SURFACE_154.md).
   Four extensions of systems that already exist: the city road material (89), sss70 (94), the path-traced light (100) and the
   ambient occlusion pass (32 / ao71). Switches join the "Graphics effects" panel, strength comes from the graphics level.
   Visual only: hits, collision, aim and AI never read anything here. */
const FX154_LIST=[['disp154','Displacement','Stones and cracks in the road have real shape, and the sun shades them'],['hair154','Hair curves','Hair and fur drawn as thousands of single strands'],['gi154','Global illumination','People, walls and ground throw their colour on each other']];
/* graphics level -> [cells of the road sheet per side, strands (share), steps of live bounce light] */
function budget154(level,phone){if(phone)return{cells:0,hair:level>=2?.18:0,gi:0};return[{cells:0,hair:0,gi:0},{cells:0,hair:.25,gi:0},{cells:110,hair:.55,gi:0},{cells:150,hair:.8,gi:5},{cells:190,hair:1,gi:6},{cells:230,hair:1,gi:7}][clamp(level,0,5)]}

/* ---------- displacement: a fine sheet of the same road follows the camera; its points sink into cracks and between stones ---------- */
const DISP154={c:{value:null},h:{value:0},a:{value:0},sun:{value:null},uv:{value:null},k:{value:0},mesh:null,road:null,sc:null,cells:0,slot:null,px:null,q:3};
function dispShader154(sh,s){const D=DISP154;sh.uniforms.uDc154=D.c;sh.uniforms.uDh154=D.h;sh.uniforms.uDa154=D.a;sh.uniforms.uDs154=D.sun;sh.uniforms.uDu154=D.uv;sh.uniforms.uDk154=D.k;sh.uniforms.tDh154=s;
 sh.vertexShader='attribute float aD154;varying float vD154;varying vec3 vP154;uniform vec2 uDc154;uniform float uDh154,uDa154;uniform vec4 uDu154;uniform sampler2D tDh154;\n'+sh.vertexShader
  .replace('#include <uv_vertex>','#include <uv_vertex>\n vD154=aD154;if(aD154>.5){vec2 w154=vec2(position.x,-position.y)+uDc154;vUv=(uvTransform*vec3((w154.x-uDu154.x)*uDu154.z,(uDu154.y-w154.y)*uDu154.w,1.)).xy;}')
  .replace('#include <begin_vertex>',`#include <begin_vertex>
 if(aD154>.5){float e154=max(abs(position.x),abs(position.y))/uDh154;transformed.z-=(1.-textureLod(tDh154,vUv,2.).x)*uDa154*(1.-smoothstep(.72,.97,e154));}
 vP154=(modelMatrix*vec4(transformed,1.)).xyz;`);
 sh.fragmentShader='varying float vD154;varying vec3 vP154;uniform vec2 uDc154;uniform float uDh154,uDa154,uDk154;uniform vec3 uDs154;uniform vec4 uDu154;uniform sampler2D tDh154;uniform mat3 uvT154;\n'+sh.fragmentShader
  /* the big flat road leaves a hole where the fine sheet lies */
  .replace('void main() {','void main() {\n if(vD154<.5&&uDa154>0.&&abs(vP154.y-.4)<.06&&all(lessThan(abs(vP154.xz-uDc154),vec2(uDh154-.4))))discard;')
  /* the sun looks for higher stones on its way: small, sharp shade inside the relief */
  .replace('#include <aomap_fragment>',`#include <aomap_fragment>
 if(uDk154>.01&&abs(vP154.y-.4)<4.){float d154=length(vViewPosition),f154=uDk154*(1.-smoothstep(260.,620.,d154));if(f154>.01){vec2 u154=rawUv154();float l154=1.5+log2(max(1.,d154/220.)),h154=textureLod(tDh154,u154,l154).x,s154=0.;
  vec2 st154=vec2(uDs154.x,-uDs154.z)*vec2(uvT154[0][0]*uDu154.z,uvT154[1][1]*uDu154.w)/max(uDs154.y,.18);
  for(int i=1;i<=6;i++){float r154=float(i)*.55;s154=max(s154,(textureLod(tDh154,u154+st154*r154,l154).x-h154)*3.4-r154);}
  float k154=1.-clamp(s154*1.1,0.,.8)*f154;reflectedLight.directDiffuse*=k154;reflectedLight.directSpecular*=k154;}}`)
  .replace('void main() {','vec2 rawUv154(){return vUv;}\nvoid main() {')}
function sheetGeo154(n,c){const T=THREE,g=new T.PlaneGeometry(n*c,n*c,n,n);g.setAttribute('aD154',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1),1));return g}
/* any other wide flat sheet just under the road (Washington's suburbs have one at .15) gets the same moving hole, or sunken stones would drop through it */
function hole154(o){const m=o.material,D=DISP154;if(m.userData.hole154)return;m.userData.hole154=1;const old=m.onBeforeCompile,prior=m.customProgramCacheKey();m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uHc154=D.c;sh.uniforms.uHh154=D.h;sh.uniforms.uHa154=D.a;
 sh.vertexShader='varying vec3 vH154;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vH154=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader='varying vec3 vH154;uniform vec2 uHc154;uniform float uHh154,uHa154;\n'+sh.fragmentShader.replace('void main() {','void main() {\n if(uHa154>0.&&all(lessThan(abs(vH154.xz-uHc154),vec2(uHh154-.4))))discard;')};m.customProgramCacheKey=()=>prior+'|h154';m.needsUpdate=true}
function under154(o,rd){const p=o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters;return!!(p&&o!==rd&&o.material&&o.material.isMeshStandardMaterial&&o.material!==rd.material&&!o.material.transparent&&Math.abs(o.rotation.x+Math.PI/2)<.01&&o.position.y>-4&&o.position.y<.4&&p.width>690&&p.height>690)}
function disp154Build(g,sc){const D=DISP154,T=THREE,rd=sc.userData.road154;D.mesh=null;D.road=null;D.sc=sc;D.a.value=0;D.k.value=0;D.cells=0;if(!D.c.value){D.c.value=new T.Vector2();D.sun.value=new T.Vector3(0,1,0);D.uv.value=new T.Vector4()}
 if(!rd||!fxCity690(g)||!V3.r.capabilities.isWebGL2||MOB||typeof pbr69Slot!=='function')return;
 for(const o of sc.children)if(under154(o,rd))hole154(o);
 const m=rd.material,p=rd.geometry.parameters,s=pbr69Slot('u_asphalt_h');D.road=rd;D.slot=s;D.uv.value.set(rd.position.x-p.width/2,rd.position.z+p.height/2,1/p.width,1/p.height);
 if(!m.userData.disp154){m.userData.disp154=1;const old=m.onBeforeCompile,prior=m.customProgramCacheKey();m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uvT154={value:this.map?this.map.matrix:new T.Matrix3()};dispShader154(sh,s)};m.customProgramCacheKey=()=>prior+'|d154';m.needsUpdate=true}}
/* height of the road under a foot, read from a small copy of the same picture; 0 where the road is flat */
function ground154(x,z){const D=DISP154;if(!D.mesh||!(D.a.value>0)||!D.px)return 0;const c=D.c.value,e=Math.max(Math.abs(x-c.x),Math.abs(z-c.y))/D.h.value;if(e>.97)return 0;
 const q=D.uv.value,r=D.road.material.map.repeat,N=D.px.n,fr=v=>v-Math.floor(v),u=fr((x-q.x)*q.z*r.x)*N,v=(1-fr((q.y-z)*q.w*r.y))*N,i=Math.floor(u)%N,j=Math.floor(v)%N,a=u-Math.floor(u),b=v-Math.floor(v),P=(X,Y)=>D.px.d[((Y+N)%N*N+(X+N)%N)*4]/255;
 const h=lerp(lerp(P(i,j),P(i+1,j),a),lerp(P(i,j+1),P(i+1,j+1),a),b),k=clamp((e-.72)/.25,0,1);return-(1-h)*D.a.value*(1-k*k*(3-2*k))}
function disp154Frame(g,sc,cam,B){const D=DISP154,T=THREE;if(D.sc!==sc||!D.road)return;const on=on70('disp154')&&S.set.hq!==false&&S.set.pbr69!==false&&B.cells>0&&D.slot.st===2&&V3.ready&&!g.snipe;
 if(!on){if(D.mesh)D.mesh.visible=false;D.a.value=0;D.k.value=0;return}
 if(!D.px){try{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(D.slot.value.image,0,0,n,n);D.px={n,d:x.getImageData(0,0,n,n).data}}catch(e){D.px={n:1,d:[255,255,255,255]}}}
 if(D.cells!==B.cells){if(D.mesh){sc.remove(D.mesh);D.mesh.geometry.dispose()}D.cells=B.cells;const me=D.mesh=new T.Mesh(sheetGeo154(B.cells,D.q),D.road.material);me.name='disp154';me.rotation.x=-Math.PI/2;me.receiveShadow=true;me.frustumCulled=false;D.h.value=B.cells*D.q/2;sc.add(me)}
 /* centred a little ahead of the camera, moved in whole cells so no point ever slides over the stones */
 const f=D.f||(D.f=new T.Vector3());cam.getWorldDirection(f);const l=Math.hypot(f.x,f.z)||1,ah=D.h.value*.55,q=D.q,cx=Math.round((cam.position.x+f.x/l*ah)/q)*q,cz=Math.round((cam.position.z+f.z/l*ah)/q)*q;
 D.c.value.set(cx,cz);D.mesh.position.set(cx,.4,cz);D.mesh.visible=cam.position.y<420;D.a.value=D.mesh.visible?3.4:0;if(V3.sunDir){D.sun.value.copy(V3.sunDir);D.k.value=1}}

/* ---------- skin: used by sss70 in place of its single wrap. Red light travels far under skin, blue hardly: red sees the smooth form,
   blue the pores; where the form bends quickly (nose, ears, fingers, fins) more light comes round to the dark side ---------- */
const SKIN154=`vec3 ng154=normalize(vNormal);if(dot(ng154,normal)<0.)ng154=-ng154;
  float cv154=clamp(length(fwidth(ng154))/max(length(fwidth(vViewPosition)),1e-4)*2.4,0.,1.);vec3 wd70=vec3(.62,.26,.16)*mix(1.,mix(.62,1.35,cv154),uSk154);
  vec3 nl154=vec3(dot(normalize(mix(normal,ng154,.8)),L70),dot(normalize(mix(normal,ng154,.42)),L70),dot(normalize(mix(normal,ng154,.2)),L70));nl154=mix(vec3(nl70),nl154,uSk154);
  vec3 wrap70=max(max(vec3(0.),(nl154+wd70)/(1.+wd70))-max(nl70,0.),vec3(-.12*uSk154));`;
const SKU154={value:0};/* 1 only in the city levels: everywhere else the skin formula is exactly the old one */
/* ---------- the traced light of the streets, on people ---------- */
function person154(sh){if(typeof PTGLSL152!=='string'||sh.fragmentShader.includes('uPt152'))return;ptUni152(sh);sh.vertexShader='varying vec3 vG154;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 g154=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n g154=instanceMatrix*g154;\n#endif\n vG154=(modelMatrix*g154).xyz;}');
 /* softer than on walls: a person in a dark lane must stay easy to see */
 sh.fragmentShader='varying vec3 vG154;\n'+PTGLSL152+sh.fragmentShader.replace('#include <aomap_fragment>',`if(uPk152>.01){vec4 p154=pt152(vG154,inverseTransformDirection(normal,viewMatrix)*.5);reflectedLight.indirectDiffuse*=mix(.62,1.04,smoothstep(0.,1.,p154.a));reflectedLight.indirectDiffuse+=diffuseColor.rgb*p154.rgb*1.35;reflectedLight.indirectSpecular*=mix(.6,1.,p154.a);}
#include <aomap_fragment>`)}

/* ---------- live bounce light: the occlusion pass already walks over the neighbourhood of every pixel; a second, wider walk collects
   the light of what it meets. Same buffer: light in rgb, occlusion in alpha ---------- */
const GI154=`
 #if GS > 0
 vec3 gi=vec3(0.);float R=230.,rg=min(R*p11*.5/max(-P.z,1.),.34);
 for(int s=0;s<SL;s++){float ph=(float(s)+.5+nz)*3.14159265/float(SL);vec2 w=vec2(cos(ph),sin(ph));
  for(int side=0;side<2;side++){float q=float(side)*2.-1.,top=-1.;vec3 T=normalize(cross(cross(V,vec3(w*q,0.)),N));
   for(int i=0;i<GS;i++){float t=(float(i)+.2+n2*.8)/float(GS);t*=t;vec2 u=vUv+q*vec2(w.x/asp,w.y)*max(rg*t,px.y*2.*float(i+1));if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;vec3 S=vp(u)-P;float L=length(S);vec3 d=S/max(L,1e-3);float up=dot(d,N);
    if(up>top){float a0=asin(clamp(max(top,0.),0.,1.)),a1=asin(clamp(up,0.,1.));top=up;float m=sin(a1)*sin(a1)-sin(a0)*sin(a0);if(m>0.){vec3 c=min(textureLod(tC,u,2.).rgb,vec3(4.));gi+=c*m*clamp(1.6-L/R*1.6,0.,1.);}}}}}
 gi*=.5/float(SL);gi*=1.-smoothstep(700.,1700.,-P.z);
 #endif`;
/* called by ao71: first the depth work, then, when the picture of the scene exists, this pass with it */
function giWrap154(A){const c=A.comp;if(c.gi154)return;c.gi154=1;const old=c.render;c.render=function(r,wb,rb,dt,ma){const J=A.job154;if(J){A.job154=null;J.U.tC.value=rb.texture;const q=A.qs.children[0],prev=r.getRenderTarget();try{q.material=J.M;r.setRenderTarget(A.art);r.render(A.qs,A.qc)}finally{q.material=A.aoM;r.setRenderTarget(prev);J.U.tC.value=null}}return old.call(this,r,wb,rb,dt,ma)}}
function giSteps154(){const b=budget154(gfxLevel(),MOB||I.touch);return on70('gi154')&&S.set.hq!==false&&!(typeof PERF70!=='undefined'&&PERF70.pressure)?b.gi:0}

/* ---------- hair curves: every strand is a narrow ribbon that starts on the skin, rises, bends along the comb direction and turns
   its flat side to the camera. Light runs along it: one white and one coloured highlight, dark roots, bright rims against the sun ---------- */
const HAIR154={geo:new WeakMap(),mats:new Set(),t:{value:0},share:{value:1},sun:{value:null},all:[]};
/* geo: source surface. o: {n, seg, pick(point,normal,colour)->length or 0, comb(point,normal)->direction, img: colour picture} */
function strandGeo154(geo,o){const T=THREE,P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,SI=geo.attributes.skinIndex,SW=geo.attributes.skinWeight,ix=geo.index?geo.index.array:null,tc=(ix?ix.length:P.count)/3,r=mulberry(o.seed||154),id=i=>ix?ix[i]:i;
 let px=null,pn=0;if(o.img){try{pn=256;const c=document.createElement('canvas');c.width=c.height=pn;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(o.img,0,0,pn,pn);px=x.getImageData(0,0,pn,pn).data}catch(_){px=null}}
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),p=new T.Vector3(),fr=v=>v-Math.floor(v),col=[1,1,1],cum=new Float64Array(tc),len=new Float32Array(tc);let sum=0;
 const colAt=(u,v)=>{if(!px)return col;const X=Math.min(pn-1,Math.floor(fr(u)*pn)),Y=Math.min(pn-1,Math.floor(fr(v)*pn)),k=(Y*pn+X)*4;return[px[k]/255,px[k+1]/255,px[k+2]/255]};
 for(let t=0;t<tc;t++){const i=id(t*3),j=id(t*3+1),k=id(t*3+2);a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,j);c.fromBufferAttribute(P,k);n.fromBufferAttribute(N,i);p.copy(a).add(b).add(c).divideScalar(3);const l=o.pick(p,n,U?colAt((U.getX(i)+U.getX(j)+U.getX(k))/3,(U.getY(i)+U.getY(j)+U.getY(k))/3):col);len[t]=l;if(l>0)sum+=b.sub(a).cross(c.sub(a)).length()*.5;cum[t]=sum}
 if(!(sum>0))return null;const seg=o.seg||3,V=seg*2+1,cnt=o.n*V,pos=new Float32Array(cnt*3),nor=new Float32Array(cnt*3),cmb=new Float32Array(cnt*3),shp=new Float32Array(cnt*4),uv=new Float32Array(cnt*2),si=SI?new Uint16Array(cnt*4):null,sw=SI?new Float32Array(cnt*4):null,I=[],q=new T.Vector3(),d=new T.Vector3();
 for(let s=0;s<o.n;s++){const w=r()*sum;let lo=0,hi=tc-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<w)lo=m+1;else hi=m}const t=lo,i=id(t*3),j=id(t*3+1),k=id(t*3+2);let e=r(),f=r();if(e+f>1){e=1-e;f=1-f}const g=1-e-f,mix3=(A,out)=>out.set(A.getX(i)*g+A.getX(j)*e+A.getX(k)*f,A.getY(i)*g+A.getY(j)*e+A.getY(k)*f,A.getZ(i)*g+A.getZ(j)*e+A.getZ(k)*f);
  mix3(P,p);mix3(N,n).normalize();d.copy(o.comb(p,n));d.addScaledVector(n,-d.dot(n));if(d.lengthSq()<1e-6)d.set(n.y,-n.x,0);d.normalize();/* a little disorder, more in some tufts */q.set(r()-.5,r()-.5,r()-.5).multiplyScalar(.42);d.add(q).normalize();
  const L=len[t]*(.65+r()*.6),rn=r(),big=g>e?(g>f?i:k):(e>f?j:k);
  for(let v=0;v<V;v++){const z=s*V+v,row=v===V-1?seg:v>>1,sd=v===V-1?0:v&1?1:-1;pos.set([p.x,p.y,p.z],z*3);nor.set([n.x,n.y,n.z],z*3);cmb.set([d.x,d.y,d.z],z*3);shp.set([row/seg,sd,L,rn],z*4);if(U)uv.set([U.getX(i)*g+U.getX(j)*e+U.getX(k)*f,U.getY(i)*g+U.getY(j)*e+U.getY(k)*f],z*2);
   if(SI)for(let h=0;h<4;h++){si[z*4+h]=SI.getComponent?SI.getComponent(big,h):[SI.getX(big),SI.getY(big),SI.getZ(big),SI.getW(big)][h];sw[z*4+h]=[SW.getX(big),SW.getY(big),SW.getZ(big),SW.getW(big)][h]}}
  for(let y=0;y<seg-1;y++){const z=s*V+y*2;I.push(z,z+1,z+2,z+1,z+3,z+2)}const z=s*V+(seg-1)*2;I.push(z,z+1,z+2)}
 const G=new T.BufferGeometry(),at=(k2,A,n2)=>G.setAttribute(k2,new T.BufferAttribute(A,n2));at('position',pos,3);at('normal',nor,3);at('aC154',cmb,3);at('aS154',shp,4);at('uv',uv,2);if(SI){at('skinIndex',si,4);at('skinWeight',sw,4)}G.setIndex(I);geo.computeBoundingSphere();G.boundingSphere=geo.boundingSphere.clone();G.userData={n:o.n,tri:(seg*2-1)*3};return G}
function strandMat154(o){const T=THREE,m=new T.MeshStandardMaterial({color:0xffffff,map:o.map||null,roughness:.55,metalness:0,envMapIntensity:.45,side:T.DoubleSide});if(o.skinning)m.skinning=true;m.name='hair154';m.userData.keep=true;if(!HAIR154.sun.value)HAIR154.sun.value=new T.Vector3(0,1,0);
 m.onBeforeCompile=sh=>{sh.uniforms.uT154=HAIR154.t;sh.uniforms.uW154={value:o.width};sh.uniforms.uB154={value:o.wind||0};sh.uniforms.uRise154={value:o.rise??.5};
  sh.vertexShader='attribute vec3 aC154;attribute vec4 aS154;uniform float uT154,uW154,uB154,uRise154;varying vec3 vT154;varying vec2 vS154;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 float t154=aS154.x,L154=aS154.z,wv154=sin(uT154*1.9+position.y*3.+aS154.w*6.28)*uB154;
 vec3 rs154=normal*uRise154+aC154*(.25+wv154),bd154=aC154*(1.+wv154)-normal*uRise154*.62;
 transformed+=L154*(rs154*t154+bd154*t154*t154);vec3 tn154=normalize(rs154+2.*bd154*t154);`).replace('#include <project_vertex>',`#ifdef USE_SKINNING
 tn154=(bindMatrixInverse*(boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w)*bindMatrix*vec4(tn154,0.)).xyz;
#endif
#ifdef USE_INSTANCING
 tn154=mat3(instanceMatrix)*tn154;
#endif
#include <project_vertex>
 vT154=normalize((modelViewMatrix*vec4(tn154,0.)).xyz);vS154=vec2(t154,aS154.w);
 {vec3 sd154=normalize(cross(vT154,normalize(mvPosition.xyz)));/* never thinner than about half a pixel, so far hair does not sparkle */float w154=max(uW154*length(modelViewMatrix[0].xyz),-mvPosition.z*.00055);
 mvPosition.xyz+=sd154*aS154.y*w154*(1.-t154*t154*.75);gl_Position=projectionMatrix*mvPosition;}`);
  sh.fragmentShader='varying vec3 vT154;varying vec2 vS154;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\n diffuseColor.rgb*=mix(${(o.root??.5).toFixed(2)},1.14,smoothstep(0.,.75,vS154.x))*(.8+.4*vS154.y);`)
  .replace('#include <normal_fragment_begin>',`vec3 T154=normalize(vT154),n0154=normalize(vNormal);vec3 normal=normalize(n0154-T154*dot(n0154,T154)+n0154*.35);vec3 geometryNormal=normal;`)
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
 {vec3 Ld=directionalLights[0].direction,Vd=normalize(vViewPosition),Hd=normalize(Ld+Vd),Lc=directLight.color;float sh1=(vS154.y-.5)*.16;
  float a1=dot(normalize(T154+normal*(sh1+.07)),Hd),a2=dot(normalize(T154+normal*(sh1-.11)),Hd),lit=smoothstep(-.25,.35,dot(n0154,Ld));
  reflectedLight.directSpecular+=Lc*lit*(vec3(.09)*pow(max(1.-a1*a1,0.),90.)+diffuseColor.rgb*.6*pow(max(1.-a2*a2,0.),16.)*vS154.x);
  float rim=pow(clamp(dot(-Vd,Ld),0.,1.),5.);reflectedLight.directDiffuse+=Lc*diffuseColor.rgb*rim*vS154.x*.7;}
#endif`);person154(sh)};
 m.customProgramCacheKey=()=>'hair154'+(o.root??.5);return m}
/* Koko: head, cheeks and tail. The picture decides what is fur (orange, cream, near-black ear tips on the head), not cloth */
/* His two missions (Colosseum, Vostok) are protected levels, so FOX154.on stays false until the owner allows a visible change there */
const FOX154={on:false};
function foxHair154(h){if(!FOX154.on)return;const S0=h&&h.userData.sold;if(!S0||S0.hair154!==undefined)return;S0.hair154=null;const T=THREE;let src=null;h.traverse(o=>{if(o.isSkinnedMesh&&!src&&o.material&&o.material.map&&o.material.map.image)src=o});if(!src)return void(S0.hair154=undefined);
 let G=HAIR154.geo.get(src.geometry);if(G===undefined){const g=src.geometry;g.computeBoundingBox();const b=g.boundingBox,H=b.max.y-b.min.y||1,y0=b.min.y,zc=0,share=MOB||I.touch?.2:1;
  /* bind pose, height 1: the snout looks along +z, the tail hangs behind (-z) below the jacket */
  try{G=strandGeo154(g,{n:Math.round(15000*share),seg:3,img:src.material.map.image,seed:47,pick:(p,n,c)=>{const y=(p.y-y0)/H,z=(p.z-zc)/H,sat=Math.max(...c)-Math.min(...c),lum=(c[0]+c[1]+c[2])/3;
     if(y>.845){const face=clamp((z+.045)/.06,0,1);if(y>.96)return H*.010;if(face>.95||lum<.12)return 0;return sat>.25||lum>.5?H*(.032-.027*face):0}
     if(z<-.075&&y<.62&&(sat>.25||lum>.42))return H*.042;return 0},comb:(()=>{const v=new T.Vector3();return(p,n)=>{const y=(p.y-y0)/H;return y>.8?v.set(p.x*1.2,-.75,-.55):v.set(0,-.72,-.7)}})()})}catch(e){reportErr('hair154',e);G=null}HAIR154.geo.set(g,G||null)}
 if(!G)return;const b=src.geometry.boundingBox,H=b.max.y-b.min.y,m=strandMat154({map:src.material.map,skinning:true,width:H*.00085,wind:.12,rise:.5}),me=new T.SkinnedMesh(G,m);me.name='hair154_fox';me.receiveShadow=true;me.castShadow=false;me.frustumCulled=false;src.parent.add(me);me.position.copy(src.position);me.quaternion.copy(src.quaternion);me.scale.copy(src.scale);me.bind(src.skeleton,src.bindMatrix);S0.hair154=me;HAIR154.all.push(me)}
/* street people: strands over the hair shape, one more instanced part */
function crowdHair154(k){const T=THREE,g=crowdGeo153()[k],long=k==='hair2';return strandGeo154(g,{n:MOB||I.touch?600:900,seg:3,seed:long?91:33,pick:(p,n)=>n.y<-.75?0:long?2.6:1.35,comb:(()=>{const v=new T.Vector3();return p=>long?v.set(-.25,-1,p.z*.05):v.set(p.x>1?.9:-.5,-.55,p.z*.12)})()})}
function hair154Frame(g,cam,B){const A=HAIR154;A.t.value=g.t%1e4;const on=on70('hair154')&&S.set.hq!==false&&!S.set.batt&&A.city?B.hair:0;A.all=A.all.filter(m=>{let p=m;while(p.parent)p=p.parent;if(p!==V3.scene)return m.userData.w154=(m.userData.w154||0)+1,m.userData.w154<600;m.userData.w154=0;
  const u=m.geometry.userData,u2=m.userData,d=m.isInstancedMesh?Math.min(1e4,...((g.walk90&&g.walk90.list)||[]).map(p=>Math.hypot(p.x-cam.position.x,p.y-cam.position.z))):m.getWorldPosition(A.v||(A.v=new THREE.Vector3())).distanceTo(cam.position),f=clamp(1.35-d/700,0,1),/* a head with few strands looks worse than one without: street people get full hair or none */k=m.isInstancedMesh?(on>0&&gfxLevel()>=2&&f>.45?f:0):on*f;m.visible=k>.02&&(!u2.on||u2.on.visible);m.geometry.setDrawRange(0,Math.floor(u.n*Math.min(1,k))*u.tri);return true})}

function fx154Frame(g,sc,cam){const city=!!fxCity690(g);SKU154.value=city?1:0;HAIR154.city=city||FOX154.on;const B=budget154(gfxLevel(),MOB||I.touch);disp154Frame(g,sc,cam,B);hair154Frame(g,cam,B)}
if(window.__QA)window.__SURF154={DISP154,HAIR154,budget154,disp154Build,ground154,strandGeo154,strandMat154,foxHair154,crowdHair154,sheetGeo154,giSteps154,FOX154,SKU154,kokoAt:(x,y)=>{FOX154.on=true;const o=V3.koko=v3KokoBuild(G,{x,y});V3.scene.add(o)}};
