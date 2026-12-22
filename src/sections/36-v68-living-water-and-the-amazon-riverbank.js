/* ================= v68 living water and the Amazon riverbank =================
   One water material for every lake, sea, moat and river: ripples from a seamless (tiling) wave texture, flowing along the current
   (aFlow) or drifting slowly on still water, three ripple scales, depth colour from shallow to deep, foam lines where the water meets
   the bank or the shore (aEdge 0 = open water, 1 = shoreline), rough foam and glassy water. Reflections, sun glints, fog and shadows stay
   the standard three.js ones (MeshStandardMaterial + onBeforeCompile), so it costs four texture reads per water pixel. */
function v3WaterTex(){if(V3.wt)return V3.wt;const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);
 /* sum of sine waves whose wave vectors are whole numbers of cycles per tile, so the texture repeats without a seam */
 const r=mulberry(4242),W=[];for(let i=0;i<46;i++){let kx,ky;do{kx=Math.round((r()-.5)*22);ky=Math.round((r()-.5)*22)}while(kx===0&&ky===0);const k=Math.hypot(kx,ky);W.push([kx*TAU/N,ky*TAU/N,r()*TAU,1/Math.pow(k,1.15)])}
 const hx=new Float32Array(N*N),dx=new Float32Array(N*N),dy=new Float32Array(N*N);let mh=0,md=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let h=0,gx=0,gy=0;for(const[a,b,p,w]of W){const s=a*i+b*j+p;h+=Math.sin(s)*w;const cs=Math.cos(s)*w;gx+=cs*a;gy+=cs*b}
  const k=j*N+i;hx[k]=h;dx[k]=gx;dy[k]=gy;mh=Math.max(mh,Math.abs(h));md=Math.max(md,Math.abs(gx),Math.abs(gy))}
 for(let k=0;k<N*N;k++){const o=k*4;im.data[o]=128+dx[k]/md*127;im.data[o+1]=128+dy[k]/md*127;im.data[o+2]=128+hx[k]/mh*127;im.data[o+3]=255}
 x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=v3Aniso(4);return V3.wt=t}
function v3WaterMat(o){const T=THREE;o=o||{};const m=new T.MeshStandardMaterial({color:0xffffff,roughness:o.rough??.06,metalness:0,envMapIntensity:o.env??1,transparent:true,opacity:1,side:o.side||T.FrontSide});
 const U={uT:LIFE.u.uT,uV64:VIS64.strength,uWt:{value:v3WaterTex()},uDeep:{value:v3c(o.deep||'#1d5c7a')},uShal:{value:v3c(o.shal||'#3fa6b5')},uFoamC:{value:v3c(o.foamCol||'#e9e6dc')},
  uP:{value:new T.Vector4(o.foam??.7,o.streak??0,o.alpha??.95,o.alphaEdge??.55)},uQ:{value:new T.Vector4(o.scale||1,o.speed??1,o.str??1,o.swell??1)},uHor:{value:new T.Vector4(...v3c(o.hor||'#000').toArray(),o.hor?1:0)},uR:{value:new T.Vector4(o.cau??.35,o.fres??.9,o.glint??1,o.edgePow||1)}};
 U.sky146={value:new T.Vector3(.52,.65,.77)};
 U.sun146={value:new T.Vector3(-.55,.72,-.42)};
 U.light146={value:new T.Vector3(1,.95,.83)};
 // Retain live scene objects, never the previous mission's material.
 if(typeof V3!=='undefined'&&V3.scene?.fog&&V3.sunDir&&V3.sun?.color){
  U.sky146.value=V3.scene.fog.color;U.sun146.value=V3.sunDir;U.light146.value=V3.sun.color
 }
 U.gust95=typeof SHOW77==='undefined'?{value:0}:SHOW77.wind;
 m.userData.water=U;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aFlow;attribute float aEdge;varying vec2 vWP;varying vec2 vFl;varying float vEdge;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xz;vFl=aFlow;vEdge=aEdge;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT,uV64,gust95;uniform sampler2D uWt;uniform vec3 uDeep,uShal,uFoamC,sky146,sun146,light146;uniform vec4 uP,uQ,uHor,uR;varying vec2 vWP;varying vec2 vFl;varying float vEdge;')
   .replace('#include <color_fragment>',`#include <color_fragment>
 float wRun=length(vFl);vec2 wF=wRun>.01?vFl/wRun:vec2(.8,.6);vec2 wP=vec2(wF.y,-wF.x);float wSp=(wRun>.01?1.:.3)*uQ.y;
 vec2 wq=vec2(dot(vWP,wF),dot(vWP,wP))*uQ.x;
 vec4 w1=texture2D(uWt,wq*vec2(.0042,.0058)-vec2(uT*.050*wSp,uT*.004));
 vec4 w2=texture2D(uWt,wq.yx*vec2(.0105,.0083)+vec2(uT*.013,-uT*.086*wSp));
 vec4 w3=texture2D(uWt,vWP*uQ.x*.0011+vec2(uT*.0045,uT*.0031));
 vec4 w4=texture2D(uWt,wq*.031+vec2(uT*.11,-uT*.075));
 float wFar64=0.;if(uV64>0.)wFar64=smoothstep(220.,1500.,length(vViewPosition))*uV64;
 vec2 wD=((w1.xy-.5)*.75+(w2.xy-.5)*.5*(1.-wFar64*.6))*uQ.z+(w3.xy-.5)*.55*uQ.w+(w4.xy-.5)*.32*uR.z*(1.-wFar64*.92);
 wD+=(w4.xy-.5)*(.18*gust95*uV64*(1.-wFar64));
 float wE=pow(clamp(vEdge,0.,1.),uR.w);
 float wFoam=smoothstep(.86,.99,wE)*smoothstep(.56,.74,w1.z*.62+w2.z*.55-.04+(wE-.9)*.7)*uP.x;
 wFoam+=smoothstep(.72,.80,texture2D(uWt,vec2(wq.x*.0016-uT*.034*wSp,wq.y*.018)).z)*uP.y*(1.-wE);
 wFoam=clamp(wFoam,0.,1.);
 vec3 wC=mix(uShal,uDeep,smoothstep(.0,.8,1.-wE))*(.92+.16*w3.z);
 float wCa=pow(1.-abs(w2.z*2.-1.),7.)+pow(1.-abs(w1.z*2.-1.),9.)*.7;wC+=uShal*wCa*uR.x*(1.-wFar64*.7)*smoothstep(.35,.9,wE)*(1.-smoothstep(.97,1.04,wE));
 if(uV64>0.){
  float wash71=1.-smoothstep(.012,.075,abs(wE-.77-(w3.z-.5)*.24-(w1.z-.5)*.11));
  float bank71=uV64*(1.-wFar64)*uP.x;
  wFoam=clamp(wFoam+wash71*bank71*smoothstep(.27,.75,w2.z)*(.64+.27*gust95),0.,1.);
  wC+=vec3(.018,.094,.092)*uV64*wE*(1.-wFoam)*(.45+wCa*.36);
 }
 diffuseColor.rgb=mix(wC,uFoamC,wFoam);
 diffuseColor.a=mix(mix(uP.z,uP.w,smoothstep(.72,1.,wE)),.97,wFoam);`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(roughnessFactor,max(roughnessFactor,.19),wFar64),.82,wFoam);')
   .replace('#include <tonemapping_fragment>','{float wFacing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);float wFr=pow(wFacing,3.);if(uV64>0.)wFr=mix(wFr,.02+.98*pow(wFacing,5.),uV64);gl_FragColor.rgb=mix(gl_FragColor.rgb,uHor.rgb*(.91+.18*w2.z),.24*uHor.a*uV64*wFr*(1.-wFoam));if(uV64>0.){vec3 ray146=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);float sparkle146=pow(clamp(dot(ray146,sun146),0.,1.),86.);float clear146=uV64*(1.-wFoam);gl_FragColor.rgb=mix(gl_FragColor.rgb,sky146,clear146*wFr*.31);gl_FragColor.rgb+=clear146*light146*light146*sparkle146*(.14+.23*w3.z)*(1.-.62*wFar64);}gl_FragColor.a=mix(gl_FragColor.a*(1.-uR.y*.35*(1.-wFr)),1.,wFr*uR.y);}\n#include <tonemapping_fragment>')
   .replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\n#if defined(RE_IndirectSpecular)\n{vec3 wR=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);radiance=mix(radiance,uHor.rgb*(.75+.5*w3.z),uHor.a*(1.-smoothstep(.05,.42,wR.y)));}\n#endif')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 wW=(wD.x*wF+wD.y*wP)*(1.-wFoam*.6);normal=normalize((viewMatrix*vec4(normalize(vec3(-wW.x,1.,-wW.y)),0.)).xyz);}`)};
 m.customProgramCacheKey=()=>'water64';return m}
/* rectangle of water; shore: which edges meet land ('top' = smaller z, 'bottom', 'z' = both z edges, 'all'); flow: [x,z] for a current */
function v3WaterGeo(w,h,shore,flow){const T=THREE,sx=shore==='all'?2:1,sz=shore==='z'||shore==='all'?2:1,geo=new T.PlaneGeometry(w,h,sx,sz),n=geo.attributes.position.count,E=new Float32Array(n),F=new Float32Array(n*2);
 for(let i=0;i<n;i++){const u=geo.attributes.uv.getX(i),v=geo.attributes.uv.getY(i);/* uv.y = 1 at local +y = world top (smaller z) after the -90 deg tilt */
  E[i]=shore==='top'?v:shore==='bottom'?1-v:shore==='z'?Math.abs(v-.5)*2:shore==='all'?Math.max(Math.abs(u-.5),Math.abs(v-.5))*2:0;if(flow){F[i*2]=flow[0];F[i*2+1]=flow[1]}}
 geo.setAttribute('aEdge',new T.BufferAttribute(E,1));geo.setAttribute('aFlow',new T.BufferAttribute(F,2));return geo}
