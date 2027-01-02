/* ================= 3D view: first person + third person ================= */
const V3={ready:false,loading:false,fail:false,g:null,dyn:new Map(),w:0,h:0,pr:0,recoil:0};
function viewMode(){return S.set.view||'top'}
function v3Want(g){return !!(g&&!g.mini&&!g.demo&&viewMode()!=='top'&&!V3.fail)}
/* @include graphics/engine-loader.js */
function v3Load(){if(V3.ready)return true;if(V3.loading)return false;V3.loading=true;try{engine70Preload()}catch(_){}toast('Loading 3D view','One moment…');
 (V3Candidate?v3LoadCandidate():(window.THREE?Promise.resolve():v3Script('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'))
 .then(()=>['shaders/CopyShader.js','shaders/LuminosityHighPassShader.js','shaders/GammaCorrectionShader.js','shaders/FXAAShader.js','postprocessing/EffectComposer.js','postprocessing/RenderPass.js','postprocessing/ShaderPass.js','postprocessing/UnrealBloomPass.js'].reduce((p,f)=>p.then(()=>v3Script(V3URL+f)),Promise.resolve()).catch(()=>{V3.noPost=true}).then(()=>v3Script(V3URL+'loaders/GLTFLoader.js')).then(()=>v3Script(V3URL+'utils/SkeletonUtils.js')).catch(()=>{})))
 .then(()=>{V3.loading=false;v3Init()}).catch(()=>{V3.loading=false;V3.fail=true;S.set.view='top';toast('3D view unavailable',V3Candidate?'Candidate failed. Reload without ?engine=r129.':'Check local engine files or internet connection.')});return false}
/* @include graphics/sun-fog.js */
function v3Init(){if(V3.ready)return;const T=THREE;let r;try{r=new T.WebGLRenderer({canvas:$('#v3'),antialias:true,powerPreference:'high-performance',stencil:false})}catch(e){V3.fail=true;S.set.view='top';toast('3D view unavailable','This device does not support WebGL.');return}
/* iOS can drop the WebGL context under memory pressure: hold the action, let the browser restore it, re-warm; if it never comes back, carry on in 2D */
{const cvs=$('#v3');cvs.addEventListener('webglcontextlost',e=>{e.preventDefault();V3.lost=performance.now();resetInput()},false);
 cvs.addEventListener('webglcontextrestored',()=>{V3.lost=0;V3.needCompile=true;V3.pend=new Set();V3.gate={t0:0,ok:0}},false)}
 if(typeof depth153==='function')depth153(r);v3InstallSunFog(T);if(!MOB&&typeof installSoft70==='function')V3.soft70=installSoft70(T);r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.10;r.shadowMap.enabled=true;r.shadowMap.type=MOB?T.PCFShadowMap:T.PCFSoftShadowMap;V3.r=r;V3.cam=new T.PerspectiveCamera(72,1,1.5,16000);V3.cam.rotation.order='YXZ';
 const gc=document.createElement('canvas');gc.width=gc.height=128;const q=gc.getContext('2d');const gr=q.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.2,'rgba(255,255,255,.9)');gr.addColorStop(.5,'rgba(255,255,255,.25)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,128,128);V3.glowTex=new T.CanvasTexture(gc);
 V3.ready=true;setTimeout(()=>{try{soldLoad();heroLoad()}catch(_){}},600)}
function v3Quality(){const rm=resMode(),dp=window.devicePixelRatio||1,gp=gfxP();let pr=(rm===2?Math.min(Math.max(dp*1.5,2),4):rm===1?Math.min(dp,3):Math.min(dp,MOB?1.75:2))*Math.min(V3.drs||1,gp.ceil);pr=Math.round(pr*8)/8;pr=Math.min(pr,Math.sqrt((rm===2?16e6:11e6)/Math.max(1,W*H)));const mts=V3.r?V3.r.capabilities.maxTextureSize:4096;pr=Math.min(pr,mts/Math.max(1,W,H));if(MOB||I.touch)pr=Math.min(pr,Math.sqrt(([2.5e6,3.5e6,5e6,7e6,9e6,9e6][gfxLevel()])/Math.max(1,W*H)));return{pr:Math.max(.01,pr),shadow:Math.min(mts,(I.touch||MOB)?Math.min(2048,gp.shadow):gp.shadow),post:!V3.noPost&&S.set.post!==false&&!!THREE.EffectComposer&&!!THREE.UnrealBloomPass}}
function v3SetupPost(q){const T=THREE,r=V3.r;V3.comp=null;if(!q.post)return;try{let rt=null;if(r.capabilities.isWebGL2&&T.WebGLMultisampleRenderTarget){rt=new T.WebGLMultisampleRenderTarget(W*q.pr,H*q.pr,{format:T.RGBAFormat,type:T.HalfFloatType});let ms=4;try{const gl=r.getContext();ms=Math.min(MOB?2:4,gl.getParameter(gl.MAX_SAMPLES)||4)}catch(_){}rt.samples=ms}
 const c=new T.EffectComposer(r,rt||undefined);c.setPixelRatio(q.pr);c.setSize(W,H);/* v70 Tue perf: only the scene pass needs multisampling. EffectComposer cloned the MSAA target for its ping-pong buffer, so every full-screen post pass (AO composite, bloom add) also wrote 4 (phones 2) samples per pixel and paid a resolve. The second buffer is now a plain half-float target and the scene always renders into the MSAA one (v3Frame swaps back if a frame ended on an odd number of swaps). Same image (a full-screen pass writes identical samples), ~9% less 3D frame time on desktop, one fewer multisampled screen buffer in GPU memory on phones. */V3.msRT=null;if(rt){const ms=c.renderTarget2,pl=new T.WebGLRenderTarget(ms.width,ms.height,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,type:T.HalfFloatType});pl.texture.name='EffectComposer.rt1';c.renderTarget1.dispose();c.renderTarget1=pl;c.writeBuffer=pl;c.readBuffer=ms;V3.msRT=ms}V3.rp=new T.RenderPass(V3.scene,V3.cam);c.addPass(V3.rp);try{const aoP=v3AOSetup(q);if(aoP)c.addPass(aoP)}catch(e){console.warn('ao',e);V3.ao=null}if(typeof vol700Pass==='function')try{const vp=vol700Pass(q);if(vp)c.addPass(vp)}catch(e){console.warn('vol',e);V3.vol7=null}if(typeof blur70Pass==='function')try{const bp=blur70Pass();if(bp)c.addPass(bp)}catch(e){console.warn('blur',e);FX70.blur=null}V3.bloom=new T.UnrealBloomPass(new T.Vector2(W,H),.30,.40,.99);c.addPass(V3.bloom);/* one final pass = gamma + film grade + vignette + adaptive sharpen + dither. These used to be three passes, each writing a full-screen multisampled half-float target; folding them saves two of those per frame. Grading each of the 5 sharpen taps keeps the result identical to the old chain. */
 V3.sharp=new T.ShaderPass({uniforms:{...(typeof gradeU700==='function'?gradeU700():{}),tDiffuse:{value:null},px:{value:new T.Vector2(1/(W*q.pr),1/(H*q.pr))},city90:{value:0},blur98:{value:new T.Vector2()},motion79:{value:0},amt:{value:I.touch?.35:resMode()===2?.55:.45},on:{value:1},tm:{value:0},grn:{value:S.set.grain===false?0:.026},uLook64:{value:new T.Vector3(0,0,0)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:(typeof grade700==='function'?grade700:x=>x)(visual64GradeShader('uniform sampler2D tDiffuse;uniform vec2 px;uniform float amt;uniform float on;uniform float tm;uniform float grn;varying vec2 vUv;vec3 gr(vec2 u){vec3 c=LinearTosRGB(texture2D(tDiffuse,u)).rgb;c=mix(c,c*c*(3.-2.*c),.12);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,.98);c+=vec3(.024,.011,-.018)*smoothstep(.42,1.,l);c+=vec3(-.016,.004,.02)*(1.-smoothstep(0.,.38,l));float v=1.-smoothstep(.3,.98,length(u-.5)*1.32);c*=mix(.90,1.,v);return clamp(c,0.,1.);}void main(){float al=texture2D(tDiffuse,vUv).a;vec3 c=gr(vUv),o=c;if(on>.5){vec3 n=gr(vUv+vec2(0.,px.y)),s=gr(vUv-vec2(0.,px.y)),e=gr(vUv+vec2(px.x,0.)),w=gr(vUv-vec2(px.x,0.));vec3 mn=min(c,min(min(n,s),min(e,w))),mx=max(c,max(max(n,s),max(e,w)));vec3 a=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(1e-4)),0.,1.));vec3 wt=a*(-1./mix(10.,7.,amt));o=clamp((c+(n+s+e+w)*wt)/(1.+4.*wt),0.,1.);}float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float gn=fract(sin(dot(floor(gl_FragCoord.xy*.75)+fract(tm*7.13)*vec2(97.,61.),vec2(12.9898,78.233)))*43758.5453)-.5;float lo=dot(o,vec3(.299,.587,.114));o+=gn*grn*(1.-abs(lo*2.-1.)*.7);gl_FragColor=vec4(clamp(o+(dn-.5)/255.,0.,1.),al);}'))});c.addPass(V3.sharp);try{V3.tfx=tfxMakePass(T);if(V3.tfx)c.addPass(V3.tfx)}catch(_){V3.tfx=null}
 V3.fxaa=null;if(!rt&&T.FXAAShader){const fx=new T.ShaderPass(T.FXAAShader);fx.uniforms.resolution.value.set(1/(W*q.pr),1/(H*q.pr));c.addPass(fx);V3.fxaa=fx}V3.comp=c}catch(e){console.warn(e);V3.comp=null;V3.noPost=true}}
/* compile for the target we actually draw into: with post-processing on, materials render to a linear render target, so a compile against the screen built the wrong shader variant and every material recompiled again mid-play */
function v3Compile(sc,cam){const r=V3.r;if(!r||!sc||!cam)return;let rt=null;try{if(v3Quality().post){rt=V3._crt||(V3._crt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType}))}}catch(_){rt=null}const prev=r.getRenderTarget();try{r.setRenderTarget(rt);r.compile(sc,cam)}finally{r.setRenderTarget(prev)}}
function v3ResizePost(q){const c=V3.comp;try{v3AOResize(q);const be=V3.bloom?V3.bloom.enabled:true;if(c._pixelRatio!==q.pr)c.setPixelRatio(q.pr);if(c._width!==W||c._height!==H)c.setSize(W,H);if(V3.bloom)V3.bloom.enabled=be;if(V3.sharp)V3.sharp.uniforms.px.value.set(1/(W*q.pr),1/(H*q.pr));if(V3.fxaa)V3.fxaa.uniforms.resolution.value.set(1/(W*q.pr),1/(H*q.pr))}catch(e){v3DisposePost();v3SetupPost(q)}}
function v3DisposePost(){const c=V3.comp;if(!c)return;V3.comp=null;const seen=new Set();const free=o=>{if(!o||seen.has(o))return;seen.add(o);try{o.dispose&&o.dispose()}catch(_){}};if(typeof volFree700==='function')volFree700();const ao=V3.ao;if(ao){free(ao.drt);free(ao.art);free(ao.om);free(ao.aoM);if(ao.qs)ao.qs.traverse(o=>free(o.geometry));V3.ao=null}free(c.renderTarget1);free(c.renderTarget2);for(const p of [...(c.passes||[]),c.copyPass]){if(!p)continue;free(p);free(p.material);for(const m of p.separableBlurMaterials||[])free(m);for(const k of ['materialHighPassFilter','compositeMaterial','materialCopy','basic'])free(p[k])}V3.msRT=V3.rp=V3.bloom=V3.sharp=V3.fxaa=V3.tfx=null}

const v3c=h=>new THREE.Color(h).convertSRGBToLinear();
const V3M={};function v3Mat(col,o){const k=col+JSON.stringify(o||0);if(V3M[k])return V3M[k];const T=THREE;o=o||{};let m;col=v3c(col);
 if(o.basic)m=new T.MeshBasicMaterial({color:col,transparent:!!o.op,opacity:o.op||1,blending:o.add?T.AdditiveBlending:T.NormalBlending,depthWrite:!o.op,side:o.ds?T.DoubleSide:T.FrontSide,toneMapped:false});
 else m=new T.MeshStandardMaterial({envMapIntensity:.55,color:col,roughness:o.rough??(o.shiny?.22:.84),metalness:o.metal??(o.shiny?.45:0),emissive:o.em?v3c(o.em):v3c('#000'),flatShading:o.flat!==false,side:o.ds?T.DoubleSide:T.FrontSide,transparent:!!o.op,opacity:o.op||1});return V3M[k]=m}
/* Boulder mesh (v66): a finer icosahedron (detail 3) displaced by layered smooth noise so the silhouette reads as weathered stone, with a
   flattened underside that sits on the ground. Shared corners are displaced together (no cracks). The sphere is non-indexed, so plain
   computeVertexNormals() gave every triangle a flat normal; here each normal is blended 65% toward the smooth per-corner average -
   soft chiselled facets instead of hard ones. Visual only: rock collision is the 2D radius and is unchanged. */
function v3RockGeo(){const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position,r=mulberry(9),seen={},key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();
 const disp=(x,y,z)=>1+.11*Math.sin(x*3.1+y*1.7+.4)+.07*Math.sin(z*5.3-x*2.2+1)+.045*Math.sin(y*7.9+z*4.1)+.03*Math.sin(x*11.3-z*9.7);
 for(let i=0;i<p.count;i++){const k=key(i);let v=seen[k];if(!v){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=disp(x,y,z)*(.97+r()*.06);let ny=y*f;if(ny<-.32)ny=-.32+(ny+.32)*.25;v=seen[k]=[x*f,ny,z*f]}p.setXYZ(i,v[0],v[1],v[2])}
 g.computeVertexNormals();const n=g.attributes.normal,acc={};for(let i=0;i<p.count;i++){const k=key(i),a=acc[k]||(acc[k]=[0,0,0]);a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}
 const t=new THREE.Vector3(),s=new THREE.Vector3();for(let i=0;i<p.count;i++){const a=acc[key(i)];s.set(a[0],a[1],a[2]).normalize();t.set(n.getX(i),n.getY(i),n.getZ(i)).lerp(s,.65).normalize();n.setXYZ(i,t.x,t.y,t.z)}
 n.needsUpdate=true;return g}
const V3G={};function v3Geo(k){if(V3G[k])return V3G[k];const T=THREE;let g;switch(k){case'box':g=new T.BoxGeometry(1,1,1);break;case'cyl':g=new T.CylinderGeometry(1,1,1,16);break;case'cyl6':g=new T.CylinderGeometry(1,1,1,6);break;case'cone':g=new T.ConeGeometry(1,1,14);break;case'cone4':g=new T.ConeGeometry(1,1,4);break;case'sph':g=new T.IcosahedronGeometry(1,2);break;case'sphs':g=new T.SphereGeometry(1,28,18);break;case'pad101':g=new T.RingGeometry(.93,1,40);break;case'rock':{g=v3RockGeo();break}}return V3G[k]=g}
function v3SkyCols(act){if(act.dark)return['#02050e','#16233a','#0a1020','#9ab8ff'];switch(act.base){case 3:return['#120c16','#3e3038','#1a1416','#ff9a6a'];case 2:return['#6f98c2','#e6eef6','#c8d6e2','#fff6e8'];case 1:return['#3f86d4','#f0dcb8','#c8a878','#fff0d0'];default:return['#3a84d8','#cfe4f2','#9ab87a','#fff4e0']}}
const V3_GRASS={0:1,4:.8,6:.9,8:1,9:.45,10:1,11:.8,12:.35,13:.9,14:.4,16:1,17:.85,15:.25};
function v3SkyMat(top,hz,bot,sun,sunDir,night){return new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:v3c(top)},hz:{value:v3c(hz)},bot:{value:v3c(bot)},sun:{value:v3c(sun)},sd:{value:sunDir},night:{value:night?1:0}},
 vertexShader:'varying vec3 vD;void main(){vD=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}',
 fragmentShader:'uniform vec3 top,hz,bot,sun,sd;uniform float night;varying vec3 vD;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=y>0.?mix(hz,top,pow(y,.48)):mix(hz,bot,pow(-y,.35));float s=max(dot(d,sd),0.);c+=sun*(pow(s,900.)*6.+pow(s,60.)*.35+pow(s,6.)*.12)*(1.-night*.7);float halo105=pow(s,18.)*(1.-night)*smoothstep(-.04,.18,y);c+=sun*halo105*(.082+.052*smoothstep(.03,.29,y));if(night>.5&&y>0.){vec3 q=floor(d*420.);float st=step(.9985,h(q));c+=vec3(st)*(.6+.4*h(q+1.))*smoothstep(0.,.3,y);}gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'})}
function v3CloudTex(storm){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');const r=mulberry(storm?11:7);for(let i=0;i<(storm?190:95);i++){const px=r()*1024,py=r()*1024,rad=40+r()*120;for(const ox of[-1024,0,1024])for(const oy of[-1024,0,1024]){const g=x.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,rad);const a=storm?.22:.14;g.addColorStop(0,storm?`rgba(40,34,44,${a*2})`:`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(px+ox-rad,py+oy-rad,rad*2,rad*2)}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;/* the cloud deck is viewed almost edge-on toward the horizon; anisotropic filtering stops it smearing into a flat haze */try{t.anisotropy=v3Aniso()}catch(_){}return t}
function grassClumpGeo(nb){const P=[],N=[],r=mulberry(9);for(let b=0;b<nb;b++){const a=r()*TAU,rad=r()*.42,bx=Math.cos(a)*rad,bz=Math.sin(a)*rad,fa=r()*TAU,w=.07+r()*.06,h=.55+r()*.45,lean=.15+r()*.35,la=a+(r()-.5)*1.2,lx=Math.cos(la)*lean,lz=Math.sin(la)*lean,px=-Math.sin(fa),pz=Math.cos(fa);
  const pts=[[0,1],[.55,.62],[1,0]];const row=pts.map(([t,ww])=>{const y=t*h,c=t*t;return[bx+lx*c,y,bz+lz*c,ww*w]});
  const v=(i,sgn)=>{const q=row[i];return[q[0]+px*q[3]*sgn,q[1],q[2]+pz*q[3]*sgn]};const nx=lx*.5,nz=lz*.5;
  const quad=(i)=>{const A=v(i,-1),B=v(i,1),C=v(i+1,-1),D=v(i+1,1);P.push(...A,...B,...C,...B,...D,...C)};quad(0);const A=v(1,-1),B=v(1,1),C=row[2];P.push(...A,...B,C[0],C[1],C[2]);
  for(let k=0;k<9;k++)N.push(nx,1,nz)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g}
const GRASS_CELLS=8;
/* Hide grass tiles that cannot show a single blade this frame. Tiles wrap around U.uCam exactly like the vertex shader does, so each tile is tested at its wrapped spot and its neighbours one window away (a tile can straddle the wrap seam); a tile stays visible if any copy is inside the fade radius and touches the camera frustum. Conservative: radius covers the tile corners plus the tallest, most-swayed blade. */
function v3GrassCull(gr,cam){const u=gr.userData;if(!u.cells)return;const T=THREE,U=u.U,S=U.uSize.value,c=U.uCam.value,F=u.fr||(u.fr=new T.Frustum()),M=u.pm||(u.pm=new T.Matrix4()),sp=u.sp||(u.sp=new T.Sphere());
 cam.updateMatrixWorld();M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);F.setFromProjectionMatrix(M);
 for(const k of u.cells){const bx=((k.x-c.x+S/2)%S+S)%S-S/2+c.x,bz=((k.z-c.z+S/2)%S+S)%S-S/2+c.z;let vis=false;
  for(let ox=-1;ox<=1&&!vis;ox++)for(let oz=-1;oz<=1&&!vis;oz++){const x=bx+ox*S,z=bz+oz*S;if(Math.hypot(x-c.x,z-c.z)>820+k.r)continue;sp.center.set(x,5,z);sp.radius=k.r;vis=F.intersectsSphere(sp)}
  k.m.visible=vis}}
// Reuse two contact points across all instanced tiles. No per-blade CPU updates.
function contacts116(U,g,off){
 const trail=U.trail116.value,other=U.other116.value,p=g.P,now=g.t;
 const dt=now-U.touchTime116;
 const reset=!(dt>=0&&dt<=.18)||U.era116!==g.tf?.era||Math.abs(p.x-trail.x)+Math.abs(p.y-trail.y)>150;
 U.touchTime116=now;U.era116=g.tf?.era;
 if(off||reset){trail.set(p.x,p.y,0);other.set(0,0,0);return}
 const d=Math.hypot(p.x-trail.x,p.y-trail.y);
 const follow=1-Math.exp(-dt*6);
 trail.x+=(p.x-trail.x)*follow;trail.y+=(p.y-trail.y)*follow;
 const strength=U.step145.value.z;
 trail.z+=(Math.min(d/32,1)*strength*.72-trail.z)*(1-Math.exp(-dt*(strength?9:4)));
 let target=null,near=360*360;
 for(const e of g.en||[]){
  if(e.dead||e.type!=='trooper'||e.z>15||e.cloak)continue;
  const r=(p.x-e.x)**2+(p.y-e.y)**2;
  if(r<near){near=r;target=e}
 }
 if(target){
  if(Math.hypot(other.x-target.x,other.y-target.y)>75)other.z=0;
  other.x=target.x;other.y=target.y
 }
 other.z+=((target?VIS64.strength.value*.88*(1-near/129600):0)-other.z)*(1-Math.exp(-dt*12))
}
function v3Grass(sc,g,act,density){const T=THREE,L=g.L;const n=Math.round((I.touch?5000:11000*((typeof gfxP==='function'&&gfxP().gd)||1))*density);if(n<200)return null;const geo=grassClumpGeo(I.touch?5:7);
 const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.92,side:T.DoubleSide,envMapIntensity:.3});const U={trail116:{value:new T.Vector3()},other116:{value:new T.Vector3()},step145:{value:new T.Vector3()},wind75:SHOW77.wind,uV64:VIS64.strength,uCam:{value:new T.Vector3()},uT:{value:0},uSize:{value:1700},uNo:{value:new T.Vector4(-1e6,-1e6,-1e6,-1e6)},uSea:{value:new T.Vector2(-1e6,-1e6)}};
 mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader='uniform float uV64;varying float vGh,vWind71;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=mix(.38,1.12,smoothstep(0.,1.,vGh));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.1,.82),smoothstep(.65,1.,vGh)*.6);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.299,.587,.114))),diffuseColor.rgb,.84);diffuseColor.rgb*=1.+uV64*(vWind71*.15+.10)*vGh;diffuseColor.rgb*=1.-.23*uV64*(1.-smoothstep(.0,.45,vGh));');sh.vertexShader='uniform vec3 step145,trail116,other116;uniform float uV64,wind75;varying float vWind71;uniform vec3 uCam;uniform float uT,uSize;uniform vec4 uNo;uniform vec2 uSea;varying float vGh;\n'+sh.vertexShader.replace('#include <project_vertex>',`vec3 tr=transformed;vGh=position.y;vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;vec2 w=mod(o.xz-uCam.xz+uSize*.5,uSize)-uSize*.5+uCam.xz;float dist=length(w-uCam.xz);float hide=step(uNo.x,w.x)*step(w.x,uNo.z)*step(uNo.y,w.y)*step(w.y,uNo.w)+step(uSea.x,w.y)*step(w.y,uSea.y);float sc=(1.-smoothstep(560.,820.,dist))*(1.-min(hide,1.));vec4 mvPosition=instanceMatrix*vec4(tr*sc,1.);mvPosition.xz+=w-o.xz;float gy=position.y*position.y;float gw=sin(uT*1.7+w.x*.031+w.y*.019)+.45*sin(uT*3.3+w.x*.09);vWind71=sin(dot(w,vec2(.006,.009))-uT*1.25);gw+=vWind71*uV64*(.85+wind75*.84);mvPosition.x+=gw*gy*sc*1.6;mvPosition.z+=(cos(uT*1.3+w.y*.027)*.9+wind75*vWind71*.65)*gy*sc;vec2 away145=w-step145.xy;
 // The tip trails the wind and bends more than the root.
 float gust52=gy*sc*wind75*uV64;
 mvPosition.y-=gust52*abs(gw)*.58;
 mvPosition.xz+=vec2(.83,-.51)*gust52*(1.+vWind71)*1.32;
 float r145=dot(away145,away145);
 if(r145<2025.&&step145.z>0.){
  float press145=step145.z*gy*sc*(1.-smoothstep(121.,2025.,r145));
  mvPosition.xz+=away145*(7.5*inversesqrt(max(9.,r145)))*press145;
  mvPosition.y*=1.-.54*press145;
 }
 if(sc>0.&&gy>0.&&(trail116.z>.01||other116.z>.01)){
  vec2 a116=w-trail116.xy,b116=w-other116.xy;
  float ca116=trail116.z*(1.-smoothstep(45.,1720.,dot(a116,a116)));
  float cb116=other116.z*(1.-smoothstep(60.,1800.,dot(b116,b116)));
  float load116=max(ca116,cb116)*sc*gy;
  mvPosition.xz+=(ca116>cb116?a116:b116)*load116*.37;
  mvPosition.y*=1.-.64*load116;
  // Relax outward from the wake as the player leaves, with a crosswind on the tips.
  vec2 wake144=step145.xy-trail116.xy;
  float wakeSq144=dot(wake144,wake144);
  if(wakeSq144>1.&&ca116>.01&&uV64>.5&&dist<240.){
   vec2 along144=wake144*inversesqrt(wakeSq144);
   vec2 lateral144=vec2(-along144.y,along144.x);
   float bank144=clamp(dot(a116,lateral144)*.078,-1.,1.);
   float relax144=ca116*(1.-ca116)*gy*sc;
   mvPosition.xz+=(lateral144*(bank144*8.+vWind71*wind75*2.)-along144*3.)*relax144;
   mvPosition.y+=gy*relax144*1.8;
  }
 }
 mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)};
 const d=new T.Object3D(),r=mulberry(31);const vc=Array.isArray(act.veg)?act.veg:['#5a9a3a','#3d7a2a'];const ca=v3c(vc[0]),cb=v3c(vc[1]),cg=v3c(act.bg[1]);
 /* same blades, same random sequence as before, but bucketed into GRASS_CELLS x GRASS_CELLS tiles so whole tiles outside the view or past the fade radius can be skipped (v3GrassCull) instead of running the vertex shader for every blade every frame */
 const C=GRASS_CELLS,cw=1700/C,cells=[];for(let i=0;i<C*C;i++)cells.push([]);
 for(let i=0;i<n;i++){d.position.set(r()*1700,0,r()*1700);d.rotation.set(0,r()*6.3,(r()-.5)*.12);const h=3.2+r()*r()*7,wd=2.2+r()*2.4;d.scale.set(wd,h,wd);d.updateMatrix();const col=ca.clone().lerp(cb,r()).lerp(cg,r()*.45).multiplyScalar(.55+r()*.25);const cx=Math.min(C-1,Math.floor(d.position.x/cw)),cz=Math.min(C-1,Math.floor(d.position.z/cw));cells[cz*C+cx].push(d.matrix.clone(),col)}
 const m=new T.Group();m.userData.U=U;m.userData.cells=[];
 cells.forEach((list,ci)=>{const k=list.length/2;if(!k)return;const im=new T.InstancedMesh(geo,mat,k);for(let j=0;j<k;j++){im.setMatrixAt(j,list[2*j]);im.setColorAt(j,list[2*j+1])}im.frustumCulled=false;m.add(im);m.userData.cells.push({m:im,x:(ci%C+.5)*cw,z:(Math.floor(ci/C)+.5)*cw,r:cw*Math.SQRT1_2+16})});
 sc.add(m);if(L.lm&&LM[L.lm.type]&&LM[L.lm.type].w){const lm=L.lm,d2=LM[lm.type];U.uNo.value.set(lm.x-d2.w/2-30,lm.y-d2.h/2-30,lm.x+d2.w/2+30,lm.y+d2.h/2+30)}if(L.sea)U.uSea.value.set(L.sea.side==='top'?-9999:L.h-L.sea.h-20,L.sea.side==='top'?L.sea.h+20:9999);return m}
function v3Horizon(sc,g,act,B){const L=g.L,r=mulberry(77+g.m.act),cxm=L.w/2,czm=L.h/2,R0=Math.max(L.w,L.h)*.55+2600;const gnd=act.gnd,b=act.base;
 const mesa=['pampa','outback'].includes(gnd)||gnd===1,dune=gnd==='sahara'||gnd==='sahel',snow=b===2,dark=b===3;const col=dark?'#2a2226':snow?'#e8eef4':mesa?act.rock2:dune?'#e0b878':gnd==='autumn'?'#7a6a4a':'#58705a';
 for(let i=0;i<64;i++){const a=i/64*TAU+r()*.08,R=R0+r()*1600,x=cxm+Math.cos(a)*R,z=czm+Math.sin(a)*R;const s=500+r()*800,h=dune?s*.3:mesa?s*.5:s*(.55+r()*.6);
  if(dune)B.sph(s*1.4,h,s,x,0,z,{ry:a,col});else if(mesa)B.cyl(s*.9,h,x,0,z,{col:i%2?col:act.rock});else{B.cone(s,h,x,0,z,{ry:r()*6,col:i%3?col:'#48604c'});if(!dark&&(snow||h>1150))B.cone(s*.32,h*.32,x,h*.68,z,{col:'#f4f8fb'})}}}

/* static batches: one draw call per primitive type */
function v3FarShadows(sc,L,act,storm,night){const T=THREE,sd=V3.sunDir,hl=Math.hypot(sd.x,sd.z)||1,dx=-sd.x/hl,dz=-sd.z/hl,k=hl/Math.max(.2,sd.y),ang=Math.atan2(-dz,dx);
 const items={t:[],r:[]},st=act.tree;
 for(const q of L.rocks){if(q.inv)continue;const R=q.r,isTree=q.jt||st!=='none'&&(Math.floor(q.x*7+q.y*3))%100<(act.treeP??.6)*100;
  if(isTree){const h=st==='scrub'||st==='mulga'||st===1?R*.9:st===2?R*2.9:st==='cypress'?R*2.8:st==='palm'?R*2.1:st==='acacia'?R*1.75:R*2;const w=st==='cypress'?R*.9:R*1.9;items.t.push([q.x,q.y,h*k+w*.6,w,-w*.12])}
  else{const h=R*.8,w=R*1.8;items.r.push([q.x,q.y,h*k+w,w*.95,-w*.45])}}
 /* shapes are drawn in the shader from the quad's uv (u runs away from the sun): tree = thin trunk line + crown, rock = soft footprint */
 const op=night?.18:storm?.24:.38,uC={value:V3.sun.target.position},uR={value:V3.sun.shadow.camera.right||820};const geo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(.5,0,0);
 const m4=new T.Matrix4(),qt=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ang),pos=new T.Vector3(),scl=new T.Vector3();
 for(const kk of['t','r']){const list=items[kk];if(!list.length)continue;
  const mat=new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});mat.userData.uR=uR;if(kk==='t')mat.defines={FS_TREE:1};
  mat.onBeforeCompile=sh=>{sh.uniforms.uC=uC;sh.uniforms.uR=uR;sh.vertexShader='varying vec2 vFW;varying vec2 vSU;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vec4 fw=modelMatrix*instanceMatrix*vec4(transformed,1.0);vFW=fw.xz;vSU=uv;');
   sh.fragmentShader='varying vec2 vFW;varying vec2 vSU;uniform vec3 uC;uniform float uR;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
 float fsA;
 #ifdef FS_TREE
  float tr=(1.0-smoothstep(.025,.06,abs(vSU.y-.5)))*step(.06,vSU.x)*(1.0-smoothstep(.5,.6,vSU.x))*.7;
  float cr=1.0-smoothstep(.45,1.0,length(vec2((vSU.x-.73)/.27,(vSU.y-.5)/.5)));fsA=max(tr,cr);
 #else
  fsA=1.0-smoothstep(.4,1.0,length((vSU-.5)*2.0));
 #endif
 gl_FragColor.a*=fsA*smoothstep(uR*.78,uR*.98,distance(vFW,uC.xz));`)};
  const im=new T.InstancedMesh(geo,mat,list.length);list.forEach(([x,z,len,w,back],i)=>{pos.set(x+dx*back,1.2,z+dz*back);scl.set(len,1,w);m4.compose(pos,qt,scl);im.setMatrixAt(i,m4)});
  im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;im.renderOrder=2;/* after the ground overlays */im.castShadow=im.receiveShadow=false;im.userData.farSh=1;sc.add(im)}}
function v3Batch(){const items={};const dummy=new THREE.Object3D();
 const add=(type,w,h,d,x,y,z,o)=>{o=o||{};(items[type]=items[type]||[]).push([w,h,d,x,y,z,o])};
 return{box:(w,h,d,x,y,z,o)=>add('box',w,h,d,x,y,z,o),cyl:(r,h,x,y,z,o)=>add('cyl',r,h,r,x,y,z,o),cone:(r,h,x,y,z,o)=>add('cone',r,h,r,x,y,z,o),cone4:(r,h,x,y,z,o)=>add('cone4',r,h,r,x,y,z,o),sph:(rx,ry,rz,x,y,z,o)=>add('sph',rx,ry,rz,x,y,z,o),rock:(rx,ry,rz,x,y,z,o)=>add('rock',rx,ry,rz,x,y,z,o),
  build(scene){const out=[];for(const type in items){const L=items[type];const geo=v3Geo(type);const shiny=type==='box'?null:null;const tx=v3TexFor(type);const smooth=type==='sph'||type==='rock';const mesh=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:0xffffff,map:tx,bumpMap:tx,bumpScale:smooth?1.2:.4,flatShading:!smooth,roughness:.9,metalness:0,envMapIntensity:.5}),L.length);
   L.forEach(([w,h,d,x,y,z,o],i)=>{const half=type==='sph'||type==='rock'?0:h/2;dummy.position.set(x,o.center?y:y+half,z);dummy.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');const sw=type==='box'?w:w,sd=type==='box'?d:d;dummy.scale.set(sw,h,sd);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,v3c(o.col||'#888'))});
   mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);mesh.material.userData.type=type;if(type==='rock')v3RealRock(mesh.material);else if(type==='box'||type==='cone4')visual64WrapMaterial(mesh.material,.17,.38);(V3.batchMats=V3.batchMats||[]).push(mesh.material);out.push(mesh)}return out}}}
const v3Tiles={};function v3Tile(act){const key=typeof act.gnd==='number'?'n'+act.gnd:act.gnd;const kk=key+act.bg[1];if(v3Tiles[kk])return v3Tiles[kk];landGround(act.gnd);const t=landTiles[key];const c=document.createElement('canvas');c.width=t.width;c.height=t.height;const x=c.getContext('2d');x.fillStyle=act.bg[1];x.fillRect(0,0,c.width,c.height);x.drawImage(t,0,0);return v3Tiles[kk]=c}
/* v49: free the previous mission's GPU memory. Every mission build left the old scene's geometries, materials and
   textures on the GPU (+~140 geometries / +~22 textures per mission) until iOS killed the app. Shared/cached assets are
   only released from the GPU and re-upload by themselves on next use; textures with no CPU copy (render targets) are skipped. */
function v3FreeScene(sc){if(!sc)return;const a88=sc.userData?.mirror88;if(a88){a88.rt?.dispose();a88.tex.value=null;a88.rt=null;delete sc.userData.mirror88}if(V3.solar142?.scene===sc)V3.solar142=null;if(V3.scene===sc){V3.air170=null;AIR170.last=null}const geos=new Set(),mats=new Set(),texs=new Set(),sks=new Set(),instances=new Set();
 sc.traverse(o=>{if(o.isInstancedMesh&&o.dispose)instances.add(o);if(o.geometry)geos.add(o.geometry);const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x&&mats.add(x));if(o.skeleton)sks.add(o.skeleton)});
 const addT=v=>{if(v&&v.isTexture&&v.image&&(v.image.data||v.image.width||v.image.naturalWidth||(typeof ImageBitmap!=='undefined'&&v.image instanceof ImageBitmap)))texs.add(v)};
 for(const m of mats){for(const k in m)addT(m[k]);if(m.uniforms)for(const k in m.uniforms)addT(m.uniforms[k]&&m.uniforms[k].value)}
 if(sc.background&&sc.background.isTexture)addT(sc.background);texs.delete(sc.environment);
 for(const x of instances)try{x.dispose()}catch(_){}for(const x of geos)try{x.dispose()}catch(_){}for(const x of mats)try{x.dispose()}catch(_){}for(const x of texs)try{x.dispose()}catch(_){}for(const x of sks)try{x.dispose&&x.dispose()}catch(_){}}
/* v65 realism pass: ground macro variation, rock weathering, soft weather particles */
const V3_RNOISE='float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1,0)),f.x),mix(rh(i+vec2(0,1)),rh(i+vec2(1,1)),f.x),f.y);}float rf(vec2 p){return rn(p)*.55+rn(p*2.13+7.1)*.3+rn(p*4.71+3.3)*.15;}';
function v3RealGround(m){m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 vRW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvRW=(modelMatrix*vec4(transformed,1.)).xz;');
 sh.fragmentShader='varying vec2 vRW;\n'+V3_RNOISE+'\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float a=rf(vRW/1100.),b=rf(vRW/260.+19.),c=rn(vRW/55.);vec3 d=diffuseColor.rgb;d*=mix(.74,1.1,a)*mix(.9,1.06,b)*mix(.95,1.04,c);d=mix(d,d*vec3(1.1,1.02,.78),smoothstep(.55,.85,b)*.55);d=mix(d,d*vec3(.82,.86,.8),(1.-smoothstep(.2,.6,a))*.5);diffuseColor.rgb=mix(vec3(dot(d,vec3(.299,.587,.114))),d,.86);}')};m.customProgramCacheKey=()=>'rg65';return visual64WrapMaterial(m,.17,1)}
function v3RealRock(m){m.onBeforeCompile=sh=>{sh.uniforms.uTop={value:V3.rockTop||new THREE.Color(.45,.42,.35)};sh.vertexShader='varying vec3 vRP,vRN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{mat4 mm=modelMatrix;\n#ifdef USE_INSTANCING\nmm=mm*instanceMatrix;\n#endif\nvRP=(mm*vec4(transformed,1.)).xyz;mat3 basis=mat3(mm);vec3 n0=objectNormal/ max(vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])),vec3(0.000001));vRN=normalize(basis*n0);}');
 sh.fragmentShader='uniform vec3 uTop;varying vec3 vRP,vRN;\n'+V3_RNOISE+'\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec3 n=normalize(vRN);float v=rf(vRP.xz/38.+vRP.y/50.),s=rn(vRP.xy/9.+vRP.zy/11.);vec3 d=diffuseColor.rgb*1.25*mix(.78,1.15,v)*mix(.9,1.08,s);float up=smoothstep(.35,.85,n.y)*smoothstep(.3,.7,rf(vRP.xz/24.+5.));d*=1.-.14*uV64*(1.-smoothstep(.18,.65,s))*(1.-up);d=mix(d,uTop*.85,up*.55);d*=mix(.62,1.,smoothstep(-.2,.35,n.y)*.6+.4);diffuseColor.rgb=d;}')};m.customProgramCacheKey=()=>'rr56';m.roughness=.86;return visual64WrapMaterial(m,.19,.62)}
function v3WxTex(snow){const k=snow?'wxS':'wxR';if(V3[k])return V3[k];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');
 if(snow){const g=x.createRadialGradient(16,16,0,16,16,15);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)}
 else{const g=x.createLinearGradient(0,0,0,32);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(15,0,2,32)}
 const t=new THREE.CanvasTexture(c);t.userData={keep:true};return V3[k]=t}
function v3SetEnv(sc,rt){try{if(V3.envRT&&V3.envRT!==rt)V3.envRT.dispose()}catch(_){}V3.envRT=rt;sc.environment=rt.texture}
function v3Build(g){const T=THREE,L=g.L,act=ACTS[g.m.act];try{if(V3.scene&&V3.scene!==V3.freed){v3FreeScene(V3.scene);V3.freed=null;V3.r&&V3.r.renderLists&&V3.r.renderLists.dispose()}}catch(e){console.warn('free',e)}assetMap44();if(typeof pbr69Reset==='function')pbr69Reset();const sc=new T.Scene();V3.shEvery=0;if(V3.r)V3.r.shadowMap.autoUpdate=true;V3.scene=sc;V3.g=g;V3.physics65=null;if(V3.r)V3.r.toneMappingExposure=1.10;V3.hemiI0=null;V3.sunI0=null;V3.inDark=0;V3.solar142=null;V3.world52=null;V3.detail521=null;V3.detailChunks521=[];V3.dyn=new Map();V3.seen70?.clear();V3.archive70=null;V3.corpses=[];V3.batchMats=[];V3.treeList=[];V3.palmList=null;V3.under=null;V3.outer=null;V3.riv=null;V3.river=null;V3.procTrees=null;V3.herd=null;V3.rope=null;
 const [sk,hz,gr,sunc]=v3SkyCols(act);const storm=act.base===3,night=!!act.dark;
 V3.sunDir=new T.Vector3(-.55,.72,-.42).normalize();if(storm)V3.sunDir.set(-.3,.5,-.8).normalize();if(act.base===1)V3.sunDir.set(-.5,.62,-.6).normalize();V3.colSun=g.m&&g.m.lm==='colosseum'&&!storm&&!night;if(V3.colSun)V3.sunDir.set(-.45,.62,.64).normalize();/* v66: late sun over the Colosseum, low from the south-west so the arena-facing arcades catch it and their recesses stay dark */
 const sky=new T.Mesh(new T.SphereGeometry(8000,48,24),v3SkyMat(sk,hz,gr,sunc,V3.sunDir,night));sky.renderOrder=-10;sky.frustumCulled=false;sc.add(sky);V3.sky=sky;sc.background=v3c(hz);
 v3SetSunFog(V3.sunDir,sunc,night?0:storm?.08:.3);sc.fog=new T.FogExp2(v3c(hz),night?.00042:storm?.0005:act.base===1?.00015:act.base===2?.00024:.00019);
 try{const es=new T.Scene(),em=new T.Mesh(new T.SphereGeometry(100,32,16),v3SkyMat(sk,hz,gr,sunc,V3.sunDir,night));es.add(em);const pm=new T.PMREMGenerator(V3.r);v3SetEnv(sc,pm.fromScene(es,.04));pm.dispose();em.geometry.dispose();em.material.dispose()}catch(e){}
 V3.hemi=new T.HemisphereLight(v3c(sk),v3c(gr),night?.34:storm?.48:.68);sc.add(V3.hemi);
 const q=v3Quality();const sun=new T.DirectionalLight(v3c(sunc),night?.4:storm?.9:2.3);sun.castShadow=true;sun.shadow.mapSize.set(q.shadow,q.shadow);const sca=sun.shadow.camera;sca.left=-820;sca.right=820;sca.top=820;sca.bottom=-820;sca.near=10;sca.far=4600;sun.shadow.bias=-.00035;sun.shadow.normalBias=.65;sun.shadow.radius=2.5;sc.add(sun);sc.add(sun.target);V3.sun=sun;if(V3.colSun){sun.color.set(v3c('#ffc58a'));sun.intensity*=1.12;V3.hemi.intensity*=.62}
 V3.amb=new T.AmbientLight(0xffffff,night?.06:.09);sc.add(V3.amb);
 if(act.base>=3||act.dark){if(!V3.flash){const fl=new T.SpotLight(0xfff2d0,2.2,1500,.5,.55,1.2);V3.cam.add(fl);fl.position.set(0,0,0);fl.target.position.set(0,-.15,-1);V3.cam.add(fl.target);V3.flash=fl}}else if(V3.flash){V3.cam.remove(V3.flash);V3.flash=null}
 sc.add(V3.cam);V3.mlight=new T.PointLight(0xffc880,0,420,2);sc.add(V3.mlight);V3.blight=new T.PointLight(0xffa040,0,900,2);V3.blight.position.set(L.w/2,-500,L.h/2);sc.add(V3.blight);V3.clight=new T.PointLight(0xdfe8ff,0,320,2);sc.add(V3.clight);
 if(!night){const ct=v3CloudTex(storm);ct.repeat.set(5,5);const cl=new T.Mesh(new T.PlaneGeometry(26000,26000),new T.MeshBasicMaterial({map:ct,transparent:true,depthWrite:false,fog:false,opacity:storm?.95:.8,toneMapped:false}));cl.rotation.x=Math.PI/2;cl.position.set(L.w/2,storm?900:1800,L.h/2);cl.renderOrder=-5;sc.add(cl);V3.clouds=cl}else V3.clouds=null;
 V3.waters=[];
 const tile=v3Tile(act);const GW=L.w+9000,GH=L.h+9000;const gt=new T.CanvasTexture(tile);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(GW/512,GH/512);gt.anisotropy=v3Aniso();gt.encoding=T.sRGBEncoding;
 const ground=new T.Mesh(new T.PlaneGeometry(GW,GH),v3RealGround(new T.MeshStandardMaterial({map:gt,bumpMap:gt,bumpScale:1.4,roughness:.96,metalness:0,envMapIntensity:.45})));V3.rockTop=v3c(act.bg[1]);ground.rotation.x=-Math.PI/2;ground.position.set(L.w/2,0,L.h/2);ground.receiveShadow=true;sc.add(ground);V3.ground=ground;
 // bounds: v82 the glowing edge fence is gone (it read as a white wall at the map edge); the edge still blocks movement in code

 const B=v3Batch(),BT=v3Batch();
 /* v66 (7/7) far shadows: live sun shadows only reach ~820 units around the view, so further trees and boulders floated and their shadows
    popped in. Each one also gets a soft ground shadow stretched away from the sun by its height (tree: trunk line + crown, rock: its
    footprint). Two instanced meshes (2 draw calls); the shader fades them in only beyond the live shadow range, so there is no double shadow. */
 guard('farShadows',()=>v3FarShadows(sc,L,act,storm,night));
 // trees + rocks
 const tpal={0:['#2f5a24','#3e7430','#24461c'],1:['#6a7a34','#7a8a3a','#5a6a2a'],3:['#2a2420','#3a2e26','#1e1a16'],jungle:['#163c16','#1f4e1c','#2a6424','#357a2c'],acacia:['#5a6a2a','#6a7a34','#7a8a3a'],autumn:['#b8501e','#d8782a','#e8a83a','#8a3a1a'],poplar:['#4a6a2a','#5a7a34'],polylepis:['#4a5a34','#5a6a3a'],eucalyptus:['#7a8a6a','#6a7a5a','#8a9a7a'],mulga:['#6a7a4a','#7a8a5a'],scrub:['#6a7a3a','#5a6a32'],oak:['#2f5a24','#3e7430']};
 for(const k of L.rocks){if(k.inv)continue;const r=mulberry(Math.floor(k.x*7+k.y*13)+3),R=k.r,st=act.tree;const isTree=k.jt||st!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100;
  if(!isTree){const c=v3c(act.rock).lerp(v3c(act.rock2),.55+r()*.3);/* v66: act.rock is the dark 2D-map shade; in 3D it multiplied the photo stone texture down to near-black, so boulders lean toward the lighter rock2 */B.rock(R*.95,R*(.55+r()*.25),R*(.8+r()*.2),k.x,R*.12,k.y,{ry:r()*6,rx:(r()-.5)*.3,col:'#'+c.getHexString()});continue}
  if(k.jt&&(Math.floor(k.x+k.y)%4)===0)(V3.palmList||(V3.palmList=[])).push({x:k.x,y:k.y,r:R*.9});else V3.treeList.push({x:k.x,y:k.y,r:R});
  const pal=tpal[st]||tpal.oak,pc=()=>pal[Math.floor(r()*pal.length)];
  if(st===2||st==='cypress'){const cyp=st==='cypress';const th=R*(cyp?.3:.35);BT.cyl(R*.08,th,k.x,0,k.y,{col:'#4a3420'});if(cyp){BT.cone(R*.42,R*2.5,k.x,th,k.y,{col:'#1e3a22'})}else{for(let i=0;i<3;i++){BT.cone(R*(1-i*.24),R*.95,k.x,th+i*R*.55,k.y,{col:['#1d4436','#28584a','#35705c'][i]});BT.cone(R*(.55-i*.13),R*.35,k.x,th+i*R*.55+R*.6,k.y,{col:'#f4f8fb'})}}continue}
  if(st==='palm'){const th=R*1.9;BT.cyl(R*.07,th,k.x,0,k.y,{col:'#7a5a3a'});for(let i=0;i<9;i++){const a=i/9*TAU+r();const fx=k.x+Math.cos(a)*R*.45,fz=k.y+Math.sin(a)*R*.45;BT.box(R*1.0,2.5,R*.22,fx,th-R*.12,fz,{ry:-a,rz:-.35,col:i%2?'#4a7a2a':'#5a8a34',center:true})}BT.sph(R*.12,R*.12,R*.12,k.x,th,k.y,{col:'#6a4a2a'});continue}
  const low=st==='scrub'||st==='mulga'||st===1;const th=low?R*.15:st==='acacia'?R*1.35:st==='eucalyptus'?R*1.3:R*.85;
  BT.cyl(R*(low?.05:.09),th+R*.2,k.x,0,k.y,{col:st==='eucalyptus'?'#e8e0d0':st===3?'#2a2420':'#5a3e26'});
  if(st==='acacia'){BT.sph(R*1.15,R*.26,R*1.0,k.x,th+R*.12,k.y,{col:pc()});BT.sph(R*.8,R*.2,R*.7,k.x+R*.2,th+R*.3,k.y-R*.1,{col:pc()});continue}
  const n=st===3?2:low?3:4;for(let i=0;i<n;i++){const a=r()*TAU,d=i?R*(.3+r()*.25):0,s=R*(low?.42:.62)*(i?.7+r()*.3:1);BT.sph(s,s*(st==='poplar'?1.5:.9),s,k.x+Math.cos(a)*d,th+R*(low?.25:.55)+(i?r()*R*.25:0),k.y+Math.sin(a)*d,{col:pc(),ry:r()*6})}}
 // grass
 const vc=Array.isArray(act.veg)?act.veg:[['#5a9a3a','#3d7a2a'],['#a08a4a','#7a6430'],['#2a5a44','#e8f0f6'],['#4a3e38','#6a5040']][act.veg];
 const detailBatches=new Map();for(const k of L.kelp){const cx=Math.floor(k.x/900),cz=Math.floor(k.y/900),key=cx+':'+cz;let entry=detailBatches.get(key);if(!entry){entry={cx,cz,b:v3Batch()};detailBatches.set(key,entry)}const r=mulberry(Math.floor(k.x+k.y*3));const n=6;for(let i=0;i<n;i++){const a=i/n*TAU+r(),d=r()*k.len*.12;entry.b.cone(2.2,k.len*.16*(.6+r()*.5),k.x+Math.cos(a)*d,0,k.y+Math.sin(a)*d,{rx:(r()-.5)*.5,rz:(r()-.5)*.5,col:vc[i%2]})}}
 for(const entry of detailBatches.values()){const group=new T.Group();entry.b.build(group);group.userData.cx=(entry.cx+.5)*900;group.userData.cz=(entry.cz+.5)*900;sc.add(group);V3.detailChunks521.push(group)}
 if(g.m.jungle)guard('jungle',()=>v3Jungle(g,sc,B,BT));
 // landmark
 if(L.lm||(L.carve&&(g.m.omr||g.m.lab151)))v3Landmark(g,sc,B);if(L.lm)guard('access',()=>v3Access(g,B));if(L.urb)guard('city',()=>v3City(g,sc));if(g.m.omr)guard('omrBuild3D',()=>omrBuild3D(g,sc,B));/* v74 */if(g.m.lab151)guard('labBuild3D',()=>labBuild3D(g,sc,B));/* 151.1 */
 {const hg=new THREE.Group();
  if(visual64Strength()>.25&&!L.urb&&!L.sea&&!act.dark&&act.base!==3){
   hg.add(ridge71(T,L,ACT_SKY[g.m.act],g.m.seed,MOB||I.touch||gfxLevel()<3));hg.userData.ridge71=true;sc.userData.ridge110=true
  }else{const BH=v3Batch();v3Horizon(sc,g,act,BH);BH.build(hg)}
  sc.add(hg);V3.horizonG=hg}
 B.build(sc);V3.procTrees=BT.build(sc);phys65Frame3D(g,sc);
 V3.grass=(V3_GRASS[g.m.act]&&!L.river&&!g.m.paved&&!(typeof na181==='function'&&na181(g))&&S.set.hq!==false)?v3Grass(sc,g,act,V3_GRASS[g.m.act]):null;if(typeof cl68Build==="function")guard("clutter68",()=>cl68Build(g,sc));if(typeof sheet153==='function')guard('sheet153',()=>sheet153(g,sc));if(typeof disp154Build==='function')guard('disp154',()=>disp154Build(g,sc));if(typeof build155==='function')guard('build155',()=>build155(g,sc));
 V3.w=0;
 // dynamic pools
 const mkPts=(size,add)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(3*900),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(3*900),3));const p=new T.Points(geo,new T.PointsMaterial({size,map:V3.glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,sizeAttenuation:true,opacity:add?1:.55,toneMapped:!add}));p.frustumCulled=false;sc.add(p);return p};
 V3.pB=mkPts(20,true);V3.pS=mkPts(13,true);V3.pL=mkPts(60,true);V3.pD=mkPts(70,false);
 if(act.base===2||act.base===3){const n=worldDetailBudget521(gfxLevel()),geo=new T.BufferGeometry(),pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=rnd(-700,700);pos[i*3+1]=rnd(0,520);pos[i*3+2]=rnd(-700,700)}geo.setAttribute('position',new T.BufferAttribute(pos,3));V3.wx=new T.Points(geo,new T.PointsMaterial({color:act.base===2?0xffffff:0xaabbd4,map:v3WxTex(act.base===2),size:act.base===2?5:9,transparent:true,opacity:act.base===2?.9:.45,depthWrite:false}));V3.wx.frustumCulled=false;V3.wx.userData.snow=act.base===2;sc.add(V3.wx)}else V3.wx=null;
 V3.hero=v3Hero();sc.add(V3.hero);try{heroLoad();hwLoad();pkLoad();heroAttach()}catch(_){}try{mercPreload()}catch(_){}V3.koko=null;try{if(kokoWanted(g))kokoLoad()}catch(e){console.warn('koko',e)}if(V3.vm&&V3.vm.parent)V3.vm.parent.remove(V3.vm);/* 70.0: the last mission's stand-in weapon stayed on the camera and showed next to the real one */V3.vm=v3ViewModel();V3.cam.add(V3.vm);
 if(L.herd){V3.herd=L.herd.map((h,i)=>{if(MOB&&i%2)return null;const o=v3Creature(h.k==='zebra'?'zebra':'wildebeest');if(MOB)o.traverse(n=>{n.castShadow=false});sc.add(o);return o})}else V3.herd=null;
 try{const ks=new Set();(g.prey||[]).forEach(p=>ks.add(p.k));(g.cages||[]).forEach(c=>ks.add(c.sp));(g.civs||[]).forEach(c=>ks.add(c.sp));ks.forEach(k=>k&&glbLoad(k))}catch(e){}
 bossFxReset();try{lifeBuild(g,sc,act,ACT_SKY[g.m.act]||'alpine')}catch(e){console.warn('life',e)}
 V3.pend=new Set();V3.gate={t0:0,ok:0};if(S.set.photo!==false)phApplyWorld(g);v3Prewarm(g,sc)}
/* warm-up frame: everything that is normally hidden until an event (charge lane, weak points, boss smoke/fire, debris, proxies)
   is drawn once behind the deploy screen so the GPU uploads its textures and buffers now, not on the first charge */
function v3WarmBegin(sc){const L=[];sc.traverse(o=>{if(o.visible===false){L.push([o,0]);o.visible=true}if((o.isMesh||o.isSprite||o.isPoints||o.isLine)&&o.frustumCulled){L.push([o,1]);o.frustumCulled=false}});return L}
function v3WarmEnd(L){for(let i=L.length-1;i>=0;i--){const[o,k]=L[i];if(k)o.frustumCulled=true;else o.visible=false}}
function v3FlashWarm(sc){const wm=v3Mat('#ffffff',{basic:true}),grp=new THREE.Group(),seen=new Set();grp.visible=false;grp.name='flashWarm';
 const add=o=>o.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||m.material===wm)return;const k=m.isInstancedMesh?'i':'m';if(seen.has(k))return;seen.add(k);const c=m.clone();c.material=wm;grp.add(c)});
 if(V3.dyn)for(const o of V3.dyn.values())if(o&&o.traverse)add(o);if(!seen.has('m')){const c=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),wm);grp.add(c)}sc.add(grp);v3Compile(sc,V3.cam)}
function bfxPrefill(g){if(!g||!g.boss||!V3.scene)return;const b=g.boss;bfxTele();for(const k of['smoke','fire'])for(let i=0;i<(MOB?18:28);i++)bfxEmit(k,b.x,-400,b.y,{life:.02,a:0})}
function v3Hold(p){const tk={};(V3.pend||(V3.pend=new Set())).add(tk);const pd=V3.pend;Promise.resolve(p).catch(()=>{}).then(()=>pd.delete(tk));return p}
function v3Busy(g){if(!g||g.mini||g.snipe||mode!=='play')return false;const now=performance.now();
 if(!g.v3){if(v3Want(g)&&!V3.ready&&!V3.fail){g.hold0=g.hold0||now;return now-g.hold0<15000}return false}
 if(V3.lost){if(now-V3.lost>5000){V3.lost=0;V3.fail=true;g.v3=false;toast('3D view paused','The phone reclaimed graphics memory — continuing in 2D.');return false}return true}
 if(V3.g!==g)return true;const gt=V3.gate;if(!gt)return false;if(!gt.t0)gt.t0=now;if(now-gt.t0>20000){V3.gate=null;return false}
 const fpv=viewMode()==='fp'&&S.set.photo!==false;let fpBusy=false;if(fpv)for(const k in FPW){fpwImg(k);const w=FPW[k];if(w.img===false&&!w.failed)fpBusy=true}
 if(HERO.src&&V3.hero&&!V3.hero.userData.sold)heroAttach();if(V3.koko&&KOKO.src&&!V3.koko.userData.hum.userData.sold)try{kokoFrame(g,0,0)}catch(_){}
 if((V3.pend&&V3.pend.size)||SOLD.loading||(typeof figWait240==='function'&&figWait240())||HERO.loading||KOKO.loading||HW.loading>0||SOLD.rifle===null||GLBL.size||fpBusy){gt.ok=0;return true}
 if(++gt.ok<3)return true;if(!gt.done){gt.done=1;if(fpv)try{pvmInit();for(const k in FPW)pvmMesh(k)}catch(e){reportErr('pvmWarm',e)}try{v3Prewarm(g,V3.scene)}catch(_){}try{if(PH.all&&V3.r.initTexture)for(const t of PH.all)V3.r.initTexture(t)}catch(_){}try{bfxPrefill(g)}catch(e){reportErr('bfxPrefill',e)}try{v3FlashWarm(V3.scene)}catch(e){reportErr('flashWarm',e)}V3.warmN=2;return true}
 if(V3.warmN>0)return true;
 V3.gate=null;return false}
function v3Prewarm(g,sc){try{const T=THREE,pre=new T.Group();const types=new Set(['trooper','drone','turret','mine','eel']);if(g.m&&g.m.koko)types.add('koko');for(const e of g.en)types.add(e.type);const sp=g.m&&g.m.spawn;if(sp)for(const k in sp)types.add(k);let x=0;for(const ty of types){const o=v3Enemy({type:ty,r:16,x:0,y:0});o.position.set(g.P.x+x,0,g.P.y);x+=1;pre.add(o)}const ks=new Set();if(g.prey)for(const p of g.prey)ks.add(p.k);if(g.cages)for(const c of g.cages)if(c.sp&&c.sp!=='turtle')ks.add(c.sp);if(g.civs)for(const c of g.civs)if(c.sp!=='turtle')ks.add(c.sp||'fawn');for(const k of ks){const o=v3Creature(k);o.position.set(g.P.x,0,g.P.y);pre.add(o)}const fm=new T.Mesh(v3Geo('box'),v3Mat('#ffffff',{basic:true}));pre.add(fm);let PJ=null;try{PJ=prjInit(sc);PJ.tr.count=1;PJ.dr.count=1}catch(e){PJ=null;reportErr('prewarm:prj',e)}try{pre.add(new T.Sprite(mzMat()))}catch(e){reportErr('prewarm:mz',e)}try{for(const k of['fire','smoke'])pre.add(new T.Sprite(new T.SpriteMaterial({map:bfxTex(k),transparent:true,depthWrite:false,blending:k==='fire'?T.AdditiveBlending:T.NormalBlending,fog:true})))}catch(e){reportErr('prewarm:bfx',e)}try{if(SOLD.src){const sc0=T.SkeletonUtils.clone(SOLD.src);soldSkin(sc0,null);pre.add(sc0)}}catch(e){reportErr('prewarm:sold',e)}try{if(SOLD.rifle)pre.add(new T.Mesh(SOLD.rifle.g,SOLD.rifle.m))}catch(e){reportErr('prewarm:rifle',e)}pre.traverse(o=>{o.frustumCulled=false});sc.add(pre);v3Compile(sc,V3.cam);sc.remove(pre);if(PJ){PJ.tr.count=0;PJ.dr.count=0}}catch(e){console.warn('prewarm',e)}}
/* ---------- photoreal assets (AI-generated panoramas, textures, tree sprites) ---------- */
const PH={sky:{},tex:{},tree:{},img:{},meanCache:{}};
const ACT_SKY=['alpine','canyon','arctic','storm','jungle','canyon','alpine','dunes','savanna','dunes','country','med','country','alpine','med','canyon','country','savanna','arctic','aurora','jungle'];
const ACT_GTX=['grass','redsand','snow','ash','forest','redsand','grass','sand','savanna','sand','grass','savanna','sand','forest','savanna','redsand','grass','savanna','snow','snow','sand'];
ACT_SKY.length=ACT_GTX.length=ACT_URB;ACT_SKY.push('country','med','dunes','canyon');ACT_GTX.push('sand','sand','sand','redsand');
const SKY_HZ={alpine:.52,canyon:.51,dunes:.5,arctic:.5,savanna:.5,jungle:.5,storm:.52,aurora:.5,country:.5,med:.56};
const GTX_SIZE={grass:420,forest:460,savanna:520,sand:620,redsand:560,snow:640,ash:520};
const TREE_OF={0:'oak',1:'bush',2:'pine',3:'dead',jungle:'jungle',acacia:'acacia',palm:'palm',cypress:'cypress',autumn:'autumn',poplar:'oak',polylepis:'bush',eucalyptus:'eucalyptus',mulga:'bush',scrub:'bush',oak:'oak'};
const PH_FILES={sky:k=>`assets/sky_${k}.jpg`,tex:k=>`assets/tex_${k}.jpg`,tree:k=>`assets/tree_${k}.webp`};
function phImg(url){if(PH.img[url])return PH.img[url];const p=new Promise((res,rej)=>{const im=new Image();im.decoding='async';im.onload=()=>{(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>res(im))};im.onerror=rej;im.src=url});PH.img[url]=p;p.catch(()=>{});return p}
function phTex(kind,key){const box=PH[kind];if(box[key])return box[key];const url=PH_FILES[kind](key);box[key]=phImg(url).then(im0=>{const T=THREE;let im=im0;if(MOB&&kind==='sky'&&im0.width>2048){try{const c=document.createElement('canvas');c.width=2048;c.height=Math.round(im0.height*2048/im0.width);c.getContext('2d').drawImage(im0,0,0,c.width,c.height);im=c}catch(_){im=im0}}const t=new T.Texture(im);t.encoding=T.sRGBEncoding;t.anisotropy=v3Aniso(8);if(kind!=='sky'){t.wrapS=t.wrapT=T.RepeatWrapping}t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;t._img=im;(PH.all||(PH.all=new Set())).add(t);return t});box[key].catch(()=>{});return box[key]}
function phMean(im){const k=im.src;if(PH.meanCache[k])return PH.meanCache[k];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,32,32);const d=x.getImageData(0,0,32,32).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4,lin=v=>Math.pow(v/255,2.2);return PH.meanCache[k]=new THREE.Vector3(lin(r/n),lin(g/n),lin(b/n))}
function phHorizonColor(im,hz){const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,im.height*(hz-.035),im.width,im.height*.05,0,0,64,8);const d=x.getImageData(0,0,64,8).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4;return new THREE.Color(`rgb(${Math.round(r/n)},${Math.round(g/n)},${Math.round(b/n)})`).convertSRGBToLinear()}
/* triplanar world-space texturing for instanced batches + two-scale ground blending */
function phTriplanar(mat,tex,scale,mean,tint){mat.userData.tri={tex,scale,mean};mat.onBeforeCompile=sh=>{sh.uniforms.tMap={value:tex};sh.uniforms.tScale={value:scale};sh.uniforms.tMean={value:mean||new THREE.Vector3(.5,.5,.5)};sh.uniforms.tTint={value:tint?1:0};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTP;varying vec3 vTN;').replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
  vec4 tp4=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  tp4=instanceMatrix*tp4;
  #endif
  tp4=modelMatrix*tp4;vTP=tp4.xyz;mat3 basis64=mat3(modelMatrix);
  #ifdef USE_INSTANCING
  basis64=basis64*mat3(instanceMatrix);
  #endif
  vec3 tn0=objectNormal/max(vec3(dot(basis64[0],basis64[0]),dot(basis64[1],basis64[1]),dot(basis64[2],basis64[2])),vec3(1e-6));
  vTN=normalize(basis64*tn0);`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tMap;uniform float tScale,tTint;uniform vec3 tMean;varying vec3 vTP;varying vec3 vTN;\nvec3 tLin(vec3 c){return pow(c,vec3(2.2));}\n/* ground macro variation: smooth value noise in world space */\nfloat gmH(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.23);return fract(p.x*p.y);}float gmN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gmH(i),gmH(i+vec2(1,0)),f.x),mix(gmH(i+vec2(0,1)),gmH(i+vec2(1,1)),f.x),f.y);}').replace('#include <map_fragment>',`vec3 bw=pow(abs(normalize(vTN)),vec3(4.));bw/=(bw.x+bw.y+bw.z+1e-5);
  float pore49=0.;float pool142=0.;vec3 tx=tLin(texture2D(tMap,vTP.zy*tScale).rgb)*bw.x+tLin(texture2D(tMap,vTP.xz*tScale).rgb)*bw.y+tLin(texture2D(tMap,vTP.xy*tScale).rgb)*bw.z;
  if(tTint>.5){vec3 relief=clamp(tx/max(tMean,vec3(.02)),.42,1.85);float weather=gmN(vTP.xz*.003+vTP.y*.002);diffuseColor.rgb*=mix(vec3(1.),relief,.82)*mix(.88,1.12,weather);
  if(uV64>0.){
   float foot71=(1.-smoothstep(0.,72.,abs(vTP.y)))*(1.-abs(normalize(vTN).y));
   // Derive mineral cavities from existing samples. Layering follows world height.
   float fine49=uV64*(1.-smoothstep(220.,1150.,length(vViewPosition)));
   float strata49=sin(vTP.y*.32+weather*6.+dot(vTP.xz,vec2(.012,-.009)));
   pore49=fine49*(1.-smoothstep(.55,1.,dot(relief,vec3(.23,.68,.09))));
   diffuseColor.rgb*=1.-pore49*.21+fine49*strata49*.036;
   float dust71=smoothstep(.35,.73,weather)*max(0.,normalize(vTN).y);
   diffuseColor.rgb*=1.-foot71*uV64*vec3(.30,.27,.23);
   diffuseColor.rgb+=dust71*uV64*vec3(.035,.028,.017);
  }}else{vec3 tx2=tLin(texture2D(tMap,vTP.xz*tScale*.23+vec2(.37,.11)).rgb);float gm1=gmN(vTP.xz*.0019),gm2=gmN(vTP.xz*.0063+vec2(5.2,1.7));float mixv=.08+gm1*.84;vec3 gc=mix(tx,tx2,clamp(mixv,0.,1.)*.55);float gl=dot(gc,vec3(.299,.587,.114));diffuseColor.rgb=mix(vec3(gl),gc,.82)*.58;
  /* break up tiling: broad light/dark patches and lusher vs. duller areas */
  float gmv=gm1*.6+gm2*.4;
  pore49=uV64*(1.-smoothstep(170.,870.,length(vViewPosition)))*(1.-smoothstep(.07,.31,gl));
  diffuseColor.rgb*=1.-.17*pore49;
  diffuseColor.rgb+=vec3(.024,.017,.009)*uV64*smoothstep(.56,.79,gl)*gm2;
  if(uWet64>0.&&uV64>0.){
   float basin=gmv+.11*(gl-.32)+.085*gmN(vTP.xz*.029);
   pool142=(1.-smoothstep(.385,.49,basin))*uWet64*uV64*(1.-smoothstep(420.,1650.,length(vViewPosition)));
   diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.65,.74),pool142);
  }diffuseColor.rgb*=mix(.86,1.12,gmv);float gl2=dot(diffuseColor.rgb,vec3(.299,.587,.114));diffuseColor.rgb=mix(vec3(gl2),diffuseColor.rgb,mix(.82,1.14,gm2));}`).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nroughnessFactor=mix(clamp(roughnessFactor+pore49*(.13-.24*uWet64),.13,1.),.105,pool142);');if(typeof pbr69Shader==='function')pbr69Shader(sh,tex,tint)};mat.customProgramCacheKey=()=>'photo690'+(tint?'t':'g');visual64WrapMaterial(mat,.18,tint?.45:1);mat.needsUpdate=true}
function phPreload(ai){if(S.set.photo===false||viewMode()==='top')return;const a=ACTS[ai];if(!a)return;phImg(PH_FILES.sky(ACT_SKY[ai]||'alpine'));phImg(PH_FILES.tex(ACT_GTX[ai]||'grass'));phImg(PH_FILES.tex('granite'));phImg(PH_FILES.tex('stonewall'));if(a.tree!=='none')phImg(PH_FILES.tree(TREE_OF[a.tree]||'oak'));fpwImg('blaster');for(const k of['smg','shotgun','launcher'])fpwImg(k);flPreload()}
// Linear HDR lighting panorama derived from the existing visible sky. Add a solar
// lobe aligned to the directional light. Discard the CPU copy after convolution.
function radiance98(T,rgba,w,h,sd,power,yaw110=-Math.PI,offset110=0){
 const data=new Uint16Array(w*h*4),half=T.DataUtils.toHalfFloat,lut=new Float32Array(256);
 for(let i=0;i<256;i++){const a=i/255;lut[i]=a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)}
 const shift110=Math.round((.5+yaw110/TAU)*w),v110=Math.round(offset110*h);
 for(let y=0;y<h;y++){
  const row110=Math.max(0,Math.min(h-1,h-1-y-v110))*w;
  const v=Math.PI*((y+.5)/h-.5),r=Math.cos(v),yy=Math.sin(v);
  for(let x=0;x<w;x++){
   const u=TAU*((x+.5)/w-.5),dot=r*(Math.cos(u)*sd.x+Math.sin(u)*sd.z)+yy*sd.y;
   const l=power*Math.exp(620*(Math.min(dot,1)-1)),j=(y*w+x)*4,i=(row110+(x+shift110+w*2)%w)*4;
   data[j]=half(lut[rgba[i]]+l);data[j+1]=half(lut[rgba[i+1]]+.87*l);
   data[j+2]=half(lut[rgba[i+2]]+.67*l);data[j+3]=half(1)
  }
 }
 const t=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType);
 t.mapping=T.EquirectangularReflectionMapping;t.needsUpdate=true;return t
}
function skyEnv98(g,T,sc,t,act){
 let hd,pm;
 try{
  pm=new T.PMREMGenerator(V3.r);
  if((g.m.city98||sc.userData.ridge110)&&visual64Strength()>.58&&V3.r.capabilities.isWebGL2&&!S.set.batt){
   try{
    const c=document.createElement('canvas');c.width=512;c.height=256;
    const ctx=c.getContext('2d');ctx.drawImage(t._img,0,0,512,256);
    hd=radiance98(T,ctx.getImageData(0,0,512,256).data,512,256,V3.sunDir,act.dark?2:act.base===3?4:18,V3.sky.rotation.y,t.offset.y);
    v3SetEnv(sc,pm.fromEquirectangular(hd));return
   }finally{hd?.dispose()}
  }
  v3SetEnv(sc,pm.fromEquirectangular(t))
 }catch(e){try{if(pm)v3SetEnv(sc,pm.fromEquirectangular(t))}catch(_){}}
 finally{pm?.dispose()}
}
function phApplyWorld(g){const act=ACTS[g.m.act],sc=V3.scene,ai=g.m.act;const skyK=ACT_SKY[ai]||'alpine',gk=ACT_GTX[ai]||'grass';
 v3Hold(phTex('sky',skyK).then(t=>{if(V3.g!==g||V3.scene!==sc)return;const T=THREE;t.wrapS=T.RepeatWrapping;const hz=SKY_HZ[skyK]||.5;t.offset.y=hz-.5;
  const m=new T.Mesh(new T.SphereGeometry(7600,64,32),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false,toneMapped:false}));photoSky142(m.material,V3.sunDir);if(!act.dark&&act.base!==3)m.rotation.y=skyYaw142(skyK,V3.sunDir);m.scale.x=-1;m.renderOrder=-10;m.frustumCulled=false;
  if(V3.sky){sc.remove(V3.sky);V3.sky.geometry.dispose();V3.sky.material.dispose()}sc.add(m);V3.sky=m;if(V3.clouds){sc.remove(V3.clouds);V3.clouds.geometry.dispose();V3.clouds.material.dispose();V3.clouds=null}if(V3.horizonG)V3.horizonG.visible=!!V3.horizonG.userData.ridge71;
  const hc=phHorizonColor(t._img,hz);if(typeof dusk71==='function')dusk71(g,hc,0);sc.fog.color.copy(hc);sc.background=hc;sc.fog.density*=act.dark?.85:skyK==='storm'?.82:.65;V3.world52=null;
  skyEnv98(g,T,sc,t,act);if(typeof hdri70==='function')hdri70(g,sc,t,hz,m.rotation.y,act);V3.needCompile=true;
  if(V3.hemi){V3.hemi.color.copy(phHorizonColor(t._img,.18));if(typeof dusk71==='function')dusk71(g,V3.hemi.color,1);}}).catch(()=>{}));
 v3Hold(phTex('tex',gk).then(t=>{if(V3.g!==g||!V3.ground)return;const m=V3.ground.material;m.map=null;m.bumpMap=null;m.color.set(0xffffff);m.roughness=.97;m.envMapIntensity=.24;if(V3.grass&&!['grass','forest','savanna'].includes(gk)){(V3.grass.mesh||V3.grass).visible=false}phTriplanar(m,t,1/(GTX_SIZE[gk]||500),null,false);lifeGroundShadows(m);V3.needCompile=true}).catch(()=>{}));
 const rockK=['canyon','dunes','savanna','med'].includes(skyK)||gk==='redsand'?'sandstone':gk==='snow'?'granite':'granite';
 v3Hold(phTex('tex',rockK).then(t=>{if(V3.g!==g)return;for(const bm of V3.batchMats||[]){if(bm.userData.type==='rock'){phTriplanar(bm,t,1/190,phMean(t._img),true)}}}).catch(()=>{}));
 v3Hold(phTex('tex','stonewall').then(t=>{if(V3.g!==g)return;for(const bm of V3.batchMats||[]){if(bm.userData.type==='box'||bm.userData.type==='cone4'){phTriplanar(bm,t,1/150,phMean(t._img),true)}}}).catch(()=>{}));
 v3Hold(phTex('tex','bark').then(t=>{if(V3.g!==g)return;for(const bm of V3.batchMats||[]){if(bm.userData.type==='cyl'){phTriplanar(bm,t,1/60,phMean(t._img),true)}}}).catch(()=>{}));
 // photo trees as cross-billboards
 if(act.tree!=='none'&&V3.treeList&&V3.treeList.length){const kind=TREE_OF[act.tree]||'oak';v3Hold(phTex('tree',kind).then(t=>{if(V3.g!==g)return;phTrees(sc,V3.treeList,t,kind)}).catch(()=>{}))}
 if(V3.palmList&&V3.palmList.length){const pl=V3.palmList;v3Hold(phTex('tree','palm').then(t=>{if(V3.g!==g)return;phTrees(sc,pl,t,'palm')}).catch(()=>{}))}
 if(V3.under){const U=V3.under;for(const kd of['bush','palm','jungle'])if(U[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,U[kd],t,kd,{under:1})}).catch(()=>{}))}
 if(V3.outer){const O=V3.outer;for(const kd of['bush','palm','jungle'])if(O[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,O[kd],t,kd,{under:1,far:1})}).catch(()=>{}))}}
function phTrees(sc,list,tex,kind,o){const T=THREE;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;const im=tex._img,asp=im.width/im.height;
 const geo=new T.BufferGeometry();const P=[],N=[],U=[],idx=[];const quad=(ang)=>{const c=Math.cos(ang)*.5*asp,s=Math.sin(ang)*.5*asp,b=P.length/3;P.push(-c,0,-s, c,0,s, c,1,s, -c,1,-s);for(let i=0;i<4;i++)N.push(0,1,0);U.push(0,0,1,0,1,1,0,1);idx.push(b,b+1,b+2,b,b+2,b+3)};quad(0);quad(Math.PI/2);quad(Math.PI/4);
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(N,3));geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.setIndex(idx);
 /* alpha-to-coverage: with MSAA the cut-out leaf edges get per-sample coverage instead of a hard alphaTest stair-step (state toggle only, no shader variant; no-op without multisampling) */const mat=new T.MeshStandardMaterial({map:tex,alphaTest:.45,alphaToCoverage:true,side:T.DoubleSide,roughness:.9,metalness:0,envMapIntensity:.45});
 const mesh=new T.InstancedMesh(geo,mat,list.length);mesh.castShadow=true;mesh.receiveShadow=true;mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tex,alphaTest:.45,side:T.DoubleSide});
 const d=new T.Object3D(),r=mulberry(17);const hm={bush:1.25,dead:3,pine:3.6,cypress:3.4,palm:3.4,acacia:2.6,jungle:3.4,autumn:3.1,eucalyptus:3.6,oak:3.1}[kind]||3;
 list.forEach((k,i)=>{const h=k.r*hm*(.85+r()*.3);d.position.set(k.x,-2,k.y);d.rotation.set(0,r()*6.28,0);d.scale.set(h,h,h);d.updateMatrix();mesh.setMatrixAt(i,d.matrix);const v=.85+r()*.3;mesh.setColorAt(i,new T.Color(v,v,v))});
 if(o&&o.under){mesh.castShadow=false}if(o&&o.far){mesh.receiveShadow=false;const c=new THREE.Color();for(let i=0;i<list.length;i++){mesh.getColorAt(i,c);c.multiplyScalar(.62);mesh.setColorAt(i,c)}}mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;lifeTreeWind(mesh);treeNearFade(mesh.material);sc.add(mesh);V3.needCompile=true;
 if(o&&o.under)return;if(V3.procTrees)for(const m of V3.procTrees)m.visible=false}

/* first-person photoreal weapon overlay */
const FPW={blaster:{src:'assets/fp_pistol.webp',mx:.24,my:.25,img:null},sniper:{src:'assets/fp_rifle.webp',mx:.345,my:.278,img:null,wide:1},smg:{src:'assets/fp_smg.webp',mx:.15,my:.18,img:null},shotgun:{src:'assets/fp_shotgun.webp',mx:.33,my:.07,img:null,wide:1},launcher:{src:'assets/fp_launcher.webp',mx:.1,my:.15,img:null},sunbow:{gen:()=>fpRelicCanvas('sunbow'),mx:.11,my:.38,img:null},qinbow:{gen:()=>fpRelicCanvas('qinbow'),mx:.05,my:.27,img:null},blowgun:{gen:()=>fpRelicCanvas('blowgun'),mx:.12,my:.36,img:null},pilum:{gen:()=>fpRelicCanvas('pilum'),mx:.04,my:.18,img:null}};
function fpwImg(k){const w=FPW[k];if(w.img===null&&w.gen){try{w.img=w.gen()}catch(e){w.img=false;w.failed=1}}if(w.img===null){w.img=false;const im=new Image();im.onload=()=>{w.img=im};im.onerror=()=>{w.failed=1};im.src=w.src}const im=w.img||null;if(!im)return null;const sk=typeof skinOf==='function'?skinOf():null;if(!sk||!sk.col)return im;const ck='sk_'+sk.id;if(w[ck])return w[ck];w[ck]=fpwSkin(im,sk);return w[ck]}
function fpwSkin(im,sk){const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,c.width,c.height)}catch(e){return im}const a=d.data,[cr,cg,cb]=sk.col.map(v=>Math.pow(v,1/2.2)*255);
 for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2];if(a[i+3]<10)continue;const mn=Math.min(r,g)-b,ratio=Math.abs(r-g)/Math.max(r,1);let y=Math.min(1,Math.max(0,(mn-22)/45))*Math.min(1,Math.max(0,(.62-ratio)/.25));if(y<=0)continue;const l=(r*.3+g*.59+b*.11)/255,f=Math.min(1.4,l*1.25)*(sk.metal?1.15:1);
  a[i]=r+(Math.min(255,cr*f)-r)*y;a[i+1]=g+(Math.min(255,cg*f)-g)*y;a[i+2]=b+(Math.min(255,cb*f)-b)*y}x.putImageData(d,0,0);c.naturalWidth=c.width;c.naturalHeight=c.height;return c}
function fpwReady(P){return S.set.photo!==false&&!!fpwImg(curW(P).fp)}
function drawFPWeapon(g){const P=g.P;if(PVM.on)return;if(viewMode()!=='fp'||P.hp<=0||g.snipe||S.set.photo===false)return;const k=curW(P).fp,w=FPW[k],im=fpwImg(k);if(!im)return;
 const ads=V3.ads||0;if(ads>.4)return;const wh=handling68View(g),comfort=S.set.shake!==false&&!reduceMotion,t=g.t,rc=comfort?clamp(WS.rc,-.35,1.4):0,port=W<H,ar=im.width/im.height,hm=V3.hero&&V3.hero.userData.mo,mv=hm&&comfort?clamp(hm.spd/220,0,1):0,ph=hm?hm.ph*TAU:0;
 let h=w.wide?(port?W*.95/ar:Math.min(H*.66,W*.6/ar)):(port?Math.min(H*.42,W*.8/ar):H*.6);const ww=h*ar;
 const se=wh?1-wh.equipPose:WS.sw*WS.sw*(3-2*WS.sw),bx=Math.sin(ph)*mv*9+WS.x+(comfort?Math.sin(t*1.1)*1.5*(1-mv):0),by=Math.abs(Math.cos(ph))*mv*7+WS.y+(comfort?Math.sin(t*1.7)*1.8*(1-mv):0)+(1-se)*h*.75+ads*h*1.2+(wh?.reloadPose||0)*h*.32;cx.globalAlpha=1-ads/.4;
 const lt=WS.lt*(1-ads),x=W-ww+(w.wide?ww*.04:ww*.1)+bx+rc*10-lt*ww*.03,y=H-h+(w.wide?h*.24:h*.12)+by+rc*h*.06;
 cx.save();cx.translate(x+ww*w.mx,y+h*w.my);cx.rotate(-rc*.05+lt*.07);cx.translate(-(x+ww*w.mx),-(y+h*w.my));
 cx.shadowColor='rgba(0,0,0,.35)';cx.shadowBlur=18;cx.drawImage(im,x,y,ww,h);cx.restore();
 cx.globalAlpha=1;if(wh?wh.flash:(V3.recoil||0)>.6){const mx=x+ww*w.mx,my=y+h*w.my,r=h*(k==='sniper'?.16:.2)*(.8+Math.random()*.4);const gg=cx.createRadialGradient(mx,my,0,mx,my,r);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(.25,'rgba(120,240,255,.8)');gg.addColorStop(1,'rgba(40,160,255,0)');cx.globalCompositeOperation='lighter';cx.fillStyle=gg;cx.beginPath();cx.arc(mx,my,r,0,TAU);cx.fill();cx.globalCompositeOperation='source-over'}}
/* ---------- v15: weapon spring, ADS scope, 2D scope lens ---------- */
const WS={x:0,y:0,vx:0,vy:0,ly:null,lp:0,sw:1,wk:null,rc:0,rv:0,lt:0};
function wpnSpring(g,dt){if(dt<=0)return;const P=g.P,yaw=g.yaw||0,pit=g.pitch||0;if(WS.ly==null){WS.ly=yaw;WS.lp=pit}
 let dy=yaw-WS.ly;dy=((dy+Math.PI)%TAU+TAU)%TAU-Math.PI;const dp=pit-WS.lp;WS.ly=yaw;WS.lp=pit;
 const tx=clamp(-dy/dt*16,-70,70),ty=clamp(dp/dt*12,-45,45);
 WS.vx+=((tx-WS.x)*110-WS.vx*16)*dt;WS.x+=WS.vx*dt;WS.vy+=((ty-WS.y)*110-WS.vy*16)*dt;WS.y+=WS.vy*dt;
 const wk=P.weapon;if(WS.wk!==wk){if(WS.wk)WS.sw=0;WS.wk=wk}WS.sw=Math.min(1,WS.sw+dt/.38);
 // recoil spring: kick on shot, settle back smoothly
 const tgt=V3.recoil||0,span=Math.min(.1,dt),omega=16,e=WS.rc-tgt,v=WS.rv+omega*e,fade=Math.exp(-omega*span);WS.rc=tgt+(e+v*span)*fade;WS.rv=(v-omega*(e+v*span))*fade;WS.lt=lerp(WS.lt,strafeLean(yaw),1-Math.exp(-dt*7))}
function strafeLean(yaw){const hm=V3.hero&&V3.hero.userData.mo;if(!hm||S.set.shake===false||reduceMotion)return 0;
 const lat=(-Math.sin(yaw)*hm.vx+Math.cos(yaw)*hm.vz)/220;return Number.isFinite(lat)?clamp(lat,-1,1):0}
function adsSway(g){const t=g.t||0,st=!!(I.keys.ShiftLeft||I.keys.ShiftRight||I.rmouse||I.steady);const amp=(st?.00035:.0016)*(1-.25*gl('stab'));return{x:(Math.sin(t*.83)+.5*Math.sin(t*2.1+1.3))*amp,y:(Math.cos(t*.97)+.45*Math.sin(t*1.9))*amp*.8,st}}
function drawADSScope(g,a){if(a<=.02)return;const k=clamp((a-.35)/.65,0,1);if(k<=0)return;const P=g.P,R=Math.min(W,H)*.44,cx0=W/2,cy0=H/2;cx.save();cx.globalAlpha=k;
 cx.fillStyle='rgba(2,6,10,.97)';cx.beginPath();cx.rect(0,0,W,H);cx.arc(cx0,cy0,R,0,TAU,true);cx.fill();
 const vg=cx.createRadialGradient(cx0,cy0,R*.72,cx0,cy0,R);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.8)');cx.fillStyle=vg;cx.beginPath();cx.arc(cx0,cy0,R,0,TAU);cx.fill();
 cx.globalCompositeOperation='lighter';let gr=cx.createLinearGradient(cx0-R,cy0-R,cx0,cy0);gr.addColorStop(0,'rgba(150,230,255,.10)');gr.addColorStop(1,'rgba(150,230,255,0)');cx.fillStyle=gr;cx.beginPath();cx.ellipse(cx0-R*.35,cy0-R*.42,R*.5,R*.26,-.7,0,TAU);cx.fill();cx.globalCompositeOperation='source-over';
 cx.strokeStyle='rgba(8,12,14,.92)';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(cx0-R,cy0);cx.lineTo(cx0-12,cy0);cx.moveTo(cx0+12,cy0);cx.lineTo(cx0+R,cy0);cx.moveTo(cx0,cy0-R);cx.lineTo(cx0,cy0-12);cx.moveTo(cx0,cy0+12);cx.lineTo(cx0,cy0+R);cx.stroke();
 cx.lineWidth=5;cx.beginPath();cx.moveTo(cx0-R,cy0);cx.lineTo(cx0-R*.6,cy0);cx.moveTo(cx0+R*.6,cy0);cx.lineTo(cx0+R,cy0);cx.moveTo(cx0,cy0+R*.6);cx.lineTo(cx0,cy0+R);cx.stroke();
 cx.fillStyle='rgba(8,12,14,.92)';for(let i=1;i<6;i++){const d=i*R*.085;for(const[ax,ay]of[[1,0],[-1,0],[0,1]]){cx.beginPath();cx.arc(cx0+ax*d,cy0+ay*d,2,0,TAU);cx.fill()}}
 const tg=G.v3lockT;const rc=P.reloadT>0||P.fireCd>.05?'#ff8a1f':tg?'#5cf2a0':'#ff3d6e';cx.strokeStyle=rc;cx.lineWidth=1.4;cx.beginPath();cx.arc(cx0,cy0,5,0,TAU);cx.stroke();cx.fillStyle=rc;cx.beginPath();cx.arc(cx0,cy0,1.6,0,TAU);cx.fill();
 cx.lineWidth=9;cx.strokeStyle='#050d16';cx.beginPath();cx.arc(cx0,cy0,R+4,0,TAU);cx.stroke();cx.lineWidth=1.2;cx.strokeStyle='rgba(63,240,255,.55)';cx.beginPath();cx.arc(cx0,cy0,R+10,0,TAU);cx.stroke();
 const sw=adsSway(g);cx.font='600 13px "Oxanium",monospace';cx.textAlign='center';cx.fillStyle='rgba(230,245,255,.9)';const dist=tg?Math.round(hyp(tg.x-P.x,tg.y-P.y)/8)+' m':'— m';
 cx.fillText(`RANGE ${dist} · ×${(1+3.5*a).toFixed(1)}`,cx0,cy0+R+30);cx.fillStyle=sw.st?'#5cf2a0':'rgba(142,177,199,.9)';cx.fillText(sw.st?'STEADY':I.touch?'':'HOLD SHIFT TO STEADY',cx0,cy0-R-18);cx.restore()}
function draw2DScope(g){const P=g.P;if(P.weapon!=='sniper'||P.hp<=0||g.snipe||g.demo)return;const a=P.aimA||0;let d=330;if(I.mouseAim&&!I.touch){const wx=(I.mx-W/2)/VS+g.cam.x,wy=(I.my-H/2)/VS+g.cam.y;d=clamp(hyp(wx-P.x,wy-P.y),160,900)}
 const A={x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d};const sx=W/2+(A.x-g.cam.x)*VS,sy=H/2+(A.y-g.cam.y)*VS;const R=clamp(Math.min(W,H)*.19,90,190);if(sx<-R||sy<-R||sx>W+R||sy>H+R)return;
 const save=VS,cs={x:g.cam.x,y:g.cam.y},sh=g.shake;cx.save();cx.setTransform(DPR,0,0,DPR,0,0);cx.beginPath();cx.arc(sx,sy,R,0,TAU);cx.clip();VS=save*2.6;g.cam.x=A.x;g.cam.y=A.y;g.shake=0;g.scopePass=true;g.screenOff={x:sx-W/2,y:sy-H/2};
 try{render(g)}finally{g.cam.x=cs.x;g.cam.y=cs.y;g.scopePass=false;g.screenOff=null;VS=save;g.shake=sh}cx.setTransform(DPR,0,0,DPR,0,0);
 const gr=cx.createRadialGradient(sx,sy,R*.7,sx,sy,R);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');cx.fillStyle=gr;cx.fillRect(sx-R,sy-R,R*2,R*2);
 cx.strokeStyle='rgba(5,15,25,.9)';cx.lineWidth=2;cx.beginPath();cx.moveTo(sx-R,sy);cx.lineTo(sx-10,sy);cx.moveTo(sx+10,sy);cx.lineTo(sx+R,sy);cx.moveTo(sx,sy-R);cx.lineTo(sx,sy-10);cx.moveTo(sx,sy+10);cx.lineTo(sx,sy+R);cx.stroke();
 cx.strokeStyle='#ff3d6e';cx.lineWidth=1.4;cx.beginPath();cx.arc(sx,sy,5,0,TAU);cx.stroke();cx.restore();
 cx.save();cx.setTransform(DPR,0,0,DPR,0,0);cx.lineWidth=7;cx.strokeStyle='#050d16';cx.beginPath();cx.arc(sx,sy,R+3,0,TAU);cx.stroke();cx.lineWidth=1.3;cx.strokeStyle='rgba(63,240,255,.6)';cx.beginPath();cx.arc(sx,sy,R+8,0,TAU);cx.stroke();
 cx.font='600 11px "Oxanium",monospace';cx.textAlign='center';cx.fillStyle='rgba(230,245,255,.85)';cx.fillText(`${Math.round(d/8)} m · ×2.6`,sx,sy+R+22);cx.restore()}
/* ---------- v16: weapon arsenal ---------- */
const WPN={
 darts:{name:'BLASTER',key:'1',mag:24,rl:1.1,rate:1,dmg:1,spr:.035,spd:760,life:.85,pel:1,sfx:'shoot',fp:'blaster',icon:'M3 10h13l3-2h2v6h-2l-3-2H3z'},
 smg:{name:'SMG',key:'2',mag:40,rl:1.35,rate:.42,dmg:.5,spr:.085,spd:840,life:.7,pel:1,sfx:'shoot',fp:'smg',icon:'M2 9h15v3h-4l-1 5h-3l1-5H2zM17 10h4v1h-4z'},
 shotgun:{name:'SHOTGUN',key:'3',mag:6,rl:1.9,rate:2.7,dmg:.62,spr:.36,spd:690,life:.42,pel:7,sfx:'snipeS',fp:'shotgun',icon:'M1 9h18l2 1v2H8l-2 4H3l1-4H1z'},
 launcher:{name:'LAUNCHER',key:'4',mag:4,rl:2.3,rate:3.4,dmg:3.2,spr:.02,spd:520,life:1.05,pel:1,gren:95,sfx:'shoot',fp:'launcher',icon:'M2 8h12v6H2zM14 9h7v4h-7zM5 14h3v4H5z'},
 sunbow:{name:'SUN BOW',key:'6',mag:10,rl:1.3,rate:1.25,dmg:2.4,spr:.008,spd:1150,life:.9,pel:1,pierce:1,col:'#ffd27a',sfx:'shoot',fp:'sunbow',relic:1,desc:"Egyptian archers used composite bows of wood, horn and sinew, which shot far harder than simple bows. Its arrows pierce one target.",icon:'M5 2q11 8 0 16M5 2v16M3 10h16l-3-2v4z'},
 qinbow:{name:'QIN CROSSBOW',key:'7',mag:12,rl:1.6,rate:.55,dmg:1.6,spr:.012,spd:1250,life:.8,pel:1,col:'#e6b25a',sfx:'shoot',fp:'qinbow',relic:1,desc:"The Terracotta Army's crossbowmen used bronze trigger mechanisms made to standard sizes, so parts could be swapped. Fast, accurate bolts.",icon:'M2 9h17v2H2zM15 3q4 7 0 14M7 11h3v5H7z'},
 blowgun:{name:'BLOWGUN',key:'8',mag:16,rl:1.2,rate:.7,dmg:.6,spr:.01,spd:900,life:.9,pel:1,stun:3,col:'#9be36a',sfx:'shoot',fp:'blowgun',relic:1,desc:"Peoples of the Amazon have hunted with long blowguns for centuries. These Warden darts stun a target for 3 seconds.",icon:'M1 9h20v2H1zM3 8h2v4H3zM9 8h2v4H9zM15 8h2v4h-2z'},
 pilum:{name:'PILUM',key:'9',mag:6,rl:1.8,rate:1.45,dmg:3.1,spr:.006,spd:1000,life:.85,pel:1,pierce:1,col:'#d6dde2',sfx:'shoot',fp:'pilum',relic:1,desc:"Roman legionaries threw the pilum, a heavy javelin with a long iron neck that bent on impact, so the enemy could not throw it back. It punches through one target into the next.",icon:'M1 11h13v1H1zM14 10.5h5l3 1-3 1h-5zM12 10h2v3h-2z'},
 sniper:{name:'RIFLE',key:'5',mag:5,rl:2.2,rate:4.2,dmg:5,spr:0,spd:1500,life:.95,pel:1,sfx:'snipeS',fp:'sniper',icon:'M1 10h20v2H1zM7 7h6v3H7zM4 12h3v4H4z'}};
const WORDER=['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun','pilum'];
function wpnHave(k){return k==='sniper'?hasRifle():WPN[k]&&WPN[k].relic?!!(S.relics&&S.relics[k]):true}
function curW(P){return wmodW(WPN[P.weapon]?P.weapon:'darts')}
function selectWeapon(k){const g=G;if(!g||g.snipe||mode!=='play'||!WPN[k]||!wpnHave(k))return;const P=g.P;if(P.weapon===k)return;P.weapon=k;P.fireHeld59=false;if(!P.mags)P.mags={};P.reloadT=0;if(typeof handling68Switch==='function')handling68Switch(g,P);A.sfx('equip69',undefined,undefined,k);g.banner=WPN[k].name+' READY';g.bannerT=.7;hudCache.wbar=null}
function cycleWeapon(d){const g=G;if(!g)return;const list=WORDER.filter(wpnHave);let i=list.indexOf(g.P.weapon);if(i<0)i=0;selectWeapon(list[(i+d+list.length)%list.length])}
/* v66 limited ammunition: magazine + reserve per weapon; reserves start at about 4 magazines and carry up to about 6 */
const AMMO_K={darts:[4,6],smg:[3,5],shotgun:[4,6],launcher:[2,3],sniper:[4,6]};
const resK=k=>AMMO_K[k]||[3,4];
function resMax(k){const w=wmodW(k);return w&&w.mag?w.mag*resK(k)[1]:0}
function wpnRes(P,k){if(!P.res)P.res={};const w=wmodW(k),cap=w&&w.mag?w.mag:0,limits=resK(k);if(P.res[k]===undefined)P.res[k]=cap*limits[0];P.res[k]=combatAmmo51(P.res[k],cap*limits[1]);return P.res[k]}
function magOf(P,k){const w=wmodW(k);if(!w||!w.mag)return 0;if(!P.mags)P.mags={};if(P.mags[k]===undefined)P.mags[k]=w.mag;P.mags[k]=combatAmmo51(P.mags[k],w.mag);return P.mags[k]}
function ammoTot(P,k){return magOf(P,k)+wpnRes(P,k)}
function allEmpty(P){return WORDER.filter(wpnHave).every(k=>ammoTot(P,k)<=0)}
/* reload: move rounds from the reserve into the magazine */
function doReloadFill(P){const k=P.weapon,w=curW(P);if(!P.mags)P.mags={};const cur=combatAmmo51(P.mags[k],w.mag),reserve=combatAmmo51(wpnRes(P,k),resMax(k)),take=Math.min(w.mag-cur,reserve);P.mags[k]=cur+take;P.res[k]=reserve-take}
/* v85 manual reload (touch button): starts the same timer as the automatic reload, so the fill, sound and reload animations are shared */
function canReload(g,P){if(!g||!P||g.snipe||g.mini||mode!=='play'||P.hp<=0||g.winT>0||g.failT>0||P.frenzy>0||P.reloadT>0)return false;const w=curW(P);return !!w.mag&&wpnMag(P)<w.mag&&wpnRes(P,P.weapon)>0}
function doReload(){const g=G;if(!g)return;const P=g.P;if(!canReload(g,P))return;P.reloadT=curW(P).rl;if(typeof handling68Tick==='function')handling68Tick(g);A.sfx('reloadStart69');vib(12)}
/* button state, written only when something changed: busy (ring) / empty / full / dry (no reserve) / low */
function tReloadHud(g,P){const b=$('#tReload'),w=curW(P),show=!!w.mag&&!(P.frenzy>0)&&P.hp>0&&!g.mini;if(hudCache.trv!==show){hudCache.trv=show;b.hidden=!show}if(!show)return;
 const mg=wpnMag(P),rs=wpnRes(P,P.weapon),busy=P.reloadT>0;
 const st=busy?'busy':mg<=0&&rs<=0?'empty':mg>=w.mag?'full':rs<=0?'dry':mg<=Math.max(1,w.mag*.25)?'low':'ok';
 if(hudCache.trs!==st){const was=hudCache.trs;hudCache.trs=st;for(const c of['busy','empty','full','dry','low'])b.classList.toggle(c,c===st);b.setAttribute('aria-disabled',String(st!=='ok'&&st!=='low'));if(was==='busy'&&st!=='empty'&&!reduceMotion){b.classList.remove('done');void b.offsetWidth;b.classList.add('done')}}
 const rp=busy&&w.rl>0?Math.round(clamp(1-P.reloadT/w.rl,0,1)*48)/48:0;if(hudCache.trp!==rp){hudCache.trp=rp;b.style.setProperty('--rp',rp)}
 if(hudCache.trm!==mg||hudCache.trr!==rs||hudCache.tre!==st){hudCache.trm=mg;hudCache.trr=rs;hudCache.tre=st;$('#tReloadN').textContent=st==='empty'?'EMPTY':mg+'|'+rs;b.setAttribute('aria-label','Reload, '+mg+' in magazine, '+rs+' in reserve')}}
/* nothing left in this weapon: switch to the best one that still has rounds */
function autoSwitch(g,P){const list=WORDER.filter(k=>wpnHave(k)&&ammoTot(P,k)>0);if(!list.length)return;const k=list.includes('darts')&&P.weapon!=='darts'?'darts':list[0];if(k!==P.weapon){selectWeapon(k);g.banner='NO AMMO · '+WPN[k].name;g.bannerT=1}}
/* ammo boxes: for the owned weapon that is emptiest (the one in hand counts a bit emptier) */
function ammoNeed(P,roomOnly=false){let best=null,bs=9;for(const k of WORDER){if(!wpnHave(k))continue;const w=wmodW(k);if(!w||!w.mag||roomOnly&&wpnRes(P,k)>=resMax(k))continue;const f=ammoTot(P,k)/(w.mag+resMax(k))*(k===P.weapon?.8:1);if(f<bs){bs=f;best=k}}return best||(roomOnly?null:'darts')}
const AMMO_DROP={trooper:1,eel:1,turret:1,relay:1,pylon:1,sentinel:1,node:.5,drone:.5};
function dropAmmo(x,y,mult,k){const g=G;if(!g||g.snipe||g.mini||!g.P)return;const P=g.P;k=k||ammoNeed(P);const w=wmodW(k);if(!w||!w.mag)return;const n=Math.max(1,Math.round(w.mag*mult));
 g.pk.push({type:'ammo',w:k,val:n,x:x+rnd(-12,12),y:y+rnd(-12,12),vx:rnd(-70,70),vy:rnd(-70,70),t:0})}
/* boss fights have few adds to drop ammo, so the arena has two supply crates near the start; each hands out an ammo box and refills in 15 s */
function cacheSetup(g){g.caches=[];const m=g.m;if(!(m&&(m.kind==='Boss'||m.koko))||g.snipe||g.mini)return;for(let i=0;i<2;i++){const s=findSpot(g,0,40);let ok=null;for(let k=0;k<40;k++){const a=rnd(0,TAU),d=rnd(160,380),x=g.P.x+Math.cos(a)*d,y=g.P.y+Math.sin(a)*d;if(x>60&&y>60&&x<g.L.w-60&&y<g.L.h-60&&!rockHit(g.L,x,y,36)&&!g.caches.some(c=>hyp(c.x-x,c.y-y)<200)){ok={x,y};break}}const q=ok||s;g.caches.push({x:q.x,y:q.y,cd:0})}}
function cacheTick(g,dt){if(!g.caches)return;const P=g.P;for(const c of g.caches){if(c.cd>0){c.cd-=dt;continue}if(hyp(P.x-c.x,P.y-c.y)<52&&(P.z||0)<30){const k=ammoNeed(P,true);if(!k||wpnRes(P,k)>=resMax(k))continue;const w=wmodW(k);const box={w:k,val:Math.max(1,Math.round(w.mag*1.5))};if(pickAmmo(g,P,box)){c.cd=15;if(!g.cacheSaid){g.cacheSaid=1;g.banner='SUPPLY CRATE · REFILLS EVERY 15 S';g.bannerT=2}}}}}
function pickAmmo(g,P,p){if(!p||!Number.isFinite(p.val)||p.val<=0)return false;
 let k=p.w,val=Math.floor(p.val);if(val<=0)return false;
 if(!WPN[k]||!wpnHave(k)||wpnRes(P,k)>=resMax(k)){const alt=ammoNeed(P,true);if(!alt||!wpnHave(alt)||wpnRes(P,alt)>=resMax(alt))return false;const w0=wmodW(k),w1=wmodW(alt);if(w0&&w0.mag)val=Math.max(1,Math.round(val/w0.mag*w1.mag));k=alt}
 const add=Math.min(val,resMax(k)-wpnRes(P,k));if(!(add>0))return false;
 P.res[k]+=add;A.sfx('ammo');txt(g,P.x,P.y-38,'+'+add+' '+WPN[k].name,'#d8c27a');P.ammoFlash=.45;if(P.mags&&(P.mags[P.weapon]??1)<=0&&k===P.weapon&&!(P.reloadT>0)){P.reloadT=curW(P).rl;A.sfx('reloadStart69')}return true}
function wpnMag(P){if(!WPN[P.weapon])P.weapon='darts';return curW(P).mag?magOf(P,P.weapon):Infinity}
function pBlast(g,x,y,rad,dmg,weapon){if(typeof record240==='function')record240(g,3,x,4,y,0,0,rad);fxBoom(g,x,y,rad*1.05,'#ffd27a');burst(g,x,y,22,'#ffd84a',320,.6,5);burst(g,x,y,10,'#ff8a1f',200,.5,4);ring(g,x,y,rad,'#ffd84a',.4);A.sfx('boom',x,y);shake(7);vib(25);phys65Blast(g,x,y,rad,dmg);
 for(const e of g.en){if(e.dead)continue;const d=hyp(e.x-x,e.y-y);if(d<rad+e.r){if(hitEnemy(e,dmg*(1-.55*clamp(d/(rad+e.r),0,1)),weapon)){if(typeof react240==='function')react240(g,e,e.x-x,e.y-y,dmg);phys65Impulse(g,e,x,y,125*(1-.55*clamp(d/(rad+e.r),0,1)))}}}
 for(const c of g.cages){if(!c.open&&hyp(c.x-x,c.y-y)<rad*.6){c.hp-=dmg*.5;if(c.hp<=0){c.open=true;A.sfx('cage');burst(g,c.x,c.y,18,'#b9c8db',220,.6,3)}}}}
/* fires the current weapon; returns true when a shot left the barrel */
function fireWeapon(g,P,aim,fr){if(!aim||!Number.isFinite(aim.a)||P.hp<=0||g.failT>0||g.winT>0)return false;const w=curW(P),sn=P.weapon==='sniper';const m=wpnMag(P);if(m<=0&&!fr){if(!(P.reloadT>0)){if(wpnRes(P,P.weapon)>0){P.reloadT=w.rl;A.sfx('reloadStart69')}else{P.fireCd=.35;A.sfx('ui');autoSwitch(g,P)}}return false}
 if(w.mag&&!fr){P.mags[P.weapon]=m-1;if(m-1<=0&&wpnRes(P,P.weapon)>0){P.reloadT=w.rl;A.sfx('reloadStart69')}}
 P.fireCd=(P.st.rate*w.rate/(fr?(sn?1.6:2.4):1))/(P.pw&&P.pw.over?1.3:1);
 const sm=sprMul(g,P);if(P.crouchOn)P.peekT=.45;P.lastShotT=g.t;const nb0=g.bl.length;
 const a=aim.a,mx=P.x+Math.cos(P.ang)*30+Math.cos(P.ang+Math.PI/2)*8,my=P.y+Math.sin(P.ang)*30+Math.sin(P.ang+Math.PI/2)*8,sx0=g.v3||rockHitB(g.L,mx,my,3)?P.x+Math.cos(a)*6:mx,sy0=g.v3||rockHitB(g.L,mx,my,3)?P.y+Math.sin(a)*6:my;const base=P.st.dmg*w.dmg;
 if(sn){pShot(sx0,sy0,a,base*(1+.2*gl('heavy')),fr?5:3,'#3ff0ff',w.spd,w.life);g.bl[g.bl.length-1].rifle=true;shake(3)}
 else if(w.pel>1){const pm=Math.sqrt(Math.max(sm,.35));for(let i=0;i<w.pel;i++){const o=((i/(w.pel-1)-.5)*w.spr+rnd(-.03,.03))*pm;pShot(sx0,sy0,a+o,base,fr?1:0,'#ffb25c',w.spd*rnd(.9,1.1),w.life*rnd(.85,1.1))}shake(4)}
 else{pShot(sx0,sy0,a+rnd(-w.spr,w.spr)*sm,base,fr?2:(w.pierce||0),w.gren?'#ffd84a':w.col,w.spd,w.life);const b=g.bl[g.bl.length-1];if(w.stun)b.stun=w.stun;if(w.gren){b.gren=w.gren;b.r=8}if(P.pw&&P.pw.triple&&!w.gren){pShot(sx0,sy0,a-.17,base*.8,fr?2:0);pShot(sx0,sy0,a+.17,base*.8,fr?2:0)}}
 /* v48: rounds leave the barrel visually (they converge on the true line) and rise/fall to the crosshair point */ const muzzle=combatMuzzle572(g,P);for(let q=nb0;q<g.bl.length;q++){const b=g.bl[q];b.weapon=P.weapon;if(g.v3&&!b.gren){b.vx*=V3SPD;b.vy*=V3SPD;b.life/=V3SPD;b.l0/=V3SPD}b.visualStart=!!muzzle;b.ox=muzzle?muzzle.x-b.x:mx-b.x;b.oy=muzzle?muzzle.z-b.y:my-b.y;b.visualH=muzzle?muzzle.y:b.h;if(g.v3&&aim.hy!==undefined){b.hv1=aim.hy;b.hd=Math.max(40,aim.hd||300)}if(aim.gd&&!w.gren){const sp=hyp(b.vx,b.vy)||1;const tl=aim.gd/sp;if(tl<b.life){b.life=tl;b.l0=tl;b.gnd=1}}if(muzzle&&!b.gren)b.cd=tracerConverge573(b)}
 g.parts.push({x:mx+Math.cos(a)*14,y:my+Math.sin(a)*14,vx:P.vx,vy:P.vy,life:.06,max:.06,size:(fr?24:17)*(w.pel>1?1.5:1),col:'#ffb25c',k:'flash'});A.sfx(w.sfx,undefined,undefined,P.weapon);const visual68=typeof handling68Shot==='function'?handling68Shot(g,P):null;if(g.v3){V3.recoil=visual68?.kick??(w.pel>1||w.gren?1.35:sn?1.2:w.rate<.6?.6:1);WS.kx=rnd(-1,1);V3.ck=(typeof reduceMotion!=='undefined'&&reduceMotion||S.set&&S.set.shake===false)?0:Math.min(.07,(V3.ck||0)+(w.pel>1||w.gren?.03:sn?.022:w.rate<.6?.007:.013))}return true}
function wbarHTML(P){const emp=k=>ammoTot(P,k)<=0?' empty':'';const hk=G&&G.v3&&G.L&&G.L.anchors&&G.L.anchors.length?`<button class="ws tool" data-tool="grapple" aria-label="Grapple hook"><svg viewBox="0 0 22 20" aria-hidden="true"><path d="M4 17l5-5M9 12a4 4 0 1 1 5-6l3-3 2 2-3 3a4 4 0 0 1-6 5z" fill="none" stroke="currentColor" stroke-width="2"/></svg><b>GRAPPLE</b>${I.touch?'':'<i>G</i>'}</button>`:'';return WORDER.filter(wpnHave).map(k=>{const w=WPN[k];return`<button class="ws${P.weapon===k?' on':''}${emp(k)}" data-w="${k}" aria-label="${w.name}" aria-pressed="${P.weapon===k}"><svg viewBox="0 0 22 20" aria-hidden="true"><path d="${w.icon}" fill="currentColor"/></svg><b>${w.name}</b>${I.touch?'':`<i>${w.key}</i>`}</button>`}).join('')+hk}
/* ---------- v16: squad AI for troopers ---------- */
function losClear(L,x0,y0,x1,y1){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d/26);for(let i=1;i<n;i++){const f=i/n;if(rockHitB(L,x0+(x1-x0)*f,y0+(y1-y0)*f,2))return false}return true}
function findCover(L,e,P){let best=null,bs=1e9;for(const k of L.rocks){if(k.water||k.inv||k.cr<16)continue;const d=hyp(k.x-e.x,k.y-e.y);if(d>340)continue;const ax=k.x-P.x,ay=k.y-P.y,al=hyp(ax,ay)||1;const off=k.cr+e.r+6;const cx0=k.x+ax/al*off,cy0=k.y+ay/al*off;if(cx0<40||cy0<40||cx0>L.w-40||cy0>L.h-40)continue;const sc=d+hyp(cx0-P.x,cy0-P.y)*.25;if(al<160)continue;if(sc<bs){bs=sc;best={x:cx0,y:cy0,k}}}return best}
function squadAlert(g,e){for(const o of g.en){if(o===e||o.dead||o.friend||o.ally||o.aggro)continue;if((o.type==='trooper'||o.type==='drone')&&hyp(o.x-e.x,o.y-e.y)<320){o.aggro=true;if(o.type==='trooper'){trooperInit(o);o.ai='react';o.aiT=rnd(.35,.8)}}}}
// Only choose directly reachable cover. Test a bounded set of nearby faces.
function urbanCover98(g,e,p,prior){
 const L=g.L;
 if(!L.urb||!L.decks||e.probe98>g.t)return prior;
 e.probe98=g.t+.38;
 let score=prior?Math.hypot(e.x-prior.x,e.y-prior.y):310,best=prior,probes=0;
 const r=e.r||17;
 for(const d of L.decks){
  if(!(d.wall||d.prop)||d.dead65||Math.abs(d.x-e.x)>d.br+310||Math.abs(d.y-e.y)>d.br+310)continue;
  const dx=d.x-p.x,dy=d.y-p.y,len=Math.hypot(dx,dy);
  if(len<90)continue;
  const a=dx*d.c+dy*d.s,b=dy*d.c-dx*d.s;
  const k=Math.min((d.hw+r+7)/Math.max(.001,Math.abs(a)),(d.hd+r+7)/Math.max(.001,Math.abs(b)));
  const x=d.x+dx*k,y=d.y+dy*k,dist=Math.hypot(x-e.x,y-e.y);
  if((g.m?.city98&&g.near104&&g.near104.era===g.tf?.era&&g.t>=g.near104.t&&g.t-g.near104.t<.8&&Math.hypot(x-g.near104.x,y-g.near104.y)<64)||dist>=score||g.en.some(o=>o!==e&&!o.dead&&o.ai==='cover'&&o.cov?.urban98===d))continue;
  if(++probes>6)break;
  let clear=true;
  const n=Math.max(1,Math.ceil(dist/18));
  for(let j=1;j<=n;j++)if(solidHit(L,e.x+(x-e.x)*j/n,e.y+(y-e.y)*j/n,r)){clear=false;break}
  if(clear){best={x,y,urban98:d};score=dist}
 }
 return best
}
function clearShot98(g,e,x,y){
 if(!g.L.urb)return true;
 const dx=x-e.x,dy=y-e.y,ll=dx*dx+dy*dy;
 if(ll<1)return false;
 for(const o of g.en){
  if(o===e||o.dead||o.type!=='trooper')continue;
  const a=o.x-e.x,b=o.y-e.y,t=(a*dx+b*dy)/ll;
  if(t>0&&t<1&&(a-t*dx)**2+(b-t*dy)**2<((o.r||17)+3)**2)return false
 }
 return true
}
function trooperInit(e){if(e.pref)return;e.ai=e.ai||'patrol';e.aiT=e.aiT||0;e.home={x:e.x,y:e.y};e.pref=rnd(230,330);e.sd=Math.random()<.5?1:-1;e.burst=0;e.err=.22;if(e.mag===undefined)e.mag=3}
function trooperAI(e,dt,d,ux,uy,dx,dy,pAlive){const g=G,P=g.P,L=g.L,T=ET.trooper;trooperInit(e);const kit=kit152(g,e);if(kit&&!e.fit152){e.fit152=true;e.pref=kit.range*.53;e.mag=3+kit.c}
 const vision=ai63Vision(g,e,d,pStance(P)?420:680);const sees=e.sees=vision.seen;if(vision.changed){e.lsx=e.lsy=undefined;e.lost=0;e.pt=null;if(['search','cover','flank'].includes(e.ai)){e.ai='patrol';e.aggro=false}}
 observe97(g,e,vision);pressure132(g,e,vision);if(sees){e.lsx=vision.x;e.lsy=vision.y;e.lost=0;if(e.ai==='search'){e.ai='fight';e.aiT=1.5}}else if(e.aggro&&e.ai!=='patrol'&&pAlive){e.lost=(e.lost||0)+dt;if(e.lost>2.8&&e.ai!=='search'){e.ai='search';e.aiT=2.5;e.pt={x:e.lsx??e.x,y:e.lsy??e.y}}}
 if(e.ai==='patrol'){if(pAlive&&((sees&&d<(pStance(P)?300:560))||e.flash>0||e.aggro)){e.ai='react';e.aiT=rnd(.3,.6);e.aggro=true;if(sees||e.flash>0)squadAlert(g,e)}else{e.aiT-=dt;if(e.aiT<=0||!e.pt){e.pt={x:clamp(e.home.x+rnd(-160,160),50,L.w-50),y:clamp(e.home.y+rnd(-160,160),50,L.h-50)};e.aiT=rnd(2.5,5)}const tx=e.pt.x-e.x,ty=e.pt.y-e.y,tl=hyp(tx,ty)||1;if(tl>18){const w=walk72(g,e,e.pt.x,e.pt.y,tx/tl,ty/tl);steer(e,w[0],w[1],T.spd*.38,dt,2)}else{steer(e,0,0,0,dt,3);e.ang+=Math.sin(e.t*.7+e.seed)*dt*.6}if(hyp(e.vx,e.vy)>8)e.ang=Math.atan2(e.vy,e.vx);return}}
 if(!pAlive){steer(e,0,0,0,dt);return}
 if(e.ai==='search'){e.aiT-=dt;const pt=e.pt||e.home||e,tx=pt.x-e.x,ty=pt.y-e.y,l=hyp(tx,ty)||1;if(l>24){const w=walk72(g,e,pt.x,pt.y,tx/l,ty/l),wx=w[0],wy=w[1];/* 72.0: time to finish the walk round a corner, once per search */if(!pt.t72&&e.nav72){pt.t72=1;e.aiT+=Math.min(5,routeLen72(e)/(T.spd*.55))}steer(e,wx,wy,T.spd*.55,dt,3);e.ang+=angDiff(e.ang,Math.atan2(wy,wx))*Math.min(1,dt*4)}else{steer(e,0,0,0,dt,4);e.ang+=dt*.8}if(e.aiT<=0){e.ai='patrol';e.aggro=false;e.pt=null;e.aiT=0;e.lost=0;txt(g,e.x,e.y-e.r-20,'LOST YOU','#6fe08a')}return}
 if(!sees&&e.lsx===undefined&&e.ai!=='react'){e.ai='search';e.aiT=2.5;e.pt={x:e.x,y:e.y};steer(e,0,0,0,dt,4);return}
 if(!sees&&e.lsx!==undefined){dx=e.lsx-e.x;dy=e.lsy-e.y;d=hyp(dx,dy)||1;ux=dx/d;uy=dy/d}e.ang+=angDiff(e.ang,Math.atan2(dy,dx))*Math.min(1,dt*7);
 if(e.ai==='react'){e.aiT-=dt;steer(e,0,0,0,dt,4);if(e.aiT<=0){e.ai='fight';e.aiT=rnd(1.5,3)}return}
 // separation from squadmates
 let sx=0,sy=0;for(const o of g.en){if(o===e||o.dead||o.type!=='trooper')continue;const ox=e.x-o.x,oy=e.y-o.y,od=hyp(ox,oy);if(od<70&&od>0){sx+=ox/od*(70-od)/70;sy+=oy/od*(70-od)/70}}
 e.aiT-=dt;
 if(e.ai==='fight'){const hurt=e.hp<e.max*.5;if(sees&&((hurt&&!e.usedCover)||(e.mag===0)||pressure104(g,e))){let c=urbanCover98(g,e,P,choose108(g,e,P,findCover(L,e,P)));if(typeof cover166==='function')c=cover166(g,e,P,c);if(c){e.cov=c;e.ai='cover';e.aiT=rnd(2.2,3.6);e.usedCover=hurt}}
  if(e.ai==='fight'){if(e.aiT<=0){if(!(e.plan132>g.t))e.sd*=-1;e.aiT=rnd(1.4,2.8);let sq=0,flanking=false;for(const o of g.en)if(!o.dead&&o.type==='trooper'&&o.aggro){sq++;if(o.ai==='flank')flanking=true}
    if(sees&&!flanking&&sq>=3&&Math.random()<(e.habit97?.still>1.4?.52:.3)){e.ai='flank';e.aiT=rnd(2.5,4);e.fa=Math.atan2(-dy,-dx)+e.sd*1.25}}
   const spacing=e.pref+(sees&&e.habit97?.rush>.5?45:0);
   const corner=!sees&&e.lsx!==undefined&&route72(g,e,e.lsx,e.lsy);if(corner){const w=walk72(g,e,e.lsx,e.lsy,ux,uy);steer(e,w[0]+sx*.5,w[1]+sy*.5,T.spd,dt,2.6)}else{const rad=d>spacing+50?1:d<spacing-60?-1:0;let tx=ux*rad-uy*e.sd*.8+sx*1.4,ty=uy*rad+ux*e.sd*.8+sy*1.4;const l=hyp(tx,ty)||1;steer(e,tx/l,ty/l,T.spd*(rad?1:.75),dt,2.6)}}}
 if(e.ai==='flank'){const tx0=(sees?P.x:(e.lsx??e.x))+Math.cos(e.fa)*e.pref,ty0=(sees?P.y:(e.lsy??e.y))+Math.sin(e.fa)*e.pref,tx=tx0-e.x,ty=ty0-e.y,tl=hyp(tx,ty)||1,w=walk72(g,e,tx0,ty0,tx/tl,ty/tl);steer(e,w[0]+sx,w[1]+sy,T.spd*1.15,dt,3);if(tl<40||e.aiT<=0){e.ai='fight';e.aiT=rnd(1.5,2.5)}}
 if(e.ai==='cover'&&(e.cov?.prop108?.dead65||e.cov?.car166&&gone166(e))){e.ai='fight';e.aiT=.45;e.cov=null}
 if(e.ai==='cover'){const c=e.cov,tx=c.x-e.x,ty=c.y-e.y,tl=hyp(tx,ty)||1;if(tl>14){const w=walk72(g,e,c.x,c.y,tx/tl,ty/tl);steer(e,w[0],w[1],T.spd*1.2,dt,3.2)}else steer(e,0,0,0,dt,5);if(e.mag===0&&e.rlT<=0)e.mag=3+(kit?.c||0);if(e.aiT<=0){e.ai='fight';e.aiT=rnd(1.4,2.4)}}
 // burst fire with settling aim; holds fire without line of sight
 e.cd-=dt;e.rlT=(e.rlT||0)-dt;e.err=Math.max(.04,e.err-dt*.05);if(e.mag===undefined)e.mag=3;
 if(e.cd<=0&&d<(kit?.range||560)&&sees&&e.mag>0&&!g.inStealth&&clearShot98(g,e,vision.x,vision.y)&&burst90(g,e)){const ang=Math.atan2(vision.y-e.y,vision.x-e.x)+rnd(-e.err,e.err)*(kit?kit.spread*(1-.055*kit.h):1);if(kit)fire152(e,kit,ang,T);else eShot(e,ang,240,T.dmg*.45,{col:e.skin==='guardian'?'#9be36a':e.skin==='pharaoh'?'#ffcf5a':'#ff5a7a'});e.burst++;if(e.burst>=(kit?.burst||3)){e.burst=0;e.cd=1.9*FR()*rnd(.85,1.2);e.mag--;if(e.mag<=0){e.mag=0;e.rlT=e.reloadSpan98=2-.11*(kit?.h||0)}}else e.cd=kit?.delay||.17}
 if(e.mag===0&&e.rlT<=0&&e.ai!=='cover'){e.mag=3+(kit?.c||0)}}
/* ---------- v16: main battle tank (Ram Tank boss) ---------- */
function tankTex(kind){return v3Pat('tank_'+kind,(x,n)=>{const r=mulberry(kind==='camo'?21:33);
 if(kind==='camo'){x.fillStyle='#525a42';x.fillRect(0,0,n,n);const blot=(c,k,s)=>{x.fillStyle=c;for(let i=0;i<k;i++){const cx0=r()*n,cy0=r()*n;x.beginPath();for(let j=0;j<9;j++){const a=j/9*TAU,rr=s*(.55+r()*.6);x.lineTo(cx0+Math.cos(a)*rr,cy0+Math.sin(a)*rr*.7)}x.closePath();x.fill()}};blot('#3c4230',14,34);blot('#6b6f52',10,26);blot('#4a3e2e',8,22);
  for(let i=0;i<2600;i++){const v=r();x.fillStyle=v<.5?`rgba(0,0,0,${r()*.12})`:`rgba(255,250,230,${r()*.06})`;x.fillRect(r()*n,r()*n,1.5,1.5)}
  x.strokeStyle='rgba(20,18,12,.35)';x.lineWidth=1.2;for(let i=0;i<7;i++){const y=r()*n;x.beginPath();x.moveTo(0,y);x.lineTo(n,y);x.stroke()}for(let i=0;i<5;i++){const xx=r()*n;x.beginPath();x.moveTo(xx,0);x.lineTo(xx,n);x.stroke()}
  for(let i=0;i<120;i++){x.fillStyle='rgba(30,26,18,.45)';x.beginPath();x.arc(r()*n,r()*n,1.4,0,TAU);x.fill()}
  const gr=x.createLinearGradient(0,n*.6,0,n);gr.addColorStop(0,'rgba(90,70,40,0)');gr.addColorStop(1,'rgba(90,70,40,.35)');x.fillStyle=gr;x.fillRect(0,0,n,n);
  for(let i=0;i<40;i++){x.strokeStyle=`rgba(40,32,20,${.08+r()*.12})`;x.lineWidth=1+r()*2;const xx=r()*n;x.beginPath();x.moveTo(xx,r()*n*.5);x.lineTo(xx+r()*4-2,n);x.stroke()}}
 else{x.fillStyle='#1a1a1a';x.fillRect(0,0,n,n);for(let i=0;i<16;i++){const y=i*n/16;x.fillStyle='#2c2c2c';x.fillRect(0,y,n,n/16*.62);x.fillStyle='#3a3a3a';x.fillRect(n*.12,y+2,n*.22,n/16*.3);x.fillRect(n*.66,y+2,n*.22,n/16*.3);x.fillStyle='#111';x.fillRect(n*.47,y,n*.06,n/16)}}})}
function v3Tank(R){const T=THREE,g=new T.Group(),hull=new T.Group();hull.name='hull';g.add(hull);
 const keep=m=>{m.userData.keep=true;return m};const cm=keep(new T.MeshStandardMaterial({map:tankTex('camo'),roughness:.72,metalness:.32,envMapIntensity:.7}));
 const steel=keep(new T.MeshStandardMaterial({color:v3c('#2a2e30'),roughness:.45,metalness:.75})),dark=keep(new T.MeshStandardMaterial({color:v3c('#2a2e2a'),roughness:.58,metalness:.38})),rub=keep(new T.MeshStandardMaterial({color:v3c('#141414'),roughness:.9,metalness:.05}));
 const tt=tankTex('track').clone();tt.needsUpdate=true;tt.wrapS=tt.wrapT=T.RepeatWrapping;tt.repeat.set(1,6);const trm=keep(new T.MeshStandardMaterial({map:tt,roughness:.85,metalness:.35}));
 const red=v3Mat('#ff3d6e',{basic:true}),lamp=v3Mat('#fff2c8',{basic:true});
 const M=(geo,mat,x,y,z,rx,ry,rz,sx,sy,sz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);if(sx)m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;return m};
 // hull: extruded side profile with sloped glacis
 const sh=new T.Shape();[[-1.22,.30],[1.06,.30],[1.36,.56],[1.10,.84],[-1.12,.86],[-1.26,.68]].forEach(([x,y],i)=>i?sh.lineTo(x*R,y*R):sh.moveTo(x*R,y*R));sh.closePath();
 const hg=new T.ExtrudeGeometry(sh,{depth:1.36*R,bevelEnabled:true,bevelThickness:.03*R,bevelSize:.03*R,bevelSegments:2});hg.translate(0,0,-.68*R);boxUV(hg,R);hull.add(M(hg,cm,0,0,0));
 // fenders + side skirts
 for(const z of[-1,1]){hull.add(M(new T.BoxGeometry(2.56*R,.05*R,.42*R),cm,0,.66*R,z*.86*R));const sk=M(new T.BoxGeometry(2.3*R,.3*R,.05*R),cm,-.02*R,.5*R,z*1.07*R);hull.add(sk);for(let i=0;i<6;i++)hull.add(M(new T.BoxGeometry(.02*R,.28*R,.06*R),dark,(-1+i*.4)*R,.5*R,z*1.08*R));
  // tracks: belt + wheels
  const belt=M(new T.BoxGeometry(2.5*R,.46*R,.34*R),trm,0,.27*R,z*.86*R);hull.add(belt);
  const wg=new T.CylinderGeometry(.17*R,.17*R,.1*R,18);wg.rotateX(Math.PI/2);for(let i=0;i<6;i++){const w=M(wg,rub,(-.95+i*.38)*R,.19*R,z*1.04*R);w.name='wheel';hull.add(w);const hub=M(new T.CylinderGeometry(.07*R,.07*R,.12*R,10).rotateX(Math.PI/2),steel,(-.95+i*.38)*R,.19*R,z*1.05*R);hub.name='wheel';hull.add(hub)}
  const sp=M(new T.CylinderGeometry(.21*R,.21*R,.12*R,10).rotateX(Math.PI/2),steel,1.2*R,.36*R,z*1.0*R);sp.name='wheel';hull.add(sp);const id=M(new T.CylinderGeometry(.18*R,.18*R,.12*R,16).rotateX(Math.PI/2),steel,-1.22*R,.34*R,z*1.0*R);id.name='wheel';hull.add(id)}
 // engine deck, exhaust, lights, tools
 for(let i=0;i<4;i++)hull.add(M(new T.BoxGeometry(.14*R,.02*R,.9*R),dark,(-1.0+i*.18)*R,.875*R,0));hull.add(M(new T.BoxGeometry(.08*R,.14*R,.5*R),dark,-1.27*R,.62*R,.25*R));
 for(const z of[-1,1]){hull.add(M(new T.CylinderGeometry(.05*R,.05*R,.04*R,12).rotateZ(Math.PI/2),lamp,1.3*R,.66*R,z*.5*R));hull.add(M(new T.BoxGeometry(.04*R,.03*R,.16*R),red,1.12*R,.83*R,z*.32*R))}
 // ram dozer blade with teeth + hydraulics
 const bl=new T.Group();bl.position.set(1.52*R,.32*R,0);hull.add(bl);const bg=new T.CylinderGeometry(.55*R,.55*R,2.05*R,20,1,true,-.55,1.1);bg.rotateX(Math.PI/2);bg.rotateY(Math.PI);const blade=M(bg,keep(new T.MeshStandardMaterial({color:v3c('#5a5f52'),roughness:.55,metalness:.6,side:T.DoubleSide})),.5*R,.05*R,0);bl.add(blade);
 for(let i=0;i<9;i++)bl.add(M(new T.ConeGeometry(.05*R,.2*R,8).rotateZ(-Math.PI/2),steel,.12*R,-.2*R,(-.9+i*.225)*R));for(const z of[-.6,.6])bl.add(M(new T.CylinderGeometry(.04*R,.04*R,.5*R,8).rotateZ(1.1),steel,-.22*R,.12*R,z*R));
 // turret: angular extruded plan, mantlet, barrel with fume extractor + muzzle brake
 const tu=new T.Group();tu.name='turret';tu.position.set(-.12*R,.86*R,0);hull.add(tu);const ts=new T.Shape();[[.78,0],[.5,.56],[-.62,.6],[-.92,.38],[-.92,-.38],[-.62,-.6],[.5,-.56]].forEach(([x,z],i)=>i?ts.lineTo(x*R,z*R):ts.moveTo(x*R,z*R));ts.closePath();
 const tg=new T.ExtrudeGeometry(ts,{depth:.36*R,bevelEnabled:true,bevelThickness:.05*R,bevelSize:.05*R,bevelSegments:2});tg.rotateX(-Math.PI/2);boxUV(tg,R);tu.add(M(tg,cm,0,.02*R,0));
 tu.add(M(new T.BoxGeometry(.26*R,.26*R,.42*R),cm,.78*R,.2*R,0));const gun=new T.Group();gun.name='gun';gun.position.set(.86*R,.2*R,0);tu.add(gun);
 const brl=M(new T.CylinderGeometry(.06*R,.075*R,2.0*R,14).rotateZ(-Math.PI/2),steel,1.0*R,0,0);gun.add(brl);gun.add(M(new T.CylinderGeometry(.1*R,.1*R,.34*R,14).rotateZ(-Math.PI/2),steel,1.05*R,0,0));gun.add(M(new T.BoxGeometry(.2*R,.13*R,.16*R),dark,2.02*R,0,0));
 const fl=M(new T.SphereGeometry(.22*R,10,8),v3Mat('#ffd27a',{basic:true,op:.85,add:true}),2.2*R,0,0);fl.name='flash';fl.visible=false;gun.add(fl);
 const cup=M(new T.CylinderGeometry(.17*R,.19*R,.14*R,16),cm,-.3*R,.46*R,.24*R);tu.add(cup);tu.add(M(new T.CylinderGeometry(.15*R,.15*R,.03*R,16),dark,-.34*R,.55*R,.24*R,0,0,.4));tu.add(M(new T.CylinderGeometry(.02*R,.02*R,.5*R,8).rotateZ(-Math.PI/2),dark,-.05*R,.6*R,.24*R));
 tu.add(M(new T.BoxGeometry(.22*R,.12*R,.14*R),dark,.2*R,.46*R,-.28*R));tu.add(M(new T.BoxGeometry(.05*R,.04*R,.1*R),red,.32*R,.47*R,-.28*R));
 for(const z of[-1,1])for(let i=0;i<3;i++)tu.add(M(new T.CylinderGeometry(.035*R,.035*R,.14*R,8).rotateZ(-1.0),dark,.36*R,(.24+i*.06)*R,z*.56*R));
 /* turret bustle (stowage box): camo-painted like the rest of the turret with a darker lid lip; it was a bare near-black slab that filled the screen in the boss intro and in third person from behind */tu.add(M(boxUV(new T.BoxGeometry(.5*R,.22*R,1.1*R),R),cm,-1.05*R,.22*R,0));tu.add(M(new T.BoxGeometry(.53*R,.025*R,1.13*R),dark,-1.05*R,.335*R,0));for(let i=0;i<5;i++)tu.add(M(new T.BoxGeometry(.5*R,.02*R,.02*R),steel,-1.05*R,.358*R,(-.5+i*.25)*R));
 const ant=M(new T.CylinderGeometry(.008*R,.014*R,1.5*R,6),dark,-.75*R,1.1*R,-.42*R);ant.rotation.z=.12;tu.add(ant);
 g.userData.tank={hull,tu,gun,fl,wheels:[],tt,R};hull.traverse(o=>{if(o.name==='wheel')g.userData.tank.wheels.push(o)});return g}
function boxUV(geo,R){const p=geo.attributes.position,n=geo.attributes.normal;if(!n)geo.computeVertexNormals();const nn=geo.attributes.normal,uv=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(nn.getX(i)),ay=Math.abs(nn.getY(i)),az=Math.abs(nn.getZ(i));let u,v;if(ay>=ax&&ay>=az){u=x;v=z}else if(ax>=az){u=z;v=y}else{u=x;v=y}uv.push(u/(R*2.2),v/(R*2.2))}geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return geo}
function v3AnimTank(o,e,m,dt,t){const k=o.userData.tank;if(!k)return;const R=k.R;const hy=m.yaw==null?(e.ang||0):m.yaw;const fwd=Math.cos(hy)*m.vx+Math.sin(hy)*m.vz;const dd=(m.d||0)*Math.sign(fwd||1);
 for(const w of k.wheels)w.rotation.z-=dd/(.18*R);k.tt.offset.y-=dd/(R*2.5)*1.0;
 const P=G.P,ta=Math.atan2(P.y-e.y,P.x-e.x);k.ty=angLerp(k.ty==null?0:k.ty,ta-hy,1-Math.exp(-dt*3.5));k.tu.rotation.y=-k.ty;
 k.rc=Math.max(0,(k.rc||0)-dt*3);if(e.fk){k.rc=1;e.fk=0}k.gun.position.x=.86*R-k.rc*.28*R;k.fl.visible=k.rc>.75;
 const chg=e.st==='charge',wind=e.st==='wind';k.pt=lerp(k.pt||0,chg?-.06:wind?.03:0,1-Math.exp(-dt*6));k.hull.rotation.z=k.pt+Math.sin(t*22)*.004*(m.spd>20?1:0);k.hull.position.y=Math.sin(t*30)*.006*R*(m.spd>20?1:.2)}
/* ---------- v16: helicopter flight between continents ---------- */
let FLT=null;const FL_IMG={};
function flImg(k,src){if(!FL_IMG[k]){FL_IMG[k]={im:null};const im=new Image();im.onload=()=>{FL_IMG[k].im=im};im.src=src}return FL_IMG[k].im}
function flPreload(){flImg('heli','assets/heli.webp');flImg('emb','assets/emblem.webp');const sk=hskinOf().id==='warlord'?'warlord':'classic';flImg('hjr_'+sk,'assets/hj_'+sk+'_ready.webp');flImg('hjj_'+sk,'assets/hj_'+sk+'_jump.webp')}
function contOf(i){return i<SN?'na':M[i].cont}
function flyThen(i,cb){const to=contOf(i),from=S.lastCont||'na';const go=()=>{S.lastCont=to;persist();cb()};if(from===to||S.set.flight===false||reduceMotion){go();return}startFlight(from,to,i,go)}
function startFlight(from,to,i,cb){flPreload();const m=M[i];phImg(PH_FILES.sky(ACT_SKY[m.act]||'alpine')).then(im=>{if(FLT)FLT.sky=im}).catch(()=>{});
 const r=mulberry(7);FLT={from,to,i,cb,t:0,dur:9.4,sk:(hskinOf().id==='warlord'?'warlord':'classic'),sky:null,clouds:Array.from({length:14},()=>({x:r(),y:.15+r()*.7,s:.5+r()*1.4,v:.5+r()*.9,a:.25+r()*.4})),done:false};
 const sk=PH.img[PH_FILES.sky(ACT_SKY[m.act]||'alpine')];if(sk)sk.then(im=>{if(FLT)FLT.sky=im});
 mode='flight';showOnly(null);$('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;A.sfx('ui');flSound(true)}
function endFlight(){if(!FLT||FLT.done)return;FLT.done=true;flSound(false);const cb=FLT.cb;FLT=null;mode='menu';cb()}
function updFlight(dt){if(!FLT)return;FLT.t+=dt;if(FLT.t>=FLT.dur)endFlight()}
function flSound(on){A.flight69=!!on;if(A.applySettings69)A.applySettings69()}
function renderFlight(){const F=FLT;if(!F)return;const t=F.t,k=t/F.dur;cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 // sky panorama, slow parallax
 const sky=F.sky;if(sky){const sh=H*1.25,sw=sh*sky.width/sky.height;const ox=-(t*28)%sw;const sy=-(sh*.5-H*.55);for(let x0=ox;x0<W;x0+=sw)cx.drawImage(sky,x0,sy,sw,sh)}else{const gr=cx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a6a9a');gr.addColorStop(.6,'#a8c8e0');gr.addColorStop(1,'#6a7a6a');cx.fillStyle=gr;cx.fillRect(0,0,W,H)}
 // speed clouds
 for(const c of F.clouds){const x0=((c.x-t*c.v*.16)%1.3+1.3)%1.3*W*1.2-W*.15,y0=c.y*H,rr=Math.max(W,H)*.09*c.s;const gr=cx.createRadialGradient(x0,y0,0,x0,y0,rr);gr.addColorStop(0,`rgba(255,255,255,${c.a*.55})`);gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.beginPath();cx.ellipse(x0,y0,rr*1.8,rr*.7,0,0,TAU);cx.fill()}
 // helicopter
 const hi=FL_IMG.heli&&FL_IMG.heli.im,emb=FL_IMG.emb&&FL_IMG.emb.im;const hw=Math.min(W*.62,H*1.35),hh=hi?hw*hi.height/hi.width:hw*.37;const ent=clamp(t/1.4,0,1);const e1=1-Math.pow(1-ent,3),e2=0;
 /* v72 drop: door slides aft, hero crouches in the doorway and jumps toward the camera */const tO=F.dur-4.1,ds=clamp((t-tO)/.75,0,1),dS=ds*ds*(3-2*ds),tJ=tO+2.05,jk=clamp((t-tJ)/(F.dur-tJ-.02),0,1);
 const hx=W*.5-hw*.5+(1-e1)*-W*.8+e2*W*.9,hy=H*.42-hh*.5+Math.sin(t*1.6)*H*.012+(1-e1)*H*.06,tilt=-.07+Math.sin(t*1.1)*.012-e2*.05;
 cx.save();cx.translate(hx+hw*.5,hy+hh*.5);cx.rotate(tilt);cx.translate(-hw*.5,-hh*.5);
 cx.fillStyle='rgba(0,0,0,.18)';cx.beginPath();cx.ellipse(hw*.5,hh*1.45,hw*.35,hh*.07,0,0,TAU);cx.fill();
 if(hi){cx.drawImage(hi,0,0,hw,hh);const dX=hw*.4925,dY=hh*.418,dW=hw*.2638,dH=hh*.332,dOff=-dS*dW*.97;
  if(dS>0){const ig=cx.createLinearGradient(0,dY,0,dY+dH);ig.addColorStop(0,'#07090a');ig.addColorStop(.55,'#12161a');ig.addColorStop(1,'#1d2226');cx.fillStyle=ig;cx.fillRect(dX,dY,dW,dH);
   cx.fillStyle='rgba(255,40,30,.22)';cx.beginPath();cx.ellipse(dX+dW*.82,dY+dH*.12,dW*.12,dH*.08,0,0,TAU);cx.fill();cx.strokeStyle='rgba(120,130,135,.35)';cx.lineWidth=hh*.008;cx.beginPath();cx.moveTo(dX,dY+dH*.62);cx.lineTo(dX+dW,dY+dH*.62);cx.moveTo(dX+dW*.06,dY+dH*.05);cx.lineTo(dX+dW*.94,dY+dH*.05);cx.stroke();
   const hr=flImg('hjr_'+F.sk,'assets/hj_'+F.sk+'_ready.webp');const ha=clamp((t-tO-.55)/.35,0,1);if(hr&&ha>0&&t<tJ+.06){const sq=clamp((t-tJ+.45)/.45,0,1);const sh2=dH*(1.06-.12*sq),sw2=sh2*hr.width/hr.height;cx.save();cx.globalAlpha=ha;cx.beginPath();cx.rect(dX,dY-dH*.05,dW,dH*1.05);cx.clip();cx.drawImage(hr,dX+dW*.55-sw2/2,dY+dH-sh2,sw2,sh2);cx.globalCompositeOperation='source-atop';cx.fillStyle=`rgba(5,8,10,${.3-.22*ha})`;cx.fillRect(dX,dY,dW,dH);cx.restore()}
   cx.save();cx.drawImage(hi,hi.width*.4925,hi.height*.418,hi.width*.2638,hi.height*.332,dX+dOff,dY,dW,dH);cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(dX+dOff+dW-hw*.004,dY,hw*.004,dH);cx.restore()}
  if(emb){const es=hh*.36,ex0=hw*.615-es/2+dOff,ey0=hh*.585-es/2;cx.save();cx.globalAlpha=.94;cx.drawImage(emb,ex0,ey0,es,es);cx.globalAlpha=.22;cx.globalCompositeOperation='multiply';const sg=cx.createLinearGradient(0,ey0,0,ey0+es);sg.addColorStop(0,'#fff');sg.addColorStop(1,'#444');cx.fillStyle=sg;cx.fillRect(ex0,ey0,es,es);cx.restore()}}
 else{cx.fillStyle='#3e4436';cx.beginPath();cx.ellipse(hw*.6,hh*.55,hw*.3,hh*.3,0,0,TAU);cx.fill();cx.fillRect(0,hh*.4,hw*.5,hh*.12)}
 // main rotor (side view: thin blurred disc with sweeping blades)
 const rx=hw*.64,ry=hh*.03,RR=hw*.52;cx.fillStyle='rgba(30,34,36,.16)';cx.beginPath();cx.ellipse(rx,ry,RR,RR*.045,0,0,TAU);cx.fill();
 for(let b=0;b<4;b++){for(let s=0;s<5;s++){const a=t*38+b*Math.PI/2-s*.07;const bx=Math.cos(a)*RR,by=Math.sin(a)*RR*.045;cx.strokeStyle=`rgba(18,20,22,${.42-s*.08})`;cx.lineWidth=hh*.022;cx.beginPath();cx.moveTo(rx,ry);cx.lineTo(rx+bx,ry+by);cx.stroke()}}
 cx.fillStyle='#202426';cx.beginPath();cx.ellipse(rx,ry,hw*.02,hh*.03,0,0,TAU);cx.fill();
 // tail rotor
 const tx=hw*.04,ty=hh*.19,tr=hh*.17;cx.fillStyle='rgba(30,34,36,.14)';cx.beginPath();cx.arc(tx,ty,tr,0,TAU);cx.fill();for(let b=0;b<2;b++){const a=t*55+b*Math.PI;cx.strokeStyle='rgba(18,20,22,.45)';cx.lineWidth=hh*.016;cx.beginPath();cx.moveTo(tx-Math.cos(a)*tr,ty-Math.sin(a)*tr);cx.lineTo(tx+Math.cos(a)*tr,ty+Math.sin(a)*tr);cx.stroke()}
 // nav light
 if(Math.sin(t*6)>.6){cx.fillStyle='rgba(255,60,80,.9)';cx.beginPath();cx.arc(hw*.012,hh*.06,hh*.018,0,TAU);cx.fill()}
 cx.restore();
 if(t>=tJ&&jk<1){const hj=flImg('hjj_'+F.sk,'assets/hj_'+F.sk+'_jump.webp');if(hj){const lx=hw*.6-hw*.5,ly=hh*.75-hh*.5,ct=Math.cos(tilt),st=Math.sin(tilt);const sx0=hx+hw*.5+lx*ct-ly*st,sy0=hy+hh*.5+lx*st+ly*ct;
  const g=Math.pow(jk,1.6),sc=1+g*g*6,h0=hh*.31*sc,w0=h0*hj.width/hj.height;const px=sx0+(W*.5-sx0)*g*.85+Math.sin(jk*3.2)*hw*.02,py=sy0-h0*.62+jk*H*.08+g*H*.38;
  cx.save();cx.translate(px,py);cx.rotate(.18*jk-.08+Math.sin(t*9)*.02*g);if(g>.15){cx.globalAlpha=.18*g;for(let k2=1;k2<4;k2++)cx.drawImage(hj,-w0/2,-h0/2-k2*h0*.045*g,w0,h0)}cx.globalAlpha=1;cx.drawImage(hj,-w0/2,-h0/2,w0,h0);cx.restore();
  if(g>.2){cx.save();cx.strokeStyle=`rgba(255,255,255,${.22*g})`;cx.lineWidth=1.5;const r0=mulberry(3);for(let n=0;n<26;n++){const a=r0()*TAU,d0=(.25+r0()*.5)*Math.max(W,H),ln=(.05+r0()*.12)*Math.max(W,H)*g;const ox=W*.5+Math.cos(a)*d0,oy=H*.55+Math.sin(a)*d0;cx.beginPath();cx.moveTo(ox,oy);cx.lineTo(ox+Math.cos(a)*ln,oy+Math.sin(a)*ln);cx.stroke()}cx.restore()}}}
 // cinematic bars + titles
 const bar=H*.09;cx.fillStyle='#000';cx.fillRect(0,0,W,bar);cx.fillRect(0,H-bar,W,bar);
 const fa=clamp(t/.6,0,1)*clamp((F.dur-.2-t)/.5,0,1)*clamp((tJ+.35-t)/.5,0,1);cx.globalAlpha=fa;cx.textAlign='left';cx.textBaseline='alphabetic';const L=Math.max(18,W*.04);
 cx.font=`600 ${Math.max(12,L*.32)}px "Oxanium",monospace`;cx.fillStyle='#ffd84a';cx.fillText('EN ROUTE · '+CONT[F.from].name.toUpperCase()+'  →  '+CONT[F.to].name.toUpperCase(),L,bar+L*1.1);
 cx.font=`700 ${Math.max(22,L*.9)}px "Rajdhani",sans-serif`;cx.fillStyle='#fff';cx.shadowColor='rgba(0,0,0,.6)';cx.shadowBlur=8;cx.fillText(M[F.i].name.toUpperCase(),L,bar+L*2.05);cx.shadowBlur=0;
 cx.font=`500 ${Math.max(11,L*.3)}px "Oxanium",monospace`;cx.fillStyle='rgba(230,245,255,.85)';const m=M[F.i];cx.fillText((m.site?m.site+' · ':'')+(m.era||''),L,bar+L*2.6);
 // route inset
 wmPaths();const iw=Math.min(W*.34,300),ih=iw*.52,ix=W-iw-L*.6,iy=H-bar-ih-L*.4;cx.save();cx.fillStyle='rgba(4,16,28,.72)';cx.strokeStyle='rgba(63,240,255,.5)';cx.lineWidth=1;cx.beginPath();cx.rect(ix,iy,iw,ih);cx.fill();cx.stroke();cx.beginPath();cx.rect(ix,iy,iw,ih);cx.clip();cx.translate(ix,iy);cx.scale(iw/1000,ih/520);
 for(const c of CORD){cx.fillStyle=c===F.to?'#3ff0ff':c===F.from?'#ff8a1f':'rgba(160,190,210,.38)';cx.fill(WMP[c])}
 const[a0,b0]=CONT[F.from].lbl,[a1,b1]=CONT[F.to].lbl,mxp=(a0+a1)/2,myp=Math.min(b0,b1)-80-Math.abs(a1-a0)*.12;const pk=clamp((t-.6)/(F.dur-1.4),0,1);const pt=s=>[(1-s)*(1-s)*a0+2*(1-s)*s*mxp+s*s*a1,(1-s)*(1-s)*b0+2*(1-s)*s*myp+s*s*b1];
 cx.setLineDash([10,8]);cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=3;cx.beginPath();for(let s=0;s<=1.0001;s+=.05){const[p,q]=pt(s);s?cx.lineTo(p,q):cx.moveTo(p,q)}cx.stroke();cx.setLineDash([]);
 cx.strokeStyle='#ffd84a';cx.lineWidth=4;cx.beginPath();for(let s=0;s<=pk+.0001;s+=.02){const[p,q]=pt(Math.min(s,pk));s?cx.lineTo(p,q):cx.moveTo(p,q)}cx.stroke();const[hxp,hyp2]=pt(pk);cx.fillStyle='#ffd84a';cx.beginPath();cx.arc(hxp,hyp2,9,0,TAU);cx.fill();cx.restore();
 cx.font=`600 ${Math.max(10,L*.26)}px "Oxanium",monospace`;cx.fillStyle='rgba(230,245,255,.8)';cx.textAlign='right';cx.fillText('ETA '+Math.max(0,Math.ceil((1-pk)*9))+' MIN',ix+iw,iy-6);cx.fillText(I.touch?'TAP TO SKIP':'PRESS SPACE TO SKIP',W-L*.6,H-bar*.4);cx.textAlign='left';
 cx.globalAlpha=1;const fade=Math.max(1-t/.5,clamp((t-(F.dur-.5))/.5,0,1));if(fade>0){cx.fillStyle=`rgba(0,0,0,${fade})`;cx.fillRect(0,0,W,H)}}
/* ---------- v16: terrain-textured world map ---------- */
const WMT={cv:null,key:'',ims:{},cl:null};
const WM_BIO=[['forest',330,318,72,44],['forest',555,292,44,28],['forest',792,262,40,34],['forest',232,108,125,30],['forest',600,82,165,24],['forest',760,92,145,30],['forest',870,440,25,25],
 ['savanna',560,300,72,34],['savanna',585,352,42,30],['savanna',852,352,42,16],['savanna',372,356,40,30],['savanna',690,250,40,20],
 ['sand',560,214,96,36],['sand',640,232,40,28],['sand',745,160,56,22],['sand',205,205,36,24],['sand',348,402,12,38],
 ['redsand',862,386,50,30],['snow',300,40,260,42],['snow',700,30,320,30],['snow',500,505,520,32],['snow',380,56,42,30],['snow',750,170,30,12]];
function wmTexReady(){let ok=true;for(const k of['grass','forest','sand','savanna','snow','redsand']){if(!(k in WMT.ims)){WMT.ims[k]=null;phImg(PH_FILES.tex(k)).then(im=>{WMT.ims[k]=im;WMT.key=''}).catch(()=>{})}if(!WMT.ims[k])ok=false}return ok}
function wmPat(x,k,z){const p=x.createPattern(WMT.ims[k],'repeat');try{p.setTransform(new DOMMatrix([z,0,0,z,0,0]))}catch(_){}return p}
function wmBuild(dpr,sc){const key=dpr+'|'+sc;if(WMT.cv&&WMT.key===key)return WMT.cv;if(!wmTexReady())return null;const s=dpr*sc;
 const c=document.createElement('canvas');c.width=Math.round(1000*s);c.height=Math.round(520*s);const x=c.getContext('2d');x.setTransform(s,0,0,s,0,0);
 const all=new Path2D();for(const q of CORD)all.addPath(WMP[q]);x.save();x.clip(all);x.fillStyle=wmPat(x,'grass',.09);x.fillRect(0,0,1000,520);
 for(const[b,cx0,cy0,rx,ry]of WM_BIO){const w=Math.ceil(rx*2.6*s),h=Math.ceil(ry*2.6*s);if(w<2||h<2)continue;const tc=document.createElement('canvas');tc.width=w;tc.height=h;const q=tc.getContext('2d');q.setTransform(s,0,0,s,-(cx0-rx*1.3)*s,-(cy0-ry*1.3)*s);q.fillStyle=wmPat(q,b,.09);q.fillRect(cx0-rx*1.3,cy0-ry*1.3,rx*2.6,ry*2.6);
  q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.translate(w/2,h/2);q.scale(1,ry/rx);const R=rx*1.3*s,gr=q.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(-R,-R,R*2,R*2);x.drawImage(tc,cx0-rx*1.3,cy0-ry*1.3,rx*2.6,ry*2.6)}
 // identity tint per continent + relief light
 for(const q of CORD){x.save();x.globalCompositeOperation='soft-light';x.globalAlpha=.32;x.fillStyle=CONT[q].col;x.fill(WMP[q]);x.restore()}
 x.globalCompositeOperation='multiply';const lg=x.createLinearGradient(0,0,0,520);lg.addColorStop(0,'#e8eef2');lg.addColorStop(.5,'#ffffff');lg.addColorStop(1,'#c8ccd0');x.fillStyle=lg;x.fillRect(0,0,1000,520);x.globalCompositeOperation='source-over';
 x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=6*s;x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2.2;x.stroke(all);x.shadowBlur=0;x.restore();
 WMT.cv=c;WMT.key=key;return c}
function wmClouds(){if(WMT.cl)return WMT.cl;const c=document.createElement('canvas');c.width=1024;c.height=532;const x=c.getContext('2d'),r=mulberry(19);for(let i=0;i<34;i++){const px=r()*1024,py=40+r()*452,rr=30+r()*60;for(const ox of[-1024,0,1024]){const g=x.createRadialGradient(px+ox,py,0,px+ox,py,rr);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(px+ox,py,rr*1.9,rr*.75,0,0,TAU);x.fill()}}return WMT.cl=c}
/* ---------- v17: anatomical character rig + human motion ---------- */
const V3W={top:null};
function v3White(){if(!V3W.top){const w=new THREE.Color(1,1,1);V3W.top={top:w,mid:w,belly:w,tip:w}}return V3W.top}
function fabricTex(kind){return v3Pat('fab_'+kind,(x,n)=>{const r=mulberry(kind.length*17+3);
 if(kind==='camo'){x.fillStyle='#56603f';x.fillRect(0,0,n,n);const bl=(c,k,s)=>{x.fillStyle=c;for(let i=0;i<k;i++){const cx0=r()*n,cy0=r()*n;x.beginPath();for(let j=0;j<10;j++){const a=j/10*TAU,rr=s*(.5+r()*.7);x.lineTo(cx0+Math.cos(a)*rr,cy0+Math.sin(a)*rr*.8)}x.closePath();x.fill()}};bl('#3c4630',22,22);bl('#6f7652',16,18);bl('#2a2e22',12,12);bl('#7a6a4a',8,14)}
 else{x.fillStyle='#d8d8d8';x.fillRect(0,0,n,n)}
 for(let y=0;y<n;y+=2){x.fillStyle=`rgba(0,0,0,${.05+r()*.05})`;x.fillRect(0,y,n,1)}for(let xx=0;xx<n;xx+=2){x.fillStyle=`rgba(255,255,255,${.03+r()*.04})`;x.fillRect(xx,0,1,n)}
 for(let i=0;i<900;i++){x.fillStyle=r()<.5?`rgba(0,0,0,${r()*.1})`:`rgba(255,255,255,${r()*.07})`;x.fillRect(r()*n,r()*n,2,2)}
 x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1;for(let i=0;i<4;i++){const y=r()*n;x.setLineDash([3,2]);x.beginPath();x.moveTo(0,y);x.lineTo(n,y);x.stroke()}x.setLineDash([])})}
function fabMat(col,kind,rep,o){o=o||{};const T=THREE,tx=fabricTex(kind).clone();tx.needsUpdate=true;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(rep[0],rep[1]);const m=new T.MeshStandardMaterial({color:kind==='camo'?0xffffff:v3c(col),map:tx,vertexColors:true,roughness:o.rough??.86,metalness:o.metal??0,envMapIntensity:.5});m.userData.keep=true;return m}
function limbLoft(len,prof,mat,front){const secs=prof.map(([t,r,rb,rz])=>({x:0,y:-t*len,a:-Math.PI/2,ry:r,ryb:rb??r,rz:rz??r}));return new THREE.Mesh(v3Loft(secs,MOB?14:20,v3White()),mat)}
/* rig: pelvis(legs) + spine > chest > neck > head, shoulders > upper arm > forearm > hand, thigh > shin > foot */
// Character 2.0: bounded, deterministic visual profiles; no simulation changes.
const CHAR54_PROFILES=Object.freeze({hero:[1.65,.009,.65],koko:[2.45,.017,1.25],boss:[1.35,.013,.8],soldier:[2.1,.012,1],civilian:[1.8,.015,1.1]});
function char54Profile(role){return CHAR54_PROFILES[role]||CHAR54_PROFILES.soldier}
function char54Blink(t,phase){const p=((t+phase)%4.7+4.7)%4.7;return p<.16?1-.88*Math.sin(Math.PI*p/.16):1}
function char54Dt(dt){return Number.isFinite(dt)?Math.max(0,Math.min(.1,dt)):0}
// 5.4.1: bounded pose inputs, cached facial channels and material profiles.
function char541Finite(v,f=0){return Number.isFinite(v)?v:f}
function char541Face(root){const out=[];root.traverse(o=>{if(!o.morphTargetDictionary||!o.morphTargetInfluences)return;for(const [name,i] of Object.entries(o.morphTargetDictionary)){const n=name.toLowerCase().replace(/[^a-z]/g,'');if(/^(eyeblink(left|right|l|r)?|blink(left|right|l|r)?)$/.test(n)&&Number.isInteger(i)&&i>=0&&i<o.morphTargetInfluences.length)out.push([o.morphTargetInfluences,i])}});return out}
function char541FaceTick(ch,t,phase){const v=1-char54Blink(t,phase);for(const [a,i] of ch)a[i]=v}
function char541Surface(m,role){if(!m||!m.isMeshStandardMaterial)return;const p=role==='koko'?[.88,.04,.48]:role==='hero'?[.68,.06,.65]:[.78,.08,.58];if(!m.roughnessMap)m.roughness=p[0];if(!m.metalnessMap)m.metalness=p[1];m.envMapIntensity=p[2]}
function v3Human2(o){const T=THREE,g=new T.Group(),s=o.s||1;const suit=fabMat(o.suit,o.camo?'camo':'plain',o.camo?[1.2,1.6]:[3,4]),pants=o.pants?fabMat(o.pants,o.camo?'camo':'plain',o.camo?[1.2,1.6]:[3,4]):suit;
 const arm=v3S(o.armor,{rough:.5,metal:.3}),glove=v3S(o.glove||'#1a1c1e',{rough:.7}),bootM=v3S(o.boot||'#17191b',{rough:.65}),skin=o.skin?v3S(o.skin,{rough:.55}):glove;
 const M=(p,geo,mat,x,y,z,sx,sy,sz,rot)=>{const m=new T.Mesh(typeof geo==='string'?v3Geo(geo):geo,mat);if(sx!==undefined){m.scale.set(x,y,z);m.position.set(sx,sy,sz)}else m.position.set(x,y,z);if(rot)m.rotation.set(rot[0],rot[1],rot[2]);m.castShadow=true;m.receiveShadow=true;p.add(m);return m};
 const pelvis=new T.Group();pelvis.position.y=30*s;g.add(pelvis);
 M(pelvis,v3Loft([[-4.5,5.8,6.2,6.6],[-1.5,6.5,6.8,7.3],[2.4,6.7,6.6,7.6]].map(([y,r,rb,rz])=>({x:0,y:y*s,a:Math.PI/2,ry:r*s,ryb:rb*s,rz:rz*s})),16,v3White()),pants,0,0,0);
 M(pelvis,'box',v3S('#2a2a22',{rough:.7}),15*s,2.4*s,17.4*s,0,1.8*s,0);for(const z of[-1,1])M(pelvis,'box',arm,4*s,4.4*s,3*s,1.5*s,-1*s,z*7.4*s);
 const legs=[];for(const z of[-1,1]){const th=new T.Group();th.position.set(0,-2.5*s,z*4.6*s);pelvis.add(th);th.add(limbLoft(13.5*s,[[0,4.3*s,4.6*s,4.4*s],[.35,4.56*s,4.28*s,4.18*s],[.8,3.28*s,3.58*s,3.36*s],[1,3*s,3.2*s,3.1*s]],pants));
  M(th,'box',arm,1.6*s,4*s,3.4*s,3.4*s,-6*s,z*.6*s);
  const kn=new T.Group();kn.position.y=-13.5*s;th.add(kn);M(kn,'sphs',arm,3.4*s,3.4*s,3.2*s,1.4*s,0,0);kn.add(limbLoft(13*s,[[0,3*s,3.3*s,3.1*s],[.3,3.05*s,4.12*s,3.28*s],[.75,2.25*s,2.48*s,2.34*s],[1,2.2*s,2.3*s,2.3*s]],pants));
  const ft=new T.Group();ft.position.y=-13*s;kn.add(ft);M(ft,v3Loft([[-3.2,2.6,2.6,3],[0,3,2.4,3.3],[4,2.4,1.6,3.1],[6.6,1.6,1.1,2.7]].map(([x,r,rb,rz])=>({x:x*s,y:-1.4*s,a:0,ry:r*s,ryb:rb*s,rz:rz*s})),12,v3White()),bootM,0,0,0);M(ft,'box',v3S('#0c0d0e',{rough:.9}),10.6*s,1.2*s,6*s,1.6*s,-3.6*s,0);M(ft,new T.CylinderGeometry(2.7*s,2.9*s,5*s,12),bootM,0,1.6*s,0);legs.push([th,kn,ft])}
 const torso=new T.Group();torso.position.y=30*s;g.add(torso);const chest=new T.Group();chest.position.y=9*s;torso.add(chest);
 M(torso,v3Loft([[1,6.8,6.4,7.4],[5,6.4,6.2,6.8],[9.5,6.8,6.8,7.4]].map(([y,r,rb,rz])=>({x:0,y:y*s,a:Math.PI/2,ry:r*s,ryb:rb*s,rz:rz*s})),16,v3White()),suit,0,0,0);
 M(chest,v3Loft([[0,6.8,6.8,7.4],[5,7.4,8.2,8.6],[10,7.7,8.48,9.75],[13,6.2,6.8,9.4],[15,3.4,3.4,4.2]].map(([y,r,rb,rz])=>({x:0,y:y*s,a:Math.PI/2,ry:r*s,ryb:rb*s,rz:rz*s})),18,v3White()),suit,0,0,0);
 // plate carrier, pouches, collar
 M(chest,v3Loft([[1,7.8,8.8,8.4],[6,8.3,9.2,9],[11.6,8.3,9,9.4]].map(([y,r,rb,rz])=>({x:0,y:y*s,a:Math.PI/2,ry:r*s,ryb:rb*s,rz:rz*s})),16,v3White()),arm,0,0,0);
 for(let i=0;i<3;i++)M(chest,'box',v3S(o.pouch||o.armor,{rough:.8}),2.4*s,4*s,3.4*s,9.1*s,2.8*s,(i-1)*3.9*s);M(chest,'box',v3S(o.pouch||o.armor,{rough:.8}),2.6*s,4.6*s,6.4*s,-9.2*s,4.5*s,0);
 if(o.pack)M(chest,'box',fabMat(o.pack,o.camo?'camo':'plain',[1,1]),6*s,12*s,11.5*s,-11.4*s,5.5*s,0);if(o.strip)M(chest,'box',v3Mat(o.strip,{basic:true}),.5*s,1.2*s,12*s,8.9*s,8.4*s,0);
 const neck=new T.Group();neck.position.set(.4*s,14.6*s,0);chest.add(neck);M(neck,new T.CylinderGeometry(2.6*s,3*s,4*s,12),skin,0,1.6*s,0);const head=new T.Group();head.position.y=3.8*s;neck.add(head);
 if(o.helmet){M(head,'sphs',skin,5*s,5.6*s,4.8*s,.4*s,4.4*s,0);M(head,new T.SphereGeometry(6.2*s,20,12,0,TAU,0,Math.PI*.55),v3S(o.helmet,{rough:.6,metal:.15}),.2*s,5.4*s,0);M(head,'box',v3S(o.helmet,{rough:.6}),2*s,1*s,12.8*s,5.8*s,5.2*s,0);M(head,'box',v3S('#0e1012',{rough:.15,metal:.4}),2.2*s,2.6*s,8.6*s,4.8*s,3.8*s,0);if(o.eye)M(head,'box',v3Mat(o.eye,{basic:true}),.6*s,.9*s,7.4*s,6*s,4*s,0);M(head,'box',v3S('#2a2c26',{rough:.8}),1.6*s,3*s,6*s,4.6*s,.6*s,0);for(const z of[-1,1])M(head,'box',v3S('#22241e'),1.6*s,3.4*s,1*s,.4*s,4*s,z*5.6*s)}
 const arms=[];for(const z of[-1,1]){const sh=new T.Group();sh.position.set(0,11.8*s,z*9.4*s);chest.add(sh);M(sh,'sphs',arm,4.4*s,4*s,4.2*s,0,.6*s,z*.4*s);
  const up=new T.Group();sh.add(up);up.add(limbLoft(11*s,[[0,3.3*s,3.2*s,3.2*s],[.4,3.65*s,3.05*s,3.18*s],[.85,2.4*s,2.65*s,2.5*s],[1,2.4*s,2.4*s,2.4*s]],suit));
  const lo=new T.Group();lo.position.y=-11*s;up.add(lo);M(lo,'sphs',suit,2.6*s,2.6*s,2.6*s,0,0,0);lo.add(limbLoft(10*s,[[0,2.5*s,2.6*s,2.5*s],[.3,2.86*s,2.91*s,2.69*s],[.85,1.92*s,2*s,2.02*s],[1,1.9*s,1.9*s,2*s]],suit));
  const hd=new T.Group();hd.position.y=-10*s;lo.add(hd);M(hd,'box',glove,3.4*s,4.4*s,2.4*s,.3*s,-2*s,0);M(hd,'box',glove,1.4*s,2.6*s,1.4*s,1.8*s,-.8*s,z*-.9*s,[0,0,.5]);M(hd,'sphs',glove,2*s,1.6*s,1.6*s,.2*s,-.2*s,0);arms.push([up,lo,hd,sh])}
 g.userData={legs,arms,torso,chest,neck,head,hip:pelvis,pelvis,s,rig2:true,characterRole:o.role||'soldier'};return g}
function v3Pose(arms,pose){arms.forEach(([up,lo,hd],i)=>{const p=pose[i];up.rotation.set(p[0],p[1],p[2]);lo.rotation.set(p[3]||0,0,p[4]);hd.rotation.set(0,0,p[5]||0)})}
const POSE={rifle:[[.42,.0,1.18,0,.72,.1],[-.18,.05,1.36,0,.32,0]],pistol:[[.38,0,1.18,0,.62,0],[-.12,0,1.32,0,.28,0]],low:[[.5,0,.55,0,1.25,.2],[-.1,0,.65,0,.9,0]],relax:[[.08,0,.05,0,.18,0],[-.08,0,.05,0,.18,0]]};
function v3Prep2(o,aim){const u=o.userData;u.hy=u.pelvis.position.y;u.ty=u.torso.position.y;u.aimPose=POSE[aim]||POSE.rifle;u.lowPose=POSE.low;u.relPose=POSE.relax;u.bl={mov:0,run:0,aim:1,hit:0,turn:0,ly:null,lean:0};if(u.gun)u.gunX=u.gun.position.x;v3Pose(u.arms,u.aimPose);return o}
const _pz=[[0,0,0,0,0,0],[0,0,0,0,0,0]];
/* v48: keep the feet planted while the knees bend (the scanned hero follows the proxy legs, so the whole body drops) */
function heroCrouchFit(H3,cv,bd){const u=H3.userData;if(u.sold)u.sold.cr=bd;if(!u.legs)return;const v=V3._fv||(V3._fv=new THREE.Vector3());H3.updateMatrixWorld(true);let mn=1e9;for(const L of u.legs){L[2].getWorldPosition(v);mn=Math.min(mn,v.y)}const loc=mn-H3.position.y;if(!Number.isFinite(loc))return;
 if(bd<.02){u.ft0=u.ft0===undefined?loc:lerp(u.ft0,loc,.1);return}if(u.ft0===undefined)return;if(cv>.01)H3.position.y-=(loc-u.ft0)*(cv/bd)}
/* v70 natural gait: hip / knee / ankle angles over one stride (8 samples, foot contact at 0), from human walking and running
   measurements, read with a periodic Catmull-Rom spline so every joint moves smoothly (no kinks). Walk and run blend by speed. */
const GAIT={walk:{hip:[25,20,8,-4,-10,-2,18,27],knee:[4,16,8,4,22,55,50,15],ank:[0,-4,6,10,-12,-8,2,2]},
 run:{hip:[28,12,-8,-22,-12,18,36,34],knee:[18,32,20,34,72,84,58,26],ank:[4,10,-12,-20,-8,6,8,6]}};
function gaitS(a,p){const n=a.length,x=(((p%1)+1)%1)*n,i=Math.floor(x),f=x-i,p0=a[(i-1+n)%n],p1=a[i%n],p2=a[(i+1)%n],p3=a[(i+2)%n];
 return .5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f*f*f)*.017453}
function v3AnimHuman2(o,m,dt,t,face,rk,s,st){const u=o.userData,B=u.bl;if(!B)return;st=st||{};dt=char54Dt(dt);if(!dt)return;t=Number.isFinite(t)?t:0;face=Number.isFinite(face)?face:0;rk=Number.isFinite(rk)?rk:0;s=Number.isFinite(s)&&s>0?s:1;const profile=char54Profile(u.characterRole);const k=1-Math.exp(-dt*7);
 const spd=Number.isFinite(m.spd)?Math.max(0,m.spd):0;const reset200=m.discontinuity67||B.serial67!==m.simSerial;if(reset200){B.serial67=m.simSerial;B.prevSpd=spd;B.ly=face;B.turn=B.mov=B.run=B.accLean=B.air67=B.land67=B.dash67=B.climb67=0}B.air67=lerp(B.air67||0,clamp(char541Finite(st.air),0,1),1-Math.exp(-dt*13));B.land67=lerp(B.land67||0,clamp(char541Finite(st.land),0,1),1-Math.exp(-dt*18));B.dash67=lerp(B.dash67||0,clamp(char541Finite(st.dash),0,1),1-Math.exp(-dt*13));B.climb67=lerp(B.climb67||0,clamp(char541Finite(st.climb),0,1),1-Math.exp(-dt*14)); m.ph=Number.isFinite(m.ph)?m.ph:0; m.gr=Number.isFinite(m.gr)?m.gr:0; B.mov+=((clamp(spd/(38*s),0,1))-B.mov)*k;B.run+=((clamp((spd-125*s)/(105*s),0,1))-B.run)*k;B.aim+=((clamp(char541Finite(st.aim,1),0,1))-B.aim)*(1-Math.exp(-dt*5));B.hit=Math.max(0,B.hit-dt*3.2);if(st.hit&&!B.hitHeld)B.hit=1;B.hitHeld=!!st.hit;
 B.bend=lerp(B.bend||0,clamp(char541Finite(st.bend),0,1),1-Math.exp(-dt*12));B.reload=lerp(B.reload||0,Number.isFinite(st.reloadPose)?clamp(st.reloadPose,0,1):st.reload?1:0,1-Math.exp(-dt*14));B.equip68=lerp(B.equip68||0,clamp(char541Finite(st.equipPose),0,1),1-Math.exp(-dt*16));const mov=B.mov*(1-B.air67)*(1-.75*B.dash67)*(1-B.climb67),run=B.run*(1-.85*B.bend);let yr=0;if(B.ly!=null){let d=face-B.ly;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;yr=d/Math.max(dt,.001)}B.ly=face;B.turn+=(clamp(yr,-6,6)-B.turn)*k;
 let rel=0,dir=1;if(spd>8){rel=Math.atan2(char541Finite(m.vz),char541Finite(m.vx))-face;rel=((rel+Math.PI)%TAU+TAU)%TAU-Math.PI;if(Math.abs(rel)>Math.PI/2+.25){dir=-1;rel=rel>0?rel-Math.PI:rel+Math.PI}}
 m.hip=angLerp(char541Finite(m.hip),clamp(rel,-1.1,1.1)*mov,1-Math.exp(-dt*9));
 B.vs=(B.vs??spd)+(spd-(B.vs??spd))*k;const stride=motion67Stride(B.vs,s,B.bend);m.dir153=Number.isFinite(m.simPhase)?(G&&G.P&&G.P.motion67&&G.P.motion67.dir||1):dir;m.stride153=Number.isFinite(m.simPhase)?motion67Stride(spd,s,B.bend):stride;m.ph=Number.isFinite(m.simPhase)?m.simPhase:motion67Wrap(m.ph+dir*(Number.isFinite(m.d)?Math.max(0,m.d):0)/stride+(mov<.2?Math.abs(B.turn)*dt*.18:0));const th=m.ph*TAU,stepAmt=Math.max(mov,mov<.2&&!u.sold?.pl153?.on?clamp(Math.abs(B.turn)*.35,0,.5):0);
 const mass=weight260(B,m,dt,face,s,rk,reset200,reduceMotion);
 // Blend lateral dodges in facing space, including the trailing leg on recovery.
 const dodge280=reduceMotion?0:B.dash67*(1-B.air67)*(1-B.climb67);
 // Follow the existing crouch-fire window, without moving the collision capsule.
 const target94=st.peek94&&!st.reload&&!st.dash?1:0;
 B.peek94=reset200||reduceMotion?0:lerp(B.peek94||0,target94,1-Math.exp(-dt*(target94?21:10)));
 const q105=balance105(B,m,st,dt,face,s,rk,reset200,reduceMotion||st.script105);
 const floor105=(1-B.air67)*(1-B.dash67)*(1-B.climb67)*(1-B.bend);
 const lateral280=dodge280*clamp(((m.vz||0)*Math.cos(face)-(m.vx||0)*Math.sin(face))/240,-1,1);
 const clip390=typeof motion390==='function'?motion390(u,B,m,dt,st,rk,spd,reset200,reduceMotion,(typeof S!=='undefined'&&S.set.batt)||(typeof PERF70!=='undefined'&&PERF70.pressure)):null;
 const W=GAIT.walk,R=GAIT.run,TL=13.5*s,SL=13*s;let hMax=0;
 u.legs.forEach(([up,kn,ft],i)=>{const p=m.ph+i*.5,hip=lerp(gaitS(W.hip,p),gaitS(R.hip,p),run)*stepAmt,baseKnee=lerp(gaitS(W.knee,p),gaitS(R.knee,p),run)*stepAmt+.04+.05*run*mov,ank=lerp(gaitS(W.ank,p),gaitS(R.ank,p),run)*stepAmt;
  const cp=Math.sin(char541Finite(st.climbPh)*TAU+i*Math.PI);let a=lerp(lerp(hip+.06*run*mov,i===0?.46:-.12,B.air67),.38+cp*.32,B.climb67),knee=lerp(lerp(baseKnee,i===0?.95:.62,B.air67),.56+Math.max(0,cp)*.58,B.climb67);const blend390=clip390?clip390.weight*(1-.85*B.bend)*(1-B.dash67)*.65*(1-motion67Smooth(Math.max(B.air67,B.climb67,B.land67)*5)):0;
  const hip390=blend390?lerp(a,clamp(clip390.pose[i],-.65,.85),blend390):a;
  const knee390=blend390?lerp(knee,clamp(clip390.pose[2+i],0,1.65),blend390):knee;
  a=hip390;knee=knee390;up.rotation.z=a;kn.rotation.z=-Math.max(0,knee);ft.rotation.z=clamp(ank-a+Math.max(0,knee),-.85,.85);
  // The loaded leg absorbs more weight. Preserve the ankle sum below.
  const support43=.5+.5*Math.cos((p-.13)*TAU);
  const outside68=Math.max(0,(i?1:-1)*mass.pivot68);
  const flex43=mass.brake43*(.034+.068*support43)+support43*(.068*outside68+.052*mass.push68);
  const share105=.5+(i?-.5:.5)*q105.plant;
  const plant111=Math.max(0,(i?1:-1)*q105.cut111)*(.38+.62*support43);
  const flex105=floor105*(.104*plant111+.046*(q105.carry109?.compression||0)*(reduceMotion||st.script105||reset200?0:1)+q105.load*(.05+.13*share105)+q105.recover*.115+.052*q105.delay*(i?.65:1));
  const bn=clamp(flex105+flex43+(B.bend||0)+B.land67*.16+B.dash67*.12+mass.sink,0,1);if(bn>0){up.rotation.z+=1.25*bn;kn.rotation.z-=2.2*bn;ft.rotation.z+=.95*bn}
  if(!reduceMotion){
   const swing=Math.max(0,Math.sin(p*TAU))*mov*(1-B.air67)*(1-B.climb67);
   const tuck145=st.script105||!Number.isFinite(st.vz)?0:.16*B.air67*(1-B.climb67)*(1-Math.min(1,Math.abs(char541Finite(st.vz))/320));
   up.rotation.z+=.54*tuck145;kn.rotation.z-=tuck145;ft.rotation.z+=.46*tuck145;
   const contact121=st.script105?0:mov*floor105*(1-B.land67)*Math.cos(rel);
   const roll=roll121(p,run)*contact121;
   // Flex into release, then advance the knee while keeping the foot angle independent.
   const release121=Math.max(0,-roll);
   up.rotation.z+=.32*release121;
   kn.rotation.z-=.71*release121;
   ft.rotation.z+=roll+.39*release121;
   const lift113=swing*swing*(.06+.09*run);
   up.rotation.z+=lift113*.46;kn.rotation.z-=lift113;
   ft.rotation.z+=lift113*.54-swing*swing*(.07+.11*run)-mass.heel*Math.max(0,Math.cos(p*TAU));
   up.rotation.x=-.21*lateral280+(i?-1:1)*(.11*dodge280+.038*B.land67+.024*swing);
  }else up.rotation.x=0;
  hMax=Math.max(hMax,TL*Math.cos(up.rotation.z)+SL*Math.cos(up.rotation.z+kn.rotation.z))});
 const fly=run*mov*.9*s*Math.max(0,Math.cos((m.ph-.37)*TAU*2)),drop=(TL+SL)-hMax;
 const pel=u.pelvis,tor=u.torso,ch=u.chest;const targetBob=(fly-drop)*(1-B.air67*.72)-B.land67*1.8*s; B.bob=lerp(B.bob??targetBob,targetBob,1-Math.exp(-dt*18));const bob=B.bob,br=Math.sin(t*1.9+m.gr)*.3*s*(1-mov);
 pel.rotation.y=-.14*mass.pivot68-.12*mass.bank43-m.hip+Math.sin(th)*.12*mov;pel.rotation.x=Math.sin(th)*.05*mov+.048*mass.transfer55;pel.position.y=u.hy+bob;pel.position.z=-.86*s*mass.transfer55+Math.sin(th)*.7*s*mov*(1-run*.5)+1.15*s*mass.bank43;
 tor.position.y=u.ty+bob;tor.position.z=pel.position.z*.6;const accLean=clamp(B.turn*.04,-.18,.18);const accel=clamp((spd-(B.prevSpd??spd))/Math.max(dt,.008)/s,-450,450);B.prevSpd=spd;B.accLean=lerp(B.accLean||0,accel/450*.07,1-Math.exp(-dt*8));
 const spring200=brace200(B,rk,dt,reset200||reduceMotion);
 tor.rotation.z=-(.03+.2*run)*mov*Math.cos(rel)-B.accLean*mov+rk*.14-B.hit*.18-B.bend*.32-B.land67*.12-B.dash67*.16+mass.pitch;tor.rotation.z+=.085*(mass.rebound43-mass.brake43);tor.rotation.x=-.039*mass.transfer55+.24*lateral280+mass.roll+-.1*run*Math.sin(rel)*mov-accLean*mov+Math.sin(t*.6+m.gr)*.015*(1-mov);
 ch.rotation.y=.094*mass.pivot68+.095*mass.bank43-.17*lateral280+.094*(mass.shoulder-mass.follow)-Math.sin(th)*.1*mov*(1-B.aim*.6)-m.hip*.35+B.hit*.25*Math.sin(t*30);ch.rotation.z=.065*mass.shoulder+rk*.08+spring200*.052-(reduceMotion?0:.038*B.land67);
 if(clip390){tor.rotation.z-=clamp(clip390.pose[4],-.3,.3)*clip390.weight*.35;}
 if(st.trooper98&&!reduceMotion){
  const brace98=B.bend*(1-B.reload);
  ch.rotation.y+=.16*B.reload+.065*brace98;
  tor.rotation.z-=.082*B.reload+.046*mov*B.aim;
  ch.rotation.z+=.055*rk*(1+mov*.6)-.072*B.hit;
  // Shoulder leads the body out of cover and relaxes as the firing hand lifts.
  const side139=clamp(char541Finite(st.cover105),-1,1);
  const tuck139=side139*brace98*(1-B.hit);
  B.tuck139=reset200?0:lerp(B.tuck139||0,tuck139,motion67Rate(dt,13));
  tor.rotation.x+=.1*B.tuck139;
  ch.rotation.y-=.14*B.tuck139;
  pel.rotation.y-=.052*brace98
 }
 if(B.peek94>0){
  const brace94=B.peek94*(1-B.air67)*(1-B.climb67);
  tor.rotation.z+=.092*brace94;ch.rotation.y-=.087*brace94;
  tor.position.y+=1.1*s*brace94;pel.rotation.y+=.048*brace94
 }
 // Keep the planted ankle chain closed. Rotate the rib cage against the pelvis.
 const settle105=q105.load*q105.side*floor105;
 const arc105=(1-B.climb67)*(1-B.dash67);
 pel.rotation.y+=.078*settle105*q105.plant;
 pel.rotation.x+=.046*q105.cover+.089*q105.shift111*floor105;
 tor.rotation.x-=.071*q105.cut111*floor105;
 tor.rotation.z+=.108*settle105-.069*q105.lean-.09*q105.recover*floor105;
 tor.rotation.x+=arc105*(.138*q105.cover-.145*q105.roll);
 ch.rotation.y+=arc105*(.074*q105.cover-.062*q105.delay);
 ch.rotation.z+=arc105*(.075*q105.pitch+.055*(q105.stock-q105.delay));
 const free90=reduceMotion?0:(1-B.aim)*(1-B.climb67);
 // Raised weapon stance and optical aim are distinct for the skinned hero.
 B.ads140=u.sold?.hero||o===V3.hero?unit77(V3.ads):unit77(B.aim);
 const free140=reduceMotion||st.script105?0:(1-B.ads140)*(1-B.climb67);
 const arc145=vault145(B,char541Finite(st.climbPh),st.vz,reduceMotion||st.script105);
 tor.rotation.z-=arc145*.52;
 ch.rotation.y+=arc145*B.climb67;
 const turn131=free140*floor105*(1-B.reload)*(1-B.dash67);
 pel.rotation.y-=.095*q105.trail131*turn131;
 tor.rotation.x+=.115*q105.bank131*turn131;
 ch.rotation.y+=.14*(q105.bank131-.4*q105.trail131)*turn131;
 ch.rotation.x=(clip390?clamp(clip390.pose[5],-.23,.23)*clip390.weight*.32:0)+spring200*.032+(reduceMotion?0:.055*B.hit*Math.cos(t*11))+free90*(Math.sin(th+.43)*mov*.045-B.land67*.035);
 ch.scale.x=1+free90*(.013*Math.sin(t*profile[0]+m.gr+.3)*(1-mov)+.028*B.land67);ch.scale.y=1+Math.sin(t*profile[0]+m.gr)*(profile[1]+.013*mass.breath)*(1-mov);
 const breath=breath134(B,dt,unit77(B.run)*mov,reset200||reduceMotion||st.script105||S.set.batt)*free140*(1-B.reload)*(1-unit77(rk));
 ch.scale.x+=.018*breath;
 ch.scale.y+=.012*breath;
 ch.rotation.z-=.021*breath;
 carry109(ch,q105,m,face,s,dt,arc105*(1-B.air67),reset200||reduceMotion||st.script105);
 // arms: blend aim/low-ready/relaxed, add swing when relaxed
 const ap=u.aimPose,lp=st.low?u.lowPose:u.relPose,w=B.aim;u.arms.forEach(([up,lo,hd],i)=>{const a=ap[i],b=lp[i];const sw=Math.sin(th+(i?0:Math.PI))*(.3+.35*run)*mov*(1-w);
  up.rotation.set(lerp(b[0],a[0],w)+.037*breath*(i?1:-1)+sw*.15*(i?1:-1),lerp(b[1],a[1],w),lerp(b[2],a[2],w)+sw+Math.sin(th+(i?0:Math.PI))*.04*mov*w-rk*.2);up.rotation.z-=B.equip68*.24+mass.shoulder*(i?.085:.05);lo.rotation.z=lerp(b[4],a[4],w)+(.35*run*mov*(1-w))-rk*.25+(i===1?.9*B.reload:0);hd.rotation.z=lerp(b[5]||0,a[5]||0,w)});
 if(u.arms[1]){u.arms[1][0].rotation.z-=.5*B.reload;u.arms[1][0].rotation.x+=.3*B.reload}
 if(u.mag114){
  const draw=reduceMotion?0:B.reload*B.reload;
  u.mag114.position.y=-5.1-4.5*draw;u.mag114.rotation.z=-.12-.23*draw
 }
 if(u.gun){u.gun.position.x=u.gunX-rk*3*s;u.gun.rotation.z=rk*.16-.5*B.reload-.28*B.equip68;u.gun.rotation.x=reduceMotion?0:.17*B.reload-.035*rk+.04*B.equip68}
 if(u.head){const ly=clamp(char541Finite(st.look),-1,1);B.look=lerp(B.look??ly,ly,1-Math.exp(-dt*10));u.head.rotation.y=-.078*mass.bank43*(1-.8*B.aim)+B.look*.8+Math.sin(t*.6+m.gr)*.12*profile[2]*(1-mov)*(1-w*.5);u.head.rotation.z=-tor.rotation.z*.55-Math.abs(Math.cos(th))*.03*mov+clamp(char541Finite(st.lookP),-1,1)*.4;u.head.rotation.z-=follow76(B,rk,dt,t,u.characterRole,!reduceMotion);u.head.rotation.x=-B.hit*.25-spring200*.041}
 if(u.head){
  u.head.rotation.x+=arc105*(.063*q105.roll-.09*q105.cover);
  u.head.rotation.z+=.31*arc145;
  u.head.rotation.z-=.045*q105.delay-.013*breath
 }
 if(typeof shoulder42==="function"&&(st.handling42||B.shot42))shoulder42(u,B,st.handling42,t,reset200||reduceMotion);
 if(u.eyes){const blink=char54Blink(t,m.gr);expression73(u,B,blink,rk,t)}if(u.tail)u.tail.rotation.y=Math.sin(th*.5+t*2)*(.12+.25*mov)}
/* knocked-out fall for defeated troopers: knees buckle, fall back, sink */
function v3Corpse(c,dt){if(typeof fall153==='function'&&c.k){const r=fall153(c,dt);if(r!==null)return r}const o=c.o,u=o.userData.hum||o,uu=u.userData;c.t+=dt;const t=c.t;const k1=clamp(t/.28,0,1),k2=clamp((t-.18)/.5,0,1);const e2=k2*k2*(3-2*k2);
 if(uu&&uu.legs){uu.legs.forEach(([up,kn,ft])=>{up.rotation.z=.5*k1-.2*e2;kn.rotation.z=-1.3*k1*(1-e2*.7)});if(uu.arms)uu.arms.forEach(([up,lo])=>{up.rotation.z+=(.3-up.rotation.z)*(1-Math.exp(-dt*6.32));lo.rotation.z*=Math.exp(-dt*3.08)})}
 const inner=o.userData.hum||o;inner.rotation.z=e2*1.45+(t>.68?Math.sin((t-.68)*18)*.05*Math.max(0,1-(t-.68)*3):0);inner.position.x=-e2*16;inner.position.y=-k1*6*(1-e2*.5);
 corpseFade(o,dt,t,2.2);
 return t<3.1}
/* shared end of every 3D corpse: sink into the ground and fade out (materials are cloned once so shared ones stay opaque) */
function corpseFade(o,dt,t,t0){if(t<=t0)return;o.position.y-=dt*14;const op=Math.max(0,1-(t-t0)*1.2);
 o.traverse(m=>{if(m.isMesh&&m.material&&!m.material._fadeC){m.material=m.material.clone();m.material._fadeC=1;m.material.transparent=true}if(m.isMesh&&m.material.transparent)m.material.opacity=op})}
/* free the per-corpse faded material clones (geometry and the original materials are shared and stay) */
function corpseFree(o){o.traverse(m=>{if(m.isMesh&&m.material&&m.material._fadeC)m.material.dispose()})}
/* shot-down drone: the wreck drops out of the air nose-first, spinning, hits the ground with one small bounce,
   skids to rest on a tilt, then sinks and fades like the troopers. Visual only: the kill already happened in update(). */
const WRECK={g:440,spin:7,bounce:.28,rest:4};
function v3Wreck(c,dt){const o=c.o;c.t+=dt;const t=c.t,s=Math.min(dt,.05);
 if(!c.init){c.init=1;c.vy=0;c.dir=Math.random()<.5?-1:1;c.w=WRECK.spin*(.75+Math.random()*.5)*c.dir;c.bnc=0;c.pr=o.rotation.x||0;c.rr=o.rotation.z||0}
 if(!c.down){c.vy-=WRECK.g*s;o.position.y+=c.vy*s;o.rotation.y+=c.w*s;
  c.pr=Math.min(c.pr+s*2.6,.85);c.rr+=s*1.9*c.dir;o.rotation.x=c.pr;o.rotation.z=c.rr;
  if(o.position.y<=WRECK.rest){o.position.y=WRECK.rest;if(c.bnc<1&&c.vy<-60){c.bnc++;c.vy=-c.vy*WRECK.bounce;c.w*=.45}else{c.down=t;c.vy=0}}}
 else{const k=Math.exp(-s*9);c.w*=k;o.rotation.y+=c.w*s;o.rotation.x+=(.18-o.rotation.x)*(1-k);o.rotation.z+=(.42*c.dir-o.rotation.z)*(1-k)}
 if(!Number.isFinite(o.position.y))return false;
 corpseFade(o,dt,t,c.down?Math.max(1.4,c.down+.7):99);
 return t<(c.down?Math.max(2.3,c.down+1.6):3)}
/* ---------- v78 photoreal pickups: gold shark coin, ammo can, first-aid case (image-to-3D scans, PBR, ~0.9-2.2k tris) ----------
   Loaded once, normalised to game size and shared by every pickup (one geometry + material each). Until they load (or with photo
   assets off) the old simple shapes are used. Coins stand and spin, ammo cans and med kits turn slowly and bob over a soft glow. */
const PKM={ask:false,m:{},cfg:{scrap:{f:'m_pk_coin',sz:13,up:'x'},ammo:{f:'m_pk_ammo',sz:19},hp:{f:'m_pk_med',sz:18}}};
function pkLoad(){if(PKM.ask||!window.THREE||!THREE.GLTFLoader||S.set.photo===false)return;PKM.ask=true;for(const k in PKM.cfg){const c=PKM.cfg[k];
 assetLoad44(`assets/${c.f}.json`,gl=>{try{let me=null;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!me)me=o});if(!me)return;const T=THREE,g=me.geometry.clone();g.applyMatrix4(me.matrixWorld);
  g.computeBoundingBox();const sz=new T.Vector3();g.boundingBox.getSize(sz);const big=Math.max(sz.x,sz.y,sz.z);g.translate(-(g.boundingBox.min.x+g.boundingBox.max.x)/2,-g.boundingBox.min.y,-(g.boundingBox.min.z+g.boundingBox.max.z)/2);
  if(c.up==='x'){/* the coin was scanned standing: keep it upright (face along x) */g.translate(0,-sz.y/2,0)}g.scale(c.sz/big,c.sz/big,c.sz/big);if(!g.attributes.normal)g.computeVertexNormals();
  const m=me.material.clone();m.envMapIntensity=k==='scrap'?1.25:.8;if(k==='scrap'){m.metalness=1;m.roughness=Math.min(m.roughness??1,.55);m.emissive=new T.Color(.16,.1,0)}for(const t of['map','emissiveMap'])if(m[t])m[t].encoding=T.sRGBEncoding;for(const t of['map','normalMap','roughnessMap','metalnessMap'])if(m[t])m[t].anisotropy=v3Aniso(4);m.userData.keep=true;
  PKM.m[k]={g,m}}catch(e){console.warn('pk',k,e)}},undefined,()=>{})}}
function pkGlowTex(){if(PKM.glow)return PKM.glow;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.35,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return PKM.glow=new THREE.CanvasTexture(c)}
function pkModel(o,p){const k=p.type==='scrap'?'scrap':p.type==='ammo'?'ammo':p.type==='pw'?null:'hp';const M=k&&PKM.m[k];if(!M)return false;const T=THREE;
 const me=new T.Mesh(M.g,M.m);me.castShadow=true;o.add(me);o.userData.pk=me;
 const gl=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:pkGlowTex(),color:k==='scrap'?0xffc83a:k==='ammo'?0xd8e070:0x5cf2a0,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));gl.rotation.x=-Math.PI/2;gl.scale.setScalar(k==='scrap'?20:30);o.add(gl);o.userData.gl=gl;o.userData.real=k;return true}
function pkFrame(o,p,t){const u=o.userData;if(!u.real){if(PKM.m[p.type==='scrap'?'scrap':p.type==='ammo'?'ammo':p.type==='pw'?'__':'hp']){for(const c of[...o.children])o.remove(c);pkModel(o,p)}if(!u.real){o.position.set(p.x,10+Math.sin(t*4+p.x)*3,p.y);o.rotation.y=t*3;return}}
 const k=u.real,bob=Math.sin(t*3+p.x*.05)*2.2;if(k==='scrap'){o.position.set(p.x,9+bob,p.y);u.pk.rotation.y=t*3.2+p.x}else{o.position.set(p.x,3+bob*.7,p.y);u.pk.rotation.y=t*1.1+p.x;u.pk.rotation.z=Math.sin(t*1.7+p.y)*.06}
 u.gl.position.y=-o.position.y+1.2;u.gl.material.opacity=.38+.14*Math.sin(t*5+p.x)}
/* ---------- v18: photographic fur on creature rigs ---------- */
const FUR_OF={deer:'deer',fawn:'fawn',horse:'horse',zebra:'zebra',wildebeest:'wildebeest',camel:'camel',sheep:'sheep',wolf:'wolf',fox:'fox',lion:'lion',jaguar:'jaguar',panther:'panther',cat:'cat',bear:'bear',bison:'bison',boar:'boar',mammoth:'mammoth',hare:'hare',kangaroo:'kangaroo'};
const FUR_REP={zebra:[1.6,1.8],jaguar:[3,3],fawn:[3.2,3],sheep:[4,4],panther:[4,4],cat:[3.4,3.4],wildebeest:[3.4,3.2]};
const V3FUR={};let FUR_WHITE=null;
function furU(k,base){if(V3FUR[k])return V3FUR[k];const T=THREE;if(!FUR_WHITE){const d=new Uint8Array([255,255,255,255]);FUR_WHITE=new T.DataTexture(d,1,1,T.RGBAFormat);FUR_WHITE.needsUpdate=true}
 const r=FUR_REP[k]||[5.5,4.5];const U={fPh:{value:FUR_WHITE},fOn:{value:0},fBase:{value:base.clone()},fRep:{value:new T.Vector2(r[0],r[1])},fRepL:{value:new T.Vector2(2.2,4.5)}};V3FUR[k]=U;
 const fk=FUR_OF[k];if(fk&&S.set.photo!==false){phImg(`assets/fur_${fk}.jpg`).then(im=>{const t=new T.Texture(im);t.wrapS=t.wrapT=T.RepeatWrapping;const a=v3Aniso(4);if(t.anisotropy!==a){t.anisotropy=a;t.needsUpdate=true};U.fPh.value=t;U.fOn.value=1}).catch(()=>{})}return U}
const FUR_GLSL='uniform sampler2D fPh;uniform float fOn;uniform vec3 fBase;uniform vec2 fRep,fRepL;vec3 furPh(vec2 uv){vec3 c=pow(texture2D(fPh,uv).rgb,vec3(2.2));float l=dot(c,vec3(.3,.59,.11));return mix(vec3(l),c,.8)*.82;}';
function furLegMat(k,col,base){const T=THREE,U=furU(k,base);const m=new T.MeshStandardMaterial({color:v3c(col),map:FUR_WHITE,roughness:.86,metalness:0,envMapIntensity:.5});m.userData.keep=true;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+FUR_GLSL).replace('#include <map_fragment>','if(fOn>.5){diffuseColor.rgb=furPh(vUv.yx*fRepL.yx)*clamp(diffuse/max(fBase,vec3(.02)),.3,2.2);}')};m.customProgramCacheKey=()=>'furleg';return surface73(m,'fur')}
/* ---------- v18: photo weapons as lit 3D viewmodels ---------- */
const PVM={g:null,meshes:{},maps:{},shells:null,smoke:null,light:null,flash:null,sprint:0,lastShot:0};
// A single linear map shared by both PBR channels, generated once per model.
function finishPixels154(d,w,h){
 const lum=new Uint8Array(w*h);
 for(let i=0;i<lum.length;i++)lum[i]=(d[4*i]*3+d[4*i+1]*6+d[4*i+2])/10;
 for(let i=0;i<lum.length;i++){
  const x=i%w,y=(i/w)|0,j=i*4,l=lum[i];
  const dx=lum[x<w-1?i+1:i]-lum[x?i-1:i],dy=lum[y<h-1?i+w:i]-lum[y?i-w:i];
  const edge=Math.min(1,(Math.abs(dx)+Math.abs(dy))/110);
  const neutral=1-Math.min(1,(Math.max(d[j],d[j+1],d[j+2])-Math.min(d[j],d[j+1],d[j+2]))/80);
  const grain=((Math.imul(x,374761393)^Math.imul(y,668265263))>>>24)/255;
  const wear=neutral*Math.min(1,l/65)*(.52*edge+.35*Math.min(1,l/175)+.13*grain);
  d[j]=255;d[j+1]=229-122*wear;d[j+2]=44+169*wear;d[j+3]=255
 }
 return d
}
// Roughness/metal map size: follow the colour map's resolution (power of two) so the wear pattern is as sharp as the
// paint it is derived from; never below the old 256, capped at 1024 on desktop and 512 on phones (one-time CPU pass).
function finishSize154(img){
 const w=Math.max(img.naturalWidth||img.videoWidth||img.width||0,img.naturalHeight||img.videoHeight||img.height||0);
 let n=256;const cap=MOB?512:1024;
 while(n<cap&&n<w)n*=2;
 return n
}
function finish154(mat){
 if(!mat.map?.image||mat.roughnessMap||mat.metalnessMap||gfxLevel()<2||S.set.batt)return null;
 try{
  const n=finishSize154(mat.map.image);
  const c=document.createElement('canvas');c.width=c.height=n;
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(mat.map.image,0,0,n,n);
  const pixels=ctx.getImageData(0,0,n,n);
  finishPixels154(pixels.data,n,n);ctx.putImageData(pixels,0,0);
  const tex=new THREE.CanvasTexture(c);
  tex.flipY=mat.map.flipY;tex.wrapS=mat.map.wrapS;tex.wrapT=mat.map.wrapT;tex.anisotropy=v3Aniso();
  mat.roughnessMap=mat.metalnessMap=tex;mat.roughness=.78;mat.metalness=.84;
  mat.envMapIntensity=.94;mat.needsUpdate=true;return tex
 }catch(err){console.warn('Weapon finish unavailable',err);return null}
}
function ramp154(t,a,b){
 const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)
}
function seat154(t){return ramp154(t,.69,.78)-ramp154(t,.78,.93)}
// The scan is a single mesh. Slide a removable insert out of its fixed housing.
function reload154(root,key,t,enabled){
 let kit=root.userData.insert154;
 const active=enabled&&t>.12&&t<.93;
 if(!kit&&!active)return;
 const [,,x,y,w,d]=mounts153[key];
 if(!kit){
  profiles153();
  const node=new THREE.Group();root.add(node);
  const len=key==='launcher'?.17:key==='smg'?.25:.18;
  v3P(node,'base153','#293441',w*.83,len,d*.83,0,len*.46,0,{metal:.58});
  v3P(node,'box','#ac8654',w*.66,.024,d*.7,0,len*.94,0,{metal:.72});
  kit=root.userData.insert154={node,len}
 }
 const base=root.userData.mods153?.mag;
 kit.node.visible=active;
 const out=active?ramp154(t,.12,.4)-ramp154(t,.51,.76):0;
 const side=out*(2*ramp154(t,.34,.56)-1);
 const down=out*(kit.len+.075)-.018*(active?seat154(t):0);
 kit.node.scale.y=Math.min(1,Math.max(.001,down/kit.len));
 kit.node.position.set(x+.066*side,y-down,.048*side);
 kit.node.rotation.z=side*.22;
 if(base){base.position.copy(kit.node.position);base.rotation.z=kit.node.rotation.z}
}

function pvmMaps(k,im){if(PVM.maps[k])return PVM.maps[k];const T=THREE,mx=gfxLevel()<2?512:1024,s=Math.min(1,mx/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s);
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
 const L=new Float32Array(w*h);for(let i=0;i<w*h;i++){const a=d[i*4+3]/255;L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255*a}
 const nC=document.createElement('canvas');nC.width=w;nC.height=h;const nx=nC.getContext('2d'),nd=nx.createImageData(w,h);const eC=document.createElement('canvas');eC.width=w;eC.height=h;const ex=eC.getContext('2d'),ed=ex.createImageData(w,h);
 const at=(xx,yy)=>L[Math.min(h-1,Math.max(0,yy))*w+Math.min(w-1,Math.max(0,xx))],str=3.2;
 for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx,o=i*4;const gx=(at(xx+1,y-1)+2*at(xx+1,y)+at(xx+1,y+1))-(at(xx-1,y-1)+2*at(xx-1,y)+at(xx-1,y+1)),gy=(at(xx-1,y+1)+2*at(xx,y+1)+at(xx+1,y+1))-(at(xx-1,y-1)+2*at(xx,y-1)+at(xx+1,y-1));
  let vx=-gx*str,vy=gy*str,vz=1;const l=Math.hypot(vx,vy,vz);nd.data[o]=(vx/l*.5+.5)*255;nd.data[o+1]=(vy/l*.5+.5)*255;nd.data[o+2]=(vz/l*.5+.5)*255;nd.data[o+3]=255;
  const r=d[o],g=d[o+1],b=d[o+2],a=d[o+3];const cy=b>140&&g>110&&b-r>60&&a>100;ed.data[o]=cy?r*.6:0;ed.data[o+1]=cy?g:0;ed.data[o+2]=cy?b:0;ed.data[o+3]=255}
 nx.putImageData(nd,0,0);ex.putImageData(ed,0,0);const mk=(cv,enc)=>{const t=new T.CanvasTexture(cv);t.encoding=enc;t.anisotropy=v3Aniso(8,8);return t};
 const base=new T.Texture(im);base.encoding=T.sRGBEncoding;base.anisotropy=v3Aniso(8,8);base.needsUpdate=true;return PVM.maps[k]={base,normal:mk(nC,T.LinearEncoding),emis:mk(eC,T.sRGBEncoding),ar:im.width/im.height}}
function pvmInit(){if(PVM.g&&PVM.g.parent===V3.cam)return;const T=THREE;PVM.g=new T.Group();V3.cam.add(PVM.g);PVM.meshes={};
 // shells
 const sg=new T.CylinderGeometry(.045,.045,.22,8);const sm=new T.MeshStandardMaterial({color:v3c('#c89a3a'),metalness:.9,roughness:.3,depthTest:false,depthWrite:false,fog:false});PVM.shells={mesh:new T.InstancedMesh(sg,sm,14),list:[]};PVM.shells.mesh.renderOrder=1001;PVM.shells.mesh.frustumCulled=false;PVM.shells.mesh.count=0;PVM.g.add(PVM.shells.mesh);
 // smoke + flash sprites
 const sc=document.createElement('canvas');sc.width=sc.height=64;const sx=sc.getContext('2d'),gr=sx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');sx.fillStyle=gr;sx.fillRect(0,0,64,64);const st=new T.CanvasTexture(sc);
 PVM.smoke=[];for(let i=0;i<8;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:st,color:0xc8ccd0,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));sp.renderOrder=1002;sp.visible=false;PVM.g.add(sp);PVM.smoke.push({sp,t:9,vx:0,vy:0})}
 PVM.flash=new T.Sprite(new T.SpriteMaterial({map:gfFlashTex(),color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,fog:false}));PVM.flash.renderOrder=1003;PVM.flash.visible=false;PVM.g.add(PVM.flash)}
function pvmMesh(k){if(PVM.meshes[k])return PVM.meshes[k];const w=FPW[k],im=fpwImg(k);if(!im)return null;const T=THREE,M=pvmMaps(k,im);
 const mat=new T.MeshStandardMaterial({map:M.base,normalMap:M.normal,normalScale:new T.Vector2(.65,.65),emissiveMap:M.emis,emissive:new T.Color(1.15,1.15,1.15),roughness:.52,metalness:.22,envMapIntensity:.78,transparent:true,alphaTest:.45,depthTest:false,depthWrite:false,fog:false,side:T.FrontSide});
 mat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.09;')};mat.customProgramCacheKey=()=>'pvm1';M.finish154=finish154(mat);pvmSkinMat(mat);
 const m=new T.Mesh(new T.PlaneGeometry(1,1),mat);m.renderOrder=1000;m.frustumCulled=false;m.receiveShadow=true;m.visible=false;PVM.g.add(m);return PVM.meshes[k]={m,ar:M.ar}}
function pvmEject(lx,ly,pel,lz){const L=PVM.shells.list;if(L.length>=14)L.shift();L.push({x:lx,y:ly,z:lz+.16,vx:rnd(1.6,2.6),vy:rnd(1.8,2.8),vz:rnd(.2,.8),rx:rnd(0,6),rz:rnd(0,6),t:0,big:pel>1})}
function pvmReset68(){if(PVM.shells){PVM.shells.list.length=0;PVM.shells.mesh.count=0}if(PVM.smoke)for(const s of PVM.smoke){s.t=9;s.sp.visible=false}if(PVM.flash)PVM.flash.visible=false}
function pvmFrame(g,dt,ads){const T=THREE,P=g.P;const fp=viewMode()==='fp',wasOn=PVM.on;if(PVM.state68!==P.handling68||PVM.era68!==(g.tf?.era??null)){PVM.state68=P.handling68;PVM.era68=g.tf?.era??null;PVM.sprint=0;PVM.lastShot=-9;pvmReset68()}PVM.on=false;V3.fpMuzzle=null;if(!fp||P.hp<=0||g.snipe||S.set.photo===false||!V3.cam){if(wasOn)pvmReset68();if(PVM.g)PVM.g.visible=false;if(V3.mlight)V3.mlight.intensity=0;return}
 pvmInit();const k=curW(P).fp,w=FPW[k],pm=pvmMesh(k);for(const kk in PVM.meshes)PVM.meshes[kk].m.visible=false;if(!pm){if(wasOn)pvmReset68();PVM.g.visible=false;if(V3.mlight)V3.mlight.intensity=0;return}
 PVM.on=true;PVM.g.visible=ads<.4;const cam=V3.cam,d=10,vh=2*d*Math.tan(cam.fov*Math.PI/360),kpx=vh/H;
 // screen-space layout (same as the photo overlay), then lifted into camera space
 const port=W<H,ar=pm.ar;let h=w.wide?(port?W*.95/ar:Math.min(H*.66,W*.6/ar)):(port?Math.min(H*.42,W*.8/ar):H*.6);const ww=h*ar;
 const wh=handling68View(g),hm=motion67Camera(g,V3.hero&&V3.hero.userData.mo),comfort=S.set.shake!==false&&!reduceMotion,mv=hm&&comfort?clamp(hm.spd/220,0,1):0,ph=hm?hm.ph*TAU:0,t=g.t,rc=comfort?clamp(WS.rc+.18*burst132(wh,t),-.35,1.4):0;
 if(wh)PVM.lastShot=wh.shot;else if((V3.recoil||0)>.05)PVM.lastShot=t;const wantSprint=hm&&hm.spd>205&&t-PVM.lastShot>.35&&!(P.reloadT>0);PVM.sprint+=((wantSprint?1:0)-PVM.sprint)*(1-Math.exp(-dt*7));const sp=PVM.sprint*PVM.sprint*(3-2*PVM.sprint);
 const wr=curW(P),rl=P.reloadT>0&&wr.rl?clamp(1-P.reloadT/wr.rl,0,1):0,rlA=wh?wh.reloadPose:Math.sin(rl*Math.PI);const se=wh?1-wh.equipPose:WS.sw*WS.sw*(3-2*WS.sw);
 const bx=Math.sin(ph)*mv*9+WS.x+(comfort?Math.sin(t*1.1)*1.5*(1-mv):0),by=Math.abs(Math.cos(ph))*mv*7+WS.y+(comfort?Math.sin(t*1.7)*1.8*(1-mv):0)+(1-se)*h*.75+ads*h*1.2+rlA*h*.32+sp*h*.16+(V3.fk?V3.fk.p*h*1.6:0)-(V3.fl?V3.fl.y*h*.02:0);
 const lt=(WS.lt||0)*(1-ads),x=W-ww+(w.wide?ww*.04:ww*.1)+bx+rc*10+sp*ww*.06-lt*ww*.03,y=H-h+(w.wide?h*.24:h*.12)+by+rc*h*.05;
 const latch=comfort?seat154(rl):0;
 const cx0=x+ww/2,cy0=y+h/2-latch*h*.047;const m=pm.m;m.visible=true;m.scale.set(ww*kpx,h*kpx,1);m.position.set((cx0-W/2)*kpx,-(cy0-H/2)*kpx,-d+rc*.85);
 m.rotation.set(-WS.y*.0035-rc*.15+rlA*.25,WS.x*.0045+sp*.35+(WS.kx||0)*rc*.05,-rc*.05-(WS.kx||0)*rc*.06-rlA*.55-latch*.058-sp*.32+(P.dash>0?.12:0)+(V3.fk?V3.fk.r*.8:0));
 // muzzle in camera space
 m.updateMatrix();const anchor=new T.Vector3(w.mx-.5,.5-w.my,0).applyMatrix4(m.matrix);const mux=anchor.x,muy=anchor.y;cam.updateWorldMatrix(true,false);V3.fpMuzzle={point:anchor.clone().applyMatrix4(cam.matrixWorld),game:g,key:P.weapon,t:g.t,era:g.tf?.era??null,px:P.x,pz:P.y};
 const fl=PVM.flash,rec=V3.recoil||0,flash=wh?wh.flash:rec>.62;fl.visible=flash&&PVM.g.visible;if(fl.visible){fl.position.set(mux,muy,anchor.z+.2);const fs=h*kpx*(w.wide?.3:.36)*(.8+Math.random()*.5)*((typeof flashK==='function'?flashK():1)<1?.6:1);fl.scale.set(fs,fs,1);fl.material.rotation=Math.random()*6}
 if(V3.mlight){V3.mlight.intensity=flash&&PVM.g.visible&&comfort?2.6*(typeof flashK==='function'?flashK():1):0;if(V3.mlight.intensity>0){const v=anchor.clone().applyMatrix4(cam.matrixWorld);V3.mlight.position.copy(v)}}
 // shell ejection + smoke on each new shot
 if(handling68Effect(wh,t)&&PVM.g.visible&&handling68Profile(P.weapon).fx&&comfort){const port230=(PVM.port230||(PVM.port230=new T.Vector3())).set(w.mx-.5+(w.wide?.28:.18),.5-w.my-.065,0).applyMatrix4(m.matrix);pvmEject(port230.x,port230.y,wr.pel,port230.z);const s0=PVM.smoke.find(s=>s.t>1.2);if(s0){s0.t=0;s0.sp.position.set(mux,muy,-d+.1);s0.vx=rnd(-.1,.1);s0.vy=rnd(.25,.45)}}
 const SL=PVM.shells.list,sm=PVM.shells.mesh,o3=V3._o3||(V3._o3=new THREE.Object3D());let n=0;for(let i=SL.length-1;i>=0;i--){const s=SL[i];s.t+=dt;if(s.t>.9){SL.splice(i,1);continue}s.vy-=9*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.rx+=dt*14;s.rz+=dt*9;o3.position.set(s.x,s.y,s.z);o3.rotation.set(s.rx,0,s.rz);o3.scale.setScalar(s.big?1.6:1);o3.updateMatrix();sm.setMatrixAt(n++,o3.matrix)}sm.count=n;sm.instanceMatrix.needsUpdate=true;
 for(const s of PVM.smoke){s.t+=dt;const a=s.t<1.2?(1-s.t/1.2)*.32:0;s.sp.visible=a>0;if(a>0){s.sp.position.x+=s.vx*dt;s.sp.position.y+=s.vy*dt;const sc=h*kpx*(.08+s.t*.22);s.sp.scale.set(sc,sc,1);s.sp.material.opacity=a}}}
/* ---------- v18: living world (clouds, cloud shadows, wind, birds, motes) ---------- */
const LIFE={u:{uT:{value:0}},birds:null,motes:null};
const NOISE_GLSL='float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return v;}';
function lifeCloudDome(sc,act,skyK){const T=THREE;const storm=skyK==='storm',night=skyK==='aurora'||act.dark,desert=skyK==='dunes'||skyK==='canyon';const cov=storm?.38:desert?.68:skyK==='arctic'?.5:.56,op=night?.28:storm?.85:.62;
 const mat=new T.ShaderMaterial({uniforms:{uT:LIFE.u.uT,uCov:{value:cov},uOp:{value:op},uLit:{value:new T.Color(night?0x8090b0:storm?0xb8bcc4:0xffffff)},uSh:{value:new T.Color(night?0x202838:storm?0x5a6068:0xa8b4c4)},uSun:{value:V3.sun?V3.sun.position.clone().normalize():new T.Vector3(0,1,0)}},
  vertexShader:'varying vec3 vD;void main(){vD=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform float uT,uCov,uOp;uniform vec3 uLit,uSh,uSun;varying vec3 vD;'+NOISE_GLSL+'void main(){float e=vD.y;if(e<.015)discard;vec2 p=vD.xz/(e+.18)*1.4+vec2(uT*.012,uT*.004);float n=fbm(p)*.75+fbm(p*2.7+vec2(uT*.02,0.))*.25;float a=smoothstep(uCov,uCov+.24,n)*smoothstep(.015,.14,e)*uOp;if(a<.004)discard;float lit=clamp(.55+.45*dot(normalize(vec3(vD.x,0.,vD.z)),normalize(vec3(uSun.x,0.,uSun.z)))+(n-uCov)*1.4,0.,1.);gl_FragColor=vec4(mix(uSh,uLit,lit),a);}',
  transparent:true,depthWrite:false,side:T.BackSide,fog:false});
 const m=new T.Mesh(new T.SphereGeometry(7300,48,24),mat);m.renderOrder=-9;m.frustumCulled=false;sc.add(m);return m}
function lifeGroundShadows(mat){const prev=mat.onBeforeCompile;mat.onBeforeCompile=sh=>{prev&&prev(sh);sh.uniforms.uT=LIFE.u.uT;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT;'+NOISE_GLSL).replace('#include <aomap_fragment>','#include <aomap_fragment>\n{float cs=fbm(vTP.xz*.00055+vec2(uT*.010,uT*.0035));float shd=mix(.58,1.,smoothstep(.42,.62,cs));if(uV64>0.){float edge71=smoothstep(.36,.57,cs)*(1.-smoothstep(.57,.72,cs));shd=mix(shd,.49+.51*smoothstep(.35,.67,cs),uV64);reflectedLight.directDiffuse*=1.+vec3(.09,.05,.01)*edge71*uV64;}reflectedLight.directDiffuse*=shd;reflectedLight.directSpecular*=shd;}')};mat.customProgramCacheKey=()=>'gnd-life69';mat.needsUpdate=true}
/* foliage right in front of the camera dissolves (dithered) so leaves never fill the screen in first or third person */
function treeNearFade(m){const prev=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{prev&&prev(sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n{float cd=length(vViewPosition);float th=clamp((105.0-cd)/65.0,0.0,1.0);float n=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);if(n<th)discard;}')};m.customProgramCacheKey=()=>'tree-wind-near';if(typeof sss70==='function')sss70(m,'leaf');m.needsUpdate=true}
function lifeTreeWind(mesh){const add=m=>{const prev=m.onBeforeCompile;m.onBeforeCompile=sh=>{prev&&prev(sh);sh.uniforms.uT=LIFE.u.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float sw=position.y*position.y;vec2 ip=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);float g=sin(uT*1.35+ip.x*.013+ip.y*.017)+.4*sin(uT*3.1+ip.x*.05);transformed.x+=g*sw*.03;transformed.z+=cos(uT*1.05+ip.y*.011)*sw*.022;}')};m.customProgramCacheKey=()=>'tree-wind';m.needsUpdate=true};add(mesh.material);if(mesh.customDepthMaterial)add(mesh.customDepthMaterial)}
function lifeBirds(sc,L){const T=THREE,g=new T.Group(),mat=new T.MeshBasicMaterial({color:0x1c1c20,side:T.DoubleSide,fog:true});const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute([0,0,-.2,0,0,.2,-1.1,0,0],3));const fl=[];
 for(let f=0;f<3;f++){const c={cx:L.w*(.2+f*.3),cz:L.h*(.3+((f*37)%3)*.2),r:900+f*350,h:420+f*120,sp:.05+f*.015,ph:f*2.1,b:[]};for(let i=0;i<7;i++){const b=new T.Group();const l=new T.Mesh(wg,mat),r=new T.Mesh(wg,mat);r.scale.x=-1;b.add(l,r);b.scale.setScalar(7+Math.random()*3);g.add(b);c.b.push({b,l,r,ox:(i%4)*28-40+Math.random()*10,oz:Math.floor(i/2)*22+Math.random()*10,fp:Math.random()*6})}fl.push(c)}
 sc.add(g);return{g,fl}}
function lifeMotes(sc){const T=THREE,n=70,P=new Float32Array(n*3);for(let i=0;i<n;i++){P[i*3]=rnd(-260,260);P[i*3+1]=rnd(4,90);P[i*3+2]=rnd(-260,260)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));
 const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,248,220,1)');gr.addColorStop(1,'rgba(255,248,220,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);
 const pts=new T.Points(geo,new T.PointsMaterial({size:2.4,map:new T.CanvasTexture(c),transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));pts.frustumCulled=false;sc.add(pts);return pts}
function lifeBuild(g,sc,act,skyK){LIFE.dome=lifeCloudDome(sc,act,skyK);const night=skyK==='aurora'||act.dark;LIFE.birds=(!night&&skyK!=='storm')?lifeBirds(sc,g.L):null;LIFE.motes=(!night&&skyK!=='arctic'&&skyK!=='storm')?lifeMotes(sc):null}
function lifeFrame(g,dt,t){LIFE.u.uT.value=t;try{v3RiverFrame(dt,t)}catch(e){}const cam=V3.cam;if(LIFE.dome&&cam)LIFE.dome.position.copy(cam.position);
 if(LIFE.birds){for(const c of LIFE.birds.fl){const a=t*c.sp+c.ph,fx=c.cx+Math.cos(a)*c.r,fz=c.cz+Math.sin(a)*c.r,dir=a+Math.PI/2;
 if(g.m.city98){
  const s=g.street103,up=s&&s.alert>g.t&&Math.hypot(fx-s.ox,fz-s.oy)<800;
  c.lift103=(c.lift103||0)+((up?90:0)-(c.lift103||0))*(1-Math.exp(-Math.min(.1,dt)*4))
 }
 for(const q of c.b){const ca=Math.cos(dir),sa=Math.sin(dir);q.b.position.set(fx-ca*q.oz+sa*q.ox*.6,c.h+(c.lift103||0)+Math.sin(t*.7+q.fp)*12+SHOW77.wind.value*18*Math.sin(t*.51+c.ph),fz-sa*q.oz-ca*q.ox*.6);q.b.rotation.y=-dir;q.b.rotation.z=-SHOW77.wind.value*.18;const fl=Math.sin(t*9+q.fp)*(.75-.43*SHOW77.wind.value);q.l.rotation.x=fl;q.r.rotation.x=-fl}}}
 if(LIFE.motes&&cam)motes75(LIFE.motes,cam,g,t,dt)}
/* ---------- v19: scanned 3D animal models with shader-driven gait ---------- */
const GLBA={horse:{neck:.62,leg:.44},zebra:{neck:.62,leg:.45},bison:{neck:.7,leg:.38},wolf:{neck:.68,leg:.45},kangaroo:{neck:.75,leg:.25,hop:1},deer:{neck:.66,leg:.38},fawn:{neck:.66,leg:.45},camel:{neck:.7,leg:.45},wildebeest:{neck:.68,leg:.42},sheep:{neck:.7,leg:.35},fox:{neck:.7,leg:.4},lion:{neck:.7,leg:.4},jaguar:{neck:.72,leg:.38},panther:{neck:.72,leg:.38},cat:{neck:.72,leg:.4},bear:{neck:.72,leg:.35},boar:{neck:.72,leg:.33},mammoth:{neck:.75,leg:.4},hare:{neck:.75,leg:.3,hop:1}};const GLBM={},GLBL=new Set();
function glbLoad(k){if(GLBM[k]!==undefined)return GLBM[k];if(!GLBA[k]||!window.THREE||!THREE.GLTFLoader||S.set.photo===false)return null;GLBM[k]=null;GLBL.add(k);
 assetLoad44(`assets/m_${k}.json`,gl=>{GLBL.delete(k);let mesh=null;gl.scene.traverse(o=>{if(o.isMesh&&!mesh)mesh=o});if(!mesh)return;GLBM[k]=glbPrep(k,mesh);for(const kk in V3CR)if(kk===k)delete V3CR[kk];V3.glbDirty=(V3.glbDirty||0)+1},undefined,e=>{GLBL.delete(k);console.warn('glb',k,e&&e.message||e)});return null}
function glbSmooth(g,L){const p=g.attributes.position,n=p.count,ix=g.index?g.index.array:null,tc=ix?ix.length/3:n/3,q=1e4/L,key=i=>Math.round(p.getX(i)*q)+','+Math.round(p.getY(i)*q)+','+Math.round(p.getZ(i)*q);
 const id=new Int32Array(n),map=new Map();for(let i=0;i<n;i++){const k=key(i);let v=map.get(k);if(v===undefined){v=map.size;map.set(k,v)}id[i]=v}
 const acc=new Float32Array(map.size*3),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),e1=new THREE.Vector3(),e2=new THREE.Vector3();
 for(let t=0;t<tc;t++){const i0=ix?ix[t*3]:t*3,i1=ix?ix[t*3+1]:t*3+1,i2=ix?ix[t*3+2]:t*3+2;a.fromBufferAttribute(p,i0);b.fromBufferAttribute(p,i1);c.fromBufferAttribute(p,i2);e1.subVectors(b,a);e2.subVectors(c,a);e1.cross(e2);for(const i of[i0,i1,i2]){const o=id[i]*3;acc[o]+=e1.x;acc[o+1]+=e1.y;acc[o+2]+=e1.z}}
 const N=new Float32Array(n*3);for(let i=0;i<n;i++){const o=id[i]*3;a.set(acc[o],acc[o+1],acc[o+2]).normalize();N[i*3]=a.x;N[i*3+1]=a.y;N[i*3+2]=a.z}g.setAttribute('normal',new THREE.BufferAttribute(N,3))}
function glbPrep(k,mesh){const T=THREE,cfg=GLBA[k];const g=mesh.geometry.clone();g.applyMatrix4(mesh.matrixWorld);g.computeBoundingBox();let b=g.boundingBox,sz=new T.Vector3();b.getSize(sz);
 // long axis -> x
 if(sz.z>sz.x){g.rotateY(Math.PI/2)}g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);
 const p=g.attributes.position,n=p.count;let hiP=-1e9,hiN=-1e9;for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i);if(x>b.max.x-sz.x*.15)hiP=Math.max(hiP,y);if(x<b.min.x+sz.x*.15)hiN=Math.max(hiN,y)}if((hiN>hiP)!==!!cfg.flip){g.rotateY(Math.PI)}
 g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);g.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);g.computeBoundingBox();b=g.boundingBox;
 const q=v3Spec(k),d=PREY[k],sc=(d?d.sc:1.2)*1.45,L=q.L*sc*1.18,s=L/sz.x;g.scale(s,s,s);g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);glbSmooth(g,sz.x);
 // per-vertex gait attributes: leg id, hip pivot, neck/tail weights
 const H=sz.y;let belly=1e9;for(let i=0;i<n;i++){if(Math.abs(p.getX(i))<sz.x*.07)belly=Math.min(belly,p.getY(i))}const legTop=(belly>H*.15&&belly<H*.75)?belly*1.04:H*cfg.leg,attr=new Float32Array(n*4);const hip=[[0,0],[0,0],[0,0],[0,0]],cnt=[0,0,0,0];
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);let leg=-1;if(y<legTop){leg=(x>0?0:2)+(z>0?0:1);if(y>legTop*.8){hip[leg][0]+=x;cnt[leg]++}}attr[i*4]=leg}
 for(let l=0;l<4;l++)hip[l][0]=cnt[l]?hip[l][0]/cnt[l]:(l<2?sz.x*.3:-sz.x*.3);
 const neckX=sz.x*(cfg.neck-.5),tailX=-sz.x*.42;
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),leg=attr[i*4];attr[i*4+1]=leg>=0?hip[leg][0]:0;attr[i*4+2]=x>neckX&&y>legTop?clamp((x-neckX)/(sz.x*.5-neckX),0,1):0;attr[i*4+3]=x<tailX&&y>legTop*.6?clamp((tailX-x)/(sz.x*.08),0,1):0}
 g.setAttribute('gait',new T.BufferAttribute(attr,4));
 const mat=mesh.material.clone();mat.color.setRGB(.86,.84,.84);mat.roughness=.62;mat.metalness=0;mat.envMapIntensity=.55;if(mat.map){mat.map.anisotropy=v3Aniso(8);mat.map.encoding=T.sRGBEncoding}mat.userData.keep=true;
 return{hop:!!cfg.hop,g,mat,H,L:sz.x,legTop,neckX,neckY:legTop+(H-legTop)*.55,tailX,tailY:H*.62}}
function glbCreature(k){const M=GLBM[k];if(!M)return null;const T=THREE;const U={uL:{value:new T.Vector4()},uK:{value:new T.Vector4()},uNeck:{value:0},uNeckY:{value:0},uTail:{value:0},uLT:{value:M.legTop},uNk:{value:new T.Vector2(M.neckX,M.neckY)},uTl:{value:new T.Vector2(M.tailX,M.tailY)}};
 const mat=M.mat.clone();mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 gait;uniform vec4 uL,uK;uniform float uNeck,uNeckY,uTail,uLT;uniform vec2 uNk,uTl;\nvec2 rot2(vec2 p,vec2 c,float a){p-=c;float s=sin(a),k=cos(a);return vec2(p.x*k-p.y*s,p.x*s+p.y*k)+c;}').replace('#include <begin_vertex>',`#include <begin_vertex>
  {float leg=gait.x;if(leg>-.5){int li=int(leg+.5);float a=li==0?uL.x:li==1?uL.y:li==2?uL.z:uL.w;float kn=li==0?uK.x:li==1?uK.y:li==2?uK.z:uK.w;
   float kneeY=uLT*.48;if(transformed.y<kneeY){transformed.xy=rot2(transformed.xy,vec2(gait.y,kneeY),kn);}float w=(1.-smoothstep(uLT*.82,uLT,position.y));transformed.xy=rot2(transformed.xy,vec2(gait.y,uLT),a*w);}
   if(gait.z>0.){transformed.xy=rot2(transformed.xy,uNk,uNeck*gait.z);vec2 hz=rot2(vec2(transformed.x,transformed.z),vec2(uNk.x,0.),uNeckY*gait.z);transformed.x=hz.x;transformed.z=hz.y;}
   if(gait.w>0.){transformed.z+=sin(uTail)*gait.w*(uTl.x-position.x)*.6;}}`)};mat.customProgramCacheKey=()=>'glbgait';if(!['croc','rhino','elephant','hippo'].includes(k))surface73(mat,'fur');
 const mesh=new T.Mesh(M.g,mat);mesh.castShadow=true;mesh.receiveShadow=true;const root=new T.Group();root.name='body';root.add(mesh);const g=new T.Group();g.add(root);
 g.userData={glb:U,body:root,meta:{L:M.L,Wd:M.L*.25,legLen:M.legTop,gait:9,sh:'glb',hop:M.hop},legs3:[],legs:[]};return g}
function glbAnim(o,m,dt,t){const u=o.userData,U=u.glb,me=u.meta,spd=m.spd,L=me.L;if(me.hop){const mov=clamp(spd/(L*.3),0,1);m.ph=motion67Wrap(m.ph+m.d/(L*1.6));const P=m.ph*TAU,h=Math.max(0,Math.sin(P));u.body.position.y=h*L*.22*mov;u.body.rotation.z=Math.cos(P)*.12*mov;U.uL.value.set(0,0,0,0);U.uK.value.set(0,0,0,0);U.uTail.value=Math.sin(t*1.5+m.gr)*.25;let nk=0;if(mov<.15){m.gr+=dt;nk=-Math.pow(Math.max(0,Math.sin(m.gr*.3)),2)*.4}U.uNeck.value=lerp(U.uNeck.value,nk,1-Math.exp(-dt*4));return}const mov=clamp(spd/(L*.3),0,1),sn=spd/Math.max(L,1),mode=sn>3.2?'gallop':sn>1.4?'trot':'walk';
 const ag=motion67Animal(m,L,me.legLen,dt),P=ag.phase;
 U.uL.value.set(motion67AnimalLeg(ag,0,.27,.36,.48,false),motion67AnimalLeg(ag,1,.27,.36,.48,false),motion67AnimalLeg(ag,2,.27,.36,.48,false),motion67AnimalLeg(ag,3,.27,.36,.48,false));U.uK.value.set(-motion67AnimalLeg(ag,0,.32,.45,.55,true),-motion67AnimalLeg(ag,1,.32,.45,.55,true),motion67AnimalLeg(ag,2,.32,.45,.55,true),motion67AnimalLeg(ag,3,.32,.45,.55,true));
 let nk=(ag.walk*Math.sin(P*2)+(1-ag.walk)*Math.sin(P))*.05*ag.mov;if(mov<.15){m.gr+=dt;const gz=Math.pow(Math.max(0,Math.sin(m.gr*.35)),2);nk-=gz*.75}U.uNeck.value=lerp(U.uNeck.value,-nk*-1,1-Math.exp(-dt*5));
 U.uTail.value=Math.sin(t*(2.2+4*mov)+m.gr)*.5;{const sd=(m.seed||(m.seed=Math.random()*50)),look=(Math.sin(t*.37+sd)+.6*Math.sin(t*.91+sd*1.7))*.32*(1-mov);U.uNeckY.value=lerp(U.uNeckY.value,look,1-Math.exp(-dt*2.5))}const root=u.body;root.scale.set(1,1+Math.sin(t*1.7+(m.seed||0))*.012*(1-mov*.5),1+Math.sin(t*1.7+(m.seed||0))*.018*(1-mov*.5));root.position.y=(ag.gallop*Math.abs(Math.sin(P))*L*.04+(1-ag.gallop)*(Math.abs(Math.cos(P*2))-.5)*L*.01)*ag.mov;root.rotation.z=ag.gallop*Math.sin(P)*.06*ag.mov}
/* ---------- v21: boss presentation (intro cinematic, telegraphs, weak points, damage states, defeat) ---------- */
const BFX={parts:[],pool:[],tex:{},tele:null,intro:null,flash:null,skipBound:false};
function bfxTex(k){if(BFX.tex[k])return BFX.tex[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
 if(k==='fire'){g.addColorStop(0,'rgba(255,250,210,1)');g.addColorStop(.35,'rgba(255,170,40,.9)');g.addColorStop(1,'rgba(255,60,0,0)')}else{g.addColorStop(0,'rgba(70,70,74,.85)');g.addColorStop(.55,'rgba(55,55,60,.45)');g.addColorStop(1,'rgba(40,40,44,0)')}
 x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);BFX.tex[k]=t;return t}
function bfxEmit(k,x,y,z,o){const T=THREE;let p=BFX.pool.find(q=>!q.on&&q.k===k);if(!p){if(BFX.pool.length>=(PERF70.pressure||S.set.batt?72:140))return;const m=new T.SpriteMaterial({map:bfxTex(k),transparent:true,depthWrite:false,blending:k==='fire'?T.AdditiveBlending:T.NormalBlending,fog:true});const s=new T.Sprite(m);p={s,k,on:false};BFX.pool.push(p)}
 if(!p.s.parent&&V3.scene)V3.scene.add(p.s);p.on=true;p.s.visible=true;p.s.position.set(x,y,z);p.vx=(o.vx||0)+rnd(-8,8);p.vy=o.vy??rnd(14,26);p.vz=(o.vz||0)+rnd(-8,8);p.life=p.max=o.life||rnd(1.4,2.4);p.s0=o.s||rnd(14,22);p.s1=o.s1||p.s0*2.6;p.a=o.a||.8;p.g=o.g||0;return p}
function bfxTele(){if(BFX.tele)return BFX.tele;const T=THREE,c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,512,0);gr.addColorStop(0,'rgba(255,40,30,.85)');gr.addColorStop(1,'rgba(255,40,30,0)');x.fillStyle=gr;x.fillRect(0,10,512,44);
 x.fillStyle='rgba(255,236,210,.95)';for(let i=0;i<9;i++){const px=20+i*54;x.beginPath();x.moveTo(px,14);x.lineTo(px+26,32);x.lineTo(px,50);x.lineTo(px+12,32);x.fill()}
 const tx=new T.CanvasTexture(c);const geo=new T.PlaneGeometry(620,64);geo.translate(310,0,0);geo.rotateX(-Math.PI/2);const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,fog:false}));m.renderOrder=3;m.frustumCulled=false;BFX.tele=m;return m}
function bfxWeak(k){if(k.weak)return k.weak;const T=THREE,R=k.R,mat=new T.MeshStandardMaterial({color:0xff8a1c,emissive:0xff6a00,emissiveIntensity:.5,roughness:.35,metalness:.2});mat.userData.keep=true;k.weak=[];
 for(const s of[-1,1]){const cy=new T.Mesh(new T.CylinderGeometry(.13*R,.13*R,.5*R,14),mat);cy.rotation.z=Math.PI/2;cy.position.set(-1.12*R,.62*R,s*.3*R);cy.castShadow=true;k.hull.add(cy);k.weak.push(cy);const gl=new T.Sprite(new T.SpriteMaterial({map:bfxTex('fire'),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));gl.position.copy(cy.position);gl.scale.setScalar(1.3*R);k.hull.add(gl);(k.glow=k.glow||[]).push(gl)}
 const band=new T.Mesh(new T.TorusGeometry(.115*R,.018*R,6,16),new T.MeshStandardMaterial({color:0x2a2e30,roughness:.6,metalness:.7}));band.position.set(-1.12*R,.62*R,0);band.rotation.y=Math.PI/2;k.hull.add(band);k.wmat=mat;return k.weak}
function bfxSkip(){const b=G&&G.boss;if(b&&b.intro>.1){b.intro=.1}}
function bossBoom(e){if(!V3.scene)return;bfxClearFlash();const T=THREE,x=e.x,z=e.y;
 const fb=new T.Sprite(new T.SpriteMaterial({map:bfxTex('fire'),transparent:true,opacity:1,depthWrite:false,blending:T.AdditiveBlending}));fb.position.set(x,30,z);V3.scene.add(fb);
 let L=V3.blight;if(!L||L.parent!==V3.scene){L=new T.PointLight(0xffa040,0,900,2);V3.scene.add(L);V3.blight=L}L.intensity=6*(typeof flashK==='function'?flashK():1);L.position.set(x,60,z);BFX.flash={fb,L,t:0,x,z};
 for(let i=0;i<26;i++)bfxEmit('fire',x+rnd(-30,30),rnd(10,50),z+rnd(-30,30),{vx:rnd(-90,90),vy:rnd(40,120),vz:rnd(-90,90),life:rnd(.5,1),s:rnd(20,40),s1:rnd(50,90),a:1,g:-60});
 for(let i=0;i<18;i++)bfxEmit('smoke',x+rnd(-40,40),rnd(20,60),z+rnd(-40,40),{vy:rnd(20,45),life:rnd(2.5,4),s:rnd(30,50),s1:rnd(110,170),a:.75});
 const deb=new T.MeshStandardMaterial({color:0x3a3f36,roughness:.7,metalness:.5});for(let i=0;i<12;i++){const d=new T.Mesh(new T.BoxGeometry(rnd(4,12),rnd(3,8),rnd(4,14)),deb.clone());d.position.set(x,30,z);d.castShadow=true;V3.scene.add(d);BFX.parts.push({d,vx:rnd(-140,140),vy:rnd(90,200),vz:rnd(-140,140),rx:rnd(-8,8),ry:rnd(-8,8),life:2.6})}deb.dispose();
 if(navigator.vibrate&&S.set.vib!==false)try{navigator.vibrate([40,30,70])}catch(_){}}
function bossFx(g,dt,t,cam){if(!V3.scene)return;const T=THREE,b=g.boss;
 if(!BFX.skipBound){BFX.skipBound=true;const sk=ev=>{if(document.body.classList.contains('cine')){bfxSkip();ev.preventDefault&&ev.preventDefault()}};addEventListener('pointerdown',sk,true);addEventListener('keydown',sk,true)}
 // intro cinematic: orbit camera around the boss, letterbox, name card
 let cine=false;if(mode==='play'&&b&&!b.dead&&b.intro>0&&!g.snipe&&!reduceMotion){if(!b.cineSet){b.cineSet=1;b.intro=Math.max(b.intro,3.4);b.cineDur=b.intro;const c=$('#cineName');if(c){c.querySelector('b').textContent=b.bname||(ET[b.type]&&ET[b.type].boss)||'BOSS';c.querySelector('span').textContent=(b.villain&&b.villain.tag)||({hammer:'IRON FANG ASSAULT UNIT RT-4 · WEAK POINT: REAR FUEL CELLS',crab:'SIX-LEGGED SIEGE WALKER · WATCH FOR THE RED FAN AND MORTAR RINGS',vex:'CLOAKING GUNSHIP · IT REAPPEARS INSIDE THE RED RING',crown:'STORM ENGINE · DESTROY THE NODES TO EXPOSE THE CORE',koko:'THE FOX KING · DODGE THE DASH WHEN HIS LIGHT FLASHES'})[b.type]||'KOKO\'S HEAVY UNIT'}}
  cine=true;const bo3=V3.dyn&&V3.dyn.get(b),by=bo3?bo3.position.y:0,R=Math.max(40,b.villain?b.villain.size*30:(b.r||46)),u=clamp(1-b.intro/b.cineDur,0,1),p=cine62Enabled()?u*u*(3-2*u):u,a0=(b.ang||0)+Math.PI*.75,profile=cine62Enabled()&&SHOTS260[b.type],an=a0+p*(profile?profile[0]:1.15),rad=lerp(4,2.6,p)*R+40,h=by+R*(profile?lerp(profile[1]-1,profile[2]-1,p):0)+(b.villain?b.villain.size*lerp(16,30,p):lerp(1.05,.6,p)*R);
  const n=cam.position.clone(),nq=cam.quaternion.clone();cam.position.set(b.x+Math.cos(an)*rad,Math.max(12,h),b.y+Math.sin(an)*rad);cam.lookAt(b.x,by+(b.villain?b.villain.size*44:R*.35),b.y);const bo=clamp((.45-b.intro)/.45,0,1);if(bo>0){cam.position.lerp(n,bo*bo*(3-2*bo));cam.quaternion.slerp(nq,bo*bo*(3-2*bo))}}
 if(cine!==!!BFX.cineOn){BFX.cineOn=cine;resetInput()}document.body.classList.toggle('cine',cine);
 // telegraph lane for the Ram Tank's charge
 const tl=bfxTele();if(!tl.parent)V3.scene.add(tl);const wind=b&&!b.dead&&b.type==='hammer'&&b.st==='wind';tl.visible=wind||tl.material.opacity>.01;
 if(b&&b.type==='hammer'){tl.position.set(b.x,1.6,b.y);tl.rotation.y=-(b.lock??b.ang??0)}tl.material.opacity=lerp(tl.material.opacity,wind?.55+.35*Math.sin(t*22):0,1-Math.exp(-dt*14));
 // weak points + damage states on the 3D tank
 if(b&&b.type==='hammer'&&!b.dead){if(b.villain&&b.st==='dazed'&&!b.weakHint){b.weakHint=1;g.banner='DAZED · HIT HIM NOW ×2';g.bannerT=2}const o=V3.dyn&&V3.dyn.get(b);const k=o&&o.userData.tankG&&o.userData.tankG.userData.tank;if(k){bfxWeak(k);const dz=b.st==='dazed';k.wmat.emissiveIntensity=dz?2.6+Math.sin(t*16)*1.2:.45+Math.sin(t*3)*.15;for(const gl of k.glow||[])gl.material.opacity=dz?.55+.35*Math.sin(t*16):.12;
   if(dz&&!b.weakHint){b.weakHint=1;g.banner='DAZED · HIT THE FUEL CELLS ×2';g.bannerT=2}
   const r=b.hp/b.max;b.smk=(b.smk||0)+dt*(r<.33?14:r<.66?6:0)*(MOB?.5:1);const wp=new T.Vector3(-.6*k.R,.9*k.R,0);k.hull.localToWorld(wp);
   while(b.smk>1){b.smk--;bfxEmit('smoke',wp.x+rnd(-6,6),wp.y,wp.z+rnd(-6,6),{a:r<.33?.85:.6});if(r<.33&&Math.random()<.6)bfxEmit('fire',wp.x+rnd(-5,5),wp.y,wp.z+rnd(-5,5),{vy:rnd(18,30),life:rnd(.35,.6),s:rnd(8,14),s1:rnd(3,6),a:1})}}}

 if(b&&!b.dead&&b.type!=='hammer'&&!b.villain&&V3.dyn){const o=V3.dyn.get(b);if(o){const r=b.hp/b.max,R=b.r||50,cy=o.position.y+R*.55;b.smk=(b.smk||0)+dt*(r<.33?12:r<.66?5:0);while(b.smk>1){b.smk--;bfxEmit('smoke',o.position.x+rnd(-R*.4,R*.4),cy,o.position.z+rnd(-R*.4,R*.4),{a:r<.33?.8:.55});if(r<.33&&Math.random()<.5)bfxEmit('fire',o.position.x+rnd(-R*.3,R*.3),cy,o.position.z+rnd(-R*.3,R*.3),{vy:rnd(18,30),life:rnd(.35,.6),s:rnd(10,16),s1:rnd(4,8),a:1})}
   if(b.type==='crown'){if(!BFX.core){BFX.core=new T.Sprite(new T.SpriteMaterial({map:bfxTex('fire'),color:0xffe070,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));V3.scene.add(BFX.core)}const op=b.st==='open';BFX.core.position.copy(o.position);BFX.core.scale.setScalar(R*(op?3.2+Math.sin(t*9)*.4:1.6));BFX.core.material.opacity=lerp(BFX.core.material.opacity,op?.85:.15,1-Math.exp(-dt*6))}}}
 {const M=BFX.mk||(BFX.mk=(()=>{const fan=new T.Mesh(new T.CircleGeometry(340,28,-.55,1.1),new T.MeshBasicMaterial({color:0xff4a2a,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));fan.rotation.x=-Math.PI/2;fan.renderOrder=3;
   const rg=new T.Mesh(new T.RingGeometry(48,62,40),new T.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.renderOrder=3;const fw=new T.Group();fw.add(fan);return{fan,fw,rg}})());
  if(!M.fw.parent)V3.scene.add(M.fw);if(!M.rg.parent)V3.scene.add(M.rg);let fo=0,ro=0;
  if(b&&!b.dead&&b.type==='crab'&&b.vol===0&&b.cd>0&&(b.st==='claw'||b.st==='mortar')){const pu=.45+.35*Math.sin(t*22);if(b.st==='claw'){fo=pu;M.fw.position.set(b.x,1.5,b.y);M.fw.rotation.y=-Math.atan2(G.P.y-b.y,G.P.x-b.x)}else{ro=pu;M.rg.position.set(G.P.x,1.6,G.P.y);M.rg.scale.setScalar(1+Math.sin(t*12)*.08)}}
  if(b&&!b.dead&&b.type==='vex'&&b.st==='cloak'&&b.dest){ro=.5+.35*Math.sin(t*18);M.rg.position.set(b.dest.x,1.6,b.dest.y);M.rg.scale.setScalar(1.4)}
  M.fan.material.opacity=lerp(M.fan.material.opacity,fo,1-Math.exp(-dt*14));M.rg.material.opacity=lerp(M.rg.material.opacity,ro,1-Math.exp(-dt*14));M.fw.visible=M.fan.material.opacity>.01;M.rg.visible=M.rg.material.opacity>.01}
 if(b&&b.dead&&b.dying>0&&Math.random()<dt*6)bfxEmit('fire',b.x+rnd(-40,40),rnd(15,50),b.y+rnd(-40,40),{vy:rnd(30,70),life:rnd(.4,.8),s:rnd(16,30),s1:rnd(40,70),a:1});
 // particles
 for(const p of BFX.pool){if(!p.on)continue;p.life-=dt;if(p.life<=0){p.on=false;p.s.visible=false;continue}const q=1-p.life/p.max;
  if(p.k==='fire')p.s.material.color.setRGB(1,1-.58*q,.96-.8*q);
  else if(p.k==='smoke'){p.vx+=dt*(5+7*q);p.s.material.color.setRGB(.76+.24*q,.74+.26*q,.72+.28*q)}
  p.vy+=p.g*dt;p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.vx*=1-dt*.8;p.vz*=1-dt*.8;p.s.scale.setScalar(lerp(p.s0,p.s1,q));p.s.material.opacity=p.a*(p.k==='fire'?1-q:Math.min(1,q*6)*(1-q))}
 for(let i=BFX.parts.length-1;i>=0;i--){const d=BFX.parts[i];d.life-=dt;d.vy-=380*dt;d.d.position.x+=d.vx*dt;d.d.position.y=Math.max(2,d.d.position.y+d.vy*dt);d.d.position.z+=d.vz*dt;if(d.d.position.y<=2){const drag=Math.pow(.9,dt*60),spin=Math.pow(.8,dt*60);d.vx*=drag;d.vz*=drag;d.vy=d.vy<-25?-d.vy*.25:0;d.rx*=spin;d.ry*=spin}d.d.rotation.x+=d.rx*dt;d.d.rotation.y+=d.ry*dt;if(d.life<=0){bfxFreeDebris(d);BFX.parts.splice(i,1)}}
 const f=BFX.flash;if(f){f.t+=dt;const s=lerp(20,170,1-Math.pow(1-Math.min(1,f.t/.4),3));f.fb.scale.setScalar(s);f.fb.material.opacity=Math.max(0,1-f.t/.45);f.L.intensity=Math.max(0,6*(1-f.t/.9));if(f.t>1){bfxClearFlash()}}}
function bfxFreeDebris(d){if(d.d.parent)d.d.parent.remove(d.d);d.d.geometry.dispose();d.d.material.dispose()}
function bfxClearFlash(){const f=BFX.flash;if(!f)return;if(f.fb.parent)f.fb.parent.remove(f.fb);f.fb.material.dispose();f.L.intensity=0;BFX.flash=null}
function bossFxReset(){for(const p of BFX.pool){p.on=false;if(p.s.parent)p.s.parent.remove(p.s)}for(const d of BFX.parts)bfxFreeDebris(d);BFX.parts=[];if(BFX.tele&&BFX.tele.parent)BFX.tele.parent.remove(BFX.tele);bfxClearFlash();BFX.cineOn=false;document.body.classList.remove('cine');if(BFX.core){BFX.core.parent&&BFX.core.parent.remove(BFX.core);BFX.core.material.dispose();BFX.core=null}if(BFX.mk){BFX.mk.fw.parent&&BFX.mk.fw.parent.remove(BFX.mk.fw);BFX.mk.rg.parent&&BFX.mk.rg.parent.remove(BFX.mk.rg)}}
/* ---------- v21: scanned + skinned commando soldiers, retargeted from the procedural rig ---------- */
const SOLD={src:null,loading:false,fail:false,list:new Set()};if(window.__QA)window.__SOLD=SOLD;
function soldGC(at,i,k){return k===0?at.getX(i):k===1?at.getY(i):k===2?at.getZ(i):at.getW(i)}
function soldStretchCut(sk){const T=THREE,g=sk.geometry,pos=g.attributes.position,bones=sk.skeleton.bones,root=sk.parent||sk;const by=n=>bones.find(b=>b.name===n);
 const save=bones.map(b=>b.quaternion.clone());const n=pos.count;const bind=new Float32Array(n*3);for(let i=0;i<n;i++){bind[i*3]=pos.getX(i);bind[i*3+1]=pos.getY(i);bind[i*3+2]=pos.getZ(i)}
 const ix=g.index?Array.from(g.index.array):Array.from({length:n},(_,i)=>i);const kill=new Uint8Array(ix.length/3);const v=new T.Vector3(),w=new T.Vector3(),c=new T.Vector3();
 const aim=(bn,dir)=>{const b=by(bn),ch=b&&b.children.find(o=>o.isBone);if(!b||!ch)return;sk.skeleton.bones[0].updateWorldMatrix(true,true);b.getWorldPosition(v);ch.getWorldPosition(w);const cur=w.sub(v).normalize();const q=new T.Quaternion().setFromUnitVectors(cur,dir.clone().normalize());const wq=b.getWorldQuaternion(new T.Quaternion());const pq=b.parent.getWorldQuaternion(new T.Quaternion());b.quaternion.copy(pq.invert().multiply(q.multiply(wq)));b.updateWorldMatrix(false,true)};
 const fw=new T.Vector3(0,0,1);root.updateWorldMatrix(true,true);{const H=by('Hips');if(H){const hq=H.getWorldQuaternion(new T.Quaternion());fw.applyQuaternion(hq.clone().multiply(new T.Quaternion().copy(H.quaternion).invert()))}}
 const up=new T.Vector3(0,1,0),side=new T.Vector3().crossVectors(up,fw).normalize();
 const poses=[[['LeftArm',fw.clone().add(side.clone().multiplyScalar(-.2))],['LeftForeArm',fw.clone().add(side.clone().multiplyScalar(.6))],['RightArm',fw.clone().add(side.clone().multiplyScalar(.2))],['RightForeArm',fw.clone().add(side.clone().multiplyScalar(-.6))]],
  [['LeftArm',side.clone().negate().add(up.clone().multiplyScalar(-.3))],['LeftForeArm',fw.clone()],['RightArm',side.clone().add(up.clone().multiplyScalar(-.3))],['RightForeArm',fw.clone()]],
  [['LeftUpLeg',fw.clone().add(up.clone().multiplyScalar(-1.2))],['RightUpLeg',fw.clone().negate().add(up.clone().multiplyScalar(-1.6))],['LeftLeg',fw.clone().negate().add(up.clone().multiplyScalar(-1.2))]]];
 const P=new Float32Array(n*3);for(const pose of poses){bones.forEach((b,i)=>b.quaternion.copy(save[i]));root.updateWorldMatrix(true,true);for(const[bn,d]of pose)aim(bn,d);root.updateWorldMatrix(true,true);sk.skeleton.update();
  for(let i=0;i<n;i++){c.set(bind[i*3],bind[i*3+1],bind[i*3+2]);sk.boneTransform(i,c);P[i*3]=c.x;P[i*3+1]=c.y;P[i*3+2]=c.z}
  const sc=new T.Vector3();sk.matrixWorld.decompose(new T.Vector3(),new T.Quaternion(),sc);const S0=sc.x;
  for(let t=0;t<kill.length;t++){if(kill[t])continue;const a=ix[t*3],b=ix[t*3+1],cc=ix[t*3+2];let m=0;for(const[p,q]of[[a,b],[b,cc],[cc,a]]){const d0=Math.hypot(bind[p*3]-bind[q*3],bind[p*3+1]-bind[q*3+1],bind[p*3+2]-bind[q*3+2]);const d1=Math.hypot(P[p*3]-P[q*3],P[p*3+1]-P[q*3+1],P[p*3+2]-P[q*3+2]);m=Math.max(m,d1/Math.max(d0,1e-6))}if(m>2.4)kill[t]=1}}
 bones.forEach((b,i)=>b.quaternion.copy(save[i]));root.updateWorldMatrix(true,true);sk.skeleton.update();const out=[];let kc=0;for(let t=0;t<kill.length;t++){if(kill[t]){kc++;continue}out.push(ix[t*3],ix[t*3+1],ix[t*3+2])}g.setIndex(out);SOLD.stretchCut=kc}
function soldFixWeights(sk){const T=THREE,g=sk.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,pos=g.attributes.position,bones=sk.skeleton.bones;if(!si||!sw)return;
 const bp=i=>new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(sk.skeleton.boneInverses[i]).invert());const idx=n=>bones.findIndex(b=>b.name===n);
 const iTop=idx('head_end')>=0?idx('head_end'):idx('Head'),iToe=idx('LeftToeBase')>=0?idx('LeftToeBase'):idx('LeftFoot');if(iTop<0||iToe<0)return;const H=bp(iTop).y-bp(iToe).y;const rad=Math.abs(H)*.042;
 const torso=idx('Spine02')>=0?idx('Spine02'):idx('Spine');const segP=new T.Vector3(),tmp=new T.Vector3();
 for(const sd of['Left','Right']){const a=idx(sd+'Arm'),f=idx(sd+'ForeArm'),h=idx(sd+'Hand');if(a<0||f<0||h<0)continue;const A=bp(a),F=bp(f),Hh=bp(h),E=Hh.clone().add(Hh.clone().sub(F).normalize().multiplyScalar(Math.abs(H)*.12));
  const armSet=new Set([a,f,h]);bones.forEach((b,i)=>{let o=b;while(o){if(o===bones[h]&&i!==h){armSet.add(i);break}o=o.parent}});
  const segD=(v,p,q)=>{tmp.subVectors(q,p);const t=Math.max(0,Math.min(1,segP.subVectors(v,p).dot(tmp)/tmp.lengthSq()));return v.distanceTo(tmp.multiplyScalar(t).add(p))};
  const v=new T.Vector3();for(let i=0;i<pos.count;i++){let wa=0;for(let k=0;k<4;k++){if(armSet.has(soldGC(si,i,k)))wa+=soldGC(sw,i,k)}
   v.fromBufferAttribute(pos,i);let wh=0;for(let k=0;k<4;k++){if(soldGC(si,i,k)===h)wh+=soldGC(sw,i,k)}const d=Math.min(segD(v,A,F),segD(v,F,Hh));const dh=segD(v,Hh,E);const isArm=d<rad*1.3||dh<rad*1.9||wh>=.45;if(wa<=0){if(dh<rad*1.6){si.setXYZW(i,h,0,0,0);sw.setXYZW(i,1,0,0,0)}else if(d<rad*1.1){const da=segD(v,A,F),df=segD(v,F,Hh);si.setXYZW(i,da<df?a:f,0,0,0);sw.setXYZW(i,1,0,0,0)}continue}let sum=0;const w=[0,0,0,0];
   for(let k=0;k<4;k++){const bi=soldGC(si,i,k),ww=soldGC(sw,i,k);const inArm=armSet.has(bi);w[k]=(isArm?inArm:!inArm)?ww:0;sum+=w[k]}
   if(sum<=1e-4){if(isArm){continue}else{si.setXYZW(i,torso,0,0,0);sw.setXYZW(i,1,0,0,0);continue}}sw.setXYZW(i,w[0]/sum,w[1]/sum,w[2]/sum,w[3]/sum)}}
 si.needsUpdate=true;sw.needsUpdate=true;
 // cut triangles that bridge a hand/forearm to the legs or lower torso (fused in the scan)
 {const dom=new Int16Array(pos.count);for(let i=0;i<pos.count;i++){let bw=-1,bi=-1;for(let k=0;k<4;k++){const w=soldGC(sw,i,k);if(w>bw){bw=w;bi=soldGC(si,i,k)}}dom[i]=bi}
  const grp=new Int8Array(bones.length);bones.forEach((b,i)=>{const n=b.name;if(/^Left(ForeArm|Hand)/.test(n)||(/Left/.test(n)&&/Hand|Finger|Thumb|Index/.test(n)))grp[i]=1;else if(/^Right(ForeArm|Hand)/.test(n)||(/Right/.test(n)&&/Hand|Finger|Thumb|Index/.test(n)))grp[i]=2;else if(/Hips|UpLeg|^(Left|Right)Leg$|^Spine$|Spine01/.test(n))grp[i]=3;else if(/Spine02/.test(n))grp[i]=4;else if(n==='LeftArm')grp[i]=5;else if(n==='RightArm')grp[i]=6});
  const ix=g.index?g.index.array:null,tc=ix?ix.length/3:pos.count/3,out=[];let cutN=0;for(let t=0;t<tc;t++){const a=ix?ix[t*3]:t*3,b=ix?ix[t*3+1]:t*3+1,c=ix?ix[t*3+2]:t*3+2;const gs=new Set([grp[dom[a]],grp[dom[b]],grp[dom[c]]]);const lo=gs.has(1)||gs.has(2),up=gs.has(5)||gs.has(6);if(lo&&(gs.has(3)||gs.has(4))||up&&gs.has(3)||((gs.has(1)||gs.has(5))&&(gs.has(2)||gs.has(6)))){cutN++;continue}out.push(a,b,c)}
  g.setIndex(out);SOLD.cut=cutN}
}
function soldRifleLoad(){if(SOLD.rifle!==undefined)return;SOLD.rifle=null;assetLoad44('assets/m_rifle.json',gl=>{let me=null;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!me)me=o});if(!me)return;const T=THREE,g=me.geometry.clone();g.applyMatrix4(me.matrixWorld);g.computeBoundingBox();let b=g.boundingBox,sz=new T.Vector3();b.getSize(sz);if(sz.z>sz.x)g.rotateY(Math.PI/2);g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);
 /* 240: magazine and grip hang behind the middle, the barrel points to +x (the old rule compared the heights of the two ends, and the front sight fooled it: soldiers held this rifle the wrong way round) */const p=g.attributes.position;let low=0,nl=0;for(let i=0;i<p.count;i++)if(p.getY(i)<b.min.y+sz.y*.45){low+=p.getX(i)-(b.min.x+b.max.x)/2;nl++}if(nl&&low/nl>0)g.rotateY(Math.PI);
 g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);g.translate(-(b.min.x+b.max.x)/2,-b.max.y,-(b.min.z+b.max.z)/2);g.scale(1/sz.x,1/sz.x,1/sz.x);try{glbSmooth(g,1)}catch(_){g.computeVertexNormals()}
 const m=me.material.clone();m.roughness=.53;m.metalness=.42;m.envMapIntensity=.75;if(gfxLevel()>=2)soldDetail(m);finish154(m);surface73(m,'gun');if(m.map){m.map.encoding=T.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.userData.keep=true;SOLD.rifle={g,m};V3.soldDirty=(V3.soldDirty||0)+1},undefined,()=>{SOLD.rifle=false})}
function soldRifle(gun){if(!SOLD.rifle||!gun||gun.userData.scan)return;const T=THREE,bb=new T.Box3();gun.updateMatrixWorld(true);const inv=new T.Matrix4().copy(gun.matrixWorld).invert();gun.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();bb.union(o.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))}});if(bb.isEmpty())return;
 const L=(bb.max.x-bb.min.x)*1.08;gun.traverse(o=>{if(o.isMesh||o.isSprite||o.isLine||o.isPoints)o.visible=false});const r=new T.Mesh(SOLD.rifle.g,SOLD.rifle.m);r.scale.setScalar(L);r.position.set((bb.min.x+bb.max.x)/2,bb.max.y+L*.01,(bb.min.z+bb.max.z)/2);r.castShadow=true;gun.add(r);gun.userData.scan=r}
/* scanned hero (Meshy, rigged) — rides the procedural hero rig exactly like the scanned soldiers */
const HERO={src:null,loading:false,fail:false,f:null};
/* v67 hero skins: the classic trench-coat MerfShark is the starting look; the bronze-armour MerfShark unlocks after every Africa mission is cleared */
const HSKINS=[{id:'classic',name:'MerfShark Classic',f:'m_hero',img:'assets/hs_classic.jpg',hint:'Starting look'},{id:'chronicle',name:'Chronicle Azure',f:'m_hero',img:'assets/hs_classic.jpg',need:()=>retLevel(retClean(S.retention))>=5,hint:'Reach Chronicle level 5'},
 {id:'tidal152',name:'Tidal Circuit',f:'m_hero',img:'assets/hs_field0.webp',accent:'#26e8ef',pattern:1,hint:'Free field suit'},
 {id:'flare152',name:'Solar Fang',f:'m_hero',img:'assets/hs_field1.webp',accent:'#ff7134',pattern:2,need:()=>rank152()>=2,hint:'Fit 2 mod levels'},
 {id:'rift152',name:'Violet Rift',f:'m_hero',img:'assets/hs_field2.webp',accent:'#bb79ff',pattern:3,need:()=>rank152()>=5,hint:'Fit 5 mod levels'},
 {id:'archivejade',name:'Archive Jade',f:'m_hero',img:'assets/hs_classic.jpg',need:()=>retClean(S.retention).artifacts.length>=3,hint:'Collect 3 rare historical records'},
 {id:'arenaember',name:'Arena Ember',f:'m_hero',img:'assets/hs_classic.jpg',need:()=>retClean(S.retention).waves>=10,hint:'Clear 10 arena waves'},
 {id:'warlord',name:'Bronze Warlord',f:'m_hero2',img:'assets/hs_warlord.jpg',need:()=>contCleared('af')>=contTotal('af'),hint:'Clear every Africa mission'},
 {id:'midnight',name:'Midnight Tactical',f:'m_hero3',img:'assets/hs_midnight.jpg',need:()=>contCleared('as')>=contTotal('as'),prog:()=>[contCleared('as'),contTotal('as')],hint:'Complete all Asia levels to unlock.'}];/* v75 */
function hskinOf(){return HSKINS.find(s=>s.id===S.heroSkin&&(!s.need||s.need()))||HSKINS[0]}
function hskinsNew(){const seen=S.hskinSeen||(S.hskinSeen=[]);const out=[];for(const s of HSKINS)if(s.need&&s.need()&&!seen.includes(s.id)){seen.push(s.id);out.push(s)}return out}
function heroLoad(){const f=hskinOf().f;if(HERO.f!==f&&!HERO.loading){HERO.f=f;HERO.src=null;HERO.fail=false}
 if(HERO.src||HERO.loading||HERO.fail||S.set.photo===false||!THREE.GLTFLoader||!THREE.SkeletonUtils)return;HERO.loading=true;
 character380('assets/'+f+'.json',gl=>{HERO.loading=false;if(hskinOf().f!==f){HERO.f=null;HERO.src=null;heroLoad();return}let sk=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk){HERO.fail=true;return}
  gl.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;if(m){m.envMapIntensity=.55;if(m.map){m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.side=THREE.FrontSide;m.userData.keep=true}}});
  HERO.src=gl.scene;V3.heroDirty=1},undefined,e=>{HERO.loading=false;HERO.fail=true;console.warn('hero',e&&e.message||e)})}
/* third-person weapons scanned from the first-person art: one model per weapon, normalised to length 1 along +x (muzzle), top at y=0 */
const HW={m:{},loading:0,ask:false,cfg:{darts:{f:'m_wpistol',L:14,flip:1,x:.3,y:.12},smg:{f:'m_wsmg',L:21,flip:1,x:.05,y:.2},shotgun:{f:'m_wshotgun',L:28,flip:0,x:.1,y:.14},launcher:{f:'m_wlauncher',L:25,flip:0,x:.38,y:.2}}};
function hwLoad(){if(HW.ask||!THREE.GLTFLoader||S.set.photo===false)return;HW.ask=true;for(const k in HW.cfg){const c=HW.cfg[k];HW.loading++;assetLoad44(`assets/${c.f}.json`,gl=>{HW.loading--;try{let me=null;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!me)me=o});if(!me)return;const T=THREE,g=me.geometry.clone();g.applyMatrix4(me.matrixWorld);
  g.computeBoundingBox();let b=g.boundingBox,sz=new T.Vector3();b.getSize(sz);if(sz.z>sz.x)g.rotateY(Math.PI/2);g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);if(sz.y>sz.x){g.rotateZ(Math.PI/2);g.computeBoundingBox();b=g.boundingBox;b.getSize(sz)}
  if(c.flip&1)g.rotateY(Math.PI);if(c.flip&2)g.rotateX(Math.PI);g.computeBoundingBox();b=g.boundingBox;b.getSize(sz);g.translate(-(b.min.x+b.max.x)/2,-b.max.y,-(b.min.z+b.max.z)/2);g.scale(1/sz.x,1/sz.x,1/sz.x);g.computeVertexNormals();
  const m=me.material.clone();m.roughness=.58;m.metalness=.24;m.envMapIntensity=.72;m.side=THREE.DoubleSide;if(gfxLevel()>=2)soldDetail(m);finish154(m);surface73(m,'gun');if(m.map){m.map.encoding=T.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.userData.keep=true;HW.m[k]={g,m}}catch(e){console.warn('hw',k,e)}},undefined,()=>{HW.loading--})}}
function heroWeapons(S0){const gun=S0.gun;if(!gun)return;let hw=gun.userData.hw;if(!hw){if(!Object.keys(HW.m).length)return;hw=gun.userData.hw={};gun.userData.hwFallback=[];gun.traverse(o=>{if(o!==gun&&(o.isMesh||o.isSprite||o.isLine||o.isPoints))gun.userData.hwFallback.push([o,o.visible])})}
 const rk=G&&G.P&&WPN[G.P.weapon]&&WPN[G.P.weapon].relic?G.P.weapon:null;for(const k2 of RELIC_KEYS){if(!hw['r_'+k2]){if(k2!==rk)continue;const r=relicModel(k2);r.scale.setScalar(.6);r.position.set(10,1,0);gun.add(r);hw['r_'+k2]=r}hw['r_'+k2].visible=k2===rk}
 const want=rk?'__none':G&&G.P&&HW.cfg[G.P.weapon]?G.P.weapon:'darts';for(const k in HW.m){if(!hw[k]){const c=HW.cfg[k],r=new THREE.Mesh(HW.m[k].g,HW.m[k].m);r.scale.setScalar(c.L);r.position.set(c.L*c.x,c.L*c.y,0);r.castShadow=true;gun.add(r);hw[k]=r}const v=k===want;if(v&&!rk&&G?.P?.weapon===k){
  mods153(hw[k],k);
  const P=G.P,active=P.reloadT>0&&P.hp>0&&!reduceMotion&&S.set.shake!==false&&!S.set.batt&&gfxLevel()>=2;
  reload154(hw[k],k,active?1-P.reloadT/curW(P).rl:0,active)
 }else if(hw[k].userData.insert154?.node.visible)reload154(hw[k],k,0,false);if(hw[k].visible!==v)hw[k].visible=v}const ready=rk?!!hw["r_"+rk]:!!hw[want];for(const [o,visible] of gun.userData.hwFallback||[])o.visible=!ready&&visible}
/* Graphics 2.1: preserve authored PBR maps and tune texture sampling on scanned characters. */
function charSurface(m){if(!m||!m.isMeshStandardMaterial)return;for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap']){const t=m[key];if(t){const a=v3Aniso(4);if(t.anisotropy!==a){t.anisotropy=a;t.needsUpdate=true}}}if(m.normalMap&&m.normalScale&&!m.userData.char54Normal){m.normalScale.multiplyScalar(.88);m.userData.char54Normal=true;}if(m.roughnessMap)m.roughness=Math.min(1,Math.max(.7,m.roughness));m.envMapIntensity=.72;visual64WrapMaterial(m,.12,0);if(typeof sss70==='function')sss70(m,'skin');}
function heroSkin(root,finish='shark',faceId=null){const mats=[];root.traverse(o=>{if(o.isMesh&&o.material){const m=o.material.clone();if(o.isSkinnedMesh)m.skinning=true;m.userData.keep=true;if(finish==='shark'&&typeof sss70==='function')sss70(m,'shark');charSurface(m);surface73(m,finish);if(faceId)face73Material(m,faceId);m.emissive=new THREE.Color(0,0,0);o.material=m;mats.push(m)}});return mats}
function heroAttach(){const h=V3.hero;if(!h||!HERO.src||h.userData.sold||HERO.fail)return;try{if(soldAttach(h,null,{src:HERO.src,skin:root=>{const mats=heroSkin(root,'shark',HERO.f);for(const m of mats)suit152(m,hskinOf());const tint={chronicle:[.65,.85,1],archivejade:[.55,1,.72],arenaember:[1,.58,.38]}[hskinOf().id];if(tint)for(const m of mats)if(m.color)m.color.multiply(new THREE.Color(...tint));return mats},fail:()=>{HERO.fail=true},hScale:1.0})){h.userData.sold.e={flash:0};if(h.userData.tail)h.userData.tail.visible=false}}catch(e){HERO.fail=true;console.warn('heroAttach',e)}}
/* v44: Koko the Fox — the villain, scanned (Tripo H3.1) + auto-rigged to the hero skeleton; watches every boss fight from a hover platform */
const KOKO={src:null,loading:false,fail:false};
function kokoLoad(){if(KOKO.src||KOKO.loading||KOKO.fail||S.set.photo===false||!THREE.GLTFLoader||!THREE.SkeletonUtils)return;KOKO.loading=true;
 character380('assets/m_koko.json',gl=>{KOKO.loading=false;let sk=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk){KOKO.fail=true;return}
  gl.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;if(m){m.envMapIntensity=.6;if(m.map){m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.side=THREE.FrontSide;m.userData.keep=true}}});
  KOKO.src=gl.scene},undefined,e=>{KOKO.loading=false;KOKO.fail=true;console.warn('koko',e&&e.message||e)})}
// Retry when the asynchronous asset arrives after enemy construction.
// Koko shares the face driver, but his hands never follow the player's weapon.
function attachFox65(h,e){
 if(!h||h.userData.sold||!KOKO.src||KOKO.fail||S.set.photo===false)return false;
 try{
  if(!soldAttach(h,null,{src:KOKO.src,skin:root=>heroSkin(root,'fur','m_koko'),fail:()=>{KOKO.fail=true},hScale:1}))return false;
  const rig=h.userData.sold;
  rig.e=e;rig.fox65=true;rig.keepArms=false;if(typeof foxHair154==='function')foxHair154(h);
  return true
 }catch(err){KOKO.fail=true;console.warn('kokoAttach',err);return false}
}
function kokoWanted(g){return!!(g&&g.m&&!g.snipe&&!g.mini&&g.m.koko)}
function v3KokoBuild(g,b){const T=THREE,pf=new T.Group();
 v3P(pf,'cyl','#1a1c1f',46,8,46,0,0,0,{rough:.35,metal:.8});v3P(pf,'cyl','#2a2d32',38,3,38,0,5,0,{rough:.4,metal:.7});v3P(pf,'cyl','#ffd84a',48,1.6,48,0,-2,0,{basic:true});
 v3P(pf,'cone','#ff8a1f',22,26,22,0,-18,0,{basic:true,op:.55,rot:[Math.PI,0,0]});
 const hum=v3Human2({suit:'#2b2828',pants:'#242121',armor:'#2b2828',glove:'#b8582a',boot:'#0d0e10',pack:'#2b2828',strip:'#2b2828',pouch:'#2b2828',skin:'#c8642e',role:'koko',s:1.08});
 v3Prep2(hum,'rifle');hum.position.y=0;hum.scale.setScalar(1.3);pf.add(hum);pf.userData={hum,state:'watch',t:0,y0:95};const k=pf.userData;
 k.x=b.x;k.y=b.y;k.y0=0;pf.position.set(k.x,k.y0,k.y);pf.children.forEach(c=>{if(c!==hum)c.visible=false});
 kokoLoad();return pf}
function kokoFrame(g,dt,t){if(!V3.koko){const b=g.boss;if(!(b&&b.type==='koko'&&b.dead))return;const o=v3KokoBuild(g,b);V3.scene.add(o);V3.koko=o}const o=V3.koko;if(!o)return;const k=o.userData,h=k.hum;attachFox65(h,null);
 k.t+=dt;const done=g.winT>0||mode==='over';const final=true;
 if(done&&k.state==='watch'){k.state='caught';k.st=0;if(final&&!k.cage){const cg=new THREE.Group();for(let i=0;i<10;i++){const a=i*TAU/10;v3P(cg,'cyl','#c9d2dc',1.6,74,1.6,Math.cos(a)*26,40,Math.sin(a)*26,{rough:.3,metal:.9})}v3P(cg,'cyl','#c9d2dc',30,2,30,0,78,0,{rough:.3,metal:.9});cg.position.y=260;o.add(cg);k.cage=cg}}
 k.st=(k.st||0)+dt;let y=k.y0;
 if(k.state==='flee'){y+=k.st*k.st*45;o.position.x+=dt*k.st*60;if(k.st>6)o.visible=false}
 if(k.state==='caught'&&k.cage){const f=clamp(k.st/1.3,0,1);k.cage.position.y=260*(1-f*f*(3-2*f))}
 o.position.y=y;const P=g.P;const ang=Math.atan2(P.y-o.position.z,P.x-o.position.x);const mo=h.userData.mo||(h.userData.mo={spd:0,yaw:null});v3Face(h,mo,ang,dt,3);
 v3AnimHuman2(h,mo,dt,t,mo.yaw||0,0,1.08,{aim:0,low:k.state==='caught'})}
function soldLoad(){try{if(THREE.GLTFLoader&&S.set.photo!==false)soldRifleLoad()}catch(_){}if(SOLD.src||SOLD.loading||SOLD.fail||S.set.photo===false||!THREE.GLTFLoader||!THREE.SkeletonUtils)return;SOLD.loading=true;
 assetLoad44('assets/m_soldier.json',gl=>{SOLD.loading=false;let sk=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk){SOLD.fail=true;return}try{sk.geometry.computeBoundingBox();const bb=sk.geometry.boundingBox,sz=new THREE.Vector3();bb.getSize(sz);glbSmooth(sk.geometry,Math.max(sz.x,sz.y,sz.z))}catch(e){console.warn('soldSmooth',e)}try{soldFixWeights(sk);gl.scene.updateWorldMatrix(true,true);soldStretchCut(sk)}catch(e){console.warn('soldFix',e)}
  gl.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;if(m){m.roughness=Math.max(.55,m.roughness??.7);m.metalness=Math.min(.15,m.metalness??0);m.envMapIntensity=.45;m.color&&m.color.setRGB(.8,.8,.78);if(m.map){soldDetail(m);m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.userData.keep=true}}});
  SOLD.src=gl.scene;try{if(V3.r&&V3.scene&&V3.cam){const T=THREE,c=T.SkeletonUtils.clone(gl.scene);soldSkin(c,null);c.traverse(o=>{o.frustumCulled=false});c.position.set(0,-9999,0);V3.scene.add(c);v3Compile(V3.scene,V3.cam);V3.scene.remove(c)}}catch(_){}V3.soldDirty=(V3.soldDirty||0)+1},undefined,e=>{SOLD.loading=false;SOLD.fail=true;console.warn('soldier',e&&e.message||e)})}
const SOLD_RX={hips:/hips|pelvis/i,spine:/spine/i,neck:/neck/i,head:/head(?!top|_end)/i,
 lsh:/(left|^l_|\.l$|_l$).*?(shoulder|clavicle)|(shoulder|clavicle).*?(left|_l$|\.l$)/i,rsh:/(right|^r_|\.r$|_r$).*?(shoulder|clavicle)|(shoulder|clavicle).*?(right|_r$|\.r$)/i,
 lua:/(left|^l_).*?(upper_?arm|arm(?!.*fore))|(upper_?arm|^arm).*?(left|_l$|\.l$)/i,rua:/(right|^r_).*?(upper_?arm|arm(?!.*fore))|(upper_?arm|^arm).*?(right|_r$|\.r$)/i,
 lfa:/(left|^l_).*?(fore_?arm|lower_?arm)|(fore_?arm|lower_?arm).*?(left|_l$|\.l$)/i,rfa:/(right|^r_).*?(fore_?arm|lower_?arm)|(fore_?arm|lower_?arm).*?(right|_r$|\.r$)/i,
 lha:/(left|^l_).*?hand(?!.*(index|thumb|middle|ring|pinky|finger))|hand.*?(left|_l$|\.l$)/i,rha:/(right|^r_).*?hand(?!.*(index|thumb|middle|ring|pinky|finger))|hand.*?(right|_r$|\.r$)/i,
 lth:/(left|^l_).*?(up_?leg|thigh)|(up_?leg|thigh).*?(left|_l$|\.l$)/i,rth:/(right|^r_).*?(up_?leg|thigh)|(up_?leg|thigh).*?(right|_r$|\.r$)/i,
 lsn:/(left|^l_).*?(?<!up_?)(leg|calf|shin|knee)$|(?<!up_?)(lower_?leg|calf|shin).*?(left|_l$|\.l$)/i,rsn:/(right|^r_).*?(?<!up_?)(leg|calf|shin|knee)$|(?<!up_?)(lower_?leg|calf|shin).*?(right|_r$|\.r$)/i,
 lft:/(left|^l_).*?foot|foot.*?(left|_l$|\.l$)/i,rft:/(right|^r_).*?foot|foot.*?(right|_r$|\.r$)/i};
function soldBones(root){const all=[];root.traverse(o=>{if(o.isBone)all.push(o)});const B={};for(const k in SOLD_RX){const c=all.filter(b=>SOLD_RX[k].test(b.name));if(!c.length)continue;
  // pick the shallowest match (e.g. Spine before Spine1) except spine->keep list
  c.sort((a,b)=>soldDepth(a)-soldDepth(b));B[k]=k==='spine'?c:c[0]}return B}
function soldDepth(o){let d=0;while(o.parent){d++;o=o.parent}return d}
let _q1,_q2,_q3,_v1,_v2,_v3,_v4;function soldTmp(){if(_q1)return;const T=THREE;_q1=new T.Quaternion();_q2=new T.Quaternion();_q3=new T.Quaternion();_v1=new T.Vector3();_v2=new T.Vector3();_v3=new T.Vector3();_v4=new T.Vector3()}
function soldHQ(o,inv,out){return out.copy(inv).multiply(o.getWorldQuaternion(_q3))}
/* attach a scanned soldier to a procedural trooper rig; the rig keeps driving motion and the soldier follows it */
function soldAttach(h,ent,opt){const SRC=opt?opt.src:SOLD.src,FAIL=()=>{if(opt)opt.fail();else SOLD.fail=true};if(!SRC||h.userData.sold)return false;soldTmp();const T=THREE,u=h.userData;if(!u.legs||!u.arms||!u.pelvis)return false;
 const root=T.SkeletonUtils.clone(SRC);const mats=opt?opt.skin(root):soldSkin(root,ent);const wrap=new T.Group();wrap.add(root);h.add(wrap);
 // measure the proxy (rest pose) and the soldier, then scale/orient the soldier to match
 h.updateMatrixWorld(true);const inv=new T.Quaternion();h.getWorldQuaternion(inv).invert();const hw=new T.Matrix4().copy(h.matrixWorld).invert();
 const pb=new T.Box3();h.traverse(o=>{if(o.isMesh&&!soldInGun(o,u.gun)){const b=new T.Box3().setFromObject(o).applyMatrix4(hw);pb.union(b)}});
 wrap.rotation.y=(opt&&opt.yaw!==undefined)?opt.yaw:(SOLD.yaw??Math.PI/2);h.updateMatrixWorld(true);const B0=soldBones(root);const top=root.getObjectByName('head_end')||B0.head,toe=B0.lft||B0.rft;
 const lp=o=>{o.getWorldPosition(_v1);return h.worldToLocal(_v1).clone()};if(!top||!toe||!B0.hips){wrap.parent.remove(wrap);FAIL();return false}
 const hb=lp(top).y-lp(toe).y+0.0001;// Calibrate scanned boots against their local bind bounds, not the ankle pivot or tail.
 let fit260=null;
 if(u.characterRole==='hero'&&opt)root.traverse(o=>{
  if(o.isSkinnedMesh&&!fit260){
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   // The bundled detached bind skeleton is in metres. Scene-node units differ between exporters.
   fit260=o.geometry.boundingBox
  }
 });
 const boots=fit260&&fit260.max.y-fit260.min.y>.1;
 const sc=boots?pb.max.y/(fit260.max.y-fit260.min.y):(pb.max.y-pb.min.y)*(opt&&opt.hScale||.93)/Math.max(1e-4,hb);{const bv=opt?null:soldBuild(ent);wrap.scale.set(sc*(bv?bv.w:1),sc*(bv?bv.h:1),sc*(bv?bv.w:1))}h.updateMatrixWorld(true);
 const hp=lp(B0.hips),pp=lp(u.pelvis),ty=lp(toe).y,ankle=(pb.max.y-pb.min.y)*.035;wrap.position.set(pp.x-hp.x,boots?(.35+(HERO.f==='m_hero2'?.87:HERO.f==='m_hero3'?1.35:0))-fit260.min.y*sc:pb.min.y+ankle-ty,pp.z-hp.z);
 h.updateMatrixWorld(true);const B=soldBones(root);if(!B.hips||!B.lth||!B.rth||!B.lua||!B.rua){wrap.parent.remove(wrap);FAIL();console.warn('soldier: bones not recognised',Object.keys(B));return false}
 const spine=B.spine||[];const chain=[];const rest=new Map();root.traverse(o=>{if(o.isBone)rest.set(o,o.quaternion.clone())});
 const P=u.pelvis,TO=u.torso,CH=u.chest,HD=u.head;const prx=(o)=>o?soldHQ(o,inv,new T.Quaternion()):null;
 // proxy rest orientations (hum space) for delta-driven bones
 const pr={pel:prx(P),ch:prx(CH||TO),hd:prx(HD)};const br={hips:prx(B.hips),sp:spine.map(prx),hd:B.head?prx(B.head):null,lha:B.lha?prx(B.lha):null,rha:B.rha?prx(B.rha):null,lft:B.lft?prx(B.lft):null,rft:B.rft?prx(B.rft):null};
 const legs=u.legs,arms=u.arms;// legs[i]=[up,kn,ft]; z>0 first -> which side is left? decide by proxy position in hum space (+z = right when facing +x)
 const side=o=>{o.getWorldPosition(_v1);h.worldToLocal(_v1);return _v1.z};const legL=side(legs[0][0])<side(legs[1][0])?legs[0]:legs[1],legR=legL===legs[0]?legs[1]:legs[0];const armL=side(arms[0][0])<side(arms[1][0])?arms[0]:arms[1],armR=armL===arms[0]?arms[1]:arms[0];
 // soldier: +z in hum space after yaw; flip sides if the model's left bone sits on +z
 const bz=b=>{b.getWorldPosition(_v1);h.worldToLocal(_v1);return _v1.z};let L={th:B.lth,sn:B.lsn,ft:B.lft,ua:B.lua,fa:B.lfa,ha:B.lha},R={th:B.rth,sn:B.rsn,ft:B.rft,ua:B.rua,fa:B.rfa,ha:B.rha};if(bz(B.lth)>bz(B.rth)){const t=L;L=R;R=t}
 const dirs=[[L.th,L.sn,legL[0],legL[1]],[L.sn,L.ft,legL[1],legL[2]],[R.th,R.sn,legR[0],legR[1]],[R.sn,R.ft,legR[1],legR[2]],[L.ua,L.fa,armL[0],armL[1]],[L.fa,L.ha,armL[1],armL[2]],[R.ua,R.fa,armR[0],armR[1]],[R.fa,R.ha,armR[1],armR[2]]].filter(c=>c[0]&&c[1]);
 // hide the proxy body (keep the rifle)
 h.traverse(o=>{if((o.isMesh||o.isSprite||o.isLine||o.isPoints)&&!soldInGun(o,u.gun)&&!soldInObj(o,wrap))o.visible=false});
 if(!opt)try{soldRifle(u.gun)}catch(e){console.warn('rifle',e)}const py0=u.hy!==undefined?u.hy:P.position.y,wy0=wrap.position.y;
 if(opt)for(const[S1,lg]of[[L,legL],[R,legR]]){const toe=S1.ft&&S1.ft.children.find(c=>c.isBone);if(!toe)continue;S1.ft.getWorldPosition(_v1);toe.getWorldPosition(_v2);_v3.subVectors(_v2,_v1);
  const vt=new T.Object3D();lg[2].add(vt);lg[2].updateMatrixWorld(true);lg[2].getWorldPosition(_v4);_v4.add(_v3);lg[2].worldToLocal(_v4);vt.position.copy(_v4);dirs.push([S1.ft,toe,lg[2],vt])}
 const ank153=B.lft?B.lft.getWorldPosition(new T.Vector3()).y-h.getWorldPosition(new T.Vector3()).y:NaN;u.sold={ank153,hero:!!opt,keepArms:!!opt,armL:{ua:L.ua,fa:L.fa,ha:L.ha},armR:{ua:R.ua,fa:R.fa,ha:R.ha},py0,wy0,haR:R.ha,haL:L.ha,gun0:u.gun?u.gun.position.clone():null,gun:u.gun,e:ent,mats,root,wrap,B,spine,rest,pr,br,dirs,inv:new T.Quaternion(),P,CH:CH||TO,HD,legL,legR};u.sold.face541=char541Face(root);for(const mat of mats)char541Surface(mat,u.characterRole);SOLD.list.add(h);if(!opt)try{soldGear(h,u.sold,ent)}catch(e){console.warn('soldGear',e)}return true}
/* ---------- v61: soldier realism: body builds, field gear, faces, fabric wear ----------
   Every scanned trooper is the same mesh, so variety is layered on at attach time:
   a seeded "look" (height/build, gear loadout, face, colours) per enemy, kit pieces baked into one
   vertex-coloured mesh per bone (few draw calls), a painted face patch on the head, and a wear shader
   (grime, mud on the lower legs, scuffed knees) on the uniform. */
const SGEAR={geo:{},mat:{},face:{}};
const GEAR_PAL={wood:['#4b5036','#6f6248','#3c4232','#2a2c2b'],jungle:['#41492f','#5a5a3a','#323a28','#2a2c2b'],desert:['#8a7652','#a08a62','#6e5f45','#3a3530'],
 winter:['#d4d8d8','#a3a9aa','#62676a','#3a3d40'],night:['#2b2e31','#3b3f36','#25282a','#1c1e20']};
const SKIN_TONES=['#e3bd9b','#cf9f78','#b07d56','#8a5c3c','#5f3e29'],EYE_COLS=['#4a3424','#2f2218','#5a7088','#4f6a3e','#6a4a2a'];
function soldLook(ent){const seed=ent?(ent._lk||(ent._lk=1+Math.floor(Math.random()*1e9))):1+Math.floor(Math.random()*1e9);const r=mulberry(seed);
 const build=r();return{r,h:.95+r()*.1,w:build<.25?.92+r()*.04:build>.8?1.06+r()*.05:.97+r()*.06,pal:Math.floor(r()*3),
  pack:r()<.55,radio:r()<.6,goggles:r()<.6,headset:r()<.5,nvg:r()<.35,knees:r()<.75,holster:r()<.6,legMag:r()<.4,
  face:(()=>{const f=r();return f<.3?'open':f<.8?'eyes':'mask'})(),skin:Math.floor(r()*SKIN_TONES.length),eye:Math.floor(r()*EYE_COLS.length),stub:r()<.6}}
function sgRoundBox(){const g=new THREE.BoxGeometry(1,1,1,2,2,2),p=g.attributes.position,v=new THREE.Vector3(),q=new THREE.Vector3(),rr=.2;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(clamp(v.x,-.5+rr,.5-rr),clamp(v.y,-.5+rr,.5-rr),clamp(v.z,-.5+rr,.5-rr));const d=v.clone().sub(q);if(d.lengthSq()>1e-8)v.copy(q.add(d.normalize().multiplyScalar(rr)));p.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();return g.toNonIndexed()}
function sgGeo(k){const G0=SGEAR.geo;if(G0[k])return G0[k];const T=THREE;
 return G0[k]=k==='plate97'?new T.BoxGeometry(1,1,1).toNonIndexed():k==='rbox'?sgRoundBox():k==='cyl'?new T.CylinderGeometry(1,1,1,12,1).toNonIndexed():k==='band'?new T.CylinderGeometry(1,1,1,20,1,true).toNonIndexed():new T.SphereGeometry(1,12,8).toNonIndexed()}
/* fabric weave normal map shared by all kit pieces */
function sgWeave(){if(SGEAR.weave)return SGEAR.weave;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=mulberry(7);x.fillStyle='rgb(128,128,255)';x.fillRect(0,0,64,64);
 for(let y=0;y<64;y+=4)for(let i=0;i<64;i+=4){const a=((i+y)/4)%2;x.fillStyle=a?'rgb(150,128,240)':'rgb(128,150,240)';x.fillRect(i,y,4,2);x.fillStyle=a?'rgb(106,128,240)':'rgb(128,106,240)';x.fillRect(i,y+2,4,2)}
 for(let i=0;i<180;i++){const v=110+r()*36|0;x.fillStyle=`rgb(${v},${256-v},245)`;x.fillRect(r()*64,r()*64,1,1)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);t.anisotropy=v3Aniso();return SGEAR.weave=t}
function sgMat(k){const M0=SGEAR.mat;if(M0[k])return M0[k];const T=THREE;let m;
 if(k==='glass')m=new T.MeshStandardMaterial({color:0x10171c,roughness:.08,metalness:.65,envMapIntensity:1.5});
 else m=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:0,normalMap:sgWeave(),normalScale:new T.Vector2(.6,.6),envMapIntensity:.45});
 m.userData.keep=true;return M0[k]=m}
/* painted face patch: balaclava knit around an opening that shows a shaded face; a matching height map
   (brow ridge, nose, cheekbones, lips, eye sockets) becomes a normal map so the face catches light like a surface */
function sgFaceTex(L){const key=L.face+L.skin+(L.stub?'s':'');L.eye=[2,3,0,1,1][L.skin];if(SGEAR.face[key])return SGEAR.face[key];const W=256,Hc=224,r=mulberry(L.skin*31+L.eye*7+3);
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=Hc;return[c,c.getContext('2d')]};const[c,x]=mk(),[hc,hx]=mk();const open=L.face==='open';
 const hole=g=>{g.beginPath();if(open){g.moveTo(128,18);g.bezierCurveTo(196,18,210,70,206,112);g.bezierCurveTo(202,170,160,212,128,214);g.bezierCurveTo(96,212,54,170,50,112);g.bezierCurveTo(46,70,60,18,128,18);g.closePath()}else{g.moveTo(40,74);g.bezierCurveTo(90,56,166,56,216,74);g.lineTo(214,106);g.bezierCurveTo(166,118,90,118,42,106);g.closePath()}};
 const blob=(g,cx,cy,rx,ry,col,a,rot)=>{const R=Math.max(rx,ry),gr=g.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A',0));g.save();g.translate(cx,cy);g.rotate(rot||0);g.scale(rx/R,ry/R);g.fillStyle=gr;g.fillRect(-R,-R,2*R,2*R);g.restore()};
 // knit balaclava
 x.fillStyle='#1d1f1b';x.fillRect(0,0,W,Hc);for(let y=0;y<Hc;y+=3)for(let i=0;i<W;i+=4){const v=24+r()*16|0;x.fillStyle=`rgb(${v},${v+2},${v-2})`;x.fillRect(i+(y/3%2)*2,y,3,2)}
 hx.fillStyle='#606060';hx.fillRect(0,0,W,Hc);
 x.save();hole(x);x.clip();hx.save();hole(hx);hx.clip();
 // skin base with tone variation and pores
 const sk=SKIN_TONES[L.skin];x.fillStyle=sk;x.fillRect(0,0,W,Hc);hx.fillStyle='#808080';hx.fillRect(0,0,W,Hc);
 for(let i=0;i<900;i++){const v=r();x.fillStyle=v<.5?`rgba(120,50,40,${.03+r()*.04})`:`rgba(255,235,220,${.03+r()*.03})`;x.beginPath();x.arc(r()*W,r()*Hc,2+r()*7,0,TAU);x.fill()}
 for(let i=0;i<2500;i++){x.fillStyle=`rgba(60,30,20,${r()*.08})`;x.fillRect(r()*W,r()*Hc,1,1)}
 // form shading: darker toward the rim (the face turns away), warm cheeks, lit forehead and nose bridge
 const rim=x.createRadialGradient(128,104,30,128,110,96);rim.addColorStop(0,'rgba(0,0,0,0)');rim.addColorStop(1,'rgba(25,10,5,.72)');x.fillStyle=rim;x.fillRect(0,0,W,Hc);
 blob(x,128,58,52,22,'rgba(255,236,220,A)',.12);blob(x,128,112,8,26,'rgba(255,238,224,A)',.16);
 blob(x,86,128,24,16,'rgba(185,70,55,A)',.16);blob(x,170,128,24,16,'rgba(185,70,55,A)',.16);
 blob(x,92,96,26,13,'rgba(45,20,10,A)',.42);blob(x,164,96,26,13,'rgba(45,20,10,A)',.42);// sockets
 blob(x,92,110,20,7,'rgba(70,35,30,A)',.22);blob(x,164,110,20,7,'rgba(70,35,30,A)',.22);// under-eye
 blob(x,112,120,7,20,'rgba(60,25,12,A)',.22);blob(x,144,120,7,20,'rgba(60,25,12,A)',.14);// nose sides
 // height map: brow ridge, nose, cheekbones, lips up; sockets down
 const hb=(cx,cy,rx,ry,v,a)=>blob(hx,cx,cy,rx,ry,v?'rgba(255,255,255,A)':'rgba(0,0,0,A)',a);
 hb(128,80,70,14,1,.45);hb(92,96,20,11,0,.55);hb(164,96,20,11,0,.55);hb(128,116,8,26,1,.75);hb(128,136,13,7,1,.5);hb(82,124,24,16,1,.3);hb(174,124,24,16,1,.3);hb(128,166,22,7,1,.35);hb(128,190,40,18,1,.25);
 // eyes: sclera kept dim, iris fills most of the opening, lids cast a shadow over the top
 for(const ex of[92,164]){x.save();x.beginPath();x.moveTo(ex-15,98);x.bezierCurveTo(ex-7,90,ex+8,90,ex+15,97);x.bezierCurveTo(ex+8,103,ex-7,104,ex-15,98);x.clip();
  x.fillStyle='#cfc5b8';x.fillRect(ex-16,88,32,18);x.fillStyle=EYE_COLS[L.eye];x.beginPath();x.arc(ex+1,97,6.2,0,TAU);x.fill();blob(x,ex+1,97,6.2,6.2,'rgba(0,0,0,A)',.0);
  x.fillStyle='#0a0806';x.beginPath();x.arc(ex+1,97,2.6,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.45)';x.fillRect(ex-16,88,32,5);blob(x,ex-13,98,5,5,'rgba(120,60,50,A)',.4);
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(ex+2.5,94,1.6,1.6);x.restore();
  x.strokeStyle='rgba(28,14,8,.8)';x.lineWidth=1.8;x.beginPath();x.moveTo(ex-15,98);x.bezierCurveTo(ex-7,90,ex+8,90,ex+15,97);x.stroke();
  x.strokeStyle='rgba(60,30,20,.35)';x.lineWidth=1.2;x.beginPath();x.moveTo(ex-14,92);x.bezierCurveTo(ex-6,85,ex+7,85,ex+15,91);x.stroke();// crease
  x.strokeStyle='rgba(35,20,12,.75)';x.lineWidth=4.5;x.lineCap='round';x.beginPath();x.moveTo(ex-17,82+(ex<128?2:0));x.quadraticCurveTo(ex,75,ex+17,82-(ex<128?0:-2));x.stroke()}
 if(open){x.fillStyle='rgba(40,16,8,.55)';x.beginPath();x.ellipse(120,141,4.2,2.3,.35,0,TAU);x.ellipse(136,141,4.2,2.3,-.35,0,TAU);x.fill();blob(x,128,134,11,7,'rgba(255,236,222,A)',.18);
  blob(x,128,150,4,6,'rgba(60,25,15,A)',.2);// philtrum
  x.fillStyle='rgba(125,55,48,.55)';x.beginPath();x.moveTo(108,161);x.bezierCurveTo(118,156,124,158,128,159);x.bezierCurveTo(132,158,138,156,148,161);x.bezierCurveTo(138,164,118,164,108,161);x.fill();
  x.fillStyle='rgba(140,62,55,.4)';x.beginPath();x.ellipse(128,166,15,4.5,0,0,TAU);x.fill();x.strokeStyle='rgba(55,20,15,.6)';x.lineWidth=1.4;x.beginPath();x.moveTo(108,161);x.quadraticCurveTo(128,164,148,161);x.stroke();
  if(L.stub)for(let i=0;i<4200;i++){const a=r()*TAU,d=Math.sqrt(r());const px=128+Math.cos(a)*78*d,py=108+Math.sin(a)*88*d;if(py<132||(Math.abs(px-128)<20&&py<158&&py>150)===false&&py<150&&Math.abs(px-128)<18)continue;x.fillStyle=`rgba(30,18,12,${.12+r()*.22})`;x.fillRect(px,py,1.2,1.2)}}
 x.restore();hx.restore();
 // soft knit rim over the opening edge
 x.save();x.filter='blur(2px)';x.strokeStyle='rgba(14,15,12,.95)';x.lineWidth=9;hole(x);x.stroke();x.restore();hx.save();hx.filter='blur(3px)';hx.strokeStyle='#909090';hx.lineWidth=9;hole(hx);hx.stroke();hx.restore();
 // height -> normal map (Sobel), smoothed
 const sm=mk();sm[1].filter='blur(2.5px)';sm[1].drawImage(hc,0,0);const d=sm[1].getImageData(0,0,W,Hc).data,nm=mk(),o=nm[1].createImageData(W,Hc),od=o.data,at=(a,b)=>d[(Math.min(Hc-1,Math.max(0,b))*W+Math.min(W-1,Math.max(0,a)))*4]/255;
 for(let y=0;y<Hc;y++)for(let i=0;i<W;i++){const gx=at(i+1,y)-at(i-1,y),gy=at(i,y+1)-at(i,y-1),vx=-gx*5,vy=gy*5,l=Math.hypot(vx,vy,1),k=(y*W+i)*4;od[k]=(vx/l*.5+.5)*255;od[k+1]=(vy/l*.5+.5)*255;od[k+2]=(1/l*.5+.5)*255;od[k+3]=255}nm[1].putImageData(o,0,0);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=v3Aniso();const tn=new THREE.CanvasTexture(nm[0]);
 const m=new THREE.MeshStandardMaterial({map:t,normalMap:tn,normalScale:new THREE.Vector2(1,1),roughness:.58,metalness:0,envMapIntensity:.3});m.userData.keep=true;return SGEAR.face[key]=surface73(m,'skin')}
/* sample the skinned mesh in its current rest pose (full 4-weight skinning, hum space); every sample remembers
   its dominant bone so kit can be placed on the torso without catching a hanging hand, etc. */
function sgProfile(h,root){let sk=null;root.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk||!sk.geometry.attributes.skinIndex)return null;const T=THREE,sb=sk.skeleton,ga=sk.geometry.attributes;
 const hi=new T.Matrix4().copy(h.matrixWorld).invert(),Mb=sb.bones.map((b,i)=>new T.Matrix4().copy(hi).multiply(b.matrixWorld).multiply(sb.boneInverses[i]).multiply(sk.bindMatrix));
 const p=ga.position,si=ga.skinIndex,sw=ga.skinWeight,n=p.count,st=Math.max(1,Math.floor(n/9000)),v=new T.Vector3(),t=new T.Vector3(),pts=[],bo=[];
 for(let i=0;i<n;i+=st){v.fromBufferAttribute(p,i);let x=0,y=0,z=0,bw=-1,bb=0;const W4=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)],K4=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)];for(let j=0;j<4;j++){const w=W4[j];if(!(w>0))continue;const k=K4[j];if(!Mb[k])continue;t.copy(v).applyMatrix4(Mb[k]);x+=t.x*w;y+=t.y*w;z+=t.z*w;if(w>bw){bw=w;bb=k}}
  pts.push(x,y,z);bo.push(sb.bones[bb])}
 const q=(set,y0,y1,z0,z1,f)=>{let best=null;for(let i=0,j=0;i<pts.length;i+=3,j++){if(set&&!set.has(bo[j]))continue;const y=pts[i+1],z=pts[i+2];if(y<y0||y>y1||z<z0||z>z1)continue;const s=f(pts[i],z);if(best===null||s>best)best=s}return best};
 return{front:(y0,y1,z0,z1,set)=>q(set,y0,y1,z0,z1,(x)=>x),back:(y0,y1,z0,z1,set)=>{const r=q(set,y0,y1,z0,z1,(x)=>-x);return r===null?null:-r},
  side:(y0,y1,sg,set)=>{const r=q(set,y0,y1,-1e9,1e9,(x,z)=>z*sg);return r===null?null:r*sg}}}
function soldBuild(ent){const L=soldLook(ent);return{h:L.h,w:L.w}}
/* bake kit pieces (hum space) into one vertex-coloured mesh per bone, then hand each to its bone */
function soldGear(h,S0,ent){const T=THREE,L=soldLook(ent),r=L.r,B=S0.B,root=S0.root;h.updateMatrixWorld(true);const pr=sgProfile(h,root);if(!pr)return;
 const lp=o=>{o.getWorldPosition(_v1);return h.worldToLocal(_v1).clone()};const sp=B.spine||[];if(!B.head||!sp.length)return;
 const top=root.getObjectByName('head_end')||B.head,hd=lp(B.head),tp=lp(top),hips=lp(B.hips),ch=lp(sp[sp.length-1]),toe=Math.min(lp(B.lft||B.hips).y,lp(B.rft||B.hips).y);
 const H=Math.max(10,tp.y-toe),u=H/68,th=soldTheatre(),pal=GEAR_PAL[th]||GEAR_PAL.wood,base=pal[L.pal],dark=pal[3];
 const P={};const add=(bone,g,s,p,rot,col,glass)=>{if(!bone)return;const k=bone.uuid+(glass?'g':'');(P[k]||(P[k]={bone,glass,list:[]})).list.push({g,s,p,rot:rot||[0,0,0],col})};
 const set=a=>new Set(a.filter(Boolean)),torS=set([...sp,B.neck,B.lsh,B.rsh,B.hips]),headS=set([B.head,B.neck]),hipS=set([B.hips,B.lth,B.rth]);
 const F=(y,z0,z1,S)=>pr.front(y-1.2*u,y+1.2*u,z0,z1,S||torS),Bk=(y,z0,z1,S)=>pr.back(y-1.2*u,y+1.2*u,z0,z1,S||torS),Sd=(y0,y1,sg,S)=>pr.side(y0,y1,sg,S);
 // Low-poly fittings share the existing chest bone batch and visibility gate.
 const detailed97=gfxLevel()>=2&&!FXLOW&&!S.set.batt&&S.set.hq!==false&&S.set.visual64!==false;
 const fittings97=[];
 // chest rig: three mag pouches with lids on the belly, side pouches on the belt
 const spMid=sp[Math.floor(sp.length/2)]||sp[0],py=lerp(hips.y,ch.y,.55);for(const dz of[-3.3,0,3.3]){const z=dz*u+hips.z,fx=F(py,z-1.2*u,z+1.2*u);if(fx===null)continue;
  add(spMid,'rbox',[1.6*u,3.3*u,2.6*u],[fx+.55*u,py,z],null,base);add(spMid,'rbox',[1.8*u,.9*u,2.8*u],[fx+.65*u,py+1.55*u,z],null,base);
  if(detailed97)fittings97.push([fx,py,z])
 }
 for(const sg of[-1,1]){const y=hips.y+.8*u,sz=Sd(y-1*u,y+1*u,sg,hipS);if(sz!==null&&r()<.8)add(spMid,'rbox',[2.4*u,2.6*u,1.4*u],[hips.x+.6*u,y,sz+.5*u*sg],null,base)}
 const chT=sp[sp.length-1];
 if(detailed97&&fittings97.length){
  const panel97=lerp(py,ch.y,.47),front97=F(panel97,hips.z-3*u,hips.z+3*u);
  if(front97!==null){
   const plate=(dx,dy,dz,w,h,d,col)=>add(spMid,'plate97',[w*u,h*u,d*u],[front97+dx*u,panel97+dy*u,hips.z+dz*u],null,col);
   plate(.12,0,0,1.06,4.55,8.7,dark);
   for(const y of [-1.4,-.35,.7])plate(.72,y,0,.24,.48,8.24,base);
   for(const side of [-1,1])plate(.84,.22,side*3.1,.21,4.4,.53,pal[(L.pal+1)%3]);
   plate(.86,1.59,0,.22,.85,3.7,'#232827');
   plate(1,1.59,0,.1,.36,2.85,L.radio?'#bc904b':'#899883')
  }
  for(const [x,y,z] of fittings97){
   add(spMid,'plate97',[.24*u,2.42*u,.65*u],[x+1.42*u,y+.15*u,z],null,dark);
   add(spMid,'plate97',[.24*u,.64*u,1.1*u],[x+1.58*u,y+.48*u,z],null,'#81765d')
  }
 }
 if(L.radio){const y=ch.y-1.4*u,z=hips.z-2.7*u,fx=F(y,z-1*u,z+1*u);if(fx!==null){add(chT,'rbox',[1.3*u,3.4*u,1.6*u],[fx+.5*u,y,z],null,dark);add(chT,'cyl',[.13*u,7.5*u,.13*u],[fx+.4*u,y+5.2*u,z-.2*u],[-.18,0,.08],'#151617')}}
 if(L.pack){const y=ch.y-3.6*u,bx=Bk(y,hips.z-3*u,hips.z+3*u);if(bx!==null){add(chT,'rbox',[3.8*u,9.6*u,7.4*u],[bx-1.75*u,y,hips.z],null,base);add(chT,'rbox',[.8*u,6*u,6.2*u],[bx-3.9*u,y-1.2*u,hips.z],null,pal[(L.pal+1)%3]);
   add(chT,'cyl',[1.25*u,7.6*u,1.25*u],[bx-1.9*u,y+5.9*u,hips.z],[Math.PI/2,0,0],pal[(L.pal+2)%3])}}
 else{const y=ch.y-2.4*u,bx=Bk(y,hips.z-3*u,hips.z+3*u);if(bx!==null)add(chT,'rbox',[1.6*u,5.4*u,5.6*u],[bx-.6*u,y,hips.z],null,base)}
 // head: goggles on the helmet, ear-cup headset, night-vision mount
 const ey=lerp(hd.y,tp.y,.37),brim=lerp(hd.y,tp.y,.52),hz=hd.z;
 if(L.goggles){const y=brim+.9*u,fx=F(y,hz-1*u,hz+1*u,headS),sr=Sd(y-.6*u,y+.6*u,1,headS),sl=Sd(y-.6*u,y+.6*u,-1,headS);const bx=Bk(y,hz-1*u,hz+1*u,headS);if(fx!==null&&bx!==null&&sr!==null&&sl!==null){const cx=(fx+bx)/2;
  add(B.head,'band',[(fx-bx)/2+.22*u,1*u,(sr-sl)/2+.22*u],[cx,y,(sr+sl)/2],null,dark);add(B.head,'rbox',[.7*u,1.35*u,3.9*u],[fx+.25*u,y,hz],null,'#16181a');for(const sg of[-1,1])add(B.head,'sph',[.42*u,.6*u,.85*u],[fx+.55*u,y,hz+sg*.95*u],[0,-sg*.25,0],'#000',true)}}
 if(L.headset){for(const sg of[-1,1]){const y=ey+.3*u,s=Sd(y-.8*u,y+.8*u,sg,headS);if(s!==null)add(B.head,'cyl',[.95*u,.75*u,.95*u],[hd.x+.2*u,y,s+.3*u*sg],[Math.PI/2,0,0],'#1c1e1f')}}
 if(L.nvg){const y=brim+2.3*u,fx=F(y,hz-1*u,hz+1*u,headS);if(fx!==null)add(B.head,'rbox',[1.1*u,1.2*u,1.7*u],[fx+.35*u,y,hz],[0,0,-.35],'#1a1b1c')}
 // legs: knee pads on the shins, holster / mag pouch on the thighs
 if(L.knees)for(const b of[B.lsn,B.rsn]){if(!b)continue;const k=lp(b),fx=F(k.y,k.z-1.5*u,k.z+1.5*u,set([b,b.parent]));if(fx!==null)add(b,'rbox',[1.2*u,3.4*u,2.8*u],[fx+.3*u,k.y+.4*u,k.z],null,dark)}
 const thighs=[[B.rth,B.rsn,1,L.holster],[B.lth,B.lsn,-1,L.legMag]];for(const[a,b,sg,on]of thighs){if(!on||!a||!b)continue;const A=lp(a),K=lp(b),y=lerp(A.y,K.y,.42),s=Sd(y-1.2*u,y+1.2*u,sg,set([a]));if(s===null)continue;
  add(a,'rbox',[2.8*u,5*u,1.3*u],[lerp(A.x,K.x,.42),y,s+.6*u*sg],null,sg>0?dark:base);if(sg>0)add(a,'rbox',[1*u,2.2*u,.9*u],[lerp(A.x,K.x,.42)-.5*u,y+3*u,s+.7*u],[0,0,.4],'#121314')}
 const meshes=[];const m4=new T.Matrix4(),qq=new T.Quaternion(),ee=new T.Euler(),c=new T.Color();
 for(const k in P){const grp=P[k];let tot=0;const parts=grp.list.map(pc=>{const g=sgGeo(pc.g).clone();m4.compose(new T.Vector3(...pc.p),qq.setFromEuler(ee.set(...pc.rot)),new T.Vector3(...pc.s));g.applyMatrix4(m4);tot+=g.attributes.position.count;return{g,col:pc.col}});
  const pos=new Float32Array(tot*3),nor=new Float32Array(tot*3),uv=new Float32Array(tot*2),col=new Float32Array(tot*3);let o=0;
  for(const{g,col:cc}of parts){const n=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);if(g.attributes.uv)uv.set(g.attributes.uv.array,o*2);c.set(cc).convertSRGBToLinear();const j=.9+r()*.2;for(let i=0;i<n;i++){col[(o+i)*3]=c.r*j;col[(o+i)*3+1]=c.g*j;col[(o+i)*3+2]=c.b*j}o+=n;g.dispose()}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(col,3));
  const me=new T.Mesh(geo,sgMat(grp.glass?'glass':'kit'));me.castShadow=!grp.glass&&grp.bone===chT;me.receiveShadow=true;me.frustumCulled=false;h.add(me);grp.bone.attach(me);meshes.push(me)}
 // face patch: a slice of sphere hugging the front of the head
 if(L.face!=='mask'){const fx=F(ey,hz-.8*u,hz+.8*u,headS),sr=Sd(ey-.6*u,ey+.6*u,1,headS),sl=Sd(ey-.6*u,ey+.6*u,-1,headS);if(fx!==null&&sr!==null&&sl!==null){const hw=(sr-sl)/2,cx=fx-hw*1.05,rad=fx-cx+.12*u;
  const g=new T.SphereGeometry(rad,20,14,Math.PI-.95,1.9,Math.PI/2-.7,1.38);const me=new T.Mesh(g,sgFaceTex(L));me.position.set(cx,ey-.6*u,(sr+sl)/2);me.scale.set(1,1.05,hw*1.05/rad);me.frustumCulled=false;me.receiveShadow=true;h.add(me);B.head.attach(me);meshes.push(me)}}
 S0.gear=meshes}
function soldGearFree(S0){if(S0&&S0.vgear){for(const m of S0.vgear)if(m.geometry)m.geometry.dispose();S0.vgear=null}if(!S0||!S0.gear)return;for(const m of S0.gear)if(m.geometry)m.geometry.dispose();S0.gear=null}
function soldGearLod(h,cp){const S0=h.userData.sold,me=h.matrixWorld.elements,on=Math.hypot(me[12]-cp.x,me[14]-cp.z)<(MOB?450:650)+(S0.gearOn?45:0);if(S0.gearOn===on)return;S0.gearOn=on;for(const m of S0.gear)m.visible=on}
/* uniform wear: grime variation, mud on boots and lower legs, scuffed knees; per-soldier seed */
function soldWear(m,o,th,entity97){if(!o.geometry||!o.geometry.attributes.position)return;const T=THREE,geo=o.geometry;let W=SGEAR.wear&&SGEAR.wear.geo===geo?SGEAR.wear:null;
 if(!W){o.updateMatrixWorld(true);const up=new T.Vector3(0,1,0).transformDirection(new T.Matrix4().copy(o.matrixWorld).invert());const p=geo.attributes.position;let lo=1e9,hi=-1e9;for(let i=0;i<p.count;i+=3){const d=p.getX(i)*up.x+p.getY(i)*up.y+p.getZ(i)*up.z;if(d<lo)lo=d;if(d>hi)hi=d}W=SGEAR.wear={geo,up,lo,hi}}
 const mud={desert:[.62,.52,.38],winter:[.86,.89,.92],night:[.12,.11,.1],jungle:[.2,.16,.1],wood:[.24,.19,.13]}[th]||[.24,.19,.13];
 const U={uUp:{value:W.up},uH:{value:new T.Vector2(W.lo,W.hi)},uMud:{value:new T.Color(mud[0],mud[1],mud[2])},uSeed:{value:entity97?mulberry(entity97._lk||entity97.id||1)()*50:Math.random()*50}};const prev=m.onBeforeCompile;
 m.onBeforeCompile=(sh,rr)=>{if(prev)prev.call(m,sh,rr);Object.assign(sh.uniforms,U);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSP=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vSP;uniform vec3 uUp,uMud;uniform vec2 uH;uniform float uSeed;
float wh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float wn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(wh(i),wh(i+vec3(1,0,0)),f.x),mix(wh(i+vec3(0,1,0)),wh(i+vec3(1,1,0)),f.x),f.y),mix(mix(wh(i+vec3(0,0,1)),wh(i+vec3(1,0,1)),f.x),mix(wh(i+vec3(0,1,1)),wh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
  .replace('#include <map_fragment>',`#include <map_fragment>
 float wS=max(.0001,uH.y-uH.x),wHt=clamp((dot(vSP,uUp)-uH.x)/wS,0.,1.);vec3 wP=vSP/wS*18.+uSeed;float wN1=wn(wP),wN2=wn(wP*2.7+7.3),wN3=wn(wP*6.1+3.1);
 diffuseColor.rgb*=1.38*mix(.86,1.08,wN1*.65+wN3*.35);
 float wMud=(1.-smoothstep(.05,.30,wHt))*smoothstep(.32,.62,wN2*.7+wN3*.3);diffuseColor.rgb=mix(diffuseColor.rgb,uMud,wMud*.62);
 float knee97=(wHt-.27)/.04;float wKnee=exp(-knee97*knee97)*smoothstep(.45,.75,wN3);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.3+.025,wKnee*.55);`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+(wN1-.5)*.18+wMud*.12,0.,1.);')};
 const pk=m.customProgramCacheKey;m.customProgramCacheKey=()=>'soldwear'+(pk?pk.call(m):'');m.needsUpdate=true}

/* ---------- v62: character villains replace the vehicle bosses ----------
   Each boss level that used a vehicle now has a towering villain who fits the level's place and era. The fight
   patterns are kept (charger = 'hammer', volley + mortar = 'crab', hover + cloak = 'vex'), but every villain is a
   tier harder than the one before, in the order the campaign meets them: tier 1 Yellowstone ... tier 7 Ballarat.
   Look: the scanned soldier body (realistic anatomy and motion) re-tinted, with armour, masks, capes, glowing eyes
   and a signature weapon baked per bone (a few draw calls per villain). */
const VILLAINS={
 m2:{tier:1,look:'ram',size:2.3,spk:'KRAGG',name:'BRUTUS "THE RAM" KRAGG',tag:"KOKO'S ENFORCER · CHARGES LIKE A BATTERING RAM · DAZED WHEN HE HITS ROCK"},
 m7:{tier:2,look:'wolf',size:1.9,hover:26,spk:'VEX',name:'COMMANDER VEX · THE WHITE WOLF',tag:"KOKO'S RIGHT HAND · JET-WING HARNESS · VANISHES IN SMOKE, RETURNS IN THE RED RING"},
 sa3:{tier:3,look:'ibex',fb:'condor',scan:'tollking',size:2.4,spk:'TOLL KING',name:'THE TOLL KING',tag:'HORNED LORD OF THE MOUNTAIN ROADS · HIS CHARGE SHAKES THE MOUNTAIN'},
 af3:{tier:4,look:'kitsune',fb:'reaper',scan:'cinder',size:2.4,spk:'CINDER REGENT',name:'THE CINDER REGENT',tag:"KOKO'S FIRE-FOX · WAR-FAN OF EMBERS · FIRE-POTS THAT BURST · WATCH THE RED FAN AND THE RINGS"},
 eu3:{tier:5,look:'manta',fb:'colonel',scan:'oxygen',size:2.3,hover:24,spk:'OXYGEN BARON',name:'THE OXYGEN BARON',tag:'MANTA WINGS · OXYGEN TANKS · VANISHES IN VAPOUR · SPIRALS AND HOMING ROCKETS'},
 as3:{tier:6,look:'asura',size:2.7,spk:'ASURA',name:'ASURA · THE TEMPLE BREAKER',tag:'DEMON WAR-MASK · STONE-BREAKER PICK · HE SMASHES THROUGH WALLS'},
 oc3:{tier:7,look:'jackal',fb:'bush',scan:'auctioneer',size:2.5,spk:'AUCTIONEER',name:'THE LAST AUCTIONEER',tag:"KOKO'S BROKER · GAVEL-GUN SCATTER VOLLEYS · POWDER KEGS · THE DEADLIEST OF THEM ALL"}};
/* boss health by tier (before the difficulty setting); damage +7% and shot speed +2.5% per tier */
const VIL_HP=[0,170,360,420,480,540,600,660];
const VIL_LOOK={
 ram:{body:'#5a4636',suit:'#3a2e26',armor:'#2c2a28',helmet:'#2c2a28',eye:'#ff2a14',c2:'#3a3634',cape:null},
 wolf:{body:'#3a3d46',suit:'#1d1f25',armor:'#2a2d34',helmet:'#e8ecef',eye:'#7fe6ff',c2:'#e8ecef',cape:'#1d1f25'},
 condor:{body:'#3c322a',suit:'#2a2420',armor:'#e0b040',helmet:'#e0b040',eye:'#ffcf40',c2:'#e0b040',cape:'#141414'},
 reaper:{body:'#4a4038',suit:'#1a1714',armor:'#d8d0bd',helmet:'#141210',eye:'#ffb020',c2:'#d8d0bd',cape:'#141210'},
 colonel:{body:'#33363c',suit:'#1b1d20',armor:'#3a3f3a',helmet:'#3a3f3a',eye:'#7dff6a',c2:'#3a3f3a',cape:'#1b1d20'},
 asura:{body:'#5a3424',suit:'#3a2418',armor:'#b8862e',helmet:'#d9a640',eye:'#ff3a20',c2:'#a3241c',cape:'#8e1a12'},
 bush:{body:'#6a5440',suit:'#4a3a2a',armor:'#4f5254',helmet:'#4f5254',eye:'#ffb020',c2:'#4f5254',cape:'#5a4630'},
 ibex:{body:'#2a2a30',suit:'#1c1c22',armor:'#d9a21e',helmet:'#5a4632',eye:'#ffcf40',c2:'#8e1a1a',cape:'#e0a81e'},
 kitsune:{body:'#8e1a14',suit:'#5a0e0c',armor:'#e8dcc8',helmet:'#1a1214',eye:'#ff6a2a',c2:'#d8501e',cape:'#c8401a'},
 manta:{body:'#1a2a8e',suit:'#16206e',armor:'#d9b45a',helmet:'#e8ecf2',eye:'#7fe6ff',c2:'#d9b45a',cape:'#2433b8'},
 jackal:{body:'#d8ccb4',suit:'#e6dcc6',armor:'#1c2a24',helmet:'#2a2622',eye:'#ffcf40',c2:'#c8a050',cape:'#e6dcc6'}};
function vilApply(b,m){const V=m&&VILLAINS[m.id];if(!V||!ET[b.type])return;const k=VIL_HP[V.tier]/ET[b.type].hp;b.hp*=k;b.max*=k;
 b.dmgMul=1+.07*(V.tier-1);b.spdMul=1+.025*(V.tier-1);b.villain=V;b.bname=V.name}
/* ---- 3D ---- */
function vgMat(k){const key='v_'+k;if(SGEAR.mat[key])return SGEAR.mat[key];const T=THREE;let m;
 if(k==='glow')m=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 else if(k==='metal')m=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.82,envMapIntensity:1.1});
 else if(k==='bone')m=new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.05,envMapIntensity:.6});
 else if(k==='cloth')m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0,side:T.DoubleSide,normalMap:sgWeave(),normalScale:new T.Vector2(.5,.5),envMapIntensity:.35});
 else m=sgMat('kit');m.userData.keep=true;return SGEAR.mat[key]=m}
function vgGeo(k){const key='v_'+k;if(SGEAR.geo[key])return SGEAR.geo[key];const T=THREE;
 return SGEAR.geo[key]=k==='hsph'?new T.SphereGeometry(1,18,10,0,TAU,0,Math.PI*.56).toNonIndexed():k==='hood'?new T.SphereGeometry(1,18,12,Math.PI+.75,TAU-1.5,0,Math.PI*.8).toNonIndexed():k==='cone'?new T.ConeGeometry(1,1,10,1).toNonIndexed():k==='tor'?new T.TorusGeometry(1,.3,8,22,Math.PI*1.45).toNonIndexed():k==='ring'?new T.TorusGeometry(1,.22,8,24).toNonIndexed():sgGeo(k)}
/* open cloth shell: a cape behind the shoulders (span < TAU) or a long coat skirt (span = TAU), with a ragged hem */
function vgShell(rt,rb,h,span,jag,seed){const T=THREE,full=span>=TAU-.01,g=new T.CylinderGeometry(rt,rb,h,full?18:12,4,true,full?0:-Math.PI/2-span/2,span),p=g.attributes.position,r=mulberry(seed||5);
 if(jag>0)for(let i=0;i<p.count;i++){if(p.getY(i)<-h/2+1e-3)p.setY(i,p.getY(i)+r()*jag)}g.computeVertexNormals();return g.toNonIndexed()}
/* bake pieces into one mesh per (parent, material): parent is a bone (attach keeps world placement) or a plain group */
function vgBake(P,h,attach){const T=THREE,out=[],m4=new T.Matrix4(),qq=new T.Quaternion(),ee=new T.Euler(),c=new T.Color();
 for(const k in P){const grp=P[k];let tot=0;const parts=grp.list.map(pc=>{const g=(typeof pc.g==='string'?vgGeo(pc.g):pc.g).clone();m4.compose(new T.Vector3(...pc.p),qq.setFromEuler(ee.set(...(pc.rot||[0,0,0]))),new T.Vector3(...pc.s));g.applyMatrix4(m4);tot+=g.attributes.position.count;return{g,col:pc.col}});
  const pos=new Float32Array(tot*3),nor=new Float32Array(tot*3),uv=new Float32Array(tot*2),col=new Float32Array(tot*3);let o=0;
  for(const{g,col:cc}of parts){const n=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);if(g.attributes.uv)uv.set(g.attributes.uv.array,o*2);c.set(cc).convertSRGBToLinear();for(let i=0;i<n;i++){col[(o+i)*3]=c.r;col[(o+i)*3+1]=c.g;col[(o+i)*3+2]=c.b}o+=n;g.dispose()}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(col,3));
  const me=new T.Mesh(geo,vgMat(grp.mat));me.castShadow=grp.mat!=='glow';me.receiveShadow=grp.mat!=='glow';me.frustumCulled=false;if(attach){h.add(me);grp.par.attach(me)}else grp.par.add(me);out.push(me)}
 return out}
function vgList(){const P={};return{P,add:(par,mat,g,s,p,rot,col)=>{if(!par)return;const k=par.uuid+mat;(P[k]||(P[k]={par,mat,list:[]})).list.push({g,s,p,rot,col})}}}
function vilSkin(root,V){const C=VIL_LOOK[V.look],th=soldTheatre(),mats=[];root.traverse(o=>{if(o.isMesh&&o.material){const m=o.material.clone();if(o.isSkinnedMesh)m.skinning=true;m.userData.keep=true;
 m.color.set(C.body);m.emissive=new THREE.Color(0,0,0);m.roughness=.75;m.metalness=.08;charSurface(m);if(o.isSkinnedMesh)try{soldWear(m,o,th)}catch(_){}o.material=m;mats.push(m)}});return mats}
/* signature weapons, modelled in the scanned rifle's normalised frame (x -0.5..0.5, top at y=0) so the IK hands grip them */
function vilWeapon(gun,V){const T=THREE,bb=new T.Box3();gun.updateMatrixWorld(true);const inv=new T.Matrix4().copy(gun.matrixWorld).invert();
 gun.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();bb.union(o.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))}});if(bb.isEmpty())return;
 const L=(bb.max.x-bb.min.x)*1.15;gun.traverse(o=>{if(o.isMesh||o.isSprite||o.isLine||o.isPoints)o.visible=false});const r=new T.Group();r.scale.setScalar(L);r.position.set((bb.min.x+bb.max.x)/2,bb.max.y+L*.01,(bb.min.z+bb.max.z)/2);gun.add(r);
 const{P,add}=vgList(),X=[0,0,Math.PI/2],C=VIL_LOOK[V.look];
 const bar=(mat,x0,x1,rad,y,z,col)=>add(r,mat,'cyl',[rad,x1-x0,rad],[(x0+x1)/2,y,z||0],X,col);
 switch(V.look){
  case'ram':bar('metal',-.12,.56,.075,-.06,0,'#3a3836');bar('metal',.5,.58,.092,-.06,0,'#2a2826');add(r,'glow','ring',[.07,.07,.07],[.585,-.06,0],[0,Math.PI/2,0],'#ff3a1a');add(r,'metal','sph',[.13,.13,.13],[-.06,-.14,0],null,'#4a3a2e');add(r,'kit','rbox',[.3,.13,.11],[-.36,-.09,0],null,'#2a2420');break;
  case'wolf':add(r,'metal','rbox',[.62,.12,.08],[0,-.065,0],null,'#2a2d34');bar('metal',.3,.62,.03,-.05,0,'#14161a');add(r,'glow','rbox',[.42,.016,.086],[.02,-.03,0],null,'#7fe6ff');add(r,'kit','rbox',[.08,.16,.06],[-.14,-.17,0],[0,0,.2],'#14161a');break;
  case'condor':bar('kit',-.62,.5,.032,-.08,0,'#5a3a1e');add(r,'metal','sph',[.11,.11,.11],[.56,-.08,0],null,'#e0b040');for(let i=0;i<6;i++){const a=i*TAU/6;add(r,'metal','cone',[.035,.16,.035],[.56,-.08+Math.sin(a)*.14,Math.cos(a)*.14],[Math.PI/2-a,0,0],'#c99a30')}add(r,'metal','cone',[.04,.2,.04],[.72,-.08,0],[0,0,-Math.PI/2],'#e0b040');break;
  case'reaper':bar('kit',-.62,.08,.035,-.08,0,'#4a3420');bar('metal',.04,.5,.06,-.08,0,'#b08d3a');add(r,'metal','cone',[.09,.12,.09],[.54,-.08,0],[0,0,Math.PI/2],'#c9a248');add(r,'glow','sph',[.02,.02,.02],[.06,-.02,0],null,'#ffb020');for(const x of[.12,.3,.44])add(r,'metal','ring',[.066,.066,.066],[x,-.08,0],[0,Math.PI/2,0],'#7a5a20');break;
  case'colonel':add(r,'metal','cyl',[.075,.26,.075],[-.02,-.07,0],X,'#2e3236');for(let i=0;i<6;i++){const a=i*TAU/6;bar('metal',.1,.6,.017,-.07+Math.sin(a)*.045,Math.cos(a)*.045,'#1c1e20')}add(r,'kit','rbox',[.16,.14,.12],[-.08,-.2,0],null,'#3a3f3a');add(r,'kit','rbox',[.26,.1,.08],[-.32,-.08,0],null,'#2a2420');break;
  case'obsidian':bar('metal',-.6,.55,.026,-.06,0,'#c8952e');add(r,'glow','sph',[.07,.07,.07],[.6,-.06,0],null,'#ffcf40');break;
  case'asura':bar('kit',-.62,.5,.034,-.08,0,'#3a2a1a');add(r,'metal','rbox',[.16,.46,.16],[.54,-.08,0],null,'#b8862e');add(r,'metal','cone',[.05,.24,.05],[.54,.24,0],null,'#d9a640');add(r,'metal','cone',[.05,.24,.05],[.54,-.4,0],[Math.PI,0,0],'#d9a640');for(const x of[-.2,.1,.38])add(r,'metal','ring',[.042,.042,.042],[x,-.08,0],[0,Math.PI/2,0],'#d9a640');break;
  case'bush':for(const z of[-.032,.032])bar('metal',-.06,.56,.03,-.05,z,'#2a2c2e');add(r,'metal','rbox',[.16,.1,.11],[-.08,-.07,0],null,'#3a3c3e');add(r,'kit','rbox',[.36,.11,.075],[-.32,-.1,0],[0,0,-.12],'#5a3a1e');break}
 vgBake(P,r,false);gun.userData.scan=r}
/* villain armour and props: same rest-pose landmarks and skin-weighted surface sampling as the soldiers' kit */
function vilGear(h,S0,V){const T=THREE,C=VIL_LOOK[V.look],B=S0.B,root=S0.root;h.updateMatrixWorld(true);const pr=sgProfile(h,root);if(!pr)return;
 const lp=o=>{o.getWorldPosition(_v1);return h.worldToLocal(_v1).clone()};const sp=B.spine||[];if(!B.head||!sp.length)return;
 const top=root.getObjectByName('head_end')||B.head,hd=lp(B.head),tp=lp(top),hips=lp(B.hips),chT=sp[sp.length-1],ch=lp(chT),toe=Math.min(lp(B.lft||B.hips).y,lp(B.rft||B.hips).y);
 const H=Math.max(10,tp.y-toe),u=H/68,set=a=>new Set(a.filter(Boolean)),torS=set([...sp,B.neck,B.lsh,B.rsh,B.hips]),headS=set([B.head,B.neck]);
 const F=(y,z0,z1,S)=>pr.front(y-1.2*u,y+1.2*u,z0,z1,S||torS),Bk=(y,z0,z1,S)=>pr.back(y-1.2*u,y+1.2*u,z0,z1,S||torS),Sd=(y0,y1,sg,S)=>pr.side(y0,y1,sg,S);
 const hz=hd.z,ey=lerp(hd.y,tp.y,.37),hy=lerp(hd.y,tp.y,.55);const fx=F(ey,hz-1*u,hz+1*u,headS),bx=Bk(hy,hz-1.5*u,hz+1.5*u,headS),sr=Sd(hy-1*u,hy+1*u,1,headS),sl=Sd(hy-1*u,hy+1*u,-1,headS);
 if(fx===null||bx===null||sr===null||sl===null)return;const hcx=(fx+bx)/2,hrx=(fx-bx)/2,hrz=(sr-sl)/2,hry=Math.max(hrx,(tp.y-ey)*.62);
 const cy=ch.y-2*u,cf=F(cy,hz-3*u,hz+3*u),cb=Bk(cy,hz-3*u,hz+3*u),hf=F(hips.y+2*u,hz-3*u,hz+3*u),hb=Bk(hips.y+2*u,hz-3*u,hz+3*u),hsR=Sd(hips.y+1*u,hips.y+3*u,1,set([B.hips])),hsL=Sd(hips.y+1*u,hips.y+3*u,-1,set([B.hips]));
 const shL=B.lua?lp(B.lua):null,shR=B.rua?lp(B.rua):null,knee=B.lsn?lp(B.lsn):{y:hips.y*.5};
 const{P,add}=vgList(),Hd=B.head,seed=V.tier*97;
 const eyes=(x,y,rad,col)=>{for(const sg of[-1,1])add(Hd,'glow','sph',[rad*.7,rad,rad],[x,y,hz+sg*1.05*u],null,col)};
  const pauldron=(col,mat,sc,spikes)=>{for(const s of[shL,shR]){if(!s)continue;const sg=Math.sign(s.z-hz)||1;add(chT,mat,'sph',[3.2*u*sc,2.2*u*sc,3*u*sc],[s.x,s.y+1*u,s.z+.4*u*sg],[sg*.25,0,0],col);
   if(spikes)for(let i=0;i<3;i++)add(chT,'metal','cone',[.45*u,2.4*u,.45*u],[s.x+(i-1)*1.6*u,s.y+3*u,s.z+.6*u*sg],[sg*.35,0,0],'#8a8680')}};
 const chestPlate=(col,mat,w,hgt,tilt)=>{if(cf!==null)add(chT,mat,'rbox',[1.4*u,hgt*u,w*u],[cf+.5*u,cy-.5*u,hz],[0,0,tilt||0],col)};
 const capeOn=(col,len,flare,jag,span)=>{if(cf===null||cb===null)return;const rt=(cf-cb)/2+.9*u,hh=len*u,g=vgShell(rt,rt*flare,hh,span||2.5,jag*u,seed);add(chT,'cloth',g,[1,1,1.25],[(cf+cb)/2,ch.y+1.8*u-hh/2,hz],null,col)};
 const skirt=(col,len,flare,jag)=>{if(hf===null||hb===null||hsR===null||hsL===null)return;const rx=(hf-hb)/2+.8*u,rz=(hsR-hsL)/2+.8*u,hh=len*u,g=vgShell(1,flare,1,TAU-1.5,jag*u/hh,seed+3);
   add(B.hips,'cloth',g,[rx,hh,rz],[(hf+hb)/2,hips.y+2.5*u-hh/2,hz],null,col)};
 const belt=(col,mat)=>{if(hf!==null&&hb!==null&&hsR!==null&&hsL!==null)add(B.hips,mat||'kit','band',[(hf-hb)/2+.3*u,1.3*u,(hsR-hsL)/2+.3*u],[(hf+hb)/2,hips.y+2.6*u,hz],null,col)};
 switch(V.look){
  case'ram':{add(Hd,'metal','sph',[hrx*1.05,hry*1.08,hrz*1.05],[hcx,hy,hz],null,'#2c2a28');add(Hd,'metal','rbox',[hrx*1.7,.9*u,.7*u],[hcx-.2*u,hy+hry*1.02,hz],null,'#3e3a36');add(Hd,'metal','band',[hrx*1.09,.9*u,hrz*1.09],[hcx,hy-.5*u,hz],null,'#5a544c');
   add(Hd,'metal','rbox',[1.1*u,hry*1.35,hrz*1.6],[hcx+hrx*.92,ey-.5*u,hz],null,'#3a3634');add(Hd,'metal','rbox',[1.3*u,1.3*u,hrz*1.25],[hcx+hrx*.85,ey-2.5*u,hz],null,'#2a2826');add(Hd,'glow','rbox',[.3*u,.42*u,hrz*1.35],[hcx+hrx*.92+.6*u,ey+.2*u,hz],null,'#ff2a14');
   for(const sg of[-1,1]){add(Hd,'bone','cyl',[1*u,1.6*u,1*u],[hcx-.2*u,hy+.6*u,hz+sg*(hrz+.4*u)],[sg*Math.PI/2,0,0],'#b8aa88');add(Hd,'bone','tor',[2.7*u,2.7*u,2.9*u],[hcx-.6*u,hy+.2*u,hz+sg*(hrz+2.2*u)],[0,sg*1.1,.35],'#cdbf9e')}
   pauldron('#3a3634','metal',1.25,true);chestPlate('#5a3b2a','metal',9.5,7.5,-.12);belt('#1c1a18');
   for(let i=0;i<7;i++){const a=i/6*Math.PI-Math.PI/2;add(chT,'metal','cone',[.4*u,1.8*u,.4*u],[ch.x+Math.cos(a)*3.6*u,ch.y+3.2*u,hz+Math.sin(a)*3.6*u],[Math.sin(a)*1.1,0,-Math.cos(a)*1.1],'#8a8680')}break}
  case'wolf':{add(Hd,'kit','sph',[hrx*.9,hry*.95,hrz*.86],[hcx+.2*u,hy-.3*u,hz],null,'#e3b9a0');add(Hd,'kit','sph',[hrx*.98,hry*.92,hrz*.98],[hcx-.6*u,hy+.6*u,hz],null,'#eef1f3');add(Hd,'kit','rbox',[1.6*u,4.6*u,hrz*1.5],[hcx-hrx*.75,hy-2*u,hz],null,'#e3e7ea');
   add(Hd,'glow','rbox',[.35*u,.65*u,hrz*1.7],[hcx+hrx*.86,ey+.1*u,hz],null,'#7fe6ff');add(Hd,'metal','rbox',[1.2*u,2.4*u,hrz*1.6],[hcx+hrx*.72,ey-2.1*u,hz],null,'#c9ccd2');
   if(cf!==null&&cb!==null){const rt=(cf-cb)/2;add(chT,'kit',vgShell(rt*.6,rt*1.35,3.2*u,TAU,1.2*u,seed),[1,1,1.3],[(cf+cb)/2,ch.y+2.2*u,hz],null,'#d9dde2')}
   skirt('#1d1f25',22,1.45,1.2);belt('#14161a');
   if(cb!==null){for(const sg of[-1,1]){add(chT,'metal','cyl',[1.1*u,6.5*u,1.1*u],[cb-1.6*u,cy,hz+sg*2.2*u],null,'#3d424b');add(chT,'glow','cone',[.9*u,2.2*u,.9*u],[cb-1.6*u,cy-4.4*u,hz+sg*2.2*u],[Math.PI,0,0],'#6fd8ff');
     add(chT,'metal','rbox',[.35*u,1.4*u,7.5*u],[cb-2.2*u,cy+1.5*u,hz+sg*6*u],[sg*.45,0,0],'#2a2d34')}}break}
  case'obsidian':{add(Hd,'metal','sph',[hrx*1.02,hry*1.04,hrz*1.02],[hcx,hy,hz],null,'#16141a');add(Hd,'metal','cone',[1.6*u,13*u,.7*u],[hcx+.4*u,tp.y+6*u,hz],[0,0,-.12],'#d9a640');for(const sg of[-1,1]){add(Hd,'metal','cone',[1.2*u,9.5*u,.6*u],[hcx+.1*u,tp.y+3.8*u,hz+sg*3.4*u],[sg*.55,0,-.1],'#c8952e');add(Hd,'metal','cone',[.9*u,6.2*u,.45*u],[hcx-.4*u,tp.y+2*u,hz+sg*5.6*u],[sg*1,0,-.1],'#b8862e')}add(Hd,'metal','cyl',[hrx*1.04,.9*u,hrz*1.04],[hcx,ey+1.6*u,hz],null,'#d9a640');eyes(fx+.6*u,ey+.3*u,.32*u,'#ff3a20');pauldron('#d9a640','metal',1.15,false);chestPlate('#1c1a1e','metal',7,9,0);if(cf!==null){add(chT,'glow','cone',[1.1*u,1.5*u,.3*u],[cf+1.4*u,cy+.5*u,hz],[Math.PI,0,0],'#ffcf40');add(chT,'glow','cone',[1.1*u,1.5*u,.3*u],[cf+1.4*u,cy-1.3*u,hz],null,'#ffcf40')}capeOn('#6e1414',36,1.7,3,2.8);belt('#d9a640','metal');break}
  case'condor':{add(Hd,'kit','sph',[hrx*.95,hry*.95,hrz*.95],[hcx,hy,hz],null,'#2a1e14');add(Hd,'metal','cyl',[3.3*u,.5*u,3.3*u],[fx+.45*u,ey-.2*u,hz],[0,0,Math.PI/2],'#e0b040');for(let i=0;i<12;i++){const a=i*TAU/12;add(Hd,'metal','cone',[.55*u,2.8*u,.55*u],[fx+.4*u,ey-.2*u+Math.sin(a)*4.4*u,hz+Math.cos(a)*4.4*u],[Math.PI/2-a,0,0],i%2?'#c99a30':'#f0c850')}
   eyes(fx+.75*u,ey+.3*u,.3*u,'#ffcf40');add(Hd,'kit','rbox',[.3*u,.35*u,2.4*u],[fx+.72*u,ey-1.6*u,hz],null,'#3a2a10');
   for(let i=0;i<7;i++){const a=(i-3)*.32;add(Hd,'kit','cone',[.7*u,7*u,.35*u],[hcx-1*u,tp.y+1.8*u+Math.cos(a)*1.2*u,hz+Math.sin(a)*3.2*u],[a*1.1,0,.25],'#151515');add(Hd,'kit','cone',[.5*u,1.4*u,.3*u],[hcx-1.9*u,tp.y+5.2*u+Math.cos(a)*1.5*u,hz+Math.sin(a)*5.2*u],[a*1.1,0,.25],'#f2f2ee')}
   add(chT,'kit','ring',[3.6*u,3.6*u,3.6*u],[ch.x,ch.y+2.6*u,hz],[Math.PI/2,0,0],'#f2f2ee');capeOn('#141414',34,1.6,3.5,2.7);
   if(cf!==null)add(chT,'metal','cyl',[3.1*u,.45*u,3.1*u],[cf+.4*u,cy-1*u,hz],[0,0,Math.PI/2],'#e0b040');belt('#e0b040','metal');break}
  case'reaper':{add(Hd,'cloth','hood',[hrx*1.32,hry*1.4,hrz*1.32],[hcx-.4*u,hy-.6*u,hz],null,'#141210');add(Hd,'cloth','cone',[hrx*.9,3.2*u,hrz*.9],[hcx-1.6*u,hy+hry*1.1,hz],[0,0,.7],'#141210');add(Hd,'kit','sph',[hrx*.92,hry*.95,hrz*.9],[hcx-.2*u,hy-.4*u,hz],null,'#050505');eyes(hcx+hrx*.72,ey,.34*u,'#ffb020');
   pauldron('#d8d0bd','bone',1.15,false);chestPlate('#d8d0bd','bone',8.5,7,0);capeOn('#141210',40,1.7,6,3.0);skirt('#1a1714',18,1.3,3);
   if(cf!==null)for(let i=0;i<5;i++){const k=i/4;add(chT,'kit','sph',[.85*u,.95*u,.85*u],[cf+1.4*u,lerp(ch.y+1*u,hips.y+3*u,k),lerp(hz-3.2*u,hz+3.2*u,k)],null,'#a0522d');add(chT,'glow','sph',[.3*u,.3*u,.3*u],[cf+1.9*u,lerp(ch.y+1*u,hips.y+3*u,k)+.8*u,lerp(hz-3.2*u,hz+3.2*u,k)],null,'#ff8a1f')}break}
  case'colonel':{add(Hd,'kit','sph',[hrx*.97,hry*1.0,hrz*.97],[hcx,hy-.2*u,hz],null,'#1c1c1c');add(Hd,'metal','hsph',[hrx*1.16,hry*1.12,hrz*1.16],[hcx-.1*u,hy-.1*u,hz],null,'#3a3f3a');add(Hd,'metal','band',[hrx*1.32,.45*u,hrz*1.32],[hcx-.1*u,hy-.2*u,hz],null,'#2e322e');for(const sg of[-1,1])add(Hd,'metal','ring',[.65*u,.65*u,.65*u],[fx+.95*u,ey+.2*u,hz+sg*1.05*u],[0,Math.PI/2,0],'#8a8e88');add(Hd,'kit','rbox',[1*u,4*u,hrz*1.7],[fx+.4*u,ey-.9*u,hz],null,'#1c1c1c');
   add(Hd,'kit','cyl',[.9*u,1.6*u,.9*u],[fx+1.5*u,ey-2.1*u,hz],[0,0,Math.PI/2],'#2a2a2a');eyes(fx+.95*u,ey+.2*u,.55*u,'#7dff6a');
   if(cf!==null){add(chT,'kit','tor',[2.2*u,2.2*u,2.2*u],[cf+1*u,ey-4.4*u,hz+1.2*u],[0,Math.PI/2,-.6],'#242424');add(chT,'metal','cyl',[1*u,3*u,1*u],[cf+1*u,cy-1.5*u,hz+2.5*u],null,'#4a4e48')}
   skirt('#1b1d20',30,1.5,1.5);belt('#111214');for(const s of[shL,shR])if(s)add(chT,'metal','rbox',[2.4*u,.4*u,1.2*u],[s.x,s.y+1.6*u,s.z],null,'#9aa0a6');
   if(cb!==null)for(const sg of[-1,1]){add(chT,'metal','cyl',[1.6*u,8*u,1.6*u],[cb-2*u,cy,hz+sg*2.3*u],null,'#4a4e48');add(chT,'metal','cone',[1.6*u,2.2*u,1.6*u],[cb-2*u,cy+5.1*u,hz+sg*2.3*u],null,'#5a5e58');add(chT,'glow','cone',[1.2*u,2.6*u,1.2*u],[cb-2*u,cy-5.3*u,hz+sg*2.3*u],[Math.PI,0,0],'#ff9a3a')}break}
  case'asura':{add(Hd,'kit','sph',[hrx*.95,hry*.95,hrz*.95],[hcx,hy,hz],null,'#5a140e');add(Hd,'kit','sph',[hrx*.62,hry*1.0,hrz*1.0],[hcx+hrx*.55,ey-.7*u,hz],null,'#b02a1e');
   add(Hd,'kit','cyl',[.85*u,hrz*2.05,.85*u],[fx+.8*u,ey+1.1*u,hz],[Math.PI/2,0,0],'#6a120c');add(Hd,'kit','cone',[.8*u,1.8*u,.6*u],[fx+1.3*u,ey-.7*u,hz],[0,0,-1.3],'#9a2218');
   add(Hd,'kit','rbox',[.6*u,1*u,hrz*1.3],[fx+.9*u,ey-2.5*u,hz],null,'#1a0504');for(let i=0;i<4;i++)add(Hd,'bone','cone',[.22*u,.7*u,.22*u],[fx+1.15*u,ey-2.2*u,hz+(i-1.5)*.7*u],[Math.PI,0,0],'#f2ecd8');
   eyes(fx+1.05*u,ey+.25*u,.5*u,'#ff3a20');for(const sg of[-1,1]){add(Hd,'bone','cone',[.5*u,3*u,.5*u],[fx+1.2*u,ey-2.4*u,hz+sg*1.7*u],[sg*.35,0,-.35],'#f2ecd8');add(Hd,'metal','ring',[.9*u,.9*u,.9*u],[hcx,ey-1.6*u,hz+sg*(hrz+.3*u)],[0,0,0],'#d9a640')}
   add(Hd,'metal','cone',[hrx*1.05,6*u,hrz*1.05],[hcx,tp.y+2.4*u,hz],null,'#d9a640');add(Hd,'metal','band',[hrx*1.08,1.1*u,hrz*1.08],[hcx,tp.y-.6*u,hz],null,'#b8862e');for(let i=0;i<4;i++){const a=i*TAU/4+Math.PI/4;add(Hd,'metal','cone',[.6*u,2.6*u,.6*u],[hcx+Math.cos(a)*hrx,tp.y+.6*u,hz+Math.sin(a)*hrz],null,'#d9a640')}
   pauldron('#b8862e','metal',1.3,false);chestPlate('#b8862e','metal',9,8,0);belt('#d9a640','metal');capeOn('#8e1a12',30,1.5,0,2.2);skirt('#5a1a10',14,1.35,2);break}
  case'bush':{add(Hd,'kit','sph',[hrx*.9,hry*.9,hrz*.9],[hcx,hy,hz],null,'#1a1612');add(Hd,'metal','cyl',[hrx*1.18,(tp.y-ey)*1.55+2*u,hrz*1.18],[hcx,lerp(ey,tp.y,.5)-.8*u,hz],null,'#4f5254');add(Hd,'metal','cyl',[hrx*1.2,.35*u,hrz*1.2],[hcx,tp.y+.9*u,hz],null,'#3e4042');
   add(Hd,'glow','rbox',[.3*u,.45*u,hrz*1.5],[hcx+hrx*1.18+.05*u,ey+.2*u,hz],null,'#ffb020');add(Hd,'metal','rbox',[.5*u,4.5*u,.5*u],[hcx+hrx*1.18+.1*u,ey-.6*u,hz],null,'#3a3c3e');
   chestPlate('#4f5254','metal',9,8.5,0);if(cf!==null)add(chT,'metal','rbox',[1.2*u,4*u,8*u],[(hf!==null?hf:cf)+.6*u,hips.y+1*u,hz],[0,0,.08],'#45484a');pauldron('#4f5254','metal',1.1,false);
   skirt('#5a4630',34,1.45,2.5);belt('#2a2016');if(cf!==null)for(let i=0;i<4;i++){const z=hz+(i-1.5)*2.2*u;add(B.hips,'kit','cyl',[.8*u,1.6*u,.8*u],[(hf!==null?hf:cf)+1.6*u,hips.y+2.6*u,z],null,'#6a4a2a');add(B.hips,'glow','cyl',[.12*u,.6*u,.12*u],[(hf!==null?hf:cf)+1.6*u,hips.y+3.8*u,z],null,'#ffb020')}break}}
 B.head.scale.setScalar(.02);h.updateMatrixWorld(true);S0.vgear=vgBake(P,h,true)}
/* v65: the four scanned villains (Toll King, Cinder Regent, Oxygen Baron, Last Auctioneer): Higgsfield scans auto-rigged to
   the hero skeleton by tools/autorig_scan.py, driven by the same rig as every other character. They carry their own props
   (cane, war-fan, tank staff, gavel), so the proxy rifle is hidden. If a scan fails to load they fall back to the old look. */
const SCANV={};
function scanLoad(k){const S0=SCANV[k]||(SCANV[k]={src:null,loading:false,fail:false});if(S0.src||S0.loading||S0.fail||S.set.photo===false||!THREE.GLTFLoader||!THREE.SkeletonUtils){if(S.set.photo===false)S0.fail=true;return S0}S0.loading=true;
 character380(`assets/m_${k}.json`,gl=>{S0.loading=false;let sk=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk){S0.fail=true;return}
  gl.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;if(m){m.envMapIntensity=.6;m.roughness=.8;m.metalness=0;if(m.map){m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.side=THREE.DoubleSide;m.userData.keep=true}}});
  S0.src=gl.scene},undefined,e=>{S0.loading=false;S0.fail=true;console.warn('scan',k,e&&e.message||e)});return S0}
function vilScanAttach(h,e,V){const S0=scanLoad(V.scan);if(!S0.src)return false;
 if(!soldAttach(h,e,{src:S0.src,skin:root=>heroSkin(root,'skin'),fail:()=>{S0.fail=true},hScale:1.0}))return false;const u=h.userData.sold;u.hero=false;u.e=e;u.vil=V;/* keep the sculpted arm pose (props in hand, long sleeves) and a calmer stride under robes */u.keepArms=true;u.calm=true;
 if(u.gun)u.gun.traverse(o=>{if(o.isMesh||o.isSprite||o.isLine||o.isPoints)o.visible=false});return true}
function vilAttach(h,e){const V0=e.villain;if(!V0||V0.fail||h.userData.sold)return false;
 if(V0.scan){const S0=SCANV[V0.scan]||scanLoad(V0.scan);if(!S0.fail)return vilScanAttach(h,e,V0)}
 const V=V0.scan?(V0.fbV||(V0.fbV=Object.assign({},V0,{look:V0.fb}))):V0;if(!SOLD.src||SOLD.fail)return false;
 if(!soldAttach(h,e,{src:SOLD.src,skin:root=>vilSkin(root,V),fail:()=>{V0.fail=true},hScale:.93}))return false;const S0=h.userData.sold;S0.hero=false;S0.e=e;S0.vil=V;
 try{vilWeapon(S0.gun,V)}catch(err){console.warn('vilWeapon',err)}try{vilGear(h,S0,V)}catch(err){console.warn('vilGear',err)}return true}
// Paired exhaust plumes in one indexed mesh. Alternating expansion and compression
// cells share the boss root so the effect also follows scanned character swaps.
function exhaust110(o,s){
 const T=THREE,p=[],col=[],idx=[],rings=16,sides=8;
 for(const side of [-1,1]){
  const start=p.length/3;
  for(let i=0;i<=rings;i++){
   const f=i/rings,core=Math.pow(Math.abs(Math.cos(f*3.5*Math.PI)),4);
   const r=(1.16+1.52*core)*(1-f*.96);
   for(let j=0;j<sides;j++){
    const a=j*TAU/sides;
    p.push(-10-f*12+r*Math.cos(a),-29*f,side*9+r*Math.sin(a));
    const v=(1-f)*(.31+.69*core);
    col.push(v*.51,v*.83,v*1.4);
    if(i<rings){
     const k=start+i*sides+j,l=start+i*sides+(j+1)%sides;
     idx.push(k,l,k+sides,l,l+sides,k+sides)
    }
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);
 const mat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,vertexColors:true,blending:T.AdditiveBlending,side:T.DoubleSide});
 const flame=new T.Mesh(geo,mat);flame.name='Vex exhaust';flame.position.y=39*s;flame.scale.setScalar(s);
 o.add(flame);o.userData.jet110=flame
}
function throttle110(u,e,t,off){
 const jet=u.jet110;
 if(!jet)return;
 jet.visible=!e.cloak&&!e.dead&&!off;
 if(jet.visible)jet.scale.y=jet.scale.x*(reduceMotion?.83:(e.st==='strafe'?1.19:.81)+.052*Math.sin(t*24))
}
function vilBuild(g,e){const V=e.villain,C=VIL_LOOK[V.look],s=V.size;if(V.scan)scanLoad(V.scan);
 const h=v3Human2({suit:C.suit,armor:C.armor,helmet:C.helmet,glove:'#1a1715',boot:'#151311',skin:'#2a2420',pouch:C.armor,role:'boss',s});
 const ch=h.userData.chest,rf=new THREE.Group();rf.position.set(13*s,5.5*s,5*s);ch.add(rf);const gm=v3S('#16191c',{rough:.4,metal:.6});v3M(rf,'box',gm,14*s,3.6*s,2.8*s,1*s,0,0);v3M(rf,'cyl',gm,1.1*s,12*s,1.1*s,13*s,.6*s,0,[0,0,Math.PI/2]);
 const hd=h.userData.head;for(const z of[-1,1])v3P(hd,'sphs',C.eye,.9*s,.9*s,.9*s,5.6*s,4.4*s,z*1.9*s,{basic:true});
 h.userData.gun=rf;v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;g.userData.s=s;g.userData.vil=V;if(V.hover){g.userData.h=V.hover;g.userData.bob=3;if(e.type==="vex")exhaust110(g,s)}
 try{soldLoad();vilAttach(h,e)}catch(err){V.fail=true;console.warn('villain',err)}}
/* ---- top view ---- */
function vil2D(c,e,t,fl){const V=e.villain,C=VIL_LOOK[V.look],R=e.r,k=R/40,W='#fff';c.save();c.translate(e.x,e.y);if(e.cloak)c.globalAlpha=.16+Math.sin(t*20)*.05;
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(5,7,R*.9,R*.72,0,0,TAU);c.fill();
 if(V.hover){const a=.35+.2*Math.sin(t*18);c.fillStyle=`rgba(${V.look==='wolf'||V.look==='manta'?'111,216,255':'255,154,58'},${a})`;c.beginPath();c.ellipse(-R*.35,0,R*.35,R*.5,0,0,TAU);c.fill()}
 c.rotate(e.ang);c.scale(k,k);const wk=Math.sin(t*7+e.seed)*(hyp(e.vx,e.vy)>30?1:0),cape=C.cape;
 const F=col=>fl?W:col;c.lineJoin='round';
 // boots stepping
 c.fillStyle=F('#141210');for(const s of[-1,1]){c.beginPath();c.ellipse(4+wk*s*7,s*9,7,4.5,0,0,TAU);c.fill()}
 // cape or coat behind
 if(cape){c.fillStyle=F(cape);c.beginPath();c.moveTo(0,-23);const n=9;for(let i=0;i<=n;i++){const y=-25+50*i/n,x=-30-(i%2?6:0)-Math.sin(t*3+i)*2;c.lineTo(x,y)}c.lineTo(0,23);c.closePath();c.fill()}
 // back pieces
 if(V.look==='wolf'||V.look==='colonel'){const gc=V.look==='wolf'?'#6fd8ff':'#ff9a3a';for(const s of[-1,1]){c.fillStyle=F('#3d424b');rr(c,-22,s*9-5,12,10,4);c.fill();c.fillStyle=gc;c.globalAlpha*=.8;c.beginPath();c.arc(-24,s*9,3.5+Math.random()*1.5,0,TAU);c.fill();c.globalAlpha/=.8}
  if(V.look==='wolf'){c.fillStyle=F('#2a2d34');for(const s of[-1,1]){c.beginPath();c.moveTo(-14,s*8);c.lineTo(-30,s*34);c.lineTo(-20,s*36);c.lineTo(-8,s*12);c.fill()}}}
 // v65 scanned villains: wings, tails
 if(V.look==='manta'){c.fillStyle=F('#2a3460');for(const s of[-1,1]){c.beginPath();c.moveTo(-4,s*10);c.quadraticCurveTo(-10,s*44,-34,s*52);c.quadraticCurveTo(-22,s*30,-24,s*10);c.closePath();c.fill()}c.fillStyle=F('#dfe6f2');for(const s of[-1,1]){c.beginPath();c.moveTo(-14,s*18);c.quadraticCurveTo(-16,s*38,-30,s*46);c.lineTo(-22,s*20);c.closePath();c.fill()}}
 if(V.look==='kitsune'){for(let i=-1;i<=1;i++){c.fillStyle=F('#c8401a');c.beginPath();c.ellipse(-34,i*12+Math.sin(t*3+i)*3,17,7,i*.35,0,TAU);c.fill();c.fillStyle=F('#f2d8c8');c.beginPath();c.ellipse(-48,i*15+Math.sin(t*3+i)*3,6,4,i*.35,0,TAU);c.fill()}}
 if(V.look==='jackal'){c.fillStyle=F('#2a2420');c.beginPath();c.ellipse(-30,Math.sin(t*4)*3,14,5,0,0,TAU);c.fill();c.fillStyle=F('#d8c09a');c.beginPath();c.ellipse(-42,Math.sin(t*4)*3,5,4,0,0,TAU);c.fill()}
 // weapon
 const wc={ram:'#3a3836',wolf:'#2a2d34',condor:'#5a3a1e',reaper:'#b08d3a',colonel:'#2e3236',asura:'#3a2a1a',bush:'#2a2c2e',ibex:'#2a2420',kitsune:'#1a1214',manta:'#d9b45a',jackal:'#8a5a2a'}[V.look];c.strokeStyle=F(wc);c.lineWidth=V.look==='ram'||V.look==='colonel'?8:5;c.lineCap='round';c.beginPath();c.moveTo(-6,12);c.lineTo(38,12);c.stroke();
 if(V.look==='kitsune'){c.fillStyle=F('#2a1210');c.beginPath();c.moveTo(38,12);c.arc(38,12,13,-.9,.9);c.closePath();c.fill();c.fillStyle=F('#d8501e');c.beginPath();c.moveTo(38,12);c.arc(38,12,11,-.8,.8);c.closePath();c.fill()}
 if(V.look==='jackal'){c.fillStyle=F('#b07a3a');rr(c,34,4,9,16,2);c.fill()}
 if(V.look==='ibex'){c.fillStyle=F('#d9a21e');c.beginPath();c.arc(40,12,4,0,TAU);c.fill()}
 if(V.look==='condor'||V.look==='asura'){c.fillStyle=F(V.look==='condor'?'#e0b040':'#b8862e');c.beginPath();c.arc(40,12,7,0,TAU);c.fill();c.strokeStyle=F('#d9a640');c.lineWidth=3;for(let i=0;i<6;i++){const a=i*TAU/6;c.beginPath();c.moveTo(40,12);c.lineTo(40+Math.cos(a)*11,12+Math.sin(a)*11);c.stroke()}}
 if(e.mfl&&performance.now()-e.mfl<70){c.fillStyle='rgba(255,210,120,.9)';c.beginPath();c.arc(42,12,6,0,TAU);c.fill()}
 // torso, shoulders
 const tg=c.createLinearGradient(0,-16,0,16);tg.addColorStop(0,F(C.suit));tg.addColorStop(.5,F(C.body));tg.addColorStop(1,F(C.suit));c.fillStyle=tg;c.beginPath();c.ellipse(-2,0,13,19,0,0,TAU);c.fill();
 const pa=V.look==='wolf'?'#d9dde2':V.look==='condor'?'#f2f2ee':C.armor;c.fillStyle=F(pa);for(const s of[-1,1]){c.beginPath();c.ellipse(0,s*18,10,8,0,0,TAU);c.fill()}
 if(V.look==='ram'){c.fillStyle=F('#8a8680');for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6+i*6,s*24);c.lineTo(-3+i*6,s*31);c.lineTo(i*6,s*24);c.fill()}}
 if(V.look==='reaper'){c.fillStyle='#ff8a1f';for(let i=0;i<5;i++){c.beginPath();c.arc(8-i*2,-12+i*6,2.4,0,TAU);c.fill()}}
 if(V.look==='bush'){c.fillStyle='#ffb020';for(let i=0;i<4;i++){c.beginPath();c.arc(10,-9+i*6,1.8,0,TAU);c.fill()}}
 // head
 c.save();c.translate(3,0);
 switch(V.look){
  case'ram':c.fillStyle=F('#2c2a28');c.beginPath();c.arc(0,0,10,0,TAU);c.fill();c.strokeStyle=F('#cdbf9e');c.lineWidth=5;for(const s of[-1,1]){c.beginPath();c.arc(-2,s*12,6,s>0?-Math.PI*.9:Math.PI*.1,s>0?Math.PI*.6:Math.PI*1.6);c.stroke()}c.fillStyle='#ff2a14';c.fillRect(7,-6,3,12);break;
  case'wolf':c.fillStyle=F('#e8ecef');c.beginPath();c.arc(-1,0,9.5,0,TAU);c.fill();c.fillStyle=F('#c9ccd2');c.fillRect(5,-6,5,12);c.fillStyle='#7fe6ff';for(const s of[-1,1]){c.beginPath();c.arc(7,s*3.5,1.8,0,TAU);c.fill()}break;
  case'condor':c.fillStyle=F('#f0c850');for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(Math.cos(a+.18)*9,Math.sin(a+.18)*9);c.lineTo(Math.cos(a)*17,Math.sin(a)*17);c.lineTo(Math.cos(a-.18)*9,Math.sin(a-.18)*9);c.fill()}c.fillStyle=F('#e0b040');c.beginPath();c.arc(0,0,10,0,TAU);c.fill();c.fillStyle='#ffcf40';for(const s of[-1,1]){c.beginPath();c.arc(5,s*3.5,1.8,0,TAU);c.fill()}break;
  case'reaper':c.fillStyle=F('#141210');c.beginPath();c.ellipse(-2,0,12,11,0,0,TAU);c.fill();c.fillStyle='#ffb020';for(const s of[-1,1]){c.beginPath();c.arc(7,s*3.5,1.9,0,TAU);c.fill()}break;
  case'colonel':c.fillStyle=F('#3a3f3a');c.beginPath();c.arc(0,0,11,0,TAU);c.fill();c.fillStyle=F('#2a2a2a');c.beginPath();c.arc(10,0,4,0,TAU);c.fill();c.fillStyle='#7dff6a';for(const s of[-1,1]){c.beginPath();c.arc(6,s*4,2.4,0,TAU);c.fill()}break;
  case'asura':c.fillStyle=F('#a3241c');c.beginPath();c.arc(0,0,10,0,TAU);c.fill();c.fillStyle=F('#d9a640');c.beginPath();c.arc(-1,0,6,0,TAU);c.fill();c.fillStyle=F('#f4e2a0');c.beginPath();c.arc(-1,0,2.6,0,TAU);c.fill();c.fillStyle=F('#f2ecd8');for(const s of[-1,1]){c.beginPath();c.moveTo(8,s*4);c.lineTo(15,s*7);c.lineTo(9,s*1.5);c.fill()}c.fillStyle='#ff3a20';for(const s of[-1,1]){c.beginPath();c.arc(6,s*4,1.8,0,TAU);c.fill()}break;
  case'bush':c.fillStyle=F('#4f5254');c.beginPath();c.arc(0,0,10.5,0,TAU);c.fill();c.fillStyle=F('#6a6e70');c.beginPath();c.arc(-2,-2,6,0,TAU);c.fill();c.fillStyle='#ffb020';c.fillRect(8,-6,2.5,12);break;
  case'ibex':c.fillStyle=F('#6a5038');c.beginPath();c.arc(0,0,9.5,0,TAU);c.fill();c.fillStyle=F('#8a6a48');c.beginPath();c.ellipse(7,0,6,4.5,0,0,TAU);c.fill();c.strokeStyle=F('#3e3024');c.lineWidth=4.5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(2,s*5);c.quadraticCurveTo(-8,s*18,-22,s*10);c.stroke()}c.fillStyle='#ffcf40';for(const s of[-1,1]){c.beginPath();c.arc(6,s*3.5,1.6,0,TAU);c.fill()}break;
  case'kitsune':c.fillStyle=F('#1a1214');c.beginPath();c.arc(-1,0,10,0,TAU);c.fill();c.beginPath();c.arc(-9,0,5.5,0,TAU);c.fill();c.fillStyle=F('#d8501e');for(const s of[-1,1]){c.beginPath();c.moveTo(-2,s*6);c.lineTo(-6,s*16);c.lineTo(4,s*9);c.fill()}c.fillStyle=F('#f0d8c8');c.beginPath();c.ellipse(6,0,4,5,0,0,TAU);c.fill();break;
  case'manta':c.fillStyle=F('#e8ecf2');c.beginPath();c.arc(-2,0,10.5,0,TAU);c.fill();c.fillStyle=F('#7a4a30');c.beginPath();c.ellipse(6,0,4.5,5.5,0,0,TAU);c.fill();c.fillStyle='#7fe6ff';for(const s of[-1,1]){c.beginPath();c.arc(-10,s*12,2.2,0,TAU);c.fill()}break;
  case'jackal':c.fillStyle=F('#3a3026');c.beginPath();c.arc(-1,0,9,0,TAU);c.fill();c.fillStyle=F('#5a4a38');c.beginPath();c.ellipse(9,0,8,4.2,0,0,TAU);c.fill();c.fillStyle=F('#141210');c.beginPath();c.arc(16,0,1.8,0,TAU);c.fill();c.fillStyle=F('#3a3026');for(const s of[-1,1]){c.beginPath();c.moveTo(-3,s*5);c.lineTo(-10,s*15);c.lineTo(2,s*9);c.fill()}c.fillStyle='#ffcf40';for(const s of[-1,1]){c.beginPath();c.arc(5,s*3.4,1.6,0,TAU);c.fill()}break}
 c.restore();c.restore();
 if(e.type==='hammer'&&e.st==='dazed'){c.save();c.translate(e.x,e.y-R*1.3);for(let i=0;i<3;i++){const a=t*4+i*TAU/3;c.fillStyle='#ffd84a';c.beginPath();c.arc(Math.cos(a)*22,Math.sin(a)*7,4,0,TAU);c.fill()}c.restore()}}

function soldInGun(o,gun){while(o){if(o===gun)return true;o=o.parent}return false}
function soldInObj(o,p){while(o){if(o===p)return true;o=o.parent}return false}
function watchArc63(raise,reduced){
 const x=clamp(raise,0,1);
 return reduced?x:x*x*(3-2*x)
}
function soldPose(h){const S0=h.userData.sold;if(!S0)return;soldFlash(S0);if(S0.hero)drive73(S0,h.userData.bl,char541Finite(G&&G.t),h.id*.37,h===V3.hero?G?.tf?.raise:0);if(S0.face541&&S0.face541.length)char541FaceTick(S0.face541,char541Finite(G&&G.t),h.id*.37);const T=THREE,{B,rest,pr,br,dirs}=S0;for(const[b,q]of rest)b.quaternion.copy(q);if(S0.wy0!==undefined&&S0.P)S0.wrap.position.y=S0.wy0+(S0.P.position.y-S0.py0);h.updateMatrixWorld(true);
 const inv=h.getWorldQuaternion(S0.inv).invert();const hq=o=>soldHQ(o,inv,_q1);
 // Retargeting reads each next joint through getWorldPosition/Quaternion, which
 // refresh the ancestor chain. Hero IK then refreshes the entire hierarchy once.
 const refresh260=b=>S0.hero?b.updateWorldMatrix(false,false):b.updateMatrixWorld(true);
 const setHQ=(b,q)=>{const par=b.parent;const pq=soldHQ(par,inv,_q2);b.quaternion.copy(pq.invert().multiply(q));refresh260(b)};
 const pool=S0.q260||(S0.q260=Array.from({length:5},()=>new T.Quaternion()));let slot=0;
 const dl=(o,r0)=>pool[slot++].copy(hq(o)).multiply(_q3.copy(r0).invert());// proxy delta in hum space
 // hips follow the pelvis, spine shares the chest delta, head follows the head
 const dP=dl(S0.P,pr.pel);setHQ(B.hips,pool[3].copy(dP).multiply(br.hips));
 if(S0.spine.length){const dC=dl(S0.CH,pr.ch);const n=S0.spine.length;S0.spine.forEach((b,i)=>{const w=(i+1)/n;const q=pool[3].copy(dP).slerp(dC,w);setHQ(b,q.multiply(br.sp[i]))})}
 if(B.head&&S0.HD){
  const head63=dl(S0.HD,pr.hd);
  // Follow the eyes with a smaller nod. Start from this frame's proxy every time.
  if(h===V3.hero&&!reduceMotion&&G?.tf?.raise>.001){
   const aim63=watchArc63(G.tf.raise,false);
   head63.premultiply(pool[4].setFromAxisAngle(_v1.set(0,0,1),-.153*aim63));
   head63.premultiply(pool[4].setFromAxisAngle(_v1.set(0,1,0),.127*aim63));
  }
  setHQ(B.head,head63.multiply(br.hd))
 }
 // limbs: swing each bone so its direction matches the proxy segment
 for(let di=0;di<dirs.length;di++){if(S0.keepArms&&di>=4&&di<8)continue;const[b,c,pa,pb]=dirs[di];_v1.setFromMatrixPosition(pa.matrixWorld);_v2.setFromMatrixPosition(pb.matrixWorld);_v3.subVectors(_v2,_v1).normalize();
  /* scanned hero: calmer, grounded stride (the proxy gait is tuned for small soldiers; on the long coat it kicked the heel up) */ if(S0.calm&&di<4){const k=lerp(di%2?.42:.6,1,clamp(S0.cr||0,0,1));_v3.multiplyScalar(k);_v3.y-=1-k;_v3.normalize()}// One refresh up the child chain includes its parent bone. Reuse the same matrices
  // for both world rotations. Preserve non-chain retargets for custom rigs.
  c.getWorldPosition(_v2);
  if(c.parent===b)_v1.setFromMatrixPosition(b.matrixWorld);else b.getWorldPosition(_v1);
  _v4.subVectors(_v2,_v1).normalize();if(_v4.lengthSq()<.5||_v3.lengthSq()<.5)continue;
  const sw=_q1.setFromUnitVectors(_v4,_v3);b.matrixWorld.decompose(_v1,_q2,_v2);
  const nw=pool[3].copy(sw).multiply(_q2);
  b.parent.matrixWorld.decompose(_v1,pool[4],_v2);const pw=pool[4];b.quaternion.copy(pw.invert().multiply(nw));refresh260(b)}
 if(S0.vil)try{vilLife(h,S0)}catch(e){if(!S0.vlErr){S0.vlErr=1;console.warn('vilLife',e)}}
 /* 153 */if(typeof plant153==='function')try{plant153(h,S0)}catch(e){if(!S0.plErr){S0.plErr=1;console.warn('plant153',e)}}
 // feet/hands keep the proxy's foot/hand delta for ground contact
 if(S0.fall153){h.updateMatrixWorld(true);return}
 if(S0.fox65){h.updateMatrixWorld(true);return}
 if(!S0.hero){if(!S0.keepArms)try{soldHands(S0)}catch(_){}try{soldMuzzle(S0)}catch(_){}}else if(G&&G.fv&&!G.fv.done){/* footvolley: no hands on a weapon */if(S0.gun&&S0.gun.visible){S0.gun.visible=false;S0.fvHid=1}}else try{if(S0.fvHid&&S0.gun){S0.gun.visible=true;S0.fvHid=0}heroWeapons(S0);heroIK(h,S0)}catch(e){if(!S0.ikErr){S0.ikErr=1;console.warn('heroIK',e)}}}
/* v77 living villains: the scanned bosses keep their sculpted arm pose (props, sleeves), which made them march like robots.
   On top of the proxy gait they now get (all eased, all in world space so any rig orientation works):
   - arm swing counter to the legs, driven by the opposite thigh's actual swing, elbows flexing more on the back swing
   - breathing: shoulders and chest rise and settle; a slow weight shift side to side when standing
   - head and upper chest turning to track the player, limited and lagging like a real neck
   - a lean into the stride with speed. Bosses are also posed every frame (no distance LOD), so the motion stays smooth. */
function vilLife(h,S0){const T=THREE,B=S0.B,now=performance.now()/1000,dt=Math.min(.1,Math.max(.001,now-(S0.vlT||now-.016)));S0.vlT=now;
 const up=_v4.set(0,1,0),rotW=(b,q)=>{if(!b)return;const wq=b.getWorldQuaternion(new T.Quaternion());const nw=q.clone().multiply(wq);const pw=b.parent.getWorldQuaternion(new T.Quaternion());b.quaternion.copy(pw.invert().multiply(nw));b.updateMatrixWorld(true)};
 // speed (smoothed) from the root's travel
 const wp=h.getWorldPosition(new T.Vector3());if(!S0.vlP)S0.vlP=wp.clone();const sp=Math.hypot(wp.x-S0.vlP.x,wp.z-S0.vlP.z)/dt;S0.vlP.copy(wp);S0.vlS=lerp(S0.vlS||0,Math.min(sp,600),1-Math.exp(-dt*5));const sc=(h.userData.s||1),run=clamp(S0.vlS/(160*sc),0,1);
 // body yaw (from the dyn object) -> forward and lateral axes
 const o=V3.dyn&&S0.e&&V3.dyn.get(S0.e),yaw=o&&o.userData.yaw!=null?o.userData.yaw:(S0.e?S0.e.ang||0:0),fw=new T.Vector3(Math.cos(yaw),0,Math.sin(yaw)),lat=new T.Vector3().crossVectors(up,fw).normalize();
 // breathing + idle weight shift
 const br=Math.sin(now*char54Profile(h.userData.characterRole)[0]+(S0.e?S0.e.x*.01:0)),idle=1-run;const chest=S0.spine.length?S0.spine[S0.spine.length-1]:null;
 rotW(chest,new T.Quaternion().setFromAxisAngle(lat,-.025*br*(.4+idle)));rotW(B.hips,new T.Quaternion().setFromAxisAngle(fw,.035*Math.sin(now*.55)*idle));
 // lean into the stride
 if(S0.spine.length)rotW(S0.spine[0],new T.Quaternion().setFromAxisAngle(lat,.09*run));
 // head + upper chest track the player
 const P=G&&G.P;if(P&&S0.e){let d=Math.atan2(P.y-S0.e.y,P.x-S0.e.x)-yaw;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;d=clamp(d,-.95,.95);S0.vlH=angLerp(S0.vlH||0,d,1-Math.exp(-dt*3.2));
  rotW(chest,new T.Quaternion().setFromAxisAngle(up,-S0.vlH*.3));rotW(B.head,new T.Quaternion().setFromAxisAngle(up,-S0.vlH*.55))}
 // arms swing against the legs
 const dirs=S0.dirs;if(!S0.keepArms||!dirs||dirs.length<4)return;const th=(di)=>{const[b,c]=dirs[di];b.getWorldPosition(_v1);c.getWorldPosition(_v2);return _v2.clone().sub(_v1).normalize()};
 const tL=th(0),tR=th(2),A=[[S0.armL,tR,1],[S0.armR,tL,-1]];
 for(const[arm,t,sd]of A){if(!arm||!arm.ua)continue;const swing=clamp(t.dot(fw),-.8,.8)*(.55+.25*run),ax=lat;const ang=swing*.85+(.04+.03*br)*idle*sd*0;
  rotW(arm.ua,new T.Quaternion().setFromAxisAngle(ax,-ang));if(arm.fa)rotW(arm.fa,new T.Quaternion().setFromAxisAngle(ax,-Math.max(0,-swing)*.5-.06*run));
  // shoulders rise with the breath
  rotW(arm.ua,new T.Quaternion().setFromAxisAngle(fw,sd*.018*br))}}
/* v71 two-handed grip: both hands are placed on the weapon (right on the grip, left on the fore-end or cupping the pistol grip),
   then each arm is solved with two-bone IK (elbows hang down and out), and the weapon is aimed along the camera pitch.
   Recoil kicks the weapon back and up, reloads tip it down with the support hand at the magazine, sprinting lowers it. */
const _hik={a:null};const HIK_TW=-1.5;
function hikArm(ch,T,pole){const v=_hik,Sh=v.s.setFromMatrixPosition(ch.ua.matrixWorld),E0=v.e.setFromMatrixPosition(ch.fa.matrixWorld),H0=v.h.setFromMatrixPosition(ch.ha.matrixWorld);
 const a=Sh.distanceTo(E0),b=E0.distanceTo(H0);if(!Number.isFinite(a+b)||a<1e-3||b<1e-3)return;const D=v.d.subVectors(T,Sh);let L=D.length();if(!Number.isFinite(L)||L<1e-4)return;const n=D.multiplyScalar(1/L);L=clamp(L,Math.abs(a-b)+.01,a+b-.01);
 const ca=clamp((a*a+L*L-b*b)/(2*a*L),-1,1),sa=Math.sqrt(1-ca*ca);const m=v.m.copy(pole).addScaledVector(n,-pole.dot(n));if(m.lengthSq()<1e-6){m.set(Math.abs(n.y)>.9?1:0,Math.abs(n.y)>.9?0:-1,0);m.addScaledVector(n,-m.dot(n))}m.normalize();
 const E=v.E.copy(Sh).addScaledVector(n,a*ca).addScaledVector(m,a*sa),Tt=v.T.copy(Sh).addScaledVector(n,L);
 const swing=(bn,from,to,tgt)=>{const cur=v.c.subVectors(to,from).normalize(),want=v.w.subVectors(tgt,from).normalize();const sw=v.q.setFromUnitVectors(cur,want);// The chain is current on entry and refreshed after every upper bone swing.
  // Avoid climbing back to the scene twice per bone. Keep scratch distinct from targets.
  bn.matrixWorld.decompose(v.pos67,v.q2,v.scale67);
  bn.parent.matrixWorld.decompose(v.pos67,v.q4,v.scale67);
  const nw=v.q3.copy(sw).multiply(v.q2),pw=v.q4;bn.quaternion.copy(pw.invert().multiply(nw));bn.updateMatrixWorld(true)};
 swing(ch.ua,Sh,E0,E);const E1=v.e.setFromMatrixPosition(ch.fa.matrixWorld),H1=v.h.setFromMatrixPosition(ch.ha.matrixWorld);swing(ch.fa,E1,H1,Tt)}
// Follow the insert origin in hero space while it leaves the fixed magazine housing.
// Close the gap to the moving insert during contact, then ease back onto the fore-end.
function follow128(dt,kick,p){
 const contact=ramp154(p,.13,.26)*(1-ramp154(p,.73,.92));
 const rate=kick>.08?64:36;
 return 1-Math.exp(-Math.max(0,dt)*rate)*(1-contact)
}
function grip155(h,gun,k,target,progress,tmp){
 const model=gun.userData.hw?.[k],node=model?.userData.insert154?.node;
 if(!model?.visible||!node?.visible)return false;
 const mix=ramp154(progress,.12,.24)*(1-ramp154(progress,.76,.93));
 if(!(mix>0))return false;
 node.getWorldPosition(tmp);h.worldToLocal(tmp);
 target[0]+=mix*(tmp.x-target[0]);target[1]+=mix*(tmp.y-target[1]);target[2]+=mix*(tmp.z-1.2-target[2]);
 // Outward arc clears the receiver on the approach and the return. Zero at contact.
 if(!reduceMotion&&!S.set.batt){
  const clearance51=mix*(1-mix)*4;
  target[0]+=clearance51*(progress<.5?-1.1:1.6);
  target[1]-=1.8*clearance51;target[2]-=2.35*clearance51
 }
 return true
}
function heroIK(h,S0){const T=THREE,g=G,P=g&&g.P;if(!P||!S0.armL||!S0.armR||!S0.armR.ha||!S0.armL.ha)return;if(!_hik.a){_hik.a=1;for(const k of['s','e','h','d','m','E','T','c','w','x','y','z','u','pos67','scale67'])_hik[k]=new T.Vector3();for(const k of['q','q2','q3','q4','q5'])_hik[k]=new T.Quaternion()}
 const v=_hik,dt=char54Dt(V3.dt)||.016,k=P.weapon,wr=curW(P),pistol=k==='darts'||!!(WPN[k]&&WPN[k].relic),wh=handling68View(g),rk=clamp(wh?wh.kick:V3.recoil||0,0,1.4),hm=h.userData.mo;
 if(h===V3.hero)ground270(g,h,S0,dt);
 h.updateMatrixWorld(true);const hq=h.getWorldQuaternion(v.q5),toW=(x,y,z,o)=>o.set(x,y,z).applyMatrix4(h.matrixWorld),dirW=(x,y,z,o)=>o.set(x,y,z).applyQuaternion(hq);
 const local63=S0.local63||(S0.local63={inv:new T.Matrix4(),rs:new T.Vector3(),ls:new T.Vector3(),elbow:new T.Vector3(),hand:new T.Vector3()});
 local63.inv.copy(h.matrixWorld).invert();
 const loc=(o,out=new T.Vector3())=>out.setFromMatrixPosition(o.matrixWorld).applyMatrix4(local63.inv);
 const RS=loc(S0.armR.ua,local63.rs),LS=loc(S0.armL.ua,local63.ls);
 const elbow63=loc(S0.armR.fa,local63.elbow);
 const A=RS.distanceTo(elbow63)+elbow63.distanceTo(loc(S0.armR.ha,local63.hand));
 // aim pitch, recoil climb, reload tilt, sprint carry (all smoothed)
 if(h===V3.hero)carry270(g,S0,hm,dt);else S0.sp=S0.cover270=0;
 const rl=wh?wh.reloadPose:P.reloadT>0&&wr.rl?Math.sin(clamp(1-P.reloadT/wr.rl,0,1)*Math.PI):0;S0.rl=(S0.rl||0)+(rl-(S0.rl||0))*(1-Math.exp(-dt*12));
 const pt=clamp(g.pitch||0,-.75,.75);S0.ap=S0.ap===undefined?pt:S0.ap+(pt-S0.ap)*(1-Math.exp(-dt*14));
 const lift230=reduceMotion||S.set.shake===false?0:burst132(wh,g.t);
 // Damp the carry and lose all breathing drift while aiming or firing.
 const rest41=reduceMotion||S.set.batt||rk>.01||P.fireHeld59||P.reloadT>0||P.climb||g.tf?.raise>0?0:
  (1-clamp((V3.ads||0)*5,0,1))*(1-clamp((hm?.spd||0)/85,0,1));
 S0.sway41=(S0.sway41||0)+(rest41-(S0.sway41||0))*(1-Math.exp(-dt*9));
 const breath41=rest41*S0.sway41*(.008*Math.sin(g.t*1.9)+.002*Math.sin(g.t*3.8+.3));
 const th=S0.ap+breath41+lift230*.047+rk*(pistol?.16:.09)-S0.rl*.55-S0.sp*.62-S0.cover270*.31-(wh?.equipPose||0)*.23,c=Math.cos(th),sn=Math.sin(th);const d=[c,sn,0],up=[-sn,c,0];
 const pt3=(b,f,u,r)=>[b.x+d[0]*f+up[0]*u,b.y+d[1]*f+up[1]*u,b.z+r];const kick=-A*(.07*rk+(k==='shotgun'||k==='launcher'?.034:.024)*lift230+.085*S0.cover270);let RH,LH,G0;
 /* 6.8: in third person the hands carry the weapon out on the right-shoulder line (instead of the chest centre), so the over-the-shoulder camera sees the barrel and the shot leaving it */
 const tpK=viewMode()==='tp'&&!g.snipe?1:0;S0.tpK=(S0.tpK??tpK)+(tpK-(S0.tpK??tpK))*(1-Math.exp(-dt*8));
 if(pistol){const C={x:(RS.x+LS.x)/2,y:(RS.y+LS.y)/2,z:(RS.z+LS.z)/2+((RS.z-LS.z)/2+A*.16)*S0.tpK};const reach=A*(.8-S0.sp*.25)+kick;RH=pt3(C,reach,-A*.1,A*.05);LH=pt3(C,reach-A*.03,-A*.15,A*.0);G0=RH}
 else{const K={x:RS.x+A*.04,y:RS.y-A*.1,z:RS.z-A*.34+A*.48*S0.tpK};RH=pt3(K,A*.47+kick,-A*.1,0);const fe=(k==='launcher'?.6:k==='smg'?.6:.72);LH=pt3(K,A*fe+kick,-A*.05,-A*.04);G0=RH}
 if(S0.rl>.02){const mw=pt3({x:RH[0],y:RH[1],z:RH[2]},A*.04,-A*.16,-A*.03);for(let i=0;i<3;i++)LH[i]=lerp(LH[i],mw[i],S0.rl)}
 // Keep the palm anchors authoritative. Rotate only the elbow planes.
 const flex42=reduceMotion||S.set.batt?0:1;
 const tuck42=flex42*(.21*S0.sp+.16*S0.cover270);
 const load42=flex42*S0.rl;
 const flare42=flex42*lift230;
 const support42=-.75+tuck42+.29*load42-.10*flare42;
 const trigger42=.75-tuck42+.18*flare42+.09*load42;
 hikArm(S0.armR,toW(RH[0],RH[1],RH[2],v.x),dirW(-.25-.12*flare42,-1,trigger42,v.y).normalize());hikArm(S0.armL,toW(LH[0],LH[1],LH[2],v.x),dirW(-.25+.20*load42,-1,support42,v.y).normalize());
 // weapon in the right hand, aimed along th
 const gun=S0.gun;if(!gun||!gun.parent)return;const cfg=HW.cfg[k]||HW.cfg.darts,L=cfg.L;
 const hw=v.z.setFromMatrixPosition(S0.armR.ha.matrixWorld);h.worldToLocal(hw);/* v78: the grip sits IN the fist (the receiver rides above the hand, not below it) */const gl=pistol?0:4.5,gx=hw.x+d[0]*A*.05-up[0]*A*.01+up[0]*gl,gy=hw.y+d[1]*A*.05-up[1]*A*.01+A*.035+up[1]*gl,gz=hw.z;
 toW(gx-d[0]*L*cfg.x*.55,gy-d[1]*L*cfg.x*.55,gz,v.x);gun.parent.worldToLocal(v.x);gun.position.copy(v.x);
 const qa=v.q.setFromAxisAngle(v.y.set(0,0,1),th),qw=v.q2.copy(hq).multiply(qa),pq=gun.parent.getWorldQuaternion(v.q3);gun.quaternion.copy(pq.invert().multiply(qw));
 if(!reduceMotion&&!S.set.batt&&S.set.shake!==false){
  const roll69=cant69(k,wh,g.t);
  if(roll69)gun.rotateX(roll69)
 }
 const progress155=wh?.loading?wh.progress:P.reloadT>0&&wr.rl?1-P.reloadT/wr.rl:0;
 if(pistol&&grip155(h,gun,k,LH,progress155,v.u)){
  hikArm(S0.armL,toW(LH[0],LH[1],LH[2],v.x),dirW(-.25+.20*load42,-1,support42,v.y).normalize())
 }
 // v78: support hand ON the weapon - re-solve the left arm to the real fore-end of the model now in the right hand (each weapon has its own),
 // then turn the hand so the palm cups the fore-end instead of hovering flat over it
 if(!pistol){const fo={smg:.72,shotgun:.7,launcher:.62}[k],hm=HW.m[k];if(fo&&hm){const gb=hm.g.boundingBox||(hm.g.computeBoundingBox(),hm.g.boundingBox),Hh=Math.max(.05,-gb.min.y);const ox=gx-d[0]*L*cfg.x*.55,oy=gy-d[1]*L*cfg.x*.55,lx=L*(cfg.x-.5+fo)-5,ly=L*cfg.y-Hh*L*.5-2.5;const F=[ox+d[0]*lx+up[0]*ly,oy+d[1]*lx+up[1]*ly,gz-2];
  const source230=gun.userData.hw?.[k];
  if(anchor230(source230,k,v.u,true,reduceMotion?0:pump230(wh,g.t))){
   h.worldToLocal(v.u);F[0]=v.u.x-d[0]*2.4;F[1]=v.u.y-1.8-d[1]*2.4;F[2]=v.u.z-1.4
  }
  if(S0.rl>.02){const mw=pt3({x:RH[0],y:RH[1],z:RH[2]},A*.04,-A*.16,-A*.03);for(let i=0;i<3;i++)F[i]=lerp(F[i],mw[i],S0.rl)}
  grip155(h,gun,k,F,progress155,v.u);
  /* ease the hand between frames so it never snaps when the weapon or pose changes */const sf=S0.lhF||(S0.lhF=F.slice()),kk=S0.gripKey230===k?follow128(dt,rk,progress155):1;S0.gripKey230=k;for(let i=0;i<3;i++)sf[i]+=(F[i]-sf[i])*kk;
  hikArm(S0.armL,toW(sf[0],sf[1],sf[2],v.x),dirW(-.25+.20*load42,-1,support42,v.y).normalize());
  const tw=(window.__QA&&window.__twist!=null?window.__twist:HIK_TW)*(1-S0.rl);if(tw){const ha=S0.armL.ha,fa=S0.armL.fa,e0=v.s.setFromMatrixPosition(fa.matrixWorld),h0=v.e.setFromMatrixPosition(ha.matrixWorld),ax=v.d.subVectors(h0,e0).normalize();
   const wq=ha.getWorldQuaternion(v.q),rq=v.q2.setFromAxisAngle(ax,tw),nq=v.q3.copy(rq).multiply(wq),pq=ha.parent.getWorldQuaternion(v.q4);ha.quaternion.copy(pq.invert().multiply(nq));ha.updateMatrixWorld(true)}}}
 // Follow the watch around the weapon. Ease to zero speed at either end.
 if(h===V3.hero&&g.tf?.raise>.001){
  const reach63=watchArc63(g.tf.raise,reduceMotion);
  const curve63=reduceMotion?0:4*reach63*(1-reach63);
  const wrist63=v.u.setFromMatrixPosition(S0.armL.ha.matrixWorld);
  wrist63.lerp(toW(16,64,-5,v.w),reach63);
  if(curve63)wrist63.add(dirW(4.5,-1.4,-5.2,v.x).multiplyScalar(curve63));
  hikArm(S0.armL,wrist63,dirW(-.6,-1,-.4,v.y).normalize())
 }
 // muzzle point for the third-person flash
 S0.muz=S0.muz||new T.Vector3();gun.updateWorldMatrix(true,true);const mesh=gun.userData.hw&&gun.userData.hw[k];if(mesh&&mesh.visible&&mesh.geometry.boundingBox){const bb=mesh.geometry.boundingBox;S0.muz.set(bb.max.x,bb.max.y-(bb.max.y-bb.min.y)*.18,0);mesh.localToWorld(S0.muz)}else{toW(gx+d[0]*L*(cfg.x*.45+.5),gy+d[1]*L*(cfg.x*.45+.5)+up[1]*L*cfg.y*.4,gz,S0.muz)}S0.port230=S0.port230||new T.Vector3();S0.portKey230=anchor230(mesh,k,S0.port230)?k:null;S0.muzKey=k;S0.muzGame=g;S0.muzT=g.t;S0.muzEra=g.tf?.era??null;S0.muzD=S0.muzD||new T.Vector3();dirW(d[0],d[1],0,S0.muzD)}
function soldFrame(){if(!SOLD.list.size||window.__noSoldPose)return;const cp=V3.cam&&V3.cam.getWorldPosition?V3.cam.getWorldPosition(SOLD.cp||(SOLD.cp=new THREE.Vector3())):null;SOLD.fn=(SOLD.fn||0)+1;for(const h of SOLD.list){if(!h.parent||!soldRooted(h)){SOLD.list.delete(h);soldGearFree(h.userData.sold);continue}if(cp&&h.userData.posed){const me=h.matrixWorld.elements,d=Math.hypot(me[12]-cp.x,me[14]-cp.z),k=cadence300(h.userData.sold,d,h===V3.hero||h.userData.sold.vil||h.userData.sold.e?.boss||h.userData.sold.e?.flash>0||HIT240.has(h.userData.sold.e),PERF70.pressure,S.set.batt);if(k>1&&(SOLD.fn+h.id)%k)continue}if(h===V3.hero&&!V3.hero.visible)continue;h.userData.posed=1;if(cp&&h.userData.sold.gear)soldGearLod(h,cp);try{soldPose(h)}catch(e){SOLD.list.delete(h);console.warn('soldPose',e)}}}
function soldRooted(o){while(o.parent)o=o.parent;return o===V3.scene}
/* ---------- v24: weapon workshop (per-weapon mods) + weapon finishes ---------- */
const WMOD=[{id:'p',name:'Power',desc:'+15% damage',max:3,cost:ECON.wmod.p},{id:'c',name:'Extended mag',desc:'+25% magazine',max:2,cost:ECON.wmod.c},{id:'h',name:'Handling',desc:'−12% reload · −15% spread',max:3,cost:ECON.wmod.h}];
const WMOD_W=['darts','smg','shotgun','launcher'];
const VMSKINS=[{id:'stock',name:'Hazard Yellow',hint:'Standard issue'},
 {id:'tidalgun',name:'Tidal Alloy',col:[.06,.85,.92],metal:1,hint:'Free field finish'},
 {id:'flaregun',name:'Solar Copper',col:[1,.36,.09],metal:1,need:()=>rank152()>=2,hint:'Fit 2 mod levels'},
 {id:'riftgun',name:'Violet Chrome',col:[.63,.25,1],metal:1,need:()=>rank152()>=5,hint:'Fit 5 mod levels'},
 {id:'arctic',name:'Arctic White',col:[.82,.88,.95],need:()=>clearedN()>=6,hint:'Clear 6 missions'},
 {id:'jungle',name:'Jungle Camo',col:[.3,.42,.18],need:()=>clearedN()>=12,hint:'Clear 12 missions'},
 {id:'midnight',name:'Midnight',col:[.13,.15,.22],need:()=>bossesN()>=2,hint:'Defeat 2 bosses'},
 {id:'crimson',name:'Crimson Fang',col:[.62,.08,.07],need:()=>(S.stats.kills||0)>=300,hint:'300 takedowns'},
 {id:'gold',name:'24K Gold',col:[1,.72,.26],metal:1,need:()=>bossesN()>=4,hint:'Defeat every boss'}];
function clearedN(){return Object.keys(S.cleared||{}).length}
function bossesN(){return M.filter(m=>m.kind==='Boss'&&S.cleared[m.id]).length}
function wmS(){return S.wm||(S.wm={})}
const WMC={};
function wmodW(k){const b=WPN[k];if(!b||k==='sniper')return b;const m=wmS()[k]||{};const key=k+(m.p||0)+(m.c||0)+(m.h||0);if(WMC[key])return WMC[key];
 return WMC[key]=stats153(b,m)}
function stats153(b,m){const w=Object.assign({},b);w.dmg=b.dmg*(1+.15*(m.p||0));if(b.mag)w.mag=Math.round(b.mag*(1+.25*(m.c||0)));w.rl=b.rl*(1-.12*(m.h||0));w.spr=b.spr*(1-.15*(m.h||0));return w}
function wmLevel(k){const m=wmS()[k]||{};return(m.p||0)+(m.c||0)+(m.h||0)}
function skinOf(){return VMSKINS.find(s=>s.id===S.vmSkin&&(!s.need||s.need()))||VMSKINS[0]}
function workshopHTML(view){const ws=wmS();
 const cards=WMOD_W.map(k=>{const w=WPN[k],m=ws[k]||{},tot=WMOD.reduce((a,u)=>a+u.max,0);
  return`<div class="card wshop"><div class="row"><h4><svg viewBox="0 0 22 22" width="22" height="22" style="vertical-align:-5px;margin-right:6px"><path d="${w.icon}" fill="currentColor"/></svg>${esc(w.name)}</h4><span class="tagpill ${wmLevel(k)>=tot?'on':''}">MK ${1+wmLevel(k)}</span></div>
  ${WMOD.map(u=>{const l=m[u.id]||0,max=l>=u.max,c=max?0:u.cost[l];return`<div class="row wmrow"><span class="wmn">${u.name} <small>${u.desc}</small></span><span class="pips">${Array.from({length:u.max},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span><button class="btn sm ${!max&&S.scrap>=c?'primary':''}" data-wm="${k}:${u.id}" ${max||S.scrap<c?'disabled':''}>${max?'Max':'<span class="scrap"><i></i>'+c+'</span>'}</button></div>`}).join('')}</div>`}).join('');
 const cur=skinOf().id;const skins=VMSKINS.map(s=>{const ok=!s.need||s.need(),on=cur===s.id,c=s.col?`rgb(${s.col.map(v=>Math.round(Math.min(1,v)*255)).join(',')})`:'#f2c21b';
  return`<button class="skin ${on?'on':''}" data-skin="${s.id}" ${ok?'':'disabled'} title="${esc(s.hint)}"><i style="background:${c}${s.metal?';box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)':''}"></i><b>${esc(s.name)}</b><small>${ok?(on?'Equipped':'Tap to equip'):esc(s.hint)}</small></button>`}).join('');
 const hcur=hskinOf().id;const hsk=HSKINS.map(s=>{const ok=!s.need||s.need(),on=hcur===s.id;return`<button class="skin hskin ${on?'on':''}" data-hskin="${s.id}" ${ok?'':'disabled'} title="${esc(s.hint)}"><img src="${s.img}" alt="" loading="lazy" decoding="async"><b>${esc(s.name)}</b><small>${ok?(on?'Equipped':'Tap to equip'):'🔒 '+esc(s.hint)+(s.prog?' '+esc(s.prog().join(' / ')):'')}</small></button>`}).join('');
 if(view==='skins')return `<div class="act"><h3><span>HERO</span>MerfShark skins</h3><div class="skins">${hsk}</div></div><div class="act"><h3><span>FINISH</span>Weapon finishes</h3><div class="skins">${skins}</div></div>`;
 return`<div class="act"><h3><span>HERO</span>MerfShark skins</h3><div class="skins">${hsk}</div></div><div class="act"><h3><span>WORKSHOP</span>Weapon mods</h3><div class="grid2">${cards}</div></div><div class="act"><h3><span>FINISH</span>Weapon finishes</h3><div class="skins">${skins}</div></div>`}
function wmClick(d){if(d.sclaim!==undefined){sancClaim(d.sclaim);renderHub();return true}if(d.wm){const[k,id]=d.wm.split(':');const u=WMOD.find(x=>x.id===id),ws=wmS(),m=ws[k]||(ws[k]={}),l=m[id]||0;if(u&&l<u.max&&S.scrap>=u.cost[l]){S.scrap-=u.cost[l];m[id]=l+1;persist();A.sfx('buy');if(G&&G.P)hudCache.wbar=null}renderHub();return true}
 if(d.hskin){const s=HSKINS.find(x=>x.id===d.hskin);if(s&&(!s.need||s.need())){S.heroSkin=s.id;persist();A.sfx('ui')}renderHub();return true}
 if(d.skin){const s=VMSKINS.find(x=>x.id===d.skin);if(s&&(!s.need||s.need())){S.vmSkin=s.id;persist();A.sfx('ui');pvmSkinApply()}renderHub();return true}return false}
function skinsNew(){const seen=S.skinSeen||(S.skinSeen=[]);const out=[];for(const s of VMSKINS)if(s.need&&s.need()&&!seen.includes(s.id)){seen.push(s.id);out.push(s)}return out}
// recolor the yellow body panels of the photo viewmodels
const PVMSK={u:null};
function pvmSkinU(){if(PVMSK.u)return PVMSK.u;PVMSK.u={uSkin:{value:new THREE.Color(1,1,1)},uSkinOn:{value:0},uMetal:{value:0}};const sk=skinOf();if(sk.col)PVMSK.u.uSkin.value.setRGB(...sk.col);PVMSK.u.uSkinOn.value=sk.col?1:0;PVMSK.u.uMetal.value=sk.metal?1:0;return PVMSK.u}
function pvmSkinApply(){if(typeof PVM!=='undefined'&&PVM.meshes){for(const k in PVM.meshes){const entry=PVM.meshes[k],m=entry&&entry.m;if(m){if(m.parent)m.parent.remove(m);m.geometry.dispose();m.material.dispose()}}for(const k in PVM.maps){const a=PVM.maps[k];for(const key of ["base","normal","emis","finish154"])if(a[key])a[key].dispose()}PVM.meshes={};PVM.maps={}}const U=PVMSK.u;if(!U)return;const s=skinOf();if(!s.col){U.uSkinOn.value=0;return}U.uSkin.value.setRGB(s.col[0],s.col[1],s.col[2]);U.uSkinOn.value=1;U.uMetal.value=s.metal?1:0}
function pvmSkinMat(mat){const U=pvmSkinU();const prev=mat.onBeforeCompile;mat.onBeforeCompile=(sh,r)=>{prev&&prev.call(mat,sh,r);Object.assign(sh.uniforms,U);
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSkin;uniform float uSkinOn,uMetal;').replace('#include <map_fragment>',`#include <map_fragment>
 {vec3 c=diffuseColor.rgb;float yel=smoothstep(.06,.22,min(c.r,c.g)-c.b)*(1.-smoothstep(.15,.5,abs(c.r-c.g)/max(c.r,.02)));float lum=dot(c,vec3(.3,.59,.11));vec3 nc=uSkin*clamp(lum*1.9,0.,1.6);diffuseColor.rgb=mix(c,nc,yel*uSkinOn);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.22,uMetal*uSkinOn);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=mix(metalnessFactor,.85,uMetal*uSkinOn);')};
 mat.customProgramCacheKey=()=>'pvm-skin';return surface73(mat,'gun')}
/* ---------- v25: animal sanctuary, soldier materials (detail normals, theatre camo, hit flash), sharpening ---------- */
const SANC_NAME={turtle:'Sea Turtle',panther:'Black Panther',fawn:'Fawn',falcon:'Falcon',scoutdrone:'Scout Drone',fish:'Reef Fish',camel:'Camel',cat:'Wildcat',horse:'Wild Horse',jaguar:'Jaguar',kangaroo:'Kangaroo',penguin:'Penguin',sheep:'Mountain Sheep',zebra:'Zebra'};
const SANC_GOALS=[{n:3,scrap:120},{n:6,scrap:250},{n:10,scrap:400}];
function sancS(){return S.sanc||(S.sanc={})}
function sancAdd(sp){if(!sp)return;const s=sancS();s[sp]=(s[sp]||0)+1}
function sancList(){const out=[];for(const m of M){const has=(m.stages||[]).some(st=>(st||[]).some(o=>o&&o.t==='rescue'));if(!has)continue;const sp=m.sp||SPECIES[m.id]||'fish';if(sp==='scoutdrone')continue;if(!out.includes(sp))out.push(sp)}return out}
function sanctuaryTab(){const L=sancList(),s=sancS(),got=L.filter(k=>s[k]),tot=Object.values(s).reduce((a,b)=>a+b,0),cl=S.sancClaim||[];
 const where=sp=>{const i=M.findIndex(m=>(m.sp||SPECIES[m.id])===sp);return i<0?'':i<SN?'Training '+(i+1):(CONT[M[i].cont]?CONT[M[i].cont].name:'World')};
 const goals=SANC_GOALS.filter(q=>q.n<=L.length).map((q,i)=>{const ok=got.length>=q.n,done=cl.includes(i);return`<div class="sgoal ${ok?'ok':''}"><b>${q.n} species</b><span class="scrap"><i></i>${q.scrap}</span>${done?'<span class="tagpill on">Claimed</span>':`<button class="btn sm ${ok?'primary':''}" data-sclaim="${i}" ${ok?'':'disabled'}>${ok?'Claim':got.length+'/'+q.n}</button>`}</div>`}).join('');
 return`<p style="margin:0;color:var(--muted)">Every animal you free is cared for at the ranger sanctuary. ${got.length} of ${L.length} species · ${tot} animals rescued.</p>
 <div class="sbar"><i style="width:${L.length?Math.round(got.length/L.length*100):0}%"></i></div><div class="sgoals">${goals}</div>
 <div class="grid3 sanc">${L.map(sp=>{const n=s[sp]||0;return`<div class="card scard ${n?'':'lock'}"><canvas data-sanc="${sp}" width="150" height="110"></canvas><h4>${n?esc(SANC_NAME[sp]||sp):'Unknown species'}</h4><p>${n?`<b style="color:var(--foam)">${n}</b> rescued`:'Free them in '+esc(where(sp))}</p></div>`}).join('')}</div>`}
function sancDraw(el){el.querySelectorAll('canvas[data-sanc]').forEach(c=>{const x=hdCanvas(c,true);const sp=c.dataset.sanc;try{drawCreature(x,sp,75,60,2.2,1,0)}catch(_){}if(!(sancS()[sp])){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(8,14,20,.92)';x.fillRect(0,0,999,999);x.globalCompositeOperation='source-over'}})}
function sancClaim(i){const q=SANC_GOALS[i],cl=S.sancClaim||(S.sancClaim=[]);if(!q||cl.includes(+i))return;if(sancList().filter(k=>sancS()[k]).length<q.n)return;cl.push(+i);S.scrap+=q.scrap;persist();A.sfx('buy')}

/* soldier look: detail normal map from the scan, theatre camo tint, hit flash */
function soldDetail(mat){if(!mat||!mat.map||!mat.map.image||mat.normalMap)return;try{const im=mat.map.image,w=Math.min(512,im.width),h=Math.min(512,im.height);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
 const L=new Float32Array(w*h);for(let i=0;i<w*h;i++)L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;const at=(a,b)=>L[Math.min(h-1,Math.max(0,b))*w+Math.min(w-1,Math.max(0,a))];
 const o=x.createImageData(w,h),od=o.data,str=2.4;for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const gx=(at(xx+1,y-1)+2*at(xx+1,y)+at(xx+1,y+1))-(at(xx-1,y-1)+2*at(xx-1,y)+at(xx-1,y+1)),gy=(at(xx-1,y+1)+2*at(xx,y+1)+at(xx+1,y+1))-(at(xx-1,y-1)+2*at(xx,y-1)+at(xx+1,y-1));const vx=-gx*str,vy=-gy*str,l=Math.hypot(vx,vy,1),k=(y*w+xx)*4;od[k]=(vx/l*.5+.5)*255;od[k+1]=(vy/l*.5+.5)*255;od[k+2]=(1/l*.5+.5)*255;od[k+3]=255}
 x.putImageData(o,0,0);const t=new THREE.CanvasTexture(c);t.flipY=mat.map.flipY;t.wrapS=mat.map.wrapS;t.wrapT=mat.map.wrapT;t.anisotropy=mat.map.anisotropy;mat.normalMap=t;mat.normalScale=new THREE.Vector2(.55,.55);mat.needsUpdate=true}catch(e){console.warn('soldDetail',e)}}
const SOLD_TINT={desert:[1.14,1.02,.8],winter:[1.22,1.22,1.25],night:[.62,.66,.74],jungle:[.86,1.02,.8],wood:[1,1,1]};
function soldTheatre(){const k=(typeof ACT_SKY!=='undefined'&&G&&G.m)?ACT_SKY[G.m.act]:'alpine';return k==='dunes'||k==='canyon'||k==='savanna'?'desert':k==='arctic'?'winter':k==='aurora'||k==='storm'?'night':k==='jungle'?'jungle':'wood'}
function soldSkin(root,e){const th=soldTheatre(),tn=SOLD_TINT[th],j=.94+(e?soldLook(e).r():Math.random())*.1;const mats=[];root.traverse(o=>{if(o.isMesh&&o.material){const m=o.material.clone();if(o.isSkinnedMesh)m.skinning=true;m.userData.keep=true;{const kn=ACT_KIT[G&&G.m?G.m.act:0]||'woodland';const cm=m.map?kitCamoTex(m.map,kn):null;if(cm){m.map=cm;m.color.setRGB(.96*j,.96*j,.96*j)}else m.color.setRGB(.8*tn[0]*j,.8*tn[1]*j,.78*tn[2]*j)}m.emissive=new THREE.Color(0,0,0);charSurface(m);if(o.isSkinnedMesh)try{soldWear(m,o,th,e)}catch(_){}o.material=m;mats.push(m)}});return mats}
function soldFlash(S0){const e=S0.e;if(!e||!S0.mats)return;const f=e.flash>0?1:Math.max(0,(S0.fl||0)-.12);S0.fl=f;for(const m of S0.mats){m.emissive.setRGB(f*.55,f*.12,f*.08)}}
/* ---------- v26: hands on the rifle (two-bone IK), muzzle flash, tracer bullets and foam darts ---------- */
/* where the hands and the muzzle are on each scanned weapon, measured on the models (length 1, top edge 0) */
const RIFLE_GRIP={trig:[-.235,-.165,0],fore:[.20,-.10,0],muz:[.5,-.08,0]},GUN_GRIP={darts:{trig:[-.36,-.38,0],fore:[.14,-.33,0],muz:[.5,-.19,0]},smg:{trig:[-.245,-.44,0],fore:[.27,-.40,0],muz:[.5,-.22,0]},shotgun:{trig:[-.27,-.36,0],fore:[.28,-.28,0],muz:[.5,-.13,0]},launcher:{trig:[-.395,-.46,0],fore:[.27,-.28,0],muz:[.5,-.25,0]}};
const PALM240=2.6,gunGrip=r=>GUN_GRIP[r.userData.key240]||RIFLE_GRIP;
let _ik;function ikTmp(){if(_ik)return _ik;const T=THREE;return _ik={a:new T.Vector3(),f:new T.Vector3(),h:new T.Vector3(),e:new T.Vector3(),u:new T.Vector3(),n:new T.Vector3(),d:new T.Vector3(),q:new T.Quaternion(),wq:new T.Quaternion(),pq:new T.Quaternion()}}
/* rotate bone b (world space) so the direction b->child points at target */
function ikSwing(b,child,target){const k=ikTmp();b.getWorldPosition(k.a);child.getWorldPosition(k.f);k.d.subVectors(k.f,k.a);const l0=k.d.length();k.u.subVectors(target,k.a);if(l0<1e-6||k.u.lengthSq()<1e-9)return;k.d.divideScalar(l0);k.u.normalize();
 k.q.setFromUnitVectors(k.d,k.u);b.getWorldQuaternion(k.wq);k.q.multiply(k.wq);b.parent.getWorldQuaternion(k.pq);b.quaternion.copy(k.pq.invert().multiply(k.q));b.updateMatrixWorld(true)}
/* analytic two-bone IK: upper arm a, forearm f, hand h -> target T; keeps the current elbow side as the pole */
function ikArm(a,f,h,T,pole){if(!a||!f||!h)return;const k=ikTmp();const A=a.getWorldPosition(new THREE.Vector3()),F=f.getWorldPosition(new THREE.Vector3()),H=h.getWorldPosition(new THREE.Vector3());
 const l1=A.distanceTo(F),l2=F.distanceTo(H);if(!Number.isFinite(l1+l2)||Math.min(l1,l2)<.002)return;const D=new THREE.Vector3().subVectors(T,A);let d=D.length();if(!Number.isFinite(d)||d<1e-6)return;const u=D.clone().divideScalar(d);d=Math.min(Math.max(d,Math.abs(l1-l2)+1e-3),(l1+l2)*.999);
 const n=pole?pole.clone():new THREE.Vector3().subVectors(F,A);n.addScaledVector(u,-n.dot(u));if(n.lengthSq()<1e-8){n.set(Math.abs(u.y)>.9?1:0,Math.abs(u.y)>.9?0:-1,0);n.addScaledVector(u,-n.dot(u))}n.normalize();
 const x=(l1*l1-l2*l2+d*d)/(2*d),y=Math.sqrt(Math.max(0,l1*l1-x*x));const E=A.clone().addScaledVector(u,x).addScaledVector(n,y);const Tc=A.clone().addScaledVector(u,d);
 ikSwing(a,f,E);ikSwing(f,h,Tc)}
/* the way the fingers of this hand point, in the hand's own space, from the standing pose the model was bound in */
function handAxis240(S0,h,f){if(h.userData.ax240!==undefined)return h.userData.ax240;h.userData.ax240=null;let sk=null;S0.root.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton});const i=sk?sk.bones.indexOf(h):-1,j=sk?sk.bones.indexOf(f):-1;if(i<0||j<0)return null;
 const T=THREE,A=new T.Matrix4().copy(sk.boneInverses[i]).invert(),B=new T.Matrix4().copy(sk.boneInverses[j]).invert(),d=new T.Vector3().setFromMatrixPosition(A).sub(new T.Vector3().setFromMatrixPosition(B)),q=new T.Quaternion();A.decompose(new T.Vector3(),q,new T.Vector3());if(d.lengthSq()<1e-10)return null;return h.userData.ax240=d.normalize().applyQuaternion(q.invert())}
/* turn a hand so that its fingers run along `want`, as far as a wrist can */
function handAim240(S0,a,want){const ax=handAxis240(S0,a.h,a.f);if(!ax)return;const k=ikTmp();a.h.getWorldPosition(k.a);a.f.getWorldPosition(k.f);k.u.subVectors(k.a,k.f).normalize();const c=k.u.dot(want);k.u.lerp(want,c<0?.45:.8).normalize();a.h.getWorldQuaternion(k.wq);k.d.copy(ax).applyQuaternion(k.wq).normalize();k.q.setFromUnitVectors(k.d,k.u).multiply(k.wq);a.h.parent.getWorldQuaternion(k.pq);a.h.quaternion.copy(k.pq.invert().multiply(k.q));a.h.updateMatrixWorld(true)}
function soldHands(S0){const gun=S0.gun;/* the rifle may arrive after the soldier: take it then, so nobody holds thin air */if(gun&&!gun.userData.scan&&SOLD.rifle&&!gun.userData.late240){gun.userData.late240=1;if(gun.userData.field152){gun.scale.x=gun.scale.y;gun.userData.field152=false}soldRifle(gun)}const r=gun&&gun.userData.scan;if(!r||!r.visible)return;const B=S0.B;const L={a:B.lua,f:B.lfa,h:B.lha},R={a:B.rua,f:B.rfa,h:B.rha};if(!L.h||!R.h)return;
 r.updateMatrixWorld(true);const gp=gunGrip(r),tg=new THREE.Vector3(...gp.trig).applyMatrix4(r.matrixWorld),fg=new THREE.Vector3(...gp.fore).applyMatrix4(r.matrixWorld);
 /* the bone is the wrist: it stays behind the grip so that the palm closes on it */{const e=r.matrixWorld.elements,l=Math.hypot(e[0],e[1],e[2])||1,k=(S0.h&&S0.h.userData.s||1)*PALM240;tg.x-=e[0]/l*k;tg.y-=e[1]/l*k;tg.z-=e[2]/l*k;fg.x-=e[0]/l*k*.6;fg.y-=e[1]/l*k*.6+k*.35;fg.z-=e[2]/l*k*.6}
 const lh=L.h.getWorldPosition(new THREE.Vector3()),rh=R.h.getWorldPosition(new THREE.Vector3());/* decide once which hand holds the grip (deciding every frame let the hands trade places and pop) */if(S0.hsw===undefined)S0.hsw=lh.distanceTo(tg)+rh.distanceTo(fg)<rh.distanceTo(tg)+lh.distanceTo(fg);const swap=S0.hsw;
 const trig=swap?L:R,fore=swap?R:L;
 /* elbows hang down and a little outwards; the front hand takes hold as far forward as this arm really reaches */const a1=trig.a.getWorldPosition(new THREE.Vector3()),a2=fore.a.getWorldPosition(new THREE.Vector3()),f2=fore.f.getWorldPosition(new THREE.Vector3()),reach=(a2.distanceTo(f2)+f2.distanceTo(swap?rh:lh))*.97,out=new THREE.Vector3().subVectors(a1,a2);out.y=0;out.normalize();
 const back=new THREE.Vector3().subVectors(tg,fg);for(let i=0;i<8&&fg.distanceTo(a2)>reach;i++)fg.addScaledVector(back,.07);
 ikArm(trig.a,trig.f,trig.h,tg,new THREE.Vector3(out.x*.55,-1,out.z*.55));ikArm(fore.a,fore.f,fore.h,fg,new THREE.Vector3(-out.x*.35,-1,-out.z*.35));
 const fw=new THREE.Vector3().setFromMatrixColumn(r.matrixWorld,0).normalize();handAim240(S0,trig,new THREE.Vector3(fw.x-out.x*.25,fw.y-.25,fw.z-out.z*.25).normalize());handAim240(S0,fore,new THREE.Vector3(fw.x+out.x*.35,fw.y+.55,fw.z+out.z*.35).normalize())}
/* muzzle flash on the scanned rifle */
let MZTEX=null;function mzTex(){if(MZTEX)return MZTEX;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.25,'rgba(255,200,90,.95)');g.addColorStop(.6,'rgba(255,120,30,.35)');g.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,230,160,.9)';x.lineWidth=3;for(let i=0;i<5;i++){const a=i/5*Math.PI*2;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.cos(a)*30,32+Math.sin(a)*30);x.stroke()}MZTEX=new THREE.CanvasTexture(c);return MZTEX}
let MZMAT=null;function mzMat(){return MZMAT||(MZMAT=new THREE.SpriteMaterial({map:mzTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}))}
function soldMuzzle(S0){const r=S0.gun&&S0.gun.userData.scan,e=S0.e;if(!r||!e)return;if(!S0.mz){const sp=new THREE.Sprite(mzMat());sp.position.set(...gunGrip(r).muz);sp.scale.setScalar(.16);r.add(sp);S0.mz=sp}
 const on=e.mfl&&performance.now()-e.mfl<70;S0.mz.visible=!!on;if(on){S0.mz.position.set(...gunGrip(r).muz);S0.mz.scale.setScalar(.12+Math.random()*.08)}}
