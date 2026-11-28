/* v60 characters: a soft rim light (fresnel) so figures read clearly against any background, without changing shared
   scenery materials (character copies are cached per material); smoother motion: critically-damped turning and a pop
   filter that hides one-frame position snaps from collision push-outs. */
const RIM={c:{value:null},k:{value:.3}},RIMC=new Map();
function rimMat(m){if(!m||!m.isMeshStandardMaterial||m.transparent)return m;if(m.userData.rimOK)return m;let c;
 if(m.userData.keep)c=m;else{c=RIMC.get(m);if(c)return c;c=m.clone();RIMC.set(m,c)}
 const P0=THREE.Material.prototype,prev=m.onBeforeCompile!==P0.onBeforeCompile?m.onBeforeCompile:null,pk=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';
 if(!RIM.c.value)RIM.c.value=new THREE.Color(1,.95,.88);
 c.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);sh.uniforms.uRimC=RIM.c;sh.uniforms.uRimK=RIM.k;
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRimC;uniform float uRimK;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRimC*uRimK*pow(1.-nv,3.)*(.35+.65*dot(diffuseColor.rgb,vec3(.333)));}')};
 c.customProgramCacheKey=()=>pk+'|rim1';c.userData.rimOK=true;c.needsUpdate=true;return c}
function charPolish(o){if(!o)return o;try{o.traverse(n=>{if(!n.isMesh||n.isInstancedMesh)return;n.material=Array.isArray(n.material)?n.material.map(rimMat):rimMat(n.material)})}catch(e){}return o}
function rimTick(){if(!RIM.c.value)return;const s=V3.sun;const i=s?s.intensity:2;RIM.k.value=.3*clamp(i/2.2,.2,1);if(s)RIM.c.value.copy(s.color).lerp(new THREE.Color(1,1,1),.55)}
{const _h=v3Human2;v3Human2=function(o){return charPolish(_h(o))};const _c=v3Creature;v3Creature=function(k){return charPolish(_c(k))}}
/* history pieces: carved pedestal with a gold band, a bigger floating scroll, a pulsing ground ring, a light beam that
   fades as you get close, orbiting sparks and a small marker that stays the same size on screen when far away */