/* water presets per place: muddy Amazon, tropical sea, green temple moat, dim cistern */
const WATER_LOOK={'#3a3420':{deep:'#10302c',shal:'#2e6e5c',foamCol:'#e4ece6',foam:.5,alpha:.92,alphaEdge:.36,rough:.045,env:.9,streak:.22,hor:'#22331e',cau:.32},
 '#2a7d9c':{deep:'#053454',shal:'#1fb2ae',foamCol:'#f2f6f4',alpha:.93,alphaEdge:.26,rough:.035,env:1,swell:1.6,cau:.5,edgePow:22},
 '#2f6f7a':{deep:'#113b39',shal:'#3e8b77',foamCol:'#dde8dc',alpha:.92,alphaEdge:.4,rough:.05,env:.85,hor:'#2b3c25',foam:.3,speed:.5,cau:.3,edgePow:5},
 '#3c5a4c':{deep:'#0b2427',shal:'#2b5c58',foamCol:'#a8b8b4',alpha:.72,alphaEdge:.5,rough:.03,env:.7,foam:0,speed:.25,str:.55,swell:.3,cau:.45,glint:.6}};

/* the Amazon (and any river): flowing water strip, wet-mud banks that fade into the forest floor, swaying reeds, photo bushes,
   giant water lilies, drifting logs, mist over the water and blue morpho butterflies */
function v3River(g,sc,B){const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},T=THREE,R=g.L.river,pts=R.res.length>2?R.res:R.pts,act=ACTS[g.m.act],r=mulberry(9),hw=R.hw;
 const dir=i=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);return[Math.cos(an),Math.sin(an)]};
 const [bx,bz]=R.bridge;const nearBridge=(x,z,d)=>hyp(x-bx,z-bz)<d;
 /* ribbon across the river: rows at offsets o[k] (fractions of the half-width, negative = left bank) */
 const ribbon=(offs,y,attr)=>{const P=[],E=[],F=[],A=[],idx=[],cols=offs.length;
  for(let i=0;i<pts.length;i++){const[dx,dz]=dir(i),nx=-dz,nz=dx;for(let k=0;k<cols;k++){const o=offs[k];P.push(pts[i][0]+nx*o,y,pts[i][1]+nz*o);attr(o,E,A);F.push(dx,dz)}
   if(i)for(let k=0;k<cols-1;k++){const a=(i-1)*cols+k,b=a+1,c=a+cols,d=c+1;idx.push(a,b,c,b,d,c)}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('aEdge',new T.Float32BufferAttribute(E,1));geo.setAttribute('aFlow',new T.Float32BufferAttribute(F,2));if(A.length)geo.setAttribute('aA',new T.Float32BufferAttribute(A,1));geo.setIndex(idx);geo.computeVertexNormals();return geo};
 // water: 9 rows across so the foam band and the depth colour follow the banks
 {const offs=[-1.04,-.92,-.78,-.5,0,.5,.78,.92,1.04].map(f=>f*hw);const geo=ribbon(offs,2,(o,E)=>E.push(Math.min(1,Math.abs(o)/hw)));
  const m=new T.Mesh(geo,v3WaterMat(WATER_LOOK['#3a3420']));m.receiveShadow=true;m.renderOrder=1;sc.add(m);V3.river=m}
 // banks: dark wet mud at the waterline, drier earth further up, fading into the forest floor (no hard edge)
 {const mud=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  mud.onBeforeCompile=sh=>{sh.uniforms.uT=LIFE.u.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aA;attribute float aEdge;varying float vA;varying float vWet;varying vec2 vMP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vWet=aEdge;vMP=(modelMatrix*vec4(position,1.)).xz;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vA;varying float vWet;varying vec2 vMP;'+NOISE_GLSL).replace('#include <color_fragment>','#include <color_fragment>\n{float n=fbm(vMP*.021),n2=fbm(vMP*.0042+3.1);diffuseColor.rgb*=.72+.5*n;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.82,.95,.7),smoothstep(.5,.8,n2)*(1.-vWet)*.7);diffuseColor.a=vA*smoothstep(.0,.35,vA+(n2-.5)*.5);}')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.28,vWet*vWet);')};
  mud.customProgramCacheKey=()=>'bank68';
  const wet=v3c('#1d150b'),mid=v3c('#36281a'),dry=v3c('#45381f');
  for(const sd of[-1,1]){const offs=[.9,1.0,1.12,1.3,1.62,2.0].map(f=>sd*f*hw).sort((a,b)=>a-b);const C=[];
   const geo=ribbon(offs,.9,(o,E,A)=>{const f=Math.abs(o)/hw,t=clamp((f-.9)/1.1,0,1);E.push(1-ss(0,.45,t));A.push(f<1.62?1:0);const c=t<.25?wet.clone().lerp(mid,t/.25):mid.clone().lerp(dry,(t-.25)/.75);C.push(c.r,c.g,c.b)});
   geo.setAttribute('color',new T.Float32BufferAttribute(C,3));const m=new T.Mesh(geo,mud);m.receiveShadow=true;sc.add(m)}}
 // reeds and sedges in the shallows and on the banks (sway in the wind), photo bushes behind them
 const reeds=[],bush=[];
 for(let i=0;i<pts.length;i+=1){const[dx,dz]=dir(i),nx=-dz,nz=dx;for(const sd of[-1,1]){const p=pts[i];if(nearBridge(p[0],p[1],170))continue;
  const k=1+Math.floor(r()*3);for(let j=0;j<k;j++){if(r()<.35)continue;const o=hw*(.86+r()*.5);reeds.push([p[0]+nx*sd*o+dx*(r()-.5)*36,p[1]+nz*sd*o+dz*(r()-.5)*36,24+r()*34,r()])}
  if(i%3===0&&r()<.8){const o=hw+60+r()*50;bush.push({x:p[0]+nx*sd*o,y:p[1]+nz*sd*o,r:24+r()*22})}}}
 if(reeds.length){const geo=grassClumpGeo(MOB?7:11),mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,side:T.DoubleSide,envMapIntensity:.35});
  mat.onBeforeCompile=sh=>{sh.uniforms.uT=LIFE.u.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;varying float vRh;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vRh=position.y;float sw=position.y*position.y;vec2 ip=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);float g=sin(uT*1.6+ip.x*.021+ip.y*.017)+.35*sin(uT*3.7+ip.x*.07);transformed.x+=g*sw*.16;transformed.z+=cos(uT*1.2+ip.y*.019)*sw*.1;}');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vRh;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(.42,1.08,smoothstep(0.,1.,vRh));')};mat.customProgramCacheKey=()=>'reed68';
  const im=new T.InstancedMesh(geo,mat,reeds.length),d=new T.Object3D(),cA=v3c('#5f7f2c'),cB=v3c('#8d8a3c'),cC=v3c('#3d5e26');
  reeds.forEach(([x,z,h,q],i)=>{d.position.set(x,0,z);d.rotation.set(0,q*6.28,0);d.scale.set(h*.55,h,h*.55);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,cA.clone().lerp(q<.5?cC:cB,(q*7)%1))});
  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;im.receiveShadow=true;sc.add(im)}
 if(V3.under&&S.set.photo!==false)V3.under.bush.push(...bush);else for(const b of bush)B.sph(b.r*.9,b.r*.6,b.r*.9,b.x,4,b.y,{col:'#2f4f22'});
 // Victoria amazonica: giant round lily pads with an upturned rim in the calm water near the banks, a few white flowers
 {const tex=v3TexCanvas(256,256,(x,W,H)=>{const c=W/2;x.fillStyle='#7a1e2a';x.beginPath();x.arc(c,c,c,0,TAU);x.fill();const g2=x.createRadialGradient(c,c,4,c,c,c*.93);g2.addColorStop(0,'#5d8a2e');g2.addColorStop(.7,'#4b7a26');g2.addColorStop(1,'#3a6420');
   x.fillStyle=g2;x.beginPath();x.arc(c,c,c*.92,0,TAU);x.fill();x.strokeStyle='rgba(30,60,16,.55)';x.lineWidth=2;for(let k=0;k<22;k++){const a=k/22*TAU;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.cos(a)*c*.9,c+Math.sin(a)*c*.9);x.stroke()}
   x.strokeStyle='rgba(30,60,16,.3)';for(let k=1;k<5;k++){x.beginPath();x.arc(c,c,c*.9*k/5,0,TAU);x.stroke()}x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(c,c);x.lineTo(c+c,c-6);x.lineTo(c+c,c+6);x.fill()});
  const prof=[[0,0],[.86,0],[.93,.02],[.97,.07],[1,.14],[1.01,.15]].map(([a,b])=>new T.Vector2(a,b)),geo=new T.LatheGeometry(prof,28);
  {const uv=geo.attributes.uv,p=geo.attributes.position;for(let i=0;i<p.count;i++){const px=p.getX(i),pz=p.getZ(i),rr=Math.hypot(px,pz),k=Math.min(.5,(rr>.86?.93+(rr-.86)*.5:rr)*.5),a=Math.atan2(pz,px);uv.setXY(i,.5+Math.cos(a)*k,.5+Math.sin(a)*k)}}
  const mat=new T.MeshStandardMaterial({map:tex,roughness:.55,side:T.DoubleSide,alphaTest:.5,envMapIntensity:.6});
  mat.onBeforeCompile=sh=>{sh.uniforms.uT=LIFE.u.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec2 ip=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);transformed.y+=sin(uT*.9+ip.x*.05+ip.y*.03)*.012+(position.x*sin(uT*.7+ip.y*.04)+position.z*cos(uT*.6+ip.x*.04))*.008;}')};mat.customProgramCacheKey=()=>'lily68';
  const pads=[];for(let i=4;i<pts.length-4;i+=2){if(r()>.42)continue;const p=pts[i];if(nearBridge(p[0],p[1],260))continue;const[dx,dz]=dir(i),nx=-dz,nz=dx,sd=r()<.5?-1:1,n=1+Math.floor(r()*4);
   for(let j=0;j<n;j++){const o=hw*(.5+r()*.34),s=9+r()*15;pads.push([p[0]+nx*sd*o+dx*(r()-.5)*70,p[1]+nz*sd*o+dz*(r()-.5)*70,s])}}
  if(pads.length){const im=new T.InstancedMesh(geo,mat,pads.length),d=new T.Object3D();pads.forEach(([x,z,s],i)=>{d.position.set(x,2.4,z);d.rotation.set(0,r()*6.28,0);d.scale.set(s,s,s);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.instanceMatrix.needsUpdate=true;im.receiveShadow=true;sc.add(im);
   const fl=new T.MeshStandardMaterial({color:v3c('#f6f0f2'),roughness:.6,emissive:v3c('#3a2a30'),side:T.DoubleSide}),fg=new T.ConeGeometry(1,1.1,7,1,true);fg.translate(0,.55,0);fg.rotateX(Math.PI);fg.translate(0,1.1,0);
   const nF=Math.min(14,Math.floor(pads.length/5)),fi=new T.InstancedMesh(fg,fl,nF);for(let i=0;i<nF;i++){const[x,z,s]=pads[Math.floor(r()*pads.length)];d.position.set(x+(r()-.5)*s*1.6,3,z+(r()-.5)*s*1.6);d.rotation.set(0,r()*6,0);d.scale.set(3.4,3,3.4);d.updateMatrix();fi.setMatrixAt(i,d.matrix);fi.setColorAt(i,v3c(r()<.5?'#ffffff':'#f0a8c0'))}fi.instanceMatrix.needsUpdate=true;if(fi.instanceColor)fi.instanceColor.needsUpdate=true;sc.add(fi)}}
 // drifting logs and leafy rafts carried by the current (moved every frame in v3RiverFrame)
 const len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+hyp(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const bark=new T.MeshStandardMaterial({color:v3c('#5a4630'),roughness:.95}),leaf=new T.MeshStandardMaterial({color:v3c('#3e5a24'),roughness:.8,side:T.DoubleSide});
 const drift=[];for(let i=0;i<(MOB?5:8);i++){const gq=new T.Group(),L=40+r()*70,rad=3+r()*3;const lg=new T.Mesh(new T.CylinderGeometry(rad*.8,rad,L,9,1),bark);lg.rotation.z=Math.PI/2;lg.castShadow=true;gq.add(lg);
  if(r()<.6){const br=new T.Mesh(new T.CylinderGeometry(rad*.3,rad*.5,L*.4,6),bark);br.position.set(L*.12,rad*.6,rad*.4);br.rotation.set(.4,0,Math.PI/2-.7);gq.add(br)}
  for(let k=0;k<3;k++){const lf=new T.Mesh(new T.CircleGeometry(4+r()*4,6),leaf);lf.rotation.x=-Math.PI/2;lf.position.set((r()-.5)*L*.7,rad+.4,(r()-.5)*rad*2);gq.add(lf)}
  sc.add(gq);drift.push({g:gq,s:r()*len[len.length-1],off:(r()-.5)*hw*1.1,sp:18+r()*14,rot:(r()-.5)*.3,ph:r()*6})}
 // mist drifting low over the water (not on phones with low graphics)
 let mist=null;if(S.set.hq!==false&&!act.dark){const offs=[-1.9,-1.1,-.5,0,.5,1.1,1.9].map(f=>f*hw);const geo=ribbon(offs,1,(o,E)=>E.push(Math.min(1,Math.abs(o)/(1.9*hw))));const mats=[];
  const mm=new T.ShaderMaterial({uniforms:{uT:LIFE.u.uT,uC:{value:v3c('#e4ebe2')},uCam:{value:new T.Vector3()}},transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:'attribute float aEdge;varying float vE;varying vec3 vW;void main(){vE=aEdge;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform float uT;uniform vec3 uC,uCam;varying float vE;varying vec3 vW;'+NOISE_GLSL+'void main(){float n=fbm(vW.xz*.0032+vec2(uT*.018,uT*.007))*.7+fbm(vW.xz*.009-vec2(uT*.03,0.))*.3;float a=smoothstep(.56,.9,n)*(1.-smoothstep(.45,1.,vE));float d=distance(vW,uCam);a*=smoothstep(80.,320.,d)*(1.-smoothstep(1800.,3200.,d));if(a<.003)discard;gl_FragColor=vec4(uC,a*.2);}'});
  mist=[];for(const y of[14]){const m=new T.Mesh(geo,mm);m.position.y=y;m.renderOrder=3;m.frustumCulled=false;sc.add(m);mist.push(m)}mist.mat=mm}
 // blue morpho butterflies along the banks
 const bfly=[];{const tex=v3TexCanvas(64,64,(x,W,H)=>{const g2=x.createRadialGradient(10,32,2,14,32,40);g2.addColorStop(0,'#7fd8ff');g2.addColorStop(.55,'#1f6bff');g2.addColorStop(.85,'#0b2a7a');g2.addColorStop(1,'#060a16');x.fillStyle=g2;x.beginPath();x.ellipse(30,26,30,22,-.35,0,TAU);x.fill();x.beginPath();x.ellipse(24,48,20,15,.4,0,TAU);x.fill();x.fillStyle='#fff';for(const[a,b]of[[50,16],[54,26],[40,54]]){x.beginPath();x.arc(a,b,2,0,TAU);x.fill()}});
  const wm=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,alphaTest:.4,fog:true}),wg=new T.PlaneGeometry(1,1);wg.translate(.5,0,0);wg.rotateX(-Math.PI/2);
  for(let i=0;i<(MOB?6:12);i++){const k=Math.floor(r()*pts.length),p=pts[k],[dx,dz]=dir(k),sd=r()<.5?-1:1,o=hw*(.7+r()*.8);const b=new T.Group(),l=new T.Mesh(wg,wm),rr=new T.Mesh(wg,wm);rr.scale.x=-1;b.add(l,rr);b.scale.setScalar(4+r()*2);sc.add(b);
   bfly.push({b,l,r:rr,x:p[0]-dz*sd*o,z:p[1]+dx*sd*o,ph:r()*TAU,rx:30+r()*60,rz:20+r()*50,sp:.25+r()*.25,h:14+r()*20})}}
 V3.riv={pts,len,drift,mist,bfly,hw,dir}}
