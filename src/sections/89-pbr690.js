/* ================= 68.0 surface maps (PBR) =================
   Ground, boulders, walls and trunks were a colour photo on a smooth surface. assets/surf_*.webp (tools/make_pbr_maps.py) adds,
   for each photo, the slope (R,G) and height (B): light now follows cracks and joints, hollows get less sky light and high
   spots are a little smoother. City facades and streets already had normal maps; assets/u_*_h.webp adds height for them.
   The shader code is always compiled in, with a strength uniform: a setting or graphics level changes it live, no recompile.
   Strength 0 reads no texture and loads no file. */
const PBR69={tx:{},ground:{value:0},solid:{value:0},city:{value:0},flat:null};
/* graphics level -> [ground, boulders and walls, city]. Medium (the usual phone level) pays for the ground only */
function pbr69Budget(level,off){return off||level<=0?[0,0,0]:level===1?[.7,0,0]:level===2?[.95,.95,.9]:[1.1,1.1,1]}
function pbr69Slot(file){let s=PBR69.tx[file];if(s)return s;const T=THREE;if(!PBR69.flat){PBR69.flat=new T.DataTexture(new Uint8Array([128,128,190,255]),1,1,T.RGBAFormat);PBR69.flat.needsUpdate=true}
 return PBR69.tx[file]={value:PBR69.flat,file,st:0,used:0}}
