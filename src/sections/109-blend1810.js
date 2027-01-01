/* ================= 181.0 one picture =================
   The eight World Map cities of North America (na98_*) had none of the city effects of 68 to 155. na181 gives each its own colour
   profile, and fxCity690 hands it out, so every effect follows through the one existing gate. Historic sites and nature stay protected. */
const NA181={
 m1:G700([.022,.024,.026],[1.10,1.10,1.10],[1.04,1.01,.96],.94,.90,{shaft:.9,wet:.55,bloom:.34}),
 m2:G700([.020,.020,.022],[1.08,1.08,1.08],[1.05,1.01,.94],.96,.90,{shaft:.8,wet:.4,bloom:.32}),
 m3:G700([.022,.016,.010],[1.06,1.05,1.03],[1.06,1.00,.92],.97,.92,{shaft:1,bloom:.28}),
 m4:G700([.020,.018,.014],[1.07,1.06,1.05],[1.05,1.01,.94],.97,.94,{shaft:.85,wet:.32,bloom:.3}),
 m6:G700([.018,.022,.030],[1.08,1.08,1.10],[1.00,1.01,1.03],.96,.86,{shaft:.7,wet:.4,bloom:.3}),
 m7:G700([.018,.022,.028],[1.09,1.09,1.10],[1.00,1.01,1.02],.95,.86,{shaft:.7,wet:.45,bloom:.34}),
 m8:G700([.020,.018,.018],[1.07,1.06,1.06],[1.05,1.01,.96],.96,.94,{shaft:.9,wet:.5,bloom:.32}),
 m9:G700([.018,.020,.026],[1.10,1.10,1.12],[1.03,1.01,.98],.95,.88,{shaft:.8,wet:.6,bloom:.38})};
for(const k in NA181)NA181[k].split=[-.006,.001,.005];
function na181(g){const u=g&&g.m&&g.m.urban;return u&&u.style==='na98_'+g.m.id&&S.set.city690!==false?NA181[g.m.id]||null:null}
if(window.__QA)window.__NA181={NA181,na181};
/* the sharpening of the final picture was made for the plain levels; on detailed streets it turned every stone into a hard dot */
function soft181(on){const u=V3.sharp&&V3.sharp.uniforms.amt;if(!u)return;if(u.old181===undefined)u.old181=u.value;u.value=on?-1.2:u.old181}
/* white balance of the sky light in the cities: less blue, same brightness. solar142 writes the colour new every frame, so this never adds up */
function white181(g,c){if(!fxCity690(g)||g.snipe)return;const l=c.r*.2126+c.g*.7152+c.b*.0722,k=.55;c.setRGB(lerp(c.r,l*1.01,k),lerp(c.g,l,k),lerp(c.b,l*.985,k))}
/* ---------- glowing markers: one cut crystal instead of a flat, unlit box. Colour stays the same, so its meaning stays the same ---------- */
const GEM181={m:{},g:null};
function gem181(col,r){const T=THREE;if(!GEM181.g){GEM181.g=new T.OctahedronGeometry(1,0);GEM181.g.scale(.72,1.15,.72)}
 let m=GEM181.m[col];if(!m){const c=new T.Color(col).convertSRGBToLinear();m=GEM181.m[col]=new T.MeshStandardMaterial({color:c.clone().multiplyScalar(.45),emissive:c,emissiveIntensity:.30,roughness:.12,metalness:.15,envMapIntensity:1.5,flatShading:true});m.userData.keep=true;
  m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float f181=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance*=.55+2.1*f181*f181;}')};m.customProgramCacheKey=()=>'gem181'}
 const o=new T.Mesh(GEM181.g,m);o.scale.setScalar(r);o.castShadow=true;return o}