const HPX={};
function hpBeamTex(){return HPX.b||(HPX.b=v3TexCanvas(8,256,(x,W,H)=>{const g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}))}
function hpRingTex(){return HPX.r||(HPX.r=v3TexCanvas(128,128,(x,W,H)=>{const g=x.createRadialGradient(64,64,30,64,64,64);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.9)');g.addColorStop(.7,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*TAU;x.beginPath();x.moveTo(64+Math.cos(a)*40,64+Math.sin(a)*40);x.lineTo(64+Math.cos(a)*48,64+Math.sin(a)*48);x.stroke()}}))}
function hpMarkTex(secret){const k='m'+(secret?1:0);return HPX[k]||(HPX[k]=v3TexCanvas(64,64,(x,W,H)=>{x.translate(32,32);x.rotate(Math.PI/4);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(-16,-16,32,32);x.fillStyle=secret?'#c8a4ff':'#ffd84a';x.fillRect(-12,-12,24,24);x.fillStyle='#1a1206';x.fillRect(-4,-4,8,8)}))}
function v3HistoryPiece(secret){const T=THREE,o=new T.Group();const gold=secret?'#b48aff':'#ffd84a',gc=new T.Color(gold);
 const stone=v3S('#8c8474',{rough:.85}),trim=v3S(secret?'#9a7ae0':'#d9a93a',{rough:.3,metal:.85});
 const st=new T.Mesh(new T.CylinderGeometry(19,24,26,24),stone);st.position.y=13;st.castShadow=st.receiveShadow=true;o.add(st);
 const cap=new T.Mesh(new T.CylinderGeometry(22,21,5,24),v3S('#a49a86',{rough:.8}));cap.position.y=28.5;cap.castShadow=true;o.add(cap);
 const band=new T.Mesh(new T.TorusGeometry(20.5,1.5,8,40),trim);band.rotation.x=Math.PI/2;band.position.y=22;o.add(band);
 const base=new T.Mesh(new T.CylinderGeometry(28,30,4,24),stone);base.position.y=2;base.receiveShadow=true;o.add(base);
 const sp=new T.Group();sp.position.y=50;sp.rotation.x=-.45;sp.scale.setScalar(1.3);o.add(sp);o.userData.spin=sp;
 const sheet=new T.Mesh(new T.CylinderGeometry(16,16,26,24,1,true,-1.1,2.2),new T.MeshStandardMaterial({map:hpTex('sheet'),roughness:.8,side:T.DoubleSide,emissive:v3c(secret?'#3a2460':'#5a4214'),emissiveMap:hpTex('sheet')}));sheet.rotation.z=Math.PI/2;sp.add(sheet);
 for(const s of[-1,1]){const rl=new T.Mesh(new T.CylinderGeometry(3.6,3.6,30,14),v3S('#e8d4a0',{rough:.7}));rl.rotation.z=Math.PI/2;rl.position.set(0,Math.cos(1.1)*16,s*Math.sin(1.1)*16);sp.add(rl);for(const e of[-1,1]){const kn=new T.Mesh(v3Geo('sph'),trim);kn.scale.set(3.2,3.2,3.2);kn.position.set(e*16,rl.position.y,rl.position.z);sp.add(kn)}}
 const lab=new T.Sprite(new T.SpriteMaterial({map:hpTex('label'),transparent:true,depthWrite:false,toneMapped:false}));lab.scale.set(76,24,1);lab.position.y=102;o.add(lab);o.userData.lab=lab;
 const glow=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));glow.scale.set(150,150,1);glow.position.y=50;o.add(glow);
 const ring=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:hpRingTex(),color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.position.y=1.5;ring.scale.set(130,130,1);o.add(ring);
 const beam=new T.Mesh(new T.CylinderGeometry(10,16,900,18,1,true),new T.MeshBasicMaterial({map:hpBeamTex(),color:gc,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false}));beam.position.y=450;o.add(beam);
 const sparks=[];for(let i=0;i<7;i++){const s=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));s.scale.set(9,9,1);o.add(s);sparks.push(s)}
 const mark=new T.Sprite(new T.SpriteMaterial({map:hpMarkTex(secret),transparent:true,depthWrite:false,depthTest:false,sizeAttenuation:false,toneMapped:false}));mark.scale.set(.035,.035,1);mark.position.y=190;mark.renderOrder=5;o.add(mark);
 o.userData.fx={ring,beam,sparks,glow,mark,ph:Math.random()*TAU};return o}
function hpFx(o,t){const f=o.userData.fx;if(!f)return;const cam=V3.cam;const d=cam?Math.hypot(cam.position.x-o.position.x,cam.position.z-o.position.z):999;const far=clamp((d-140)/520,0,1),ph=f.ph;
 f.beam.material.opacity=.1+.36*far+.05*Math.sin(t*2.4+ph);const k=1+.14*Math.sin(t*3+ph);f.ring.scale.set(130*k,130*k,1);f.ring.material.opacity=.55+.3*Math.sin(t*3+ph);f.glow.scale.setScalar(115+14*Math.sin(t*4+ph));
 f.sparks.forEach((s,i)=>{const a=t*(1.2+i*.11)+i*TAU/f.sparks.length;const r=30+6*Math.sin(t*2+i);s.position.set(Math.cos(a)*r,40+18*Math.sin(t*1.7+i*1.3),Math.sin(a)*r);s.material.opacity=.6+.4*Math.sin(t*5+i)});
 f.mark.visible=d>650;f.mark.material.opacity=clamp((d-650)/300,0,1)}