/* every frame: logs follow the current (position along the river's length), butterflies flutter on looping paths */
function v3RiverFrame(dt,t){const Q=V3.riv;if(!Q)return;const{pts,len,hw}=Q,total=len[len.length-1];
 const at=s=>{let lo=0,hi=len.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(len[m]<s)lo=m;else hi=m}const f=(s-len[lo])/Math.max(1e-3,len[hi]-len[lo]),a=pts[lo],b=pts[hi];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]};
 for(const d of Q.drift){d.s+=d.sp*dt;if(d.s>total)d.s-=total;const[x,z,an]=at(d.s),nx=-Math.sin(an),nz=Math.cos(an),o=d.off+Math.sin(t*.13+d.ph)*hw*.12;
  d.g.position.set(x+nx*o,2.2+Math.sin(t*1.3+d.ph)*.5,z+nz*o);d.g.rotation.set(Math.sin(t*.9+d.ph)*.03,-an+d.rot+Math.sin(t*.2+d.ph)*.25,Math.sin(t*1.1+d.ph)*.04)}
 if(Q.mist&&V3.cam)Q.mist.mat.uniforms.uCam.value.copy(V3.cam.position);
 for(const q of Q.bfly){const a=t*q.sp+q.ph;q.b.position.set(q.x+Math.sin(a)*q.rx+Math.sin(a*2.3)*12,q.h+Math.sin(a*3.1)*8+Math.abs(Math.sin(t*9+q.ph))*3,q.z+Math.sin(a*1.4)*q.rz);
  q.b.rotation.y=-Math.atan2(Math.cos(a*1.4)*1.4*q.rz,Math.cos(a)*q.rx+Math.cos(a*2.3)*27.6)+Math.PI/2;const f=Math.sin(t*14+q.ph)*.95;q.l.rotation.z=f;q.r.rotation.z=-f}}
function v3Water(sc,x0,z0,w,h,col,o){const T=THREE;o=o||{};const look=Object.assign({},WATER_LOOK[col]||{deep:col,shal:col},o.look||{});const m=new T.Mesh(v3WaterGeo(w,h,o.shore||null,o.flow||null),v3WaterMat(look));m.rotation.x=-Math.PI/2;m.position.set(x0+w/2,1.5,z0+h/2);m.receiveShadow=true;m.renderOrder=1;sc.add(m);return m}
/* anisotropic filtering level for 3D textures: the device maximum, capped at 16 (4 on phones to save fill rate); fb before the renderer exists.
   three.js clamps to the GPU limit again when the texture is uploaded. */
