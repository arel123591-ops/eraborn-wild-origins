const assert=require('node:assert/strict'),fs=require('node:fs');
global.THREE=require('../assets/vendor/three/three.min.js');
global.window=global;global.self=global;
require('../assets/vendor/three/loaders/GLTFLoader.js');require('./unpack182.js')(THREE);
(async()=>{
 for(const key of ['m_hero','m_hero2','m_hero3','m_koko']){
  const src=JSON.parse(fs.readFileSync('assets/'+key+'.json'));
  src.materials=[{}];
  const model=await new Promise((yes,no)=>new THREE.GLTFLoader().parse(JSON.stringify(src),'',yes,no));
  let count=0;
  model.scene.traverse(m=>{
   if(!m.isSkinnedMesh)return;
   const a=m.geometry.attributes;
   assert(m.material.vertexColors&&a.color.normalized&&a.color.itemSize===3);
   for(const name of ['color','skinIndex','skinWeight','normal','uv'])assert.equal(a[name].count,a.position.count);
   const data=a.color.data?.array||a.color.array;
   assert(data instanceof Uint8Array&&data.some(v=>v<200)&&data.every(v=>v>=109));
   count+=a.color.count;
  });
  assert(count>10000);console.log('PASS 50 glTF loader, vertex colour and skin attribute parity',key,count)
 }
})().catch(err=>{console.error(err);process.exitCode=1});