function pbr69Load(s){if(s.st)return;s.st=1;const T=THREE,p=phImg('assets/'+s.file+'.webp').then(im=>{const t=new T.Texture(im);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=v3Aniso(4);t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;s.value=t;s.st=2}).catch(()=>{s.st=3});v3Hold(p)}
function pbr69Key(tex){const m=/tex_(\w+)\.jpg/.exec(tex&&tex._img&&tex._img.src||'');return m?m[1]:''}
const PBR69_HEAD='uniform sampler2D tSurf69;uniform float uSurf69;float ao69=1.;\n';
const PBR69_AO=`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=ao69;reflectedLight.indirectSpecular*=ao69;reflectedLight.directDiffuse*=mix(1.,ao69,.45);`;
/* called at the end of phTriplanar's shader hook: vTP / vTN / bw / tScale / mixv / pool142 come from there */
function pbr69Shader(sh,tex,tint){const key=pbr69Key(tex);if(!key)return;const s=pbr69Slot('surf_'+key);s.used=tint?2:1;sh.uniforms.tSurf69=s;sh.uniforms.uSurf69=tint?PBR69.solid:PBR69.ground;sh.uniforms.uNrm69=typeof FX70==='undefined'?{value:1}:FX70.nrm;sh.uniforms.uRgh69=typeof FX70==='undefined'?{value:1}:FX70.rgh;
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNrm69,uRgh69;\n'+PBR69_HEAD).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float near69=uSurf69*(1.-smoothstep(500.,2100.,length(vViewPosition)));
 if(near69>.004){vec3 d69;float h69;
 ${tint?`vec3 a69=texture2D(tSurf69,vTP.zy*tScale).xyz,b69=texture2D(tSurf69,vTP.xz*tScale).xyz,c69=texture2D(tSurf69,vTP.xy*tScale).xyz;
  h69=a69.z*bw.x+b69.z*bw.y+c69.z*bw.z;a69=a69*2.-1.;b69=b69*2.-1.;c69=c69*2.-1.;
  d69=vec3(0.,a69.y,a69.x)*bw.x+vec3(b69.x,0.,b69.y)*bw.y+vec3(c69.xy,0.)*bw.z;`
 :`vec3 b69=texture2D(tSurf69,vTP.xz*tScale).xyz;if(uSurf69>.8)b69=mix(b69,texture2D(tSurf69,vTP.xz*tScale*.23+vec2(.37,.11)).xyz,clamp(.08+gmN(vTP.xz*.0019)*.84,0.,1.)*.55);
  h69=b69.z;b69=b69*2.-1.;d69=vec3(b69.x,0.,b69.y);`}
  d69*=${tint?'2.1':'1.6'}*near69*uNrm69*(1.-pool142);vec3 wn69=normalize(vTN);d69-=wn69*dot(wn69,d69);
  normal=normalize(normal+(viewMatrix*vec4(d69,0.)).xyz);
  ao69=mix(1.,mix(.42,1.08,smoothstep(.04,.62,h69)),min(near69,1.)*(1.-pool142));
  roughnessFactor=clamp(roughnessFactor+(.5-h69)*.46*near69*uRgh69*(1.-pool142),.1,1.);}`).replace('#include <aomap_fragment>',PBR69_AO)}
/* parallax: joints and cracks really sit deeper. Every later read of vUv uses the shifted coordinate */
function par71(f){const mark='#include <uv_pars_fragment>',m='void main() {';if(!f.includes(mark)||!f.includes(m))return f;
 return f.replace(mark,mark+`\nuniform float uPar71;vec2 uvP71;vec2 rawUv71(){return vUv;}\n#define vUv uvP71`).replace(m,m+`\n uvP71=rawUv71();float pd71=length(vViewPosition);if(uPar71>.01&&pd71<420.){vec3 px71=dFdx(-vViewPosition),py71=dFdy(-vViewPosition);vec2 ux71=dFdx(uvP71),uy71=dFdy(uvP71);float dt71=ux71.x*uy71.y-ux71.y*uy71.x;
  if(abs(dt71)>1e-12){vec3 T71=(px71*uy71.y-py71*ux71.y)/dt71,B71=(py71*ux71.x-px71*uy71.x)/dt71,N71=normalize(cross(px71,py71)),V71=normalize(vViewPosition);float nv71=max(abs(dot(N71,V71)),.22);
   /* 2.2 units deep at most, converted to texture space with the surface's own scale */
   vec2 s71=vec2(dot(V71,T71)/dot(T71,T71),dot(V71,B71)/dot(B71,B71))/nv71*2.2*uPar71*(1.-smoothstep(200.,420.,pd71));vec2 q71=uvP71;for(int i=0;i<4;i++){float h71=1.-textureGrad(tSurf69,q71,ux71,uy71).x;q71=mix(q71,uvP71-s71*h71,.6);}uvP71=q71;}}`)}
/* city materials keep their own normal map; height gives them roughness and occlusion */
function pbr69City(m,key){if(!m||!m.isMeshStandardMaterial||!m.map)return m;const s=pbr69Slot('u_'+key+'_h');s.used=3;const old=m.onBeforeCompile,prior=m.customProgramCacheKey();
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.tSurf69=s;sh.uniforms.uSurf69=PBR69.city;if(typeof FX70!=='undefined'&&V3.r&&V3.r.capabilities.isWebGL2){sh.uniforms.uPar71=FX70.par;sh.fragmentShader=par71(sh.fragmentShader)}
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+PBR69_HEAD).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float near69=uSurf69*(1.-smoothstep(400.,1700.,length(vViewPosition)));
 if(near69>.004){float h69=texture2D(tSurf69,vUv).x;ao69=mix(1.,mix(.38,1.1,smoothstep(.03,.55,h69)),near69);roughnessFactor=clamp(roughnessFactor+(.5-h69)*.55*near69,.1,1.);}`).replace('#include <aomap_fragment>',PBR69_AO)};
 m.customProgramCacheKey=()=>prior+'|surf69';m.needsUpdate=true;if(typeof noise70==='function')noise70(m,0);return m}
/* new mission: free the GPU copies of the last one (they upload again by themselves when needed) */
function pbr69Reset(){for(const k in PBR69.tx){const s=PBR69.tx[k];s.used=0;if(s.st===2)s.value.dispose()}}
function pbr69Frame(){const b=pbr69Budget(gfxLevel(),!fxCity690(G)||S.set.pbr69===false||S.set.photo===false||S.set.hq===false);PBR69.ground.value=b[0];PBR69.solid.value=b[1];PBR69.city.value=b[2];
 for(const k in PBR69.tx){const s=PBR69.tx[k];if(!s.st&&s.used&&b[s.used-1]>0)pbr69Load(s)}}
if(window.__QA)window.__PBR69=PBR69;
