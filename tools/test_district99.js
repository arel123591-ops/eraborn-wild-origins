// Reuse the assembled scene harness for both quality modes and the v98 baseline.
const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0];
new Function('require','process',prefix+`
const baseline=JSON.parse(fs.readFileSync('package.json')).version==='98.0.0';
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,U=g.L.urb,prior=g.L.decks.length;
 let detailed=0;
 for(const low of [false,true]){
  ns.S.set.batt=low;
  const sc=new T.Scene();c.city15(g,sc);
  const d=sc.userData.district99,meshes=sc.children.filter(x=>x.isMesh&&x.geometry.index);
  const tris=meshes.reduce((s,o)=>s+o.geometry.index.count/3,0);
  assert.equal(g.L.decks.length,prior);
  console.log(id,low?'battery':'high',meshes.length,tris,d?.signs||0,d?.details||0);
  if(baseline)continue;
  if(Number.parseInt(require("../package.json").version,10)>=101){
   const layers=meshes.filter(o=>o.material.wear101);
   if(low)assert.equal(layers.length,0);
   else{
    assert.equal(new Set(layers.map(o=>o.material.wear101)).size,1);
    const types=new Set(layers.map(o=>o.material.userData.surface101));
    for(const kind of ["glass","metal","road","walk","trim"])assert(types.has(kind),id+" "+kind);
    for(const {material:m} of layers){
     assert.equal(m.wear101.encoding,T.LinearEncoding);
     const sh={...T.ShaderLib.standard,uniforms:{}};m.onBeforeCompile(sh);
     assert.equal(sh.uniforms.wear101.value,m.wear101);
     assert.equal(sh.fragmentShader.split("texture2D(wear101,").length,2);
    }
   }
  }
  assert.equal(d.faces,U.bld.length*4);
  assert(d.signs>0);
  const path='assets/u_sign99_'+id+'.webp';
  const signs=meshes.filter(o=>o.material.map?.name===path);
  assert.equal(signs.length,1);assert(fs.statSync(path).size<50000);
  assert.equal(signs[0].geometry.index.count,(d.signs+(U.gallery100?2:0))*6);
  assert(signs[0].geometry.attributes.position.array.every(Number.isFinite));
  assert(d.details<850);
  if(low){assert.equal(d.details,d.faces);assert(tris<detailed)}else detailed=tris
 }
}
assert(!errors.length,errors.join(' '));
`)(require,process);