/* anisotropic filtering level for a texture: the device maximum, capped at 16 on desktop and 4 on phones (fill-rate); lo = a floor for textures that were tuned at a fixed level, so phones never get less than before. fb = level before the renderer exists */
function v3Aniso(fb,lo){return V3.r?Math.min(V3.r.capabilities.getMaxAnisotropy(),Math.max(lo||0,MOB?[2,4,8,8,8,8][gfxLevel()]:[4,8,16,16,16,16][gfxLevel()])):(fb||8)}
function v3TexCanvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=v3Aniso();return t}

/* v46 glacier ice wall: a faceted, displaced slab with deep-blue crevasses, pale compressed-snow strata, a wind-carved snow cap,
   serac spikes along the top and icicles; one cached geometry per segment */
const ICEW={};function v3IceWall(hh,seed){const key=hh+'_'+(seed%7);const T=THREE;if(!ICEW[key]){
 const L=hh*2,Hh=ICE_H,W=ICE_T*2;const geo=new T.BoxGeometry(W,Hh,L,6,40,Math.max(8,Math.round(L/14)));geo.translate(0,Hh/2,0);const pos=geo.attributes.position;const cols=[];
 const hsh=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233+seed*3.17)*43758.5453;return v-Math.floor(v)};
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(hsh(xi,yi),hsh(xi+1,yi),u),lerp(hsh(xi,yi+1),hsh(xi+1,yi+1),u),v)};
 const fb=(x,y)=>vn(x,y)*.55+vn(x*2.1,y*2.1)*.3+vn(x*4.3,y*4.3)*.15;
 const deep=new T.Color('#1d5f9e'),mid=new T.Color('#6fbde8'),pale=new T.Color('#d8f1fb'),snow=new T.Color('#f6fbff'),dirt=new T.Color('#8fb3c7');
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const side=Math.sign(x)||1,top=y>Hh-1;
  const n=fb(z/38,y/46),cr=Math.pow(Math.abs(Math.sin(z/22+fb(z/90,y/120)*5)),6);  // vertical crevasse streaks
  if(Math.abs(x)>W/2-1){x+=side*((n-.5)*34-cr*16)}
  let yy=y;if(top){const sp=fb(z/26,seed)*1.0;yy=y+Math.pow(sp,2.2)*120-20;x*=.55+fb(z/30,3)*.5}
  else if(y>Hh*.7){yy=y+(fb(z/26,seed)-.5)*30*(y-Hh*.7)/(Hh*.3)}
  if(y<1)x*=1.25;pos.setXYZ(i,x,yy,z);
  // colour: strata bands, crevasses darker, top paler, base dirtier
  const band=.5+.5*Math.sin(yy/17+fb(z/60,1)*3);let c=mid.clone().lerp(pale,clamp(band*.55+n*.35,0,1)).lerp(deep,clamp(cr*1.2+(1-n)*.35-.15,0,.85));
  if(Math.abs(Math.sin(yy/41+z/400))<.06)c.lerp(dirt,.45);if(yy>Hh*.86)c.lerp(snow,clamp((yy-Hh*.86)/(Hh*.25),0,1));if(yy<14)c.lerp(snow,.5);cols.push(c.r,c.g,c.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.16,metalness:.08,envMapIntensity:1.6,emissive:new T.Color('#0b2f4f'),emissiveIntensity:.55,flatShading:true});
 // icicles + snow drift at the foot
 const ic=new T.ConeGeometry(1,1,6);const icm=new T.MeshStandardMaterial({color:new T.Color('#cfefff'),roughness:.1,metalness:.1,envMapIntensity:1.8,emissive:new T.Color('#0d3556'),emissiveIntensity:.4,flatShading:true});
 const drift=new T.MeshStandardMaterial({color:new T.Color('#f2f8fc'),roughness:.9,flatShading:true});ICEW[key]={geo,mat,ic,icm,drift,L,Hh,W,hsh}}
 const d=ICEW[key],g=new T.Group();const m=new T.Mesh(d.geo,d.mat);m.castShadow=true;m.receiveShadow=true;g.add(m);
 for(let k=0;k<Math.round(d.L/40);k++){const z=-d.L/2+20+k*40+(d.hsh(k,1)-.5)*20;for(const sd of[-1,1]){if(d.hsh(k,sd)<.35)continue;const len=18+d.hsh(k,sd+3)*46;const c=new T.Mesh(d.ic,d.icm);c.scale.set(3+d.hsh(k,5)*3,len,3+d.hsh(k,6)*3);c.rotation.x=Math.PI;c.position.set(sd*(d.W/2+4),d.Hh*.86-len/2,z);g.add(c)}}
 for(const sd of[-1,1]){const dr=new T.Mesh(new T.SphereGeometry(1,10,6),d.drift);dr.scale.set(30,16,d.L*.55);dr.position.set(sd*(d.W/2+8),0,0);dr.receiveShadow=true;g.add(dr)}
 return g}
