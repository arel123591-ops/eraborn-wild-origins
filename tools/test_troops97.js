// Run the assembled game with actual Three rigs, no GPU needed.
const fs=require('fs');
const prefix=fs.readFileSync('tools/test_rig26.js','utf8').split("if(process.argv[2]==='--rig'){")[0].replace("window.rig26={","window.rig26={SOLD,SCANV,soldGearFree,soldGearLod,soldSkin,soldAttach,");
new Function('require','process',prefix+`
(async()=>{
global.THREE=T;global.window=global;global.self=global;global.document=c.document;
require('../assets/vendor/three/loaders/GLTFLoader.js');require('./unpack182.js')(global.THREE||T);require('../assets/vendor/three/utils/SkeletonUtils.js');
async function load97(key){
 const j=JSON.parse(fs.readFileSync('assets/m_'+key+'.json'));j.materials=[{name:key}];
 return (await new Promise((ok,no)=>new T.GLTFLoader().parse(JSON.stringify(j),'',ok,no))).scene;
}
ns.start(ns.M.findIndex(m=>m.id==='eu9'));tick(2);
const R=c.rig26;
R.SOLD.src=await load97('soldier');R.SOLD.rifle=false;
const entity={type:'trooper',rank:0,id:3,_lk:479,r:17,hp:100};
function check97(battery){
 ns.S.set.batt=battery;
 const enemy=R.v3Enemy(entity),h=enemy.userData.hum,D=h.userData.sold;
 assert(D&&D.gear?.length,'rig and gear');
 enemy.updateMatrixWorld(true);
 const sizes=D.gear.map(o=>o.geometry.attributes.position.count);
 for(const x of D.gear){assert(x.parent.isBone);assert(x.geometry.attributes.position.array.every(Number.isFinite))}
 const m=h.userData;
 R.soldGearLod(h,new T.Vector3(0,0,0));assert(D.gear.every(o=>o.visible));
 R.soldGearLod(h,new T.Vector3(1500,0,0));assert(D.gear.every(o=>!o.visible));
 R.soldGearLod(h,new T.Vector3(1,0,0));assert(D.gear.every(o=>o.visible));
 for(let i=0;i<30;i++){
  R.soldPose(h);enemy.updateMatrixWorld(true);assert(D.gear.every(o=>o.matrixWorld.elements.every(Number.isFinite)))
 }
 let count=0;for(const o of D.gear)o.geometry.addEventListener('dispose',()=>count++);
 R.soldGearFree(D);assert.equal(count,sizes.length);R.SOLD.list.delete(h);
 return [sizes.length,sizes.reduce((a,b)=>a+b,0)]
}
const low=check97(true),high=check97(false),again=check97(false);
assert.deepEqual(high,again);assert.equal(high[0],low[0]);assert(high[1]>low[1]);
console.log('PASS 97 soldier kit, near/far, disposal, 90 pose samples. Battery and detail [meshes,vertices]',low,high);
ns.G.m.setup='city';
for(const [key,rank] of [['merc_helm',2],['merc_beret',4]]){
 R.SCANV[key]={src:await load97(key)};
 const en=R.v3Enemy({...entity,rank}),D=en.userData.hum.userData.sold;
 assert.equal(D.merc,key);
 const sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};
 D.mats[0].onBeforeCompile(sh);
 assert(sh.fragmentShader.includes('carrier97')&&!sh.fragmentShader.includes('leather102'));console.log('PASS 97 material routing',key)
}
})().catch(e=>{console.error(e);process.exitCode=1})
`)(require,process)
