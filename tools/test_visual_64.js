'use strict';
// Use real bundled Three.js r128 material classes and ShaderLib sources; no WebGL claim.
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict'),T=require('../assets/vendor/three/three.min.js');
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(x=>x.startsWith(n+'-')),'utf8');
const slice=(s,x,y)=>{const i=s.indexOf(x),j=s.indexOf(y,i+1);a.ok(i>=0&&j>i,x);return s.slice(i,j)};
const st={set:{hq:true,visual64:true}},v={drs:1,r:{toneMappingExposure:1.1},sharp:{uniforms:{uLook64:{value:new T.Vector3()}}}};
const c=vm.createContext({THREE:T,window:{__QA:true},S:st,V3:v,ACTS:[{base:0},{base:1},{base:2},{base:3},{base:0,dark:true}],MOB:false,I:{touch:false},FXLOW:false,gfxLevel:()=>2,lw60Active:g=>g.living60,v3c:x=>new T.Color(x).convertSRGBToLinear(),v3WaterTex:()=>new T.Texture(),LIFE:{u:{uT:{value:0}}}});
const view=read('30'),water=read('36');
vm.runInContext(read('57')+'\n'+slice(view,'const V3_RNOISE=','function v3WxTex')+'\n'+slice(view,'function phTriplanar','function phPreload')+'\n'+slice(view,'const NOISE_GLSL=','\n',)+'\n'+slice(view,'function lifeGroundShadows','/* foliage right')+'\n'+slice(water,'function v3WaterMat','/* rectangle of water'),c);
let checks=0;const ok=(x,m)=>{a.ok(x,m);checks++};const eq=(x,y,m)=>{a.equal(x,y,m);checks++};
for(const mobile of [false,true])for(let level=0;level<=4;level++)for(let i=0;i<=100;i++){
 const f=i/100,b=c.visual64Budget(level,mobile,false,false,true,true,f);
 ok(b>=0&&b<=1);if(level===0||f<=.48)eq(b,0);
 eq(c.visual64Budget(level,mobile,true,false,true,true,f),0);
 eq(c.visual64Budget(level,mobile,false,true,true,true,f),0);
 eq(c.visual64Budget(level,mobile,false,false,false,true,f),0);
 eq(c.visual64Budget(level,mobile,false,false,true,false,f),0);
 if(i>0)ok(b+1e-8>=c.visual64Budget(level,mobile,false,false,true,true,(i-1)/100));
}
for(const m of [0,1024,1536,2048,4096,8192,NaN])for(const level of [0,.4,1]){
 const b=c.visual64ShadowBias(m,level);ok(b>=.50&&b<=.65);if(!level||m<=1536)eq(b,.65);
}
ok(c.visual64ShadowBias(4096,1)<c.visual64ShadowBias(2048,1));
for(let i=0;i<5;i++)for(const fog of [NaN,0,1,1.14,1.23,100])for(const inside of [0,1]){
 const l=c.visual64Look(c.ACTS[i],{fog},inside);
 ok(Object.values(l).every(Number.isFinite));ok(l.wet>=0&&l.wet<=1);ok(l.exposure>=1&&l.exposure<=1.13);
 if(i!==3)eq(l.wet,0);if(inside)eq(l.exposure,1.10);
}
ok(c.visual64Look(c.ACTS[3],{fog:1.23},0).wet>c.visual64Look(c.ACTS[3],{fog:1.03},0).wet);
const g={m:{act:3},living60:{weather:{fog:1.23}}};c.visual64Frame(g,.016);
const uniform=vm.runInContext('VIS64.strength',c),wet=vm.runInContext('VIS64.wet',c);
ok(uniform.value>0);ok(wet.value>.999);ok(v.r.toneMappingExposure>1.1);
st.set.visual64=false;c.visual64Frame(g,.016);eq(uniform.value,0);eq(v.r.toneMappingExposure,1.1);
st.set.visual64=true;c.visual64Frame(g,.016);v.drs=.45;c.visual64Frame(g,.016);eq(uniform.value,0);
v.drs=1;c.visual64Frame({m:{act:0}},.016);eq(wet.value,0);ok(v.r.toneMappingExposure<1.1);
const mat=()=>new T.MeshStandardMaterial();
const cases=[],actors66={};
vm.runInContext('const TF_CFG={max:100,dur:1.25};'+slice(read('44'),'function dial66','function tfWatch'),c);
const watch66=new T.MeshBasicMaterial(),dial=c.dial66(watch66);
const ws66={vertexShader:T.ShaderLib.basic.vertexShader,fragmentShader:T.ShaderLib.basic.fragmentShader,uniforms:{}};
watch66.onBeforeCompile(ws66);eq(ws66.uniforms.dial66,dial);ok(ws66.fragmentShader.includes('needle66'));
cases.push({name:'dial66',vertex:ws66.vertexShader,fragment:ws66.fragmentShader,defines:['USE_MAP','USE_UV']});
for(const energy of [0,40,100])for(const era of [0,1]){
 const state={energy,t:.625,era};c.dialPose66(dial.value,state,false);
 eq(dial.value.x,energy/100);eq(dial.value.y,.5);eq(dial.value.w,1);eq(dial.value.z,era);
 c.dialPose66(dial.value,state,true);eq(dial.value.w,0);eq(dial.value.y,0);
}
console.log('PASS 66 dial energy, era, progress and reduced motion');
function add(name,m,defines=[]){
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 m.onBeforeCompile(sh);ok(sh.fragmentShader.includes('uV64'));eq(sh.uniforms.uV64,uniform);
 ok(sh.vertexShader.includes('void main()'));ok(sh.fragmentShader.includes('void main()'));
 cases.push({name,vertex:sh.vertexShader,fragment:sh.fragmentShader,defines});
 return sh;
}
vm.runInContext(read('66')+'\n'+read('65')+'\n'+slice(view,'function grassClumpGeo','function v3Horizon'),c);
c.TAU=Math.PI*2;c.mulberry=()=>()=>.54;
const grass=c.v3Grass(new T.Scene(),{L:{}},{bg:['#776655','#779966']},.04);
const blade=add('grass71',grass.children[0].material,['USE_INSTANCING','USE_COLOR','DOUBLE_SIDED']);
ok(blade.vertexShader.includes('vWind71'));
ok(blade.vertexShader.includes('press145'));ok(blade.uniforms.step145);ok(blade.fragmentShader.includes('vWind71'));
const pane={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
c.glass71(mat()).onBeforeCompile(pane);eq(pane.uniforms.uGlass71,uniform);ok(pane.fragmentShader.includes('recess71'));
ok(pane.fragmentShader.includes('blind144'));
cases.push({name:'windows71',vertex:pane.vertexShader,fragment:pane.fragmentShader,defines:['USE_MAP','USE_UV','USE_COLOR']});
for(const compact of [false,true])for(const biome of ['alpine','med','canyon','arctic','dunes','jungle','country','savanna','aurora']){
 for(const [w,h] of [[12400,10600],[2600,9500],[8000,1700]]){
  const m=c.ridge71(T,{w,h},biome,5202,compact),geo=m.geometry;
  eq(geo.index.count/3,compact?2880:11520);
  const p=geo.attributes.position;
  for(const attr of Object.values(geo.attributes))a.ok(attr.array.every(Number.isFinite));
  for(let i=0;i<p.count;i++)a.ok(p.getX(i)<0||p.getZ(i)<0||p.getX(i)>w||p.getZ(i)>h);
  a.ok(geo.index.array.every(id=>id<p.count));geo.dispose();m.material.dispose()
 }
}
const rim=c.archBand71(T,85.288);eq(rim.attributes.position.count,13*42);
for(const attr of Object.values(rim.attributes))ok(attr.array.every(Number.isFinite));
for(let i=0;i<rim.attributes.normal.count;i++)ok(Math.abs(new T.Vector3().fromBufferAttribute(rim.attributes.normal,i).length()-1)<.0001);
console.log('PASS 45 thirteen arch stones, sealed bevels, finite positions and unit normals');
console.log('PASS 7.1 ridge bounds, indices and finite attributes across 54 configurations, arch detail, grass and window hooks')

// Compile the 7.3/7.4 layers on the real r128 lighting path.
for(const kind of ['fur','skin','shark','gun']){
 const material=mat();
 const defs=['USE_UV','USE_MAP','USE_NORMALMAP'];
 if(kind==='gun'){
  c.pvmSkinU=()=>({});vm.runInContext(slice(view,'function pvmSkinMat',"return surface73(mat,'gun')}")+"return surface73(mat,'gun')}",c);
  c.pvmSkinMat(material);
 }else if(kind==='fur'){
  c.furU=()=>({});c.v3FurMask=()=>new T.Texture();
  vm.runInContext(slice(view,'const FUR_GLSL=','function furLegMat')+slice(read('38'),'function v3FurMat','const V3CR='),c);
  const fur=c.v3FurMat('fox',{col:'#ab5235'});material.onBeforeCompile=fur.onBeforeCompile;defs.push('USE_COLOR')
 }else c.surface73(material,kind);
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 material.onBeforeCompile(sh);eq(sh.uniforms.weight73,uniform);ok(sh.fragmentShader.includes('rim73'));
ok(sh.fragmentShader.includes('near143'));
 if(kind==='gun')ok(sh.fragmentShader.includes('uSkinOn'));
 cases.push({name:'material77_'+kind,vertex:sh.vertexShader,fragment:sh.fragmentShader,defines:defs})
}

for(const name of ['m_merc_helm','m_merc_beret']){
 const material=c.surface73(mat(),name==='m_merc_helm'?'field97':'officer97');
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 material.onBeforeCompile(sh);
 cases.push({name,vertex:sh.vertexShader,fragment:sh.fragmentShader,defines:['USE_UV','USE_MAP','USE_NORMALMAP','USE_METALNESSMAP','USE_ROUGHNESSMAP','DOUBLE_SIDED']})
}
for(const id of ['m_hero','m_hero2','m_hero3','m_koko']){
 const m=c.surface73(mat(),id==='m_koko'?'fur':'shark');c.face73Material(m,id);
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 m.onBeforeCompile(sh);ok(sh.vertexShader.includes('lid73'));c.reduceMotion=false;c.char54Blink=()=>.25;
 c.drive73({mats:[m]},{hit:1,run:1},.2,0);ok(sh.uniforms.face73.value.x>.3&&sh.uniforms.face73.value.y>.5);
 ok(sh.uniforms.look155.value.z>0);ok(sh.vertexShader.includes("brow155"));
 c.drive73({mats:[m]},{brace200:.8,hit:.5},.2,0);
 eq(sh.uniforms.strain200.value.x,.8);eq(sh.uniforms.strain200.value.y,.5);
 ok(sh.fragmentShader.includes('glint200'));
 ok(sh.fragmentShader.includes(id==='m_koko'?'scatter44':'leather44'));
 ok(sh.vertexShader.includes('relief310.w'));ok(sh.fragmentShader.includes('catch44'));
 const state44={mats:[m]},cue44=id==='m_koko'?{threat300:1}:{shot42:1};
 c.drive73(state44,cue44,1,0);
 const peak44=sh.uniforms.face73.value.y;
 c.drive73(state44,{},1.1,0);
 ok(sh.uniforms.face73.value.y<peak44&&sh.uniforms.face73.value.y>.75);
 ok(Math.abs(state44.tension44-Math.exp(-.9))<1e-6);
 c.drive73(state44,{},1.5,0);eq(state44.tension44,0);
 c.reduceMotion=true;c.drive73(state44,cue44,1.55,0);eq(state44.tension44,0);
 c.reduceMotion=false;const driver66={mats:[m]},timeline66=actors66[id]=[];
 const blink66=c.char54Blink;
 c.char54Blink=vm.runInContext('('+view.split('\n').find(x=>x.startsWith('function char54Blink('))+')',c);
 for(let i=0;i<96;i++){
  const t=i/24,watch=Math.min(1,Math.max(0,(t-.58)*5),Math.max(0,(2.22-t)*4));
  const threat300=Math.max(0,Math.min(1,2.5*t-1,4-2*t));
  const hit=Math.max(0,1-Math.abs(t-2.83)*5);
  c.drive73(driver66,{turn:Math.sin(t*2)*3,aim:hit,hit,run:.21,threat300,shot42:hit},t,id==='m_koko'?2.32:4.4,watch);
  const vals={};for(const k of ['strain200','look155','face73','watch66','body70'])vals[k]=sh.uniforms[k].value.toArray();
  if(id==='m_koko')eq(vals.watch66[0],0);
  timeline66.push(vals)
 }
 eq(sh.fragmentShader.includes('lens96'),id==='m_hero');
 ok(timeline66.every(v=>v.body70.every(Number.isFinite)&&Math.abs(v.body70[0])<.005));
 ok(timeline66.some(v=>Math.abs(v.body70[0])>.001));
 const batt96=st.set.batt;st.set.batt=true;
 c.drive73({mats:[m]},{run:1},.3,0);eq(sh.uniforms.body70.value.length(),0);
 st.set.batt=batt96;
 ok(id==='m_koko'||timeline66[29].watch66[0]>.99);
 c.char54Blink=blink66;
 console.log('PASS 44 material path, timed facial release, discontinuity and reduced motion',id);
 c.reduceMotion=true;c.drive73({mats:[m]},{hit:1,run:1},.2,0);eq(sh.uniforms.face73.value.length(),0);
 eq(sh.uniforms.look155.value.length(),0);eq(sh.uniforms.strain200.value.length(),0);
 eq(sh.uniforms.body70.value.length(),0);console.log('PASS 96 bounded chest motion, material isolation, battery and reduced motion',id);
 cases.push({name:id+'_face73',vertex:sh.vertexShader,fragment:sh.fragmentShader,defines:['USE_COLOR','USE_UV','USE_MAP','USE_NORMALMAP','USE_ROUGHNESSMAP','USE_METALNESSMAP']})
}
vm.runInContext(read('72').slice(read('72').indexOf('function suit152(')),c);
const previews=[];
for(const pattern of [1,2,3]){
 const accent=['#26e8ef','#ff7134','#bb79ff'][pattern-1];
 const garment=c.surface73(c.visual64WrapMaterial(mat(),.12,0),'shark');c.face73Material(garment,'m_hero');
 c.suit152(garment,{pattern,accent,id:'suit'+pattern});
 const s=add('suit152_'+pattern,garment,['USE_UV','USE_MAP','USE_NORMALMAP']);
 ok(s.fragmentShader.includes('dye152'));ok(s.fragmentShader.includes('line152'));
 const start=s.fragmentShader.indexOf('float y152='),end=s.fragmentShader.indexOf('#endif',start);
 previews.push({dye:s.uniforms.dye152.value.toArray(),code:s.fragmentShader.slice(start,end)})
}
if(process.env.SUITS152)fs.writeFileSync(process.env.SUITS152,JSON.stringify(previews));
const orig=mat(),old=orig.onBeforeCompile;orig.roughnessMap=new T.Texture();
eq(c.visual64WrapMaterial(orig,.12,0),orig);eq(orig.onBeforeCompile,old);
const transparent=mat();transparent.transparent=true;const transparentHook=transparent.onBeforeCompile;eq(c.visual64WrapMaterial(transparent,.12,0).onBeforeCompile,transparentHook);
const base=mat(),hook=base.onBeforeCompile;c.visual64WrapMaterial(base,.18,0);const wrapped=base.onBeforeCompile,key=base.customProgramCacheKey();
c.visual64WrapMaterial(base,.18,0);eq(base.onBeforeCompile,wrapped);ok(hook!==wrapped);eq(base.customProgramCacheKey(),key);
const gmat=c.v3RealGround(mat()),rmat=c.v3RealRock(mat());
add('ground',gmat,['USE_UV','USE_MAP','USE_BUMPMAP']);
add('rock',rmat,['USE_INSTANCING','USE_UV','USE_MAP','USE_BUMPMAP','USE_COLOR']);
const photo=mat();c.phTriplanar(photo,new T.Texture(),.01,null,false);c.lifeGroundShadows(photo);
const ps=add('photographic_ground',photo);ok(ps.fragmentShader.includes('reflectedLight.directDiffuse*=shd'));
const architecture=mat();c.phTriplanar(architecture,new T.Texture(),.01,null,true);
const as=add('photographic_instanced_architecture',architecture,['USE_INSTANCING','USE_COLOR']);ok(as.vertexShader.includes('basis64*tn0'));
ok(ps.fragmentShader.includes('pore49')&&as.fragmentShader.includes('strata49'));
eq((ps.fragmentShader.match(/texture2D\(tMap/g)||[]).length,4);
console.log('PASS 49 mineral relief and soil roughness reuse all four original triplanar reads');
ok(photo.customProgramCacheKey()!==architecture.customProgramCacheKey());
add('city_masonry',c.visual64WrapMaterial(mat(),.18,.44),['USE_UV','USE_MAP','USE_NORMALMAP','USE_COLOR']);
vm.runInContext(slice(read('33'),'function street156','function v3City'),c);
{
 const m=c.ivyWind52(mat()),sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 m.onBeforeCompile(sh);ok(sh.vertexShader.includes('blade52'));ok(blade.vertexShader.includes('gust52'));
 cases.push({name:'ivy52',vertex:sh.vertexShader,fragment:sh.fragmentShader,defines:['USE_COLOR']});
 console.log('PASS 52 ivy and grass vertex hooks in existing geometry batches')
}
for(const kind of ['wall','road','walk']){
 const material=c.street156(c.visual64WrapMaterial(mat(),.18,1),kind,true);
 const sh=add('street156_'+kind,material,['USE_MAP','USE_NORMALMAP','USE_UV','USE_COLOR']);
 ok(sh.fragmentShader.includes('moist156'));ok(sh.vertexShader.includes('streetPos156'));
 const town={m:{act:0},L:{urb:{style:'hashima'}},living60:{weather:{fog:1}}};
 c.visual64Frame(town,.1);const u=sh.uniforms.moist156;eq(u.value,.26);
 town.living60.weather.fog=1.23;c.visual64Frame(town,.1);ok(u.value>.26&&u.value<.81);
 st.set.batt=true;c.visual64Frame(town,.1);eq(u.value,0);st.set.batt=false;
 c.visual64Frame({m:{act:1},L:{urb:{style:'kolman'}}},.1);eq(u.value,0)
}
{
 const m=c.verge156(mat()),sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 m.onBeforeCompile(sh);ok(sh.vertexShader.includes('gust156'));
 cases.push({name:'verge156',vertex:sh.vertexShader,fragment:sh.fragmentShader,defines:['USE_COLOR']})
}
add('interior',base,['USE_UV','USE_MAP','USE_NORMALMAP']);
add('character',c.visual64WrapMaterial(mat(),.12,0),['USE_UV','USE_MAP','USE_NORMALMAP']);
const wm=c.v3WaterMat({});const ws=add('water',wm);add('water_environment',wm,['USE_ENVMAP','ENVMAP_TYPE_CUBE_UV','ENVMAP_MODE_REFLECTION']);ok(ws.fragmentShader.includes('wFar64'));
ok(ws.fragmentShader.includes('sparkle146'));ok(ws.uniforms.sky146&&ws.uniforms.light146);ok(ws.fragmentShader.includes('wFacing'));
eq((ws.fragmentShader.match(/texture2D\(uWt,/g)||[]).length,5,'same wave texture samples');
ok(ws.fragmentShader.includes('1.-wFar64*.92'));
const src=view.match(/visual64GradeShader\('([^']+)'\)/)[1];
const graded=c.visual64GradeShader(src);ok(graded.includes('uniform vec3 uLook64'));ok(graded.includes('if(uLook64.z>0.)'));
eq((graded.match(/texture2D\(/g)||[]).length,(src.match(/texture2D\(/g)||[]).length);
cases.push({name:'fused_post',vertex:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragment:graded,defines:[]});
cases.push({...cases[cases.length-1],name:'legacy_post',fragment:src});
ok(read('05').includes('visual64:true'));ok(read('29').includes("tg('visual64'"));ok(read('38').includes('visual64Frame(g,V3.dts)'));
console.log('PASS 6.4: '+checks+' checks — quality/battery/DRS gates, biome/weather/interior, setting, mission isolation, real Three r'+T.REVISION+' material hooks, cache keys, shader composition and no extra texture reads');
// Optional export for actual headless Mesa EGL shader compilation. Three generates
vm.runInContext(fs.readFileSync('src/graphics/sun-fog.js','utf8'),c);
c.v3InstallSunFog(T);const old170=T.ShaderChunk.fog_fragment;c.v3InstallSunFog(T);eq(old170,T.ShaderChunk.fog_fragment);
ok(old170.includes('column170'));ok(old170.includes('beam170'));
const light170=c.lamp170(T);
cases.push({name:'street_lamp170',vertex:light170.vertexShader,fragment:light170.fragmentShader,defines:[]});
cases.push({...cases.find(x=>x.name==='windows71'),name:'fog_windows170',defines:['USE_MAP','USE_UV','USE_COLOR','USE_FOG','FOG_EXP2']});
cases.push({...cases.find(x=>x.name==='street156_road'),name:'fog_street170',defines:['USE_MAP','USE_UV','USE_NORMALMAP','USE_FOG']});
// prefixes at runtime; the companion compiler uses equivalent representative defines.
if(process.argv[2]){
 const expand=s=>s.replace(/#include <(\w+)>/g,(_,k)=>{a.ok(T.ShaderChunk[k]!==undefined,k);return expand(T.ShaderChunk[k])});
 for(const q of cases){q.vertex=expand(q.vertex);q.fragment=expand(q.fragment)}
 fs.writeFileSync(process.argv[2],JSON.stringify({actors66,cases,encodings:T.ShaderChunk.encodings_pars_fragment,tone:T.ShaderChunk.tonemapping_pars_fragment}));
}