/* hollow stepped pyramid: only the outer faces and the treads of each course (no inner faces, so standing inside costs nothing) */
function v3PyrShell(cx,cz,S,H,N,cut,col){const T=THREE,pos=[],nor=[],step=S/2/N,th=H/N;
 const quad=(a,b,c,d,n)=>{pos.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<6;i++)nor.push(...n)};
 for(let k=0;k<N;k++){const h0=k*th,h1=(k+1)*th,a=S/2-k*step,ai=k<N-1?a-step:0;
  const x0=cx-a,x1=cx+a,z0=cz-a,z1=cz+a;
  if(k===0&&cut){const[c0,c1,ch]=cut;quad([x0,h0,z0],[c0,h0,z0],[c0,h1,z0],[x0,h1,z0],[0,0,-1]);quad([c1,h0,z0],[x1,h0,z0],[x1,h1,z0],[c1,h1,z0],[0,0,-1]);quad([c0,ch,z0],[c1,ch,z0],[c1,h1,z0],[c0,h1,z0],[0,0,-1])}
  else quad([x0,h0,z0],[x1,h0,z0],[x1,h1,z0],[x0,h1,z0],[0,0,-1]);
  quad([x1,h0,z1],[x0,h0,z1],[x0,h1,z1],[x1,h1,z1],[0,0,1]);quad([x0,h0,z1],[x0,h0,z0],[x0,h1,z0],[x0,h1,z1],[-1,0,0]);quad([x1,h0,z0],[x1,h0,z1],[x1,h1,z1],[x1,h1,z0],[1,0,0]);
  // tread: ring between this course and the next one, facing up
  const X0=cx-ai,X1=cx+ai,Z0=cz-ai,Z1=cz+ai;
  if(ai>0){quad([x0,h1,z0],[x1,h1,z0],[X1,h1,Z0],[X0,h1,Z0],[0,1,0]);quad([X0,h1,Z1],[X1,h1,Z1],[x1,h1,z1],[x0,h1,z1],[0,1,0]);quad([x0,h1,z1],[X0,h1,Z1],[X0,h1,Z0],[x0,h1,z0],[0,1,0]);quad([X1,h1,Z1],[x1,h1,z1],[x1,h1,z0],[X1,h1,Z0],[0,1,0])}
  else quad([x0,h1,z1],[x1,h1,z1],[x1,h1,z0],[x0,h1,z0],[0,1,0])}
 // winding: make every triangle face its normal
 for(let i=0;i<pos.length;i+=9){const ax=pos[i+3]-pos[i],ay=pos[i+4]-pos[i+1],az=pos[i+5]-pos[i+2],bx=pos[i+6]-pos[i],by=pos[i+7]-pos[i+1],bz=pos[i+8]-pos[i+2];const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const j=i;if(nx*nor[j]+ny*nor[j+1]+nz*nor[j+2]<0){for(let c=0;c<3;c++){const t=pos[i+3+c];pos[i+3+c]=pos[i+6+c];pos[i+6+c]=t}}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 // Consistent tone across each triangle, sun-bleached treads and darker base.
 const tint=new Float32Array(pos.length);
 for(let i=0;i<pos.length;i+=9){
  const k=Math.round(Math.min(pos[i+1],pos[i+4],pos[i+7])/th);
  const v=.85+.07*Math.sin(k*4.13)+.10*k/N+.06*nor[i+1];
  for(let j=i;j<i+9;j+=3){tint[j]=v;tint[j+1]=v*.97;tint[j+2]=v*(.87+.1*k/N)}
 }
 geo.setAttribute('color',new T.BufferAttribute(tint,3));
 const mat=new T.MeshStandardMaterial({vertexColors:true,color:v3c(col),roughness:.92,metalness:0,envMapIntensity:.4});const m=new T.Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;
 v3Hold(phTex('tex','sandstone').then(t=>{try{phTriplanar(mat,t,1/260,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}));return m}
/* 3D for carved interiors: true-size stepped pyramid shell (hollow courses, real tunnel opening) + every room as floor, walls with
   doorways where rooms meet, lintels, ceilings, corbelled Grand Gallery, granite King's Chamber, torches */
function v3Carve(g,sc,B){const L=g.L,C=L.carve,d=C.def,z=C.z;
 if(g.m.interior==='khufu'){const S=10350,H=6570,N=41,cxp=1500,czp=z.y0+S/2;
  sc.add(v3PyrShell(cxp,czp,S,H,N,[1290,1410,150],'#c9b083'));
  if(gfxLevel()>=2)lintel104(B,1350,z.y0);
  // Khafre on the skyline (215 m base, 136 m tall), south-west of Khufu; it keeps a bit of its smooth casing at the top
  sc.add(v3PyrShell(-9200,z.y0+S/2+9800,9675,6120,30,null,'#c2a878'))}
 const open=(q,ax,ay,bx,by,horiz)=>{ // intervals along a wall edge that other rooms cross
  const out=[];for(const o of C.rooms){if(o===q)continue;if(horiz){if(o.y0<ay&&o.y1>ay){const a=Math.max(ax,o.x0),b=Math.min(bx,o.x1);if(b>a)out.push([a,b,o])}}else{if(o.x0<ax&&o.x1>ax){const a=Math.max(ay,o.y0),b=Math.min(by,o.y1);if(b>a)out.push([a,b,o])}}}return out.sort((u,v)=>u[0]-v[0])};
 const T=12;
 for(const q of C.rooms){let w=q.x1-q.x0,h=q.y1-q.y0,cxr=(q.x0+q.x1)/2,czr=(q.y0+q.y1)/2,wall=q.granite?'#8a5a4c':q.rough?'#a99068':'#cdb48a',flo=q.granite?'#6e4a40':q.under?'#8a7656':'#bfa67a';
  if(q.y0<z.y0){/* tunnel mouth that reaches outside: no ceiling/floor beyond the face */}
  if(q.lime){wall='#cdbd98';flo='#9e8d6c'}if(q.earth){wall='#8f6e4a';flo='#6e5638'}if(q.jade){wall='#66705a';flo='#4f5844'}if(q.brick){wall='#9c6248';flo='#8a7058'}if(q.deco){wall='#ddd5c4';flo='#8a3426'}if(q.metal){wall='#4a535c';flo='#2c3036'}if(q.obs){wall='#3a3230';flo='#1e1a18'}if(q.gal){wall='#e9e4d8';flo='#6a5440'}if(q.lib){wall='#5a3a22';flo='#3a2616'}if(q.blue){flo='#1e3a6e'}B.box(w,3,h,cxr,0,czr,{col:flo});if(!q.noceil)B.box(w+2*T,T,h+2*T,cxr,q.c,czr,{col:wall});
  for(const[ax,ay,bx,by,hz]of[[q.x0,q.y0,q.x1,q.y0,1],[q.x0,q.y1,q.x1,q.y1,1],[q.x0,q.y0,q.x0,q.y1,0],[q.x1,q.y0,q.x1,q.y1,0]]){
   if(hz&&ay===q.y0&&q.y0<z.y0)continue;if(hz&&ay===q.y1&&q.y1>z.y1)continue; // the open tunnel mouth
   const ops=open(q,ax,ay,bx,by,hz);let cur=hz?ax:ay;const end=hz?bx:by;
   const seg=(a,b,y0,hh)=>{if(b-a<2||hh<2)return;if(q.deco){domeSeg(sc,hz,a,b,y0,hh,hz?ay+(ay===q.y0?-T/2:T/2):ax+(ax===q.x0?-T/2:T/2),q.c);return}if(hz)B.box(b-a,hh,T,(a+b)/2,y0,ay+(ay===q.y0?-T/2:T/2),{col:wall});else B.box(T,hh,b-a,ax+(ax===q.x0?-T/2:T/2),y0,(a+b)/2,{col:wall})};
   for(const[a,b,o]of ops){seg(cur,a,0,q.c);const lo=Math.min(q.c,o.c);if(q.c>lo)seg(a,b,lo,q.c-lo);cur=Math.max(cur,b)}seg(cur,end,0,q.c)}
  if(gfxLevel()>=2&&q.corbel){
   // Gallery ceiling insets stay above the navigable volume.
   for(let j=1;j<=Math.min(12,Math.floor(h/115));j++){
    const at=q.y0+j*h/(1+Math.min(12,Math.floor(h/115)));
    B.box(w,8,12,(q.x0+q.x1)/2,q.c-10,at,{col:'#8f6749'});
    B.box(w*.52,3,7,(q.x0+q.x1)/2,q.c-13,at,{col:'#c39654'})
   }
  }
  if(q.corbel){for(let k=0;k<7;k++){const y=150+k*34,inset=6+k*6;B.box(inset,34,h,q.x0+inset/2,y,czr,{col:'#d6be92'});B.box(inset,34,h,q.x1-inset/2,y,czr,{col:'#d6be92'})}B.box(26,22,h,q.x0+13,0,czr,{col:'#bba275'});B.box(26,22,h,q.x1-13,0,czr,{col:'#bba275'})}
  if(q.id==='sub'){B.box(160,4,160,2560,1,4490,{col:'#3a2e22'});for(let i=0;i<9;i++)B.box(60+(i*37)%90,30+(i*53)%60,60+(i*29)%80,2300+(i*71)%480,0,4340+(i*47)%300,{col:'#8f7a58'})}}
 for(const q of C.rooms)if(q.water){const wm=v3Water(sc,q.x0,q.y0,q.x1-q.x0,q.y1-q.y0,'#3c5a4c');wm.position.y=6;wm.material.opacity=.78}
 if(g.m.interior==='hezekiah')guard('hill',()=>v3HillShell(g,sc,B));if(g.m.interior==='dome')guard('dome',()=>v3DomeShell(g,sc,B));if(g.m.interior==='qinpits')guard('qinhall',()=>v3QinHall(g,sc,B));if(g.m.interior==='hypogeum')guard('ludus',()=>v3LudusShell(g,sc,B));
 if(d.sarco){B.box(103,47,47,d.sarco[0],0,d.sarco[1],{col:'#5a3a32'})}
 // torches: a bracket, a flame and a soft glow (no extra lights, so no shader rebuilds)
 const T3=THREE;const gm=new T3.SpriteMaterial({map:V3.glowTex,color:0xffa040,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false});
 for(const[x,y]of d.torches||[]){B.box(6,26,6,x,70,y,{col:'#3a2a1a'});const fl=new T3.Mesh(v3Geo('cone'),v3Mat('#ffb040',{basic:true}));fl.scale.set(5,14,5);fl.position.set(x,104,y);sc.add(fl);const sp=new T3.Sprite(gm);sp.scale.set(120,120,1);sp.position.set(x,104,y);sc.add(sp)}
 // portals: a glowing stair mouth
 for(const q of L.portals||[]){const r=new T3.Mesh(new T3.RingGeometry(q.r*.7,q.r,32),v3Mat('#3ff0ff',{basic:true,op:.5,ds:true}));r.rotation.x=-Math.PI/2;r.position.set(q.x,4,q.y);sc.add(r);B.box(q.r*1.4,2,q.r*1.4,q.x,1,q.y,{col:'#1a140e'})}}
/* ---------- v53: Jade Warden (an invented order of temple guardians): carved wooden mask, jade eyes, leaf cape, shield, blowgun ---------- */
function v3Guardian(g,r){const T=THREE,s2=r/17*.95;const h=v3Human2({suit:'#4c5a36',pants:'#3f4a2c',armor:'#8a6238',glove:'#2e3a26',boot:'#3a2c1e',pouch:'#6a5232',skin:'#7a5238',s:s2});const u=h.userData,ch=u.chest,hd=u.head;
 const wood=v3S('#a8773f',{rough:.7}),dark=v3S('#4a3420',{rough:.8}),jade=v3Mat('#4fe0b0',{basic:true}),teal=v3S('#1f7a66',{rough:.6}),ochre=v3S('#c98a3a',{rough:.65}),leaf=v3S('#3f6a2e',{rough:.9});
 v3M(hd,'sphs',v3S('#6b4a33',{rough:.6}),4.8*s2,5.4*s2,4.6*s2,.2*s2,4.4*s2,0);
 v3M(hd,'box',wood,2.2*s2,9.6*s2,8.6*s2,5.4*s2,4.6*s2,0);v3M(hd,'box',teal,.4*s2,1.2*s2,8.8*s2,6.6*s2,6.6*s2,0);v3M(hd,'box',ochre,.4*s2,2.4*s2,1.4*s2,6.6*s2,2.4*s2,0);
 for(const z of[-1,1])v3M(hd,'box',jade,.5*s2,1.1*s2,2.2*s2,6.7*s2,5.5*s2,z*2.1*s2);
 v3M(hd,'cyl',ochre,7*s2,1.1*s2,7*s2,-.5*s2,9.5*s2,0,[Math.PI/2,0,0]);v3M(hd,'cyl',teal,5.2*s2,1.3*s2,5.2*s2,-.5*s2,9.5*s2,0,[Math.PI/2,0,0]);
 v3M(ch,'box',leaf,1.8*s2,17*s2,15*s2,-9.4*s2,2.5*s2,0);v3M(ch,'box',v3S('#6e4c2a',{rough:.75}),1.2*s2,4.2*s2,8*s2,8.9*s2,5.2*s2,0);for(let k=0;k<7;k++){const a2=(k-3)*.32;v3M(ch,'sphs',k%2?jade:ochre,1*s2,1*s2,1*s2,8.6*s2+Math.cos(a2)*.6*s2,11.6*s2-Math.abs(k-3)*.55*s2,Math.sin(a2)*5.4*s2)}
 const lo=u.arms[0][1];v3M(lo,'cyl',wood,7.5*s2,1.3*s2,7.5*s2,0,-5*s2,-3.2*s2,[Math.PI/2,0,0]);v3M(lo,'cyl',teal,4.6*s2,1.5*s2,4.6*s2,0,-5*s2,-3.4*s2,[Math.PI/2,0,0]);v3M(lo,'sphs',ochre,1.4*s2,1.4*s2,1.4*s2,0,-5*s2,-4.3*s2);
 const rf=new T.Group();rf.position.set(13*s2,5.5*s2,5*s2);ch.add(rf);v3M(rf,'cyl',dark,.75*s2,32*s2,.75*s2,12*s2,.6*s2,0,[0,0,Math.PI/2]);v3M(rf,'cyl',ochre,1.1*s2,2*s2,1.1*s2,-3*s2,.6*s2,0,[0,0,Math.PI/2]);v3M(rf,'box',v3Mat('#9be36a',{basic:true}),.6*s2,.6*s2,.6*s2,28*s2,.6*s2,0);
 u.gun=rf;v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;g.userData.s=s2}

/* ---------- v53: Dome of the Rock surfaces, all painted on canvases (no downloads) ---------- */
const DOMEC={};
function domeMarble(x,X0,Y0,w,h,r){x.fillStyle='#e9e4d8';x.fillRect(X0,Y0,w,h);const g=x.createLinearGradient(X0,Y0,X0+w,Y0+h);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(150,140,120,.18)');x.fillStyle=g;x.fillRect(X0,Y0,w,h);
 for(let i=0;i<16;i++){x.strokeStyle=`rgba(110,104,92,${.12+r()*.28})`;x.lineWidth=.6+r()*1.8;x.beginPath();let px=X0+r()*w,py=Y0+r()*h;x.moveTo(px,py);for(let k=0;k<5;k++){const qx=px+(r()-.5)*60,qy=py+(r()-.5)*60;px+=(r()-.5)*w*.45;py+=(r()-.5)*h*.45;x.quadraticCurveTo(qx,qy,px,py)}x.stroke()}}
function domeWallTex(){if(DOMEC.wall)return DOMEC.wall;const t=v3TexCanvas(512,1024,(x,W,H)=>{const r=mulberry(91);const mz=H*.6;
 x.fillStyle='#b8902f';x.fillRect(0,0,W,mz);for(let i=0;i<6000;i++){x.fillStyle=r()<.5?'rgba(255,226,140,.35)':'rgba(110,70,15,.25)';x.fillRect(r()*W,r()*mz,3,3)}
 x.lineCap='round';for(let k=0;k<4;k++){const cy=mz*(.2+k*.21);for(let j=0;j<3;j++){const cx=W*(j+.5)/3+(k%2?W/6:0);x.strokeStyle='#1f6b4a';x.lineWidth=9;x.beginPath();x.arc(cx,cy,48,0,TAU*.8);x.stroke();x.strokeStyle='#3fb3a0';x.lineWidth=4;x.beginPath();x.arc(cx,cy,30,.5,TAU*.9);x.stroke();
  for(let l=0;l<6;l++){const a=l*TAU/6;x.fillStyle=l%2?'#2a8a5a':'#9a2a3a';x.beginPath();x.ellipse(cx+Math.cos(a)*48,cy+Math.sin(a)*48,10,5,a,0,TAU);x.fill()}x.fillStyle='#f3e6b8';x.beginPath();x.arc(cx,cy,8,0,TAU);x.fill()}}
 x.fillStyle='#163a6a';x.fillRect(0,0,W,H*.05);x.strokeStyle='#f2efe4';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.ellipse((i+.5)*W/8,H*.025,W/18,H*.014,0,0,TAU);x.stroke()}
 x.fillStyle='#d8b24c';x.fillRect(0,mz,W,H*.03);x.fillStyle='#5a3a10';x.fillRect(0,mz,W,3);x.fillRect(0,mz+H*.03-3,W,3);
 const y0=mz+H*.03;x.save();x.beginPath();x.rect(0,y0,W,H-y0);x.clip();domeMarble(x,0,y0,W,H-y0,r);x.restore();x.strokeStyle='rgba(90,80,60,.55)';x.lineWidth=4;for(let j=0;j<2;j++)x.strokeRect(j*W/2+14,y0+20,W/2-28,H-y0-40)});
 t.wrapS=THREE.RepeatWrapping;t.anisotropy=v3Aniso(8,8);return DOMEC.wall=t}
function domeWallMat(){return DOMEC.wm||(DOMEC.wm=new THREE.MeshStandardMaterial({map:domeWallTex(),emissiveMap:domeWallTex(),emissive:v3c('#3a2e18'),roughness:.5,metalness:.1,envMapIntensity:.6}))}
function domeWallGeo(len,hh,y0,c){const g=new THREE.BoxGeometry(len,hh,12);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*len/300,(y0+uv.getY(i)*hh)/Math.max(1,c));return g}
function domeSeg(sc,hz,a,b,y0,hh,off,c){const m=new THREE.Mesh(domeWallGeo(b-a,hh,y0,c),domeWallMat());if(hz)m.position.set((a+b)/2,y0+hh/2,off);else{m.position.set(off,y0+hh/2,(a+b)/2);m.rotation.y=Math.PI/2}m.receiveShadow=true;sc.add(m)}
function domeFaceTex(){if(DOMEC.face)return DOMEC.face;const t=v3TexCanvas(1024,640,(x,W,H)=>{const r=mulberry(57);const yT=H*.03,yI=H*.11,yW=H*.7;
 x.save();x.beginPath();x.rect(0,yW,W,H-yW);x.clip();domeMarble(x,0,yW,W,H-yW,r);x.restore();x.strokeStyle='rgba(110,100,80,.5)';x.lineWidth=3;for(let j=0;j<7;j++)x.strokeRect(j*W/7+8,yW+14,W/7-16,H-yW-24);
 x.fillStyle='#1e5a9a';x.fillRect(0,yI,W,yW-yI);const tl=W/64;for(let i=0;i<64;i++)for(let j=0;j<Math.ceil((yW-yI)/tl);j++){const px=i*tl,py=yI+j*tl;x.fillStyle=(i+j)%2?'#235fa4':'#1b528f';x.fillRect(px+1,py+1,tl-2,tl-2);x.fillStyle=(i*7+j*3)%5===0?'#f2e9c8':'#3aa0c8';x.beginPath();x.arc(px+tl/2,py+tl/2,tl*.18,0,TAU);x.fill()}
 const aw=W/7;for(let k=0;k<7;k++){const cx=(k+.5)*aw,w2=aw*.36,top=yI+(yW-yI)*.18,bot=yW-6;x.beginPath();x.moveTo(cx-w2,bot);x.lineTo(cx-w2,top+w2*.9);x.quadraticCurveTo(cx-w2,top,cx,top-w2*.35);x.quadraticCurveTo(cx+w2,top,cx+w2,top+w2*.9);x.lineTo(cx+w2,bot);x.closePath();
  const win=k>0&&k<6;x.fillStyle=win?'#0d1f38':'#16477f';x.fill();x.strokeStyle='#f3efe2';x.lineWidth=6;x.stroke();x.strokeStyle='#e2c35a';x.lineWidth=2;x.stroke();
  if(win){x.save();x.clip();x.strokeStyle='rgba(160,200,230,.55)';x.lineWidth=2;for(let gx=cx-w2;gx<cx+w2;gx+=10){x.beginPath();x.moveTo(gx,top-w2);x.lineTo(gx,bot);x.stroke()}for(let gy=top-w2;gy<bot;gy+=10){x.beginPath();x.moveTo(cx-w2,gy);x.lineTo(cx+w2,gy);x.stroke()}x.restore()}}
 x.fillStyle='#0f2c55';x.fillRect(0,yT,W,yI-yT);x.strokeStyle='#f4f1e6';x.lineWidth=3;for(let i=0;i<40;i++){const cx=(i+.5)*W/40;x.beginPath();x.moveTo(cx-10,yI-8);x.bezierCurveTo(cx-6,yT+4,cx+6,yT+4,cx+10,yI-8);x.stroke()}
 x.fillStyle='#3fb0c8';x.fillRect(0,0,W,yT);x.fillStyle='#e8d9a8';x.fillRect(0,yI-3,W,3);x.fillRect(0,yW-3,W,3)});t.anisotropy=v3Aniso(8,8);return DOMEC.face=t}
