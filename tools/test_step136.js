const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={lightMaterial102};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const key of ['road','walk','fac_brick','in_wall','letter99']){
 const mat=new T.MeshStandardMaterial(),field={map:{value:null},materials:[]};
 f.lightMaterial102(mat,key,field);
 const sh={...T.ShaderLib.standard,uniforms:{}};mat.onBeforeCompile(sh);
 const outside=['road','walk','fac_brick'].includes(key);
 assert.equal(sh.fragmentShader.includes('edge136'),outside);
 assert.equal(sh.fragmentShader.includes('low136'),outside);
 assert.equal(field.materials.length,1)
}
console.log('PASS 136 exterior penumbra and interior isolation')
`)(require,process)
