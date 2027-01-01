/* ================= v75 screen-space ambient occlusion =================
   Desktop with post-processing: a half-resolution depth pre-pass (opaque geometry only), an Alchemy-style AO pass
   (12 spiral taps, normals from depth derivatives) and a depth-aware 3x3 blur folded into the composite, which darkens
   the linear HDR image before bloom and grading. Contact shadows appear where walls meet floors, under cars, around
   rocks and in doorways. Fades out with distance so fogged scenery is untouched. Off on phones. */
function v3AOSetup(q){const T=THREE,r=V3.r;V3.ao=null;if(MOB||I.touch||S.set.ao===false&&!(typeof depth70==='function'&&depth70())||!r||!r.capabilities.isWebGL2||!T.DepthTexture)return null;
 const w=Math.max(2,Math.round(W*q.pr*.5)),h=Math.max(2,Math.round(H*q.pr*.5));
 const dt=new T.DepthTexture(w,h);dt.type=T.UnsignedIntType;
 const drt=new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:dt,depthBuffer:true,stencilBuffer:false});
 const art=new T.WebGLRenderTarget(w,h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:false});
 const om=new T.MeshBasicMaterial({colorWrite:false});
 const aoM=new T.ShaderMaterial({uniforms:{tD:{value:dt},pmi:{value:new T.Matrix4()},p11:{value:1},rad:{value:22},px:{value:new T.Vector2(1/w,1/h)},asp:{value:w/h}},depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D tD;uniform mat4 pmi;uniform float p11,rad,asp;uniform vec2 px;varying vec2 vUv;\n'+
  'vec3 vp(vec2 uv){float d=texture2D(tD,uv).x;vec4 v=pmi*vec4(uv*2.-1.,d*2.-1.,1.);return v.xyz/v.w;}\n'+
  'void main(){float d0=texture2D(tD,vUv).x;if(d0>.99995){gl_FragColor=vec4(1.);return;}vec3 P=vp(vUv);vec3 N=normalize(cross(dFdx(P),dFdy(P)));if(dot(N,P)>0.)N=-N;\n'+
  ' float nz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float rs=rad*p11*.5/max(-P.z,1.);rs=min(rs,.08);float s=0.;\n'+
  ' for(int i=0;i<12;i++){float a=(float(i)+.5)/12.;float an=a*17.278+nz*6.2832;vec2 o=vec2(cos(an)/asp,sin(an))*rs*sqrt(a);vec3 v=vp(vUv+o)-P;float vv=dot(v,v);\n'+
  '  s+=max(0.,dot(v,N)-.08*rad)/(vv+.05*rad*rad)*smoothstep(rad*3.,rad*1.2,sqrt(vv));}\n'+
  ' float ao=clamp(1.-s*rad*.22,0.,1.);ao=ao*ao*(3.-2.*ao);ao=mix(ao,1.,smoothstep(900.,2600.,-P.z));gl_FragColor=vec4(ao,ao,ao,1.);}'});
 aoM.extensions={derivatives:true};
 const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new T.Mesh(new T.PlaneGeometry(2,2),aoM));
 const comp=new T.ShaderPass({uniforms:{tDiffuse:{value:null},tAO:{value:art.texture},tD:{value:dt},px:{value:new T.Vector2(1/w,1/h)},pmi:{value:new T.Matrix4()},str:{value:.85},pro:{value:0}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse,tAO,tD;uniform vec2 px;uniform mat4 pmi;uniform float str,pro;varying vec2 vUv;\n'+
  'float vz(vec2 uv){float d=texture2D(tD,uv).x;vec4 v=pmi*vec4(uv*2.-1.,d*2.-1.,1.);return v.z/v.w;}\n'+
  (typeof AO71_BLUR==='string'?AO71_BLUR:'')+'void main(){vec4 c=texture2D(tDiffuse,vUv);'+(typeof AO71_BLUR==='string'?'if(pro>.5){gl_FragColor=vec4(ao71(c.rgb),c.a);return;}':'')+'float z0=vz(vUv),s=0.,ws=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 u=vUv+vec2(float(x),float(y))*px*1.5;float w=exp(-abs(vz(u)-z0)/(.04*abs(z0)+1.));s+=texture2D(tAO,u).r*w;ws+=w;}\n'+
  ' float ao=s/max(ws,1e-4);c.rgb*=mix(1.,ao,str);gl_FragColor=c;}'});
 comp.uniforms.tAO.value=art.texture;comp.uniforms.tD.value=dt;/* ShaderPass clones its uniforms; point them back at the live targets */
 V3.ao={drt,art,om,aoM,qs,qc,comp,w,h};return comp}