function domeDrumTex(inner){const k=inner?'drumI':'drum';if(DOMEC[k])return DOMEC[k];const t=v3TexCanvas(512,360,(x,W,H)=>{const r=mulberry(inner?13:31);
 x.fillStyle=inner?'#b8902f':'#1e5a9a';x.fillRect(0,0,W,H);
 if(inner){for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'rgba(255,230,150,.35)':'rgba(30,110,80,.35)';x.fillRect(r()*W,r()*H,3,3)}}else{const tl=W/16;for(let i=0;i<16;i++)for(let j=0;j<12;j++){x.fillStyle=(i+j)%2?'#235fa4':'#1b528f';x.fillRect(i*tl+1,j*tl+1,tl-2,tl-2);x.fillStyle='#3aa0c8';x.beginPath();x.arc(i*tl+tl/2,j*tl+tl/2,tl*.16,0,TAU);x.fill()}}
 for(let k2=0;k2<2;k2++){const cx=(k2+.5)*W/2,w2=W*.12,top=H*.24,bot=H*.84;x.beginPath();x.moveTo(cx-w2,bot);x.lineTo(cx-w2,top+w2);x.quadraticCurveTo(cx-w2,top,cx,top-w2*.4);x.quadraticCurveTo(cx+w2,top,cx+w2,top+w2);x.lineTo(cx+w2,bot);x.closePath();x.fillStyle=inner?'#ffe7a8':'#0d1f38';x.fill();x.strokeStyle=inner?'#7a1f2a':'#f3efe2';x.lineWidth=7;x.stroke();
  if(inner){x.save();x.clip();for(let i=0;i<30;i++){x.fillStyle=['#e04a3a','#3a8adf','#3fbf7f','#ffd35a'][i%4];x.globalAlpha=.55;x.beginPath();x.arc(cx+(r()-.5)*w2*2,top+r()*(bot-top),6+r()*8,0,TAU);x.fill()}x.globalAlpha=1;x.restore()}}
 x.fillStyle=inner?'#7a1f2a':'#0f2c55';x.fillRect(0,0,W,H*.08);x.fillRect(0,H*.92,W,H*.08);x.fillStyle='#e2c35a';x.fillRect(0,H*.08,W,4);x.fillRect(0,H*.92-4,W,4)});
 t.wrapS=THREE.RepeatWrapping;t.repeat.set(8,1);t.anisotropy=v3Aniso(8,8);return DOMEC[k]=t}