/* ---------- loose cover: planks or cast concrete, worked out in the shader from the size of each block. City levels only (SKU154) ---------- */
function box181(m){const old=m.onBeforeCompile,prior=m.customProgramCacheKey();m.extensions=Object.assign({},m.extensions,{derivatives:true});
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uB181=SKU154;
  sh.vertexShader='varying vec3 vP181,vS181,vN181;varying float vI181;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vS181=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vI181=fract(dot(modelMatrix[3].xz,vec2(.137,.291)));
#ifdef USE_INSTANCING
 vS181=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vI181=fract(dot(instanceMatrix[3].xz,vec2(.137,.291)));
#endif
 vP181=position*vS181;vN181=normal;`);
  sh.fragmentShader=`uniform float uB181;varying vec3 vP181,vS181,vN181;varying float vI181;
float h181(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n181(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h181(i),h181(i+vec2(1,0)),f.x),mix(h181(i+vec2(0,1)),h181(i+vec2(1,1)),f.x),f.y);}
`+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(uB181>.5&&min(vS181.x,min(vS181.y,vS181.z))>24.){vec3 a=abs(vN181);vec2 p=a.x>.5?vP181.zy:a.y>.5?vP181.xz:vP181.xy,s=a.x>.5?vS181.zy:a.y>.5?vS181.xz:vS181.xy;p+=s*.5;
  float wood=smoothstep(.48,.60,(diffuseColor.r-diffuseColor.b)/max(diffuseColor.r,.02)),q=floor(vI181*37.)+dot(a,vec3(3.,7.,11.)),near=1.-smoothstep(260.,900.,length(vViewPosition)),hgt=0.;vec3 c=diffuseColor.rgb;
  float edge=min(min(p.x,s.x-p.x),min(p.y,s.y-p.y));
  if(wood>.5){/* a frame round the side, boards inside it, grain along every board */
   float fr=step(edge,5.5),vert=step(min(p.x,s.x-p.x),min(p.y,s.y-p.y)),bw=max(6.,s.y/5.);vec2 b=fr>.5?(vert>.5?vec2(p.y,min(p.x,s.x-p.x)):vec2(p.x,min(p.y,s.y-p.y))):vec2(p.x,mod(p.y,bw));float id=fr>.5?vert*2.+step(s.x*.5,p.x)+50.:floor(p.y/bw),t=h181(vec2(id,q)),w=fr>.5?5.5:bw;
   float gr=n181(vec2(b.x*.055+t*40.,b.y*1.15+t*17.))*.6+n181(vec2(b.x*.16+t*11.,b.y*3.1))*.4,gap=smoothstep(.0,.75,min(b.y,w-b.y));
   c*=(.72+.40*t)*(.70+.55*gr)*mix(.22,1.,gap);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.05,1.,.92),.28);/* weathered */
   vec2 nl=vec2(min(p.x,s.x-p.x),min(b.y,w-b.y));if(fr<.5)nl.x-=8.;else nl=vec2(abs(mod(b.x,18.)-9.),abs(b.y-2.75));float nail=(1.-smoothstep(.45,.8,length(fr<.5?vec2(nl.x,b.y-w*.5):nl)));c=mix(c,vec3(.05,.045,.04),nail*.85*near);
   hgt=gap*.9+fr*1.2+gr*.22-nail*.3;roughnessFactor=mix(.72,.92,gr);}
  else{/* cast concrete: a seam, air holes, rain marks and worn corners */
   float g1=n181(p*.11+q),g2=n181(p*.9+q*3.),hole=smoothstep(.80,.90,n181(p*.62+q*7.))*smoothstep(.55,.8,g1+.2),run=n181(vec2(p.x*.42+q,p.y*.035)),chip=1.-smoothstep(.0,2.6,edge-1.4*n181(p*.35+q*5.));
   c*=.78+.34*g1+.12*(g2-.5);c*=1.-.34*hole;c*=mix(1.,.74+.32*run,(1.-a.y)*.8);c=mix(c,c*1.28+.02,chip*.7);float seam=1.-smoothstep(.25,.7,abs(p.y-s.y*.5));c*=1.-.3*seam*(1.-a.y);hgt=-hole*.8-chip*.9-seam*.5*(1.-a.y)+g2*.12;roughnessFactor=.86+.1*g2;}
  c*=mix(.62,1.,smoothstep(0.,16.,vP181.y+vS181.y*.5));/* dirt and contact shade near the ground */
  vec3 dx181=dFdx(vViewPosition),dy181=dFdy(vViewPosition),ra181=cross(dy181,normal),rb181=cross(normal,dx181);float dt=dot(dx181,ra181),hx=dFdx(hgt),hy=dFdy(hgt);vec3 gd=sign(dt)*(hx*ra181+hy*rb181);vec3 nn=abs(dt)*normal+gd*near*1.1;if(dot(nn,nn)>0.)normal=normalize(nn);
  diffuseColor.rgb=mix(diffuseColor.rgb,c,.35+.65*near);}`)};
 m.customProgramCacheKey=()=>prior+'|box181';m.needsUpdate=true;return m}
let stone181M=null;function stone181(){return stone181M||(stone181M=box181(new THREE.MeshStandardMaterial({color:new THREE.Color('#a89c8c').convertSRGBToLinear(),roughness:.88,envMapIntensity:.4})),stone181M.userData.keep=true,stone181M)}