function v3AOResize(q){const A=V3.ao;if(!A)return;const w=Math.max(2,Math.round(W*q.pr*.5)),h=Math.max(2,Math.round(H*q.pr*.5));if(w===A.w&&h===A.h&&!!A.pro===!!A.dpro)return;A.w=w;A.h=h;A.dpro=A.pro;/* 71.0: cities get the depth picture at full resolution, so occlusion, shafts and blur stop at the exact edge */if(A.pro)A.drt.setSize(Math.max(2,Math.round(W*q.pr)),Math.max(2,Math.round(H*q.pr)));else A.drt.setSize(w,h);A.art.setSize(w,h);A.aoM.uniforms.px.value.set(1/w,1/h);A.aoM.uniforms.asp.value=w/h;A.comp.uniforms.px.value.set(1/w,1/h)}
const _aoHide=[],_aoTint=[];
let _aoV=null;
function v3AOPre(sc,cam){const A=V3.ao,r=V3.r;const dp=typeof depth70==='function'&&depth70();if(!A||!A.comp.enabled&&!dp)return;A.live=true;A.ch70=0;_aoV=_aoV||new THREE.Vector3();
 _aoHide.length=_aoTint.length=0;sc.traverseVisible(o=>{const m=o.material,ge=o.geometry;if(o.isPoints||o.isSprite||o.isLine||o.isSkinnedMesh||o.morphTargetInfluences||(o.isInstancedMesh&&(!o.count||o.instanceColor&&!o.userData.depth7))||(ge&&(!ge.attributes||!ge.attributes.position||Object.keys(ge.attributes).some(k=>!ge.attributes[k])))||(m&&(Array.isArray(m)?m.some(x=>x.transparent||x.alphaTest>0):(m.transparent||m.alphaTest>0||m.isShaderMaterial&&!m.lights))))_aoHide.push(o);
  /* 6.8: the AO fades out by 2600 units, so meshes wholly beyond ~2700 are left out of the depth pre-pass (fewer draw calls, same image) */
  else if(o.isInstancedMesh){if(o.instanceColor)_aoTint.push([o,o.instanceColor])}else if(o.isMesh&&ge){if(!ge.boundingSphere)ge.computeBoundingSphere();const bs=ge.boundingSphere;if(bs&&Number.isFinite(bs.radius)){_aoV.copy(bs.center).applyMatrix4(o.matrixWorld);if(_aoV.distanceTo(cam.position)-bs.radius*o.matrixWorld.getMaxScaleOnAxis()>2700)_aoHide.push(o)}}});for(const o of _aoHide)o.visible=false;
 const ov=sc.overrideMaterial,bg=sc.background,au=r.shadowMap.autoUpdate,nu=r.shadowMap.needsUpdate,prev=r.getRenderTarget();
 /* 200.0: r128 compiles the shared depth material with instance colours and then fails on the next mesh without them. Depth needs no colour, so it is taken away for this pass */for(const t of _aoTint)t[0].instanceColor=null;
 try{sc.overrideMaterial=A.om;sc.background=null;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;r.setRenderTarget(A.drt);r.clear(true,true,false);r.render(sc,cam)}
 finally{sc.overrideMaterial=ov;sc.background=bg;r.shadowMap.autoUpdate=au;r.shadowMap.needsUpdate=nu;for(const o of _aoHide)o.visible=true;for(const t of _aoTint)t[0].instanceColor=t[1];r.setRenderTarget(prev)}
 if(!A.comp.enabled)return;if(A.pro&&typeof ao71==='function'){ao71(A,sc,cam);return}A.comp.uniforms.pro.value=0;const U=A.aoM.uniforms;U.pmi.value.copy(cam.projectionMatrixInverse);U.p11.value=cam.projectionMatrix.elements[5];A.comp.uniforms.pmi.value.copy(cam.projectionMatrixInverse);
 try{r.setRenderTarget(A.art);r.render(A.qs,A.qc)}finally{r.setRenderTarget(prev)}}
