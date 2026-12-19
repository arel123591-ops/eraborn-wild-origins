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
const cases=[];
function add(name,m,defines=[]){
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 m.onBeforeCompile(sh);ok(sh.fragmentShader.includes('uV64'));eq(sh.uniforms.uV64,uniform);
 ok(sh.vertexShader.includes('void main()'));ok(sh.fragmentShader.includes('void main()'));
 cases.push({name,vertex:sh.vertexShader,fragment:sh.fragmentShader,defines});
 return sh;
}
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
ok(photo.customProgramCacheKey()!==architecture.customProgramCacheKey());
add('city_masonry',c.visual64WrapMaterial(mat(),.18,.44),['USE_UV','USE_MAP','USE_NORMALMAP','USE_COLOR']);
add('interior',base,['USE_UV','USE_MAP','USE_NORMALMAP']);
add('character',c.visual64WrapMaterial(mat(),.12,0),['USE_UV','USE_MAP','USE_NORMALMAP']);
const wm=c.v3WaterMat({});const ws=add('water',wm);add('water_environment',wm,['USE_ENVMAP','ENVMAP_TYPE_CUBE_UV','ENVMAP_MODE_REFLECTION']);ok(ws.fragmentShader.includes('wFar64'));ok(ws.fragmentShader.includes('wFacing'));
eq((ws.fragmentShader.match(/texture2D\(uWt,/g)||[]).length,5,'same wave texture samples');
ok(ws.fragmentShader.includes('1.-wFar64*.92'));
const src=view.match(/fragmentShader:visual64GradeShader\('([^']+)'\)/)[1];
const graded=c.visual64GradeShader(src);ok(graded.includes('uniform vec3 uLook64'));ok(graded.includes('if(uLook64.z>0.)'));
eq((graded.match(/texture2D\(/g)||[]).length,(src.match(/texture2D\(/g)||[]).length);
cases.push({name:'fused_post',vertex:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragment:graded,defines:[]});
cases.push({...cases[cases.length-1],name:'legacy_post',fragment:src});
ok(read('05').includes('visual64:true'));ok(read('29').includes("tg('visual64'"));ok(read('38').includes('visual64Frame(g,V3.dts)'));
console.log('PASS 6.4: '+checks+' checks — quality/battery/DRS gates, biome/weather/interior, setting, mission isolation, real Three r'+T.REVISION+' material hooks, cache keys, shader composition and no extra texture reads');
// Optional export for actual headless Mesa EGL shader compilation. Three generates
// prefixes at runtime; the companion compiler uses equivalent representative defines.
if(process.argv[2]){
 const expand=s=>s.replace(/#include <(\w+)>/g,(_,k)=>{a.ok(T.ShaderChunk[k]!==undefined,k);return expand(T.ShaderChunk[k])});
 for(const q of cases){q.vertex=expand(q.vertex);q.fragment=expand(q.fragment)}
 fs.writeFileSync(process.argv[2],JSON.stringify({cases,encodings:T.ShaderChunk.encodings_pars_fragment,tone:T.ShaderChunk.tonemapping_pars_fragment}));
}