function domeInnerTex(){if(DOMEC.idome)return DOMEC.idome;const t=v3TexCanvas(1024,512,(x,W,H)=>{const g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,'#8a1f22');g.addColorStop(.55,'#a8322a');g.addColorStop(1,'#d8a84a');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<32;i++){const cx=(i+.5)*W/32;x.strokeStyle='rgba(240,200,110,.85)';x.lineWidth=3;x.beginPath();x.moveTo(cx,H);for(let y=H;y>0;y-=16)x.lineTo(cx+Math.sin(y*.05+i)*12,y);x.stroke();
  for(let y=H-30;y>40;y-=58){const px=cx+Math.sin(y*.05+i)*12;x.fillStyle='rgba(255,215,120,.9)';x.beginPath();x.ellipse(px,y,9,14,0,0,TAU);x.fill();x.fillStyle='#1f5a7a';x.beginPath();x.arc(px,y,4,0,TAU);x.fill()}}
 x.fillStyle='#e8c46a';x.fillRect(0,0,W,H*.06)});t.wrapS=THREE.RepeatWrapping;t.anisotropy=v3Aniso(8,8);return DOMEC.idome=t}

/* the Dome of the Rock at true scale (45 u = 1 m): upper platform, octagon of tiled faces with the north porch, lead roof,
   tiled drum, gold dome and finial; inside: painted drum and dome, inner colonnade, the Foundation Stone and its rail, lamps;
   on the plaza: the Dome of the Chain */
function v3DomeShell(g,sc,B){const T=THREE,cx=1700,cz=1900,A=1050,TH=200,WH=700,L8=2*A*Math.tan(Math.PI/8),stone='#dcd3bf',trim='#e8e2d2';
 {const sh=new T.Shape();sh.moveTo(-1100,-1100);sh.lineTo(1100,-1100);sh.lineTo(1100,1100);sh.lineTo(-1100,1100);sh.closePath();const R8=A/Math.cos(Math.PI/8),hp=new T.Path();
  for(let k=0;k<8;k++){const ph=k*Math.PI/4+Math.PI/8;if(k===0){hp.moveTo(R8*Math.sin(-Math.PI/8),R8*Math.cos(-Math.PI/8))}if(k===0){hp.lineTo(-75,A);hp.lineTo(-75,1098);hp.lineTo(75,1098);hp.lineTo(75,A)}hp.lineTo(R8*Math.sin(ph),R8*Math.cos(ph))}hp.closePath();sh.holes.push(hp);
  const tm=new T.MeshStandardMaterial({color:v3c('#d9d0bc'),roughness:.85,envMapIntensity:.5});const te=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:TH,bevelEnabled:false,curveSegments:1}),tm);te.rotation.x=-Math.PI/2;te.position.set(cx,0,cz);te.castShadow=te.receiveShadow=true;sc.add(te);
  v3Hold(phTex('tex','stonewall').then(t=>{try{phTriplanar(tm,t,1/150,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}))}
 for(const[x0,x1]of[[600,1625],[1775,2800]])B.box(x1-x0,34,14,(x0+x1)/2,TH,807,{col:trim});B.box(14,34,2200,607,TH,1900,{col:trim});B.box(14,34,2200,2793,TH,1900,{col:trim});B.box(2200,34,14,1700,TH,2993,{col:trim});
 B.box(g.L.w+600,2,g.L.h+600,g.L.w/2,0,g.L.h/2,{col:'#b3aa96'});
 const marble=new T.MeshStandardMaterial({color:v3c('#ece6da'),roughness:.32,metalness:0,envMapIntensity:.9});const gcap=v3Mat('#d8b04a',{rough:.3,metal:.8,flat:false});const colG=new T.CylinderGeometry(15,17,1,18);
 const col=(x,z,h,y0)=>{y0=y0||0;const m=new T.Mesh(colG,marble);m.scale.y=h;m.position.set(x,y0+h/2,z);m.castShadow=m.receiveShadow=true;sc.add(m);B.box(42,18,42,x,y0,z,{col:'#d6cfbf'});const cp=new T.Mesh(v3Geo('box'),gcap);cp.scale.set(44,24,44);cp.position.set(x,y0+h+12,z);sc.add(cp)};
 // octagon faces (the north face keeps a door into the porch)
 const fmat=new T.MeshStandardMaterial({map:domeFaceTex(),roughness:.38,metalness:.05,envMapIntensity:.8});
 const part=(grp,u0,u1,v0,v1)=>{const geo=new T.PlaneGeometry((u1-u0)*L8,(v1-v0)*(WH-TH));const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,u0+(u1-u0)*uv.getX(i),v0+(v1-v0)*uv.getY(i));const m=new T.Mesh(geo,fmat);m.position.set((u0+u1)/2*L8-L8/2,TH+(v0+v1)/2*(WH-TH),0);m.castShadow=m.receiveShadow=true;grp.add(m)};
 for(let i=0;i<8;i++){const th=i*Math.PI/4,nx=Math.sin(th),nz=-Math.cos(th);const grp=new T.Group();grp.position.set(cx+nx*A,0,cz+nz*A);grp.rotation.y=Math.atan2(nx,nz);
  if(i===0){const dw=88/L8;part(grp,0,.5-dw,0,1);part(grp,.5+dw,1,0,1);part(grp,.5-dw,.5+dw,(300-TH)/(WH-TH),1)}else part(grp,0,1,0,1);sc.add(grp);
  B.box(L8+6,34,22,cx+nx*(A-8),WH,cz+nz*(A-8),{ry:-th,col:trim})}
 const R8=A/Math.cos(Math.PI/8),sh=new T.Shape();for(let k=0;k<8;k++){const ph=k*Math.PI/4+Math.PI/8,px=R8*Math.sin(ph),py=R8*Math.cos(ph);k?sh.lineTo(px,py):sh.moveTo(px,py)}sh.closePath();const hole=new T.Path();hole.absarc(0,0,440,0,TAU,true);sh.holes.push(hole);
 const roof=new T.Mesh(new T.ShapeGeometry(sh,48),v3Mat('#8d9297',{rough:.6,metal:.3,flat:false}));roof.rotation.x=-Math.PI/2;roof.position.set(cx,WH+1,cz);roof.receiveShadow=true;sc.add(roof);
 const drum=new T.Mesh(new T.CylinderGeometry(440,440,384,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(false),roughness:.4,envMapIntensity:.8}));drum.position.set(cx,WH+192,cz);drum.castShadow=drum.receiveShadow=true;sc.add(drum);
 const gold=new T.MeshStandardMaterial({color:v3c('#f3c457'),metalness:1,roughness:.2,envMapIntensity:1.7});
 const band=new T.Mesh(new T.CylinderGeometry(448,448,24,64,1,true),gold);band.position.set(cx,WH+384+12,cz);sc.add(band);
 const prof=[];for(let i=0;i<=28;i++){const t=i/28*Math.PI/2;prof.push(new T.Vector2(Math.max(.5,447*Math.cos(t)),470*Math.sin(t)+34*Math.pow(t/(Math.PI/2),7)))}
 const DY=WH+396,dome=new T.Mesh(new T.LatheGeometry(prof,72),gold);dome.position.set(cx,DY,cz);dome.castShadow=true;sc.add(dome);
 const topY=DY+503;const fin=new T.Mesh(new T.CylinderGeometry(4,6,90,10),gold);fin.position.set(cx,topY+45,cz);sc.add(fin);for(const[yy,rr]of[[16,13],[42,10],[64,8]]){const b=new T.Mesh(new T.SphereGeometry(rr,14,10),gold);b.position.set(cx,topY+yy,cz);sc.add(b)}
 const cres=new T.Mesh(new T.TorusGeometry(16,3,8,24,Math.PI*1.35),gold);cres.position.set(cx,topY+104,cz);cres.rotation.z=-1.175*Math.PI;sc.add(cres);
 // inside the drum and the dome
 const iDrum=new T.Mesh(new T.CylinderGeometry(425,425,396,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(true),emissiveMap:domeDrumTex(true),emissive:v3c('#7a6a50'),roughness:.45,metalness:.25,side:T.BackSide}));iDrum.position.set(cx,WH+198,cz);sc.add(iDrum);
 const iDome=new T.Mesh(new T.LatheGeometry(prof.map(q=>new T.Vector2(q.x*.95,q.y*.95)),72),new T.MeshStandardMaterial({map:domeInnerTex(),emissiveMap:domeInnerTex(),emissive:v3c('#5a4030'),roughness:.5,metalness:.3,side:T.BackSide}));iDome.position.set(cx,DY,cz);sc.add(iDome);
 const sq=new T.Shape(),h0=412;sq.moveTo(-h0,-h0);sq.lineTo(h0,-h0);sq.lineTo(h0,h0);sq.lineTo(-h0,h0);sq.closePath();const ho=new T.Path();ho.absarc(0,0,425,0,TAU,true);sq.holes.push(ho);
 const slab=new T.Mesh(new T.ShapeGeometry(sq,48),v3Mat('#b08a3e',{rough:.5,metal:.35,ds:true,flat:false}));slab.rotation.x=-Math.PI/2;slab.position.set(cx,WH,cz);sc.add(slab);
 // inner colonnade with its arcade band
 for(const[x,z]of domeCols())col(x,z,300);
 const arc=new T.Mesh(new T.CylinderGeometry(352,352,70,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(true),emissiveMap:domeDrumTex(true),emissive:v3c('#5a4a30'),roughness:.45,metalness:.25,side:T.DoubleSide}));arc.position.set(cx,359,cz);sc.add(arc);
 // the Foundation Stone and its wooden rail
 const rg=new T.IcosahedronGeometry(1,4),pp=rg.attributes.position;for(let i=0;i<pp.count;i++){let x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);const n=1+.13*Math.sin(x*3.1+1.3)*Math.cos(z*2.7+.4)+.08*Math.sin(x*7+z*5+2)+.05*Math.sin(x*15-z*11)+.03*Math.sin(x*31+z*23)+.02*Math.cos(x*47-z*41);x*=235*n;z*=180*n;y=Math.max(y,-.15)*(64+18*Math.sin(x*.02+z*.015))*n;pp.setXYZ(i,x,y,z)}rg.computeVertexNormals();
 {const cl=[],c1=v3c('#b9a782'),c2=v3c('#7d6c52'),c3=new T.Color();for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i),y=pp.getY(i);const k=clamp(.5+.28*Math.sin(x*.045+z*.03)+.18*Math.sin(x*.13-z*.11)+.1*Math.sin(x*.41+z*.37)-y*.002,0,1);c3.copy(c2).lerp(c1,k);cl.push(c3.r,c3.g,c3.b)}rg.setAttribute('color',new T.Float32BufferAttribute(cl,3))}
 const rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,envMapIntensity:.35});const rock=new T.Mesh(rg,rm);rock.position.set(cx,-6,cz);rock.castShadow=rock.receiveShadow=true;sc.add(rock);
 for(let i=0;i<34;i++){const a=i/34*TAU;B.cyl(3,62,cx+Math.cos(a)*292,0,cz+Math.sin(a)*222,{col:'#6e4a2a'})}const rail=new T.Mesh(new T.TorusGeometry(1,.011,6,96),v3Mat('#6e4a2a',{rough:.7,flat:false}));rail.rotation.x=Math.PI/2;rail.scale.set(292,222,240);rail.position.set(cx,60,cz);sc.add(rail);
 // hanging lamps
 const gm=new T.SpriteMaterial({map:V3.glowTex,color:0xffc870,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),lm=v3Mat('#ffe0a0',{basic:true});
 const lamp=(x,z,y,c)=>{const m=new T.Mesh(v3Geo('sph'),lm);m.scale.set(7,8,7);m.position.set(x,y,z);sc.add(m);B.box(2,c-y,2,x,y,z,{col:'#8a6a2a'});const sp=new T.Sprite(gm);sp.scale.set(120,120,1);sp.position.set(x,y,z);sc.add(sp)};
 for(let x=1100;x<=2300;x+=300){lamp(x,1270,300,420);lamp(x,2530,300,420)}for(let z=1600;z<=2200;z+=300){lamp(1070,z,300,420);lamp(2330,z,300,420)}for(let i=0;i<8;i++){const a=i/8*TAU+.2;lamp(cx+Math.cos(a)*300,cz+Math.sin(a)*300,430,WH)}lamp(2640,2840,120,180);lamp(1700,760,220,300);
 // north porch: columns and the arch of the Gate of Paradise; arcades (qanatir) along the platform edge
 col(1606,652,290);col(1794,652,290);const ar=new T.Mesh(new T.TorusGeometry(94,11,8,28,Math.PI),marble);ar.position.set(1700,205,646);sc.add(ar);
 for(const[a,b]of[[1190,1580],[1820,2210]]){const n=5,sp=(b-a)/n;for(let k=0;k<=n;k++)col(a+sp*k,840,170,TH);for(let k=0;k<n;k++){const am=new T.Mesh(new T.TorusGeometry(sp/2,9,8,20,Math.PI),marble);am.position.set(a+sp*(k+.5),TH+194,840);sc.add(am)}B.box(b-a+40,26,40,(a+b)/2,TH+194+sp/2,840,{col:trim})}
 // the Dome of the Chain on the plaza, east of the Dome
 const dc=[cx+1380,cz];B.box(280,10,280,dc[0],0,dc[1],{col:'#d8cfbb'});for(let k=0;k<11;k++){const a=k/11*TAU;col(dc[0]+Math.cos(a)*108,dc[1]+Math.sin(a)*108,180,10)}
 const drf=new T.Mesh(new T.CylinderGeometry(132,132,22,11),marble);drf.position.set(dc[0],225,dc[1]);sc.add(drf);const ddm=new T.Mesh(new T.SphereGeometry(82,28,14,0,TAU,0,Math.PI/2),v3Mat('#8d9297',{rough:.5,metal:.35,flat:false}));ddm.position.set(dc[0],236,dc[1]);ddm.castShadow=true;sc.add(ddm)}

