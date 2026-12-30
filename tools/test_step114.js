const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={weatherSurface101};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const k of ['glass','metal','fac_brick']){
 const mat=new T.MeshStandardMaterial();
 f.weatherSurface101(mat,k);
 const sh={...T.ShaderLib.standard,uniforms:{}};mat.onBeforeCompile(sh);
 assert.equal(sh.fragmentShader.includes('bead114'),k==='glass');
 assert.equal(sh.uniforms.surface106,c.fx22.AIR170.surface106);
}
console.log('PASS 114 glass-only hook, shared weather state')
`)(require,process)
