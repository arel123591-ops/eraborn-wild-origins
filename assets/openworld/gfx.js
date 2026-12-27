/* Render pipeline for the open world prototype: HDR scene -> planar reflection, volumetric light, emissive bloom,
   colour grading, FXAA. Plain three.js r128, no add-ons. */
'use strict';
function makeGfx(R,S,cam,sun,TOUCH){
 const T=THREE,HF=T.HalfFloatType,L=T.LinearFilter,opt=(o)=>Object.assign({minFilter:L,magFilter:L,type:HF,format:T.RGBAFormat,depthBuffer:false,stencilBuffer:false,generateMipmaps:false},o);
 const rt=o=>new T.WebGLRenderTarget(4,4,opt(o)),main=rt({depthBuffer:true});main.depthTexture=new T.DepthTexture(4,4);main.depthTexture.type=T.UnsignedIntType;
 const refl=rt({depthBuffer:true}),vol=rt(),ldr=rt({type:T.UnsignedByteType}),N=TOUCH?4:5,mips=Array.from({length:N},()=>rt()),ups=Array.from({length:N-1},()=>rt());
 const q=new T.Mesh(new T.PlaneGeometry(2,2),null),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
 const mat=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;\n'+f});
 const t=()=>({value:null}),v2=()=>({value:new T.Vector2()}),n=x=>({value:x});
 const mDown=mat({a:t(),p:v2(),k:n(0)},`uniform sampler2D a;uniform vec2 p;uniform float k;void main(){vec3 c=(texture2D(a,v+p*vec2(-1,-1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p).rgb)*.25;c=(c.r>=0.&&c.g>=0.&&c.b>=0.)?min(c,vec3(24.)):vec3(0.);if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.2,l);}gl_FragColor=vec4(c,1.);}`);
 const mUp=mat({a:t(),b:t(),p:v2()},`uniform sampler2D a,b;uniform vec2 p;void main(){vec3 c=texture2D(b,v).rgb*4.;c+=(texture2D(b,v+vec2(p.x,0)).rgb+texture2D(b,v-vec2(p.x,0)).rgb+texture2D(b,v+vec2(0,p.y)).rgb+texture2D(b,v-vec2(0,p.y)).rgb)*2.;c+=texture2D(b,v+p).rgb+texture2D(b,v-p).rgb+texture2D(b,v+vec2(p.x,-p.y)).rgb+texture2D(b,v+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(texture2D(a,v).rgb+c/16.*.85,1.);}`);
 /* volumetric light: march from the eye and ask the sun's shadow map whether each point of air is lit */
 const mVol=mat({d:t(),s:t(),mS:{value:new T.Matrix4()},iV:{value:new T.Matrix4()},iP:{value:new T.Matrix4()},c:{value:new T.Vector3()},l:{value:new T.Vector3()},col:{value:new T.Color()},f:n(0),den:n(.02)},`#include <packing>
 uniform sampler2D d,s;uniform mat4 mS,iV,iP;uniform vec3 c,l,col;uniform float f,den;
 void main(){vec4 h=iP*vec4(v*2.-1.,texture2D(d,v).r*2.-1.,1.);vec3 w=(iV*vec4(h.xyz/h.w,1.)).xyz,r=w-c;float D=length(r);r/=D;D=min(D,${TOUCH?'70.':'90.'});const int K=${TOUCH?12:26};float st=D/float(K),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;
  for(int i=0;i<K;i++){vec3 p=c+r*st*(float(i)+j);vec4 q=mS*vec4(p,1.);vec3 u=q.xyz/q.w;float o=.45;if(u.x>.01&&u.x<.99&&u.y>.01&&u.y<.99&&u.z<1.)o=step(u.z-.002,unpackRGBAToDepth(texture2D(s,u.xy)));a+=o*exp(-max(p.y,0.)*.045);}
  float m=dot(r,l),g=.72,ph=(1.-g*g)/pow(1.+g*g-2.*g*m,1.5)*.55+.35;gl_FragColor=vec4(col*a*st*den*ph,1.);}`);
 const mMix=mat({a:t(),b:t(),g:t(),pv:v2(),on:n(1),bl:n(.5),ex:n(1),lift:{value:new T.Vector3()},gam:{value:new T.Vector3(1,1,1)},gain:{value:new T.Vector3(1,1,1)},sat:n(1),con:n(1),tm:n(0)},`uniform sampler2D a,b,g;uniform vec2 pv;uniform float on,bl,ex,sat,con,tm;uniform vec3 lift,gam,gain;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 c=texture2D(a,v).rgb;if(on>.5){vec3 s=(texture2D(g,v+pv).rgb+texture2D(g,v-pv).rgb+texture2D(g,v+vec2(pv.x,-pv.y)).rgb+texture2D(g,v+vec2(-pv.x,pv.y)).rgb)*.18+texture2D(g,v).rgb*.28;c+=s;c+=texture2D(b,v).rgb*bl;}
  c=aces(c*ex);if(on>.5){c=pow(max(c*gain+lift*(1.-c),0.),1./gam);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,sat);c=mix(vec3(.18),c,con);vec2 e=v-.5;c*=1.-dot(e,e)*.62;}
  c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));if(on>.5)c+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c,1.);}`);
 const mAA=mat({a:t(),p:v2()},`uniform sampler2D a;uniform vec2 p;float l(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(a,v).rgb;float A=l(texture2D(a,v+vec2(-1,-1)*p).rgb),B=l(texture2D(a,v+vec2(1,-1)*p).rgb),C=l(texture2D(a,v+vec2(-1,1)*p).rgb),D=l(texture2D(a,v+p).rgb),M=l(m),lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));if(hi-lo<.05){gl_FragColor=vec4(m,1.);return;}vec2 d=vec2(-((A+B)-(C+D)),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078),k=1./(min(abs(d.x),abs(d.y))+r);d=clamp(d*k,-8.,8.)*p;vec3 x=.5*(texture2D(a,v+d*(1./3.-.5)).rgb+texture2D(a,v+d*(2./3.-.5)).rgb),y=x*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float z=l(y);gl_FragColor=vec4(z<lo||z>hi?x:y,1.);}`);
 const pass=(m,o)=>{q.material=m;R.setRenderTarget(o);R.render(qs,qc)};
 /* planar mirror at y = 0 (city floors are flat there) */
 const mc=new T.PerspectiveCamera(),mR=new T.Matrix4(),tp=new T.Vector3(),fw=new T.Vector3(),bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
 let W=4,H=4,fr=0;const G={on:true,level:2,mR,refl,mix:mMix.uniforms,vol:mVol.uniforms,hide:[],
  size(w,h){W=w;H=h;main.setSize(w,h);ldr.setSize(w,h);const rs=TOUCH?.35:.5;refl.setSize(w*rs|0,h*rs|0);const vs=TOUCH?.25:.34;vol.setSize(w*vs|0,h*vs|0);let a=w,b=h;for(let i=0;i<N;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);mips[i].setSize(a,b);if(i<N-1)ups[i].setSize(a,b)}},
  render(time){fr++;const full=G.on;
   if(full&&(G.level>1||fr%2)&&cam.position.y<60){cam.updateMatrixWorld();cam.getWorldDirection(fw);tp.copy(cam.position).add(fw);mc.fov=cam.fov;mc.aspect=cam.aspect;mc.near=cam.near;mc.far=cam.far;mc.position.set(cam.position.x,-cam.position.y,cam.position.z);mc.up.set(0,-1,0);mc.lookAt(tp.x,-tp.y,tp.z);mc.updateMatrixWorld();mc.updateProjectionMatrix();mR.multiplyMatrices(bias,mc.projectionMatrix).multiply(mc.matrixWorldInverse);
    const vis=G.hide.map(o=>o.visible);G.hide.forEach(o=>o.visible=false);R.shadowMap.autoUpdate=false;R.setRenderTarget(refl);R.render(S,mc);R.shadowMap.autoUpdate=true;G.hide.forEach((o,i)=>o.visible=vis[i])}
   R.setRenderTarget(main);R.render(S,cam);
   if(full){const u=mVol.uniforms;if(sun.shadow.map&&G.level>0){u.d.value=main.depthTexture;u.s.value=sun.shadow.map.texture;u.mS.value.copy(sun.shadow.matrix);u.iV.value.copy(cam.matrixWorld);u.iP.value.copy(cam.projectionMatrixInverse);u.c.value.copy(cam.position);pass(mVol,vol)}else if(!G.level){R.setRenderTarget(vol);R.clear()}
    let src=main;for(let i=0;i<N;i++){mDown.uniforms.a.value=src.texture;mDown.uniforms.p.value.set(.5/src.width,.5/src.height).multiplyScalar(i?1.6:1);mDown.uniforms.k.value=i?0:.95;pass(mDown,mips[i]);src=mips[i]}
    let up=mips[N-1];for(let i=N-2;i>=0;i--){mUp.uniforms.a.value=mips[i].texture;mUp.uniforms.b.value=up.texture;mUp.uniforms.p.value.set(1/up.width,1/up.height);pass(mUp,ups[i]);up=ups[i]}
    mMix.uniforms.b.value=up.texture;mMix.uniforms.g.value=vol.texture;mMix.uniforms.pv.value.set(1.2/vol.width,1.2/vol.height)}
   mMix.uniforms.a.value=main.texture;mMix.uniforms.on.value=full?1:0;mMix.uniforms.tm.value=time%61;pass(mMix,ldr);mAA.uniforms.a.value=ldr.texture;mAA.uniforms.p.value.set(1/W,1/H);pass(mAA,null)}};
 return G}