/* the City of David, c. 701 BCE: a terraced limestone hill (the spring cave opens at its foot), the walled city on top with
   flat-roofed houses, the large stone structure at the north end, olive trees on the terraces */
function v3HillShell(g,sc,B){const z0=1400,z1=3300,x0=600,x1=2400,lime=['#c2b18c','#b2a07c','#cdbd98','#b8a682','#d6c8a6'];const r=mulberry(19);
 B.box(1300-x0,170,z1-z0,(x0+1300)/2,0,(z0+z1)/2,{col:lime[1]});B.box(x1-1460,170,z1-z0,(1460+x1)/2,0,(z0+z1)/2,{col:lime[1]});B.box(160,170,z1-1720,1380,0,(1720+z1)/2,{col:lime[1]});
 B.box(x1-x0-140,160,z1-z0-140,(x0+x1)/2,170,(z0+z1)/2,{col:lime[0]});B.box(x1-x0-600,150,z1-z0-600,(x0+x1)/2,330,(z0+z1)/2,{col:lime[2]});
 // a stone spring-house frame around the cave mouth
 B.box(40,190,40,1290,0,1250,{col:lime[3]});B.box(40,190,40,1470,0,1250,{col:lime[3]});B.box(240,40,50,1380,170,1250,{col:lime[3]});
 const wy=480,X0=900,X1=2100,Z0=1700,Z1=3000;
 const wall=(ax,az,bx,bz)=>{const len=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax);B.box(len,70,28,(ax+bx)/2,wy,(az+bz)/2,{ry,col:lime[3]});const n=Math.floor(len/40);for(let k=0;k<n;k+=2){const t=(k+.5)/n;B.box(20,18,30,ax+(bx-ax)*t,wy+70,az+(bz-az)*t,{ry,col:lime[3]})}};
 wall(X0,Z0,X1,Z0);wall(X1,Z0,X1,Z1);wall(X1,Z1,X0,Z1);wall(X0,Z1,X0,Z0);
 for(const[tx,tz]of[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1],[1500,Z0],[1500,Z1],[X0,2350],[X1,2350],[X0,2020],[X1,2680]]){B.box(110,150,110,tx,wy,tz,{col:lime[1]});for(const[dx,dz]of[[-40,-40],[40,-40],[40,40],[-40,40]])B.box(24,20,24,tx+dx,wy+150,tz+dz,{col:lime[1]})}
 B.box(320,150,220,1500,wy,1820,{col:lime[4]});B.box(330,8,230,1500,wy+150,1820,{col:'#b9a98a'});
 for(let gx=980;gx<2020;gx+=125)for(let gz=1980;gz<2930;gz+=125){if(r()<.2)continue;const w=78+r()*40,d=78+r()*40,hh=56+r()*34,col=lime[Math.floor(r()*5)],hx=gx+r()*14,hz=gz+r()*14;
  B.box(w,hh,d,hx,wy,hz,{col});B.box(w+6,6,d+6,hx,wy+hh,hz,{col:'#b4a486'});B.box(24,40,4,hx,wy,hz+d/2+1,{col:'#3a2e22'});
  for(let k=0;k<3;k++)B.cyl(2.6,w+10,hx,wy+hh-8,hz-d/3+k*d/3,{col:'#6a4e30',rz:Math.PI/2,center:true});
  if(r()<.3){const w2=w*.55,d2=d*.55;B.box(w2,40,d2,hx-w*.18,wy+hh+6,hz-d*.18,{col});B.box(w2+4,5,d2+4,hx-w*.18,wy+hh+46,hz-d*.18,{col:'#b4a486'})}}
 const tree=(x,y,z)=>{B.cyl(6,44,x,y,z,{col:'#5a4632'});B.sph(34+r()*12,32,34+r()*12,x,y+62,z,{col:r()<.5?'#6f7d50':'#606e46'})};
 for(let i=0;i<46;i++){const sd=i%4,t=r();let x,z;if(sd===0){x=670+t*1660;z=1470+40+r()*150}else if(sd===1){x=670+t*1660;z=3230-40-r()*150}else if(sd===2){x=670+40+r()*150;z=1470+t*1760}else{x=2330-40-r()*150;z=1470+t*1760}if(x>X0-10&&x<X1+10&&z>Z0-10&&z<Z1+10)continue;tree(x,330,z)}
 for(let i=0;i<120;i++){const sd=i%3,t=r();let x,z,y;if(sd===0){y=170;const e=r()*4|0;x=e<2?600+35+t*1730:(e===2?635:2365);z=e<2?(e?3265:1435):1435+t*1830}else{y=330;x=920+t*1160;z=r()<.5?1715:2985}if(Math.abs(x-1380)<120&&z<1600)continue;B.sph(14+r()*16,10+r()*8,14+r()*16,x,y+4,z,{col:r()<.5?'#5e6b3e':'#4f5c34'})}}

