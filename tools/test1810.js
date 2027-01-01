/* 181: one gate for all cities, hero coat, crates, crystals, railings, street textures */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),root=path.join(__dirname,'..'),R=p=>fs.readFileSync(path.join(root,p),'utf8');
const S=p=>R('src/sections/'+fs.readdirSync(path.join(root,'src/sections')).find(f=>f.startsWith(p)));global.THREE=require(path.join(root,'assets/vendor/three/three.min.js'));
const c={Math,Object,THREE,S:{set:{}},window:{__QA:1},lerp:(a,b,k)=>a+(b-a)*k,V3:{sharp:{uniforms:{amt:{value:.45}}}},SKU154:{value:1},G700:(lift,gamma,gain,con,sat,o)=>Object.assign({lift,gamma,gain,con,sat,shaft:.6,haze:1,wet:0,bloom:.34},o||{}),fxCity690:g=>g.city};
vm.createContext(c);vm.runInContext(S('109-')+';Object.assign(this,{NA181,na181,soft181,white181,gem181,box181,stone181})',c);
/* exactly the eight cities, each with its own profile; a copied style or the switch turns it off */
assert.deepEqual(Object.keys(c.NA181),['m1','m2','m3','m4','m6','m7','m8','m9']);
const g=(id,st)=>({m:{id,urban:{style:st||'na98_'+id}}});for(const k in c.NA181){const p=c.na181(g(k));assert(p&&p.split.length===3&&p.con>.85&&p.con<=1.1&&p.sat>.7&&p.sat<=1.1);assert(Math.abs(p.split[0]+p.split[1]+p.split[2])<.002,'split tone keeps the exposure')}
assert.equal(c.na181(g('m1','snCairo')),null);assert.equal(c.na181(g('eu2')),null);assert.equal(c.na181({m:{id:'m1'}}),null);c.S.set.city690=false;assert.equal(c.na181(g('m1')),null);c.S.set.city690=true;
for(const id of Object.keys(c.NA181))assert(S('03-').includes(` ${id}:['`),id);
/* sharpening returns to its old value; white balance keeps brightness and never adds up on a fresh colour; not outside the cities */
c.soft181(true);assert(c.V3.sharp.uniforms.amt.value<0);c.soft181(true);c.soft181(false);assert.equal(c.V3.sharp.uniforms.amt.value,.45);
{const q=new THREE.Color(.3,.5,.9),l=x=>x.r*.2126+x.g*.7152+x.b*.0722,a=l(q);c.white181({city:1},q);assert(Math.abs(l(q)-a)<.01&&q.b-q.r<.3);const w=new THREE.Color(.3,.5,.9);c.white181({city:null},w);assert.equal(w.b,.9)}
/* markers share geometry and one material per colour */
{const a=c.gem181('#83f4ce',13),b=c.gem181('#83f4ce',16),d=c.gem181('#d7a2ff',16);assert(a.geometry===b.geometry&&a.material===b.material&&d.material!==a.material);const sh={fragmentShader:'#include <emissivemap_fragment>'};a.material.onBeforeCompile(sh);assert(sh.fragmentShader.includes('f181')&&!sh.fragmentShader.includes('\\n'))}
/* crates: hooks land, earlier hook still runs, no name that three uses as a macro */
{let ran=0;const m=new THREE.MeshStandardMaterial();m.onBeforeCompile=()=>{ran=1};m.customProgramCacheKey=()=>'x';c.box181(m);assert.equal(m.customProgramCacheKey(),'x|box181');const L=THREE.ShaderLib.standard,sh={uniforms:{},vertexShader:L.vertexShader,fragmentShader:L.fragmentShader};m.onBeforeCompile(sh);assert(ran&&sh.uniforms.uB181===c.SKU154&&sh.vertexShader.includes('vP181=position')&&sh.fragmentShader.includes('if(uB181>.5'));
 const mac=new Set();for(const k in THREE.ShaderChunk)for(const q of THREE.ShaderChunk[k].matchAll(/#define\s+(\w+)/g))mac.add(q[1]);assert(mac.has('r1'));const mine=sh.fragmentShader.slice(sh.fragmentShader.indexOf('if(uB181>.5'),sh.fragmentShader.indexOf('diffuseColor.rgb=mix(diffuseColor.rgb,c,.35+.65*near)'));for(const q of mine.matchAll(/(?:float|vec[234]) (\w+)|,(\w+)=/g)){const n=q[1]||q[2];assert(!mac.has(n),'macro name '+n)}
 assert(c.stone181()===c.stone181())}
/* hooks */
for(const[p,q]of[['93-',"na181==='function'?na181(g)"],['92-','soft181(on)'],['69-','white181(g,v.hemi.color)'],['58-','box181(mat)'],['38-',"gem181('#83f4ce',13)"],['30-','na181(g))&&'],['33-','t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=v3Aniso();\n  M.rail']])assert(S(p).includes(q),p+q);
/* the coat: no blue light left on the shark */
{const s=S('66-');for(const q of['vec3(.045,.19,.28)\'','vec3(.032,.12,.18)','vec3(.037,.068,.087)','vec3(.012,.026,.043)'])assert(!s.includes(q),q)}
for(const k of['asphalt','brick','concrete','sidewalk'])for(const e of['','_n','_h','_rough']){const n=fs.statSync(path.join(root,`assets/u_${k}${e}.webp`)).size;assert(n>9000&&n<1.4e6,k+e)}
console.log('PASS 181 eight cities, leather coat, white balance, crates, crystals, railings, street textures');
