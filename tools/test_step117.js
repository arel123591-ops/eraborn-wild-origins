const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={surface73};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const kind of ['skin','shark','fur','field97','officer97','gun']){
 const m=f.surface73(new T.MeshStandardMaterial(),kind),sh={...T.ShaderLib.standard,uniforms:{}};
 m.onBeforeCompile(sh);assert.equal(sh.fragmentShader.includes('nap117'),kind!=='gun');
 assert.equal(sh.fragmentShader.includes('clump117'),kind==='fur');
 assert.equal(sh.fragmentShader.includes('fold117'),kind.endsWith('97'));
 assert.equal(sh.fragmentShader.includes('scales117'),kind==='shark')
}
console.log('PASS 117 independent skin, gear, cloth, fur and gun hooks')
`)(require,process)
